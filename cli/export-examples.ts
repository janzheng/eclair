#!/usr/bin/env -S deno run -A
/**
 * Batch export all examples as images
 *
 * Usage:
 *   deno task export:examples
 *   deno task export:examples --output ./example-images
 */

import { parseArgs } from "@std/cli/parse-args";
import { join } from "@std/path";
import {
  captureRenderedCell,
  closeBrowser,
} from "../src/export/mod.ts";

const args = parseArgs(Deno.args, {
  string: ["output", "format", "width"],
  boolean: ["help", "caption"],
  default: {
    output: "./examples/images",
    format: "png",
    width: "800",
    caption: false,
  },
  alias: {
    o: "output",
    f: "format",
    h: "help",
    w: "width",
    c: "caption",
  },
});

interface Example {
  id: string;
  name: string;
  icon?: string;
  description?: string;
  type: string;
  category?: string;
  order?: number;
  code: string;
}

// Examples that require WebAssembly or heavy runtimes - skip with warning
const SKIP_EXAMPLES = new Set([
  "webRDemo",      // WebR - WebAssembly R
  "pyodideDemo",   // Pyodide - WebAssembly Python
  "gaiaDuckDB",    // DuckDB - WebAssembly database
  "sqliteDemo",    // SQLiteClient - WebAssembly database
]);

function printHelp() {
  console.log(`
Export all examples as images

Usage:
  deno task export:examples [options]

Options:
  -o, --output <dir>   Output directory (default: ./examples/images)
  -f, --format <fmt>   Output format: png, svg (default: png)
  -w, --width <px>     Output width in pixels (default: 800)
  -c, --caption        Include description as caption below the chart
  -h, --help           Show this help message
`);
}

async function main() {
  if (args.help) {
    printHelp();
    Deno.exit(0);
  }

  const outputDir = args.output;
  const format = args.format as "png" | "svg";
  const width = parseInt(args.width, 10);

  // Create output directory
  await Deno.mkdir(outputDir, { recursive: true });

  // Load all example files
  const examplesDir = "./examples";
  const examples: Example[] = [];

  for await (const entry of Deno.readDir(examplesDir)) {
    if (entry.name.endsWith(".example.json")) {
      try {
        const content = await Deno.readTextFile(join(examplesDir, entry.name));
        const example = JSON.parse(content) as Example;
        examples.push(example);
      } catch (error) {
        console.warn(`Failed to load ${entry.name}:`, error.message);
      }
    }
  }

  console.log(`Found ${examples.length} examples`);
  console.log(`Output directory: ${outputDir}`);
  console.log(`Format: ${format}, Width: ${width}px\n`);

  let successCount = 0;
  let failCount = 0;

  let skipCount = 0;

  for (const example of examples) {
    if (example.type !== "code") {
      console.log(`Skipping ${example.id} (type: ${example.type})`);
      continue;
    }

    // Skip WebAssembly/heavy runtime examples
    if (SKIP_EXAMPLES.has(example.id)) {
      console.log(`⚠️  Skipping ${example.id} - requires WebAssembly runtime (not supported in headless export)`);
      skipCount++;
      continue;
    }

    try {
      console.log(`Rendering: ${example.id} - ${example.name}`);

      // Pre-fetch any data URLs from the example code
      const fetchUrls = extractFetchUrls(example.code);
      const prefetchedData = fetchUrls.length > 0
        ? await prefetchData(fetchUrls, "http://127.0.0.1:8030")
        : {};

      // Generate page HTML for this example with pre-fetched data
      const pageHtml = generateExamplePage(example, prefetchedData, args.caption);

      // Capture the rendered output
      const captured = await captureRenderedCell(pageHtml, "example-cell", {
        width,
        format: format === "svg" ? "svg" : "png",
        scale: 2,
        timeout: 60000, // Examples may take longer to load
      });

      // Write output
      const outputPath = join(outputDir, `${example.id}.${format}`);

      if (format === "svg" && captured.svgContent) {
        await Deno.writeTextFile(outputPath, captured.svgContent);
      } else if (captured.imageData) {
        await Deno.writeFile(outputPath, captured.imageData);
      } else {
        throw new Error("No output data captured");
      }

      console.log(`  Created: ${outputPath}`);
      successCount++;
    } catch (error) {
      console.error(`  Failed: ${error.message}`);
      failCount++;
    }
  }

  console.log(`\nDone! ${successCount} succeeded, ${failCount} failed, ${skipCount} skipped (WebAssembly)`);

  await closeBrowser();
}

/**
 * Extract URLs that the example code might fetch from
 */
function extractFetchUrls(code: string): string[] {
  const urls: string[] = [];

  // Match fetch('/path') or fetch("/path") - complete URLs only (ends with closing paren)
  // This avoids matching partial strings in concatenations like fetch('/data/' + var)
  const simpleRegex = /fetch\s*\(\s*['"](\/[^'"]+)['"]\s*\)/g;
  let match;
  while ((match = simpleRegex.exec(code)) !== null) {
    urls.push(match[1]);
  }

  // Match fetch(`/data/...`) template literals with static paths
  const templateRegex = /fetch\s*\(\s*`(\/data\/[^`$]+)`\s*\)/g;
  while ((match = templateRegex.exec(code)) !== null) {
    urls.push(match[1]);
  }

  // For dynamic URLs like fetch(`/data/${variable}`) or fetch('/data/' + var),
  // try to find common data files based on the code content
  if (code.includes('/data/${') || code.includes("'/data/' +") || code.includes('"/data/" +') ||
      code.includes("'/data/") || code.includes('"/data/')) {
    // Look for stock-related data patterns in the code
    const stockSymbols = ['aapl', 'goog', 'amzn', 'ibm', 'msft', 'meta', 'nflx', 'nvda'];
    for (const sym of stockSymbols) {
      if (code.toLowerCase().includes(sym) || code.includes(sym.toUpperCase())) {
        urls.push(`/data/${sym}.csv`);
      }
    }
    // Check for TSLA special case
    if (code.includes('TSLA') || code.includes('Nasdaq_TSLA')) {
      urls.push('/data/Nasdaq_TSLA.csv');
    }
  }

  // Filter out any incomplete URLs that were accidentally captured
  return [...new Set(urls)].filter(url => {
    // URL must have at least a filename after /data/
    if (url.startsWith('/data/') && url === '/data/') return false;
    if (url.startsWith('/data/') && !url.includes('.')) return false;
    return true;
  });
}

/**
 * Pre-fetch data from URLs
 */
async function prefetchData(urls: string[], serverBaseUrl: string): Promise<Record<string, unknown>> {
  const data: Record<string, unknown> = {};
  for (const url of urls) {
    try {
      const fullUrl = serverBaseUrl + url;
      console.log(`  [Prefetch] Fetching ${url}`);
      const response = await fetch(fullUrl);
      if (response.ok) {
        // Handle both JSON and text (CSV) responses
        const contentType = response.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          data[url] = await response.json();
          console.log(`  [Prefetch] ✓ Got JSON for ${url}`);
        } else {
          data[url] = await response.text();
          console.log(`  [Prefetch] ✓ Got text for ${url} (${(data[url] as string).length} chars)`);
        }
      } else {
        console.warn(`  [Prefetch] HTTP ${response.status} for ${url}`);
      }
    } catch (error) {
      console.warn(`  [Prefetch] Failed to fetch ${url}:`, error.message);
    }
  }
  return data;
}

/**
 * Generate HTML page for rendering a single example
 * Uses direct code execution (not celine.cell) for immediate rendering
 */
function generateExamplePage(example: Example, prefetchedData: Record<string, unknown> = {}, showCaption = false): string {
  const escapedCode = example.code.replace(/<\/script>/gi, "<\\/script>");
  const dataJson = JSON.stringify(prefetchedData);

  // Build caption HTML if enabled and description exists
  const captionHtml = showCaption && example.description
    ? `<div class="cell-caption">${escapeHtml(example.description)}</div>`
    : '';

  // Check if example uses celine.library
  const usesLeaflet = example.code.includes('celine.library.L()');
  const usesMermaid = example.code.includes('celine.library.mermaid()');
  const usesGraphviz = example.code.includes('celine.library.dot()');
  const usesTex = example.code.includes('celine.library.tex()');
  const usesMarkdown = example.code.includes('celine.library.md()');

  // Build library imports based on what's needed
  const libraryImports: string[] = [];
  const librarySetup: string[] = [];

  if (usesLeaflet) {
    libraryImports.push(`<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />`);
    libraryImports.push(`<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>`);
    librarySetup.push(`
      window._leafletLib = window.L;
    `);
  }

  if (usesMermaid) {
    libraryImports.push(`<script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>`);
    librarySetup.push(`
      mermaid.initialize({ startOnLoad: false, theme: 'default' });
      window._mermaidLib = mermaid;
    `);
  }

  if (usesGraphviz) {
    librarySetup.push(`
      // Graphviz will be loaded dynamically
      window._graphvizLoaded = import('https://cdn.jsdelivr.net/npm/@hpcc-js/wasm@2.13.0/dist/graphviz.js').then(m => m.Graphviz.load());
    `);
  }

  if (usesTex) {
    libraryImports.push(`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" />`);
    libraryImports.push(`<script src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>`);
    librarySetup.push(`
      window._katexLib = katex;
    `);
  }

  if (usesMarkdown) {
    librarySetup.push(`
      // Marked will be loaded dynamically
      window._markedLoaded = import('https://esm.run/marked@12').then(m => m.marked);
    `);
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(example.name)}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://esm.sh/jsr/@celine/celine@4.1.0/cell.css" />
  ${libraryImports.join('\n  ')}
  <script>
    window.cellReady = new Promise(resolve => {
      window._cellResolve = resolve;
    });

    // Pre-fetched data from server (embedded at build time)
    window.__prefetchedData = ${dataJson};

    // Override fetch to use pre-fetched data for /data/* URLs
    const originalFetch = window.fetch;
    window.fetch = async (url, options) => {
      if (typeof url === 'string' && url.startsWith('/')) {
        // Check if we have pre-fetched data for this URL
        if (window.__prefetchedData[url] !== undefined) {
          console.log('[Fetch] Using pre-fetched data for', url);
          const data = window.__prefetchedData[url];
          // Return appropriate response based on data type
          const isText = typeof data === 'string';
          return new Response(isText ? data : JSON.stringify(data), {
            status: 200,
            headers: { 'Content-Type': isText ? 'text/plain' : 'application/json' }
          });
        }
        // For relative URLs on about:blank, we can't fall through to originalFetch
        // Return a 404 error instead of crashing
        console.warn('[Fetch] No pre-fetched data for', url, '- returning 404');
        console.warn('[Fetch] Available keys:', Object.keys(window.__prefetchedData).join(', '));
        return new Response('Not found: ' + url, { status: 404, statusText: 'Not Found' });
      }
      return originalFetch(url, options);
    };

    // Setup library globals
    ${librarySetup.join('\n    ')}
  </script>
  <script type="module">
    import * as htl from 'https://esm.run/htl@0.3.1';
    import * as Plot from 'https://esm.run/@observablehq/plot@0.6.16';
    import * as Inputs from 'https://esm.run/@observablehq/inputs@0.12.0';
    import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7/+esm';

    window.htl = htl;
    window.Plot = Plot.default || Plot;
    window.Inputs = Inputs.default || Inputs;
    window.d3 = d3.default || d3;

    // Mock celine.library object
    window.celine = {
      library: {
        // Leaflet - returns the L global
        L: async () => {
          console.log('[Library] Loading Leaflet...');
          return window._leafletLib || window.L;
        },

        // Mermaid - returns a tagged template function
        mermaid: async () => {
          console.log('[Library] Loading Mermaid...');
          const mermaidLib = window._mermaidLib || window.mermaid;
          return async (strings, ...values) => {
            const definition = String.raw(strings, ...values);
            const id = 'mermaid-' + Date.now();
            const container = document.createElement('div');
            container.id = id;
            const { svg } = await mermaidLib.render(id + '-svg', definition);
            container.innerHTML = svg;
            return container;
          };
        },

        // Graphviz DOT - returns a tagged template function
        dot: async () => {
          console.log('[Library] Loading Graphviz...');
          const graphviz = await window._graphvizLoaded;
          return (strings, ...values) => {
            const dot = String.raw(strings, ...values);
            const svg = graphviz.dot(dot);
            const container = document.createElement('div');
            container.innerHTML = svg;
            return container;
          };
        },

        // KaTeX TeX - returns a tagged template function
        tex: async () => {
          console.log('[Library] Loading KaTeX...');
          const katexLib = window._katexLib || window.katex;
          return (strings, ...values) => {
            const formula = String.raw(strings, ...values);
            const span = document.createElement('span');
            katexLib.render(formula, span, { throwOnError: false, displayMode: true });
            return span;
          };
        },

        // Marked markdown - returns a tagged template function
        md: async () => {
          console.log('[Library] Loading Marked...');
          const marked = await window._markedLoaded;
          return (strings, ...values) => {
            const markdown = String.raw(strings, ...values);
            const container = document.createElement('div');
            container.className = 'markdown-body';
            container.innerHTML = marked(markdown);
            return container;
          };
        }
      }
    };

    console.log('[Init] Libraries loaded');
    window._cellResolve();
  </script>
  <style>
    body { margin: 0; padding: 1rem; font-family: system-ui, -apple-system, sans-serif; background: white; }
    .cell-output { display: inline-block; min-width: 100%; }
    svg { max-width: 100%; height: auto; }
    /* Leaflet needs explicit dimensions */
    .leaflet-container { min-height: 400px; min-width: 700px; }
    /* Ensure map containers have size */
    [id^="map-"] { width: 700px !important; height: 400px !important; }
    /* Markdown styles */
    .markdown-body { line-height: 1.6; }
    .markdown-body h1, .markdown-body h2, .markdown-body h3 { margin-top: 1em; margin-bottom: 0.5em; }
    .markdown-body table { border-collapse: collapse; margin: 1em 0; }
    .markdown-body th, .markdown-body td { border: 1px solid #ddd; padding: 8px; }
    .markdown-body blockquote { border-left: 4px solid #ddd; margin: 1em 0; padding-left: 1em; color: #666; }
    /* Caption styles */
    .cell-caption {
      margin-top: 12px;
      padding: 10px 14px;
      font-size: 13px;
      color: #4b5563;
      background: #f9fafb;
      border-left: 3px solid #d1d5db;
      border-radius: 0 4px 4px 0;
      line-height: 1.5;
    }
  </style>
</head>
<body>
<div id="output-example-cell" class="cell-output" data-cell-id="example-cell">
  <div id="cell-content"></div>
  ${captionHtml}
</div>
<script type="module">
try {
  await window.cellReady;
  console.log('[Cell] Starting execution...');

  // Execute cell code directly and capture result
  const result = await (async () => {
${escapedCode}
  })();

  console.log('[Cell] Result type:', typeof result);

  // Append result to output if it's a DOM node
  const output = document.getElementById("cell-content");
  if (result instanceof Node) {
    output.appendChild(result);
  } else if (result && typeof result === 'object' && result.outerHTML) {
    output.innerHTML = result.outerHTML;
  } else if (result !== undefined) {
    output.textContent = String(result);
  }

  // Wait extra time for async rendering (maps, lazy-loaded content)
  // Leaflet maps use setTimeout(100ms), so we need to wait longer
  await new Promise(r => setTimeout(r, 500));

  // Signal render complete
  window.cellRendered = true;
  console.log('[Cell] Rendered successfully');
} catch (e) {
  console.error('[Cell] Error:', e.message, e.stack);
  window.cellError = e.message || e.toString();
}
</script>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

main();
