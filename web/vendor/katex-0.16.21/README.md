# KaTeX 0.16.21 browser assets

The JS, CSS and fonts here are unmodified files from [`katex@0.16.21`](https://registry.npmjs.org/katex/-/katex-0.16.21.tgz). The site's HTML loads them by relative URL. Only the browser runtime is included; there is no npm install or build step.

Published npm tarball integrity (SHA-512):

```
sha512-XvqR7FgOHtWupfMiigNzmh+MgUVmDGU2kXZm899ZkPfcuoPuFxyHmXsgATDpFZDAXCI8tvinaVcDo8PIIJSo4A==
```

To update, verify the new tarball against its npm `dist.integrity`. Copy `LICENSE` and, from `dist/`, `katex.min.js`, `contrib/auto-render.min.js`, `katex.min.css` and all files that CSS references under `fonts/`. Keep the upstream directory layout, update the versioned URLs in `web/index.html` and run `node scripts/check-site.mjs`.

KaTeX code: [MIT](LICENSE). Fonts: [SIL Open Font License 1.1](fonts/OFL.txt); copyright and reserved names are also in the font metadata.
