import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

// Check the delimiters supported by typeset() in app.js. Cache successful parses:
// many lessons repeat the same formula in the question, hint and solution.
export function createPageMathCheck(katex) {
  const parsed = new Set();
  const entities = { lt: '<', gt: '>', amp: '&', quot: '"' };
  return function checkPageMath(html) {
    let open = null, count = 0;
    for (const match of html.matchAll(/(\\+)([()[\]])/g)) {
      const [, slashes, token] = match;
      if (slashes.length % 2 === 0) {
        // Inside TeX, e.g. \\[2pt] is a row break, not a display delimiter.
        assert(open, `Double-escaped math delimiter: ${match[0]}`);
        continue;
      }
      if (!open) {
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
      open = null;
    }
    if (open) assert.fail(`Unclosed math delimiter near ${html.slice(open.from, open.from + 50)}`);
    return count;
  };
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
