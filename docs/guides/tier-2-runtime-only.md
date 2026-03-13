# Tier 2: Runtime Only (JSR Import)

Import the Eclair rendering runtime directly into your own web app. Build your own UI around it — no Eclair server needed.

## When to use

- You have your own web app (Hono, Express, static site, etc.)
- You want to embed Observable Plot charts in markdown content
- You want the `<celine>` tag pattern for executable code blocks
- You don't need the full notebook editing UI

## How it works

The official `@celine/celine` package on JSR provides `CelineModule` — a wrapper around Observable Runtime that makes it easy to define and execute reactive cells. You import it alongside Observable Plot and D3, then use it to run code blocks that produce charts.

## Setup

### 1. Import the runtime

In your app's JavaScript:

```javascript
// Lazy-load Celine runtime + charting libraries
const [{ CelineModule }, Plot, d3, htl] = await Promise.all([
  import('https://esm.sh/jsr/@celine/celine@7.0.1'),
  import('https://esm.run/@observablehq/plot@0.6.16'),
  import('https://cdn.jsdelivr.net/npm/d3@7/+esm'),
  import('https://esm.run/htl@0.3.1'),
]);

// Make available globally
window.Plot = Plot;
window.d3 = d3;
window.htl = htl;
window.celine = CelineModule.usingNewObservableRuntimeAndModule(document);
```

### 2. Use `<celine>` tags in content

In your markdown or HTML content, use `<celine>` blocks:

```html
<celine name="my-chart">
const data = [
  { x: 1, y: 10 }, { x: 2, y: 25 }, { x: 3, y: 15 },
  { x: 4, y: 30 }, { x: 5, y: 20 }
];
return Plot.plot({
  marks: [
    Plot.line(data, { x: "x", y: "y", stroke: "steelblue" }),
    Plot.dot(data, { x: "x", y: "y", fill: "steelblue" })
  ]
});
</celine>
```

### 3. Parse and execute `<celine>` blocks

Before rendering markdown, extract `<celine>` blocks and replace with placeholder divs:

```javascript
function processCelineBlocks(content) {
  let cellIndex = 0;
  return content.replace(
    /<celine(?:\s+name="([^"]*)")?>([\s\S]*?)<\/celine>/gi,
    (_, name, code) => {
      const cellName = name || `celine-cell-${cellIndex++}`;
      const encoded = btoa(unescape(encodeURIComponent(code.trim())));
      return `<div class="celine-chart" data-cell-name="${cellName}" data-cell-code="${encoded}"></div>`;
    }
  );
}
```

After rendering the HTML, execute the chart cells:

```javascript
async function runCelineCharts() {
  const cells = document.querySelectorAll('.celine-chart[data-cell-code]');
  for (const el of cells) {
    const code = decodeURIComponent(escape(atob(el.dataset.cellCode)));
    try {
      const fn = new Function('Plot', 'd3', 'htl', 'celine',
        `return (async () => { ${code} })()`
      );
      const result = await fn(window.Plot, window.d3, window.htl, window.celine);
      if (result instanceof Node) {
        el.innerHTML = '';
        el.appendChild(result);
      } else if (result !== undefined) {
        el.textContent = String(result);
      }
    } catch (err) {
      el.innerHTML = `<pre style="color:red">${err.message}</pre>`;
    }
    el.removeAttribute('data-cell-code');
  }
}
```

### 4. Add cell styles (optional)

```html
<link rel="stylesheet" href="https://esm.sh/jsr/@celine/celine@7.0.1/cell.css">
```

## Minimal complete example

See `templates/tier-2-runtime-only/index.html` for a self-contained single-file example.

## Updating

Bump the version in your import URL:

```javascript
// Before
import('https://esm.sh/jsr/@celine/celine@7.0.1')
// After
import('https://esm.sh/jsr/@celine/celine@8.0.0')
```

Check https://jsr.io/@celine/celine/versions for the latest version.

## Tips

- Lazy-load the runtime only when `<celine>` blocks are present on the page
- Cache the import promise so multiple pages don't re-download
- The `CelineModule` Observable Runtime handles reactive dependencies between cells
- For simple one-off charts, you can skip CelineModule and use Observable Plot directly
