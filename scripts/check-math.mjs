import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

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
