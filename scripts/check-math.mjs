import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

// Check the delimiters supported by typeset() in app.js. Cache successful parses:
// many lessons repeat the same formula in the question, hint and solution.
export function createPageMathCheck(katex) {
  const parsed = new Set();
  const entities = { lt: '<', gt: '>', amp: '&', quot: '"' };
  function checkUnmarked(text) {
    // A quoted JS string may have already lost the backslash in e.g. dfrac{...} or ^circ.
    const stray = /\\(?:[dt]?frac|sqrt|cdot|times|circ|pm)\b|\b(?:[dt]?frac|sqrt)\s*[[{]|\^circ\b/.exec(text);
    if (stray) assert.fail(`TeX outside math delimiters: ${text.slice(stray.index, stray.index + 60)}`);
    // Catch $x+1$ and $$...$$, not prices such as "$5 or $10" or "$5–$10".
    const dollar = /\$\$|\$(?=\S)[^$<>\n]+(?<!\s)\$(?!\d)/.exec(text);
    if (dollar) assert.fail(`Unsupported dollar math delimiter: ${text.slice(dollar.index, dollar.index + 60)}`);
  }
  return function checkPageMath(html) {
    // A single backslash before "frac" in a JS string becomes a form feed followed by "rac".
    const control = /[\x00-\x08\x0b\x0c\x0e-\x1f]/.exec(html);
    if (control) {
      const nearby = html.slice(Math.max(0, control.index - 20), control.index + 40);
      assert.fail(`Unexpected control character ${JSON.stringify(control[0])} near ${JSON.stringify(nearby)}`);
    }
    let open = null, count = 0, plainFrom = 0;
    for (const match of html.matchAll(/(\\+)([()[\]])/g)) {
      const [, slashes, token] = match;
      if (slashes.length % 2 === 0) {
        // Inside TeX, e.g. \\[2pt] is a row break, not a display delimiter.
        assert(open, `Double-escaped math delimiter: ${match[0]}`);
        continue;
      }
      if (!open) {
        checkUnmarked(html.slice(plainFrom, match.index));
        assert.equal(slashes.length, 1, `Extra backslashes before math: ${match[0]}`);
        assert(token === '(' || token === '[', `Unexpected closing math delimiter: ${match[0]}`);
        open = { from: match.index + match[0].length, close: token === '(' ? ')' : ']' };
        continue;
      }
      assert.equal(token, open.close, `Mismatched math delimiter near ${html.slice(open.from, open.from + 50)}`);
      const raw = html.slice(open.from, match.index + slashes.length - 1);
      // Even <x with no closing '>' starts an HTML tag. Use \\lt or &lt; in inequalities.
      assert(!/<\/?[A-Za-z]/.test(raw), `HTML tag opener in math: ${raw.slice(0, 80)}`);
      const tex = raw.replace(/&(lt|gt|amp|quot);/g, (_, name) => entities[name]);
      const key = open.close + tex;
      if (!parsed.has(key)) {
        katex.renderToString(tex, { displayMode: open.close === ']', throwOnError: true, strict: 'ignore' });
        parsed.add(key);
      }
      count++;
      plainFrom = match.index + match[0].length;
      open = null;
    }
    if (open) assert.fail(`Unclosed math delimiter near ${html.slice(open.from, open.from + 50)}`);
    checkUnmarked(html.slice(plainFrom));
    return count;
  };
}

// Exercise the boundaries as well as checking today's lesson data.
export function checkMathExamples(check) {
  assert.equal(check(String.raw`Giá $5–$10; \(\frac{1}{2}\) và \[\begin{aligned}a&=b\\[2pt]c&=d\end{aligned}\]`), 2);
  for (const [html, error] of [
    ['<details>(\frac{1}{2})</details>', /control character/],
    [String.raw`\(x\) (dfrac{1}{2}) \(y\)`, /outside math delimiters/],
    [String.raw`Một góc 30^\circ`, /outside math delimiters/],
    [String.raw`\[x\] $y+1$`, /dollar math delimiter/],
    ['$$x^2$$', /dollar math delimiter/],
  ]) assert.throws(() => check(html), error);
}

// The site must typeset math using only files in the Pages artifact.
export function checkMathAssets(site, index, web) {
  assert.equal(typeof site.katex?.renderToString, 'function', 'Missing local KaTeX script');
  assert.equal(typeof site.renderMathInElement, 'function', 'Missing local KaTeX auto-render script');
  const html = site.katex.renderToString(String.raw`\frac{1}{\sqrt{x}}`, { throwOnError: true });
  assert.match(html, /<mfrac>/);
  assert.match(html, /<msqrt>/);

  const href = index.match(/<link\b[^>]*\bhref="([^"]*\/katex\.min\.css(?:\?[^"]*)?)"/)?.[1];
  assert(href, 'Missing KaTeX stylesheet link');
  const cssURL = new URL(href, web);
  assert(cssURL.href.startsWith(web.href), 'KaTeX CSS must be served from web/');
  const css = readFileSync(cssURL, 'utf8');
  const fonts = new Set([...css.matchAll(/url\(["']?([^)"']+)["']?\)/g)].map(m => m[1]));
  assert(fonts.size, 'No font URLs in KaTeX stylesheet');
  for (const src of fonts) {
    const url = new URL(src, cssURL);
    assert(url.href.startsWith(web.href) && statSync(url, { throwIfNoEntry: false })?.isFile(), `Missing local KaTeX font: ${src}`);
  }
  return fonts.size;
}
