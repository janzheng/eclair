# Tier 2: Runtime Only Template

Minimal example of embedding Celine charts in your own web page.

## Quick start

Open `index.html` in a browser (needs internet for CDN imports).

## How it works

1. `<celine name="...">` tags contain Observable Plot code
2. On page load, tags are replaced with `<div>` placeholders
3. The Celine runtime (`@celine/celine`) is lazy-loaded from JSR
4. Each code block executes with `Plot`, `d3`, `htl`, and `celine` available
5. Results (DOM nodes) are inserted into the placeholders

## Adapting for your project

- Replace the example charts with your own Observable Plot code
- Add data fetching inside `<celine>` blocks: `const data = await fetch('/api/data').then(r => r.json())`
- For markdown content, parse `<celine>` blocks before rendering with marked.js (see docs/guides/tier-2-runtime-only.md)
- Bump the JSR version in the import URL when updates are available

## Version

Uses `@celine/celine@7.0.1` from JSR. Check https://jsr.io/@celine/celine/versions for latest.
