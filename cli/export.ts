#!/usr/bin/env -S deno run -A
/**
 * Export Eclair notebooks as self-contained HTML, images, or PDFs.
 *
 * Use as a CLI or import individual functions for programmatic export.
 *
 * @example CLI usage
 * ```sh
 * deno run -A jsr:@yawnxyz/eclair/export --all-notebooks --self-contained --root . -o ./export/
 * ```
 *
 * @example Programmatic usage
 * ```ts
 * import { generateSelfContainedHtml } from "@yawnxyz/eclair/export";
 * ```
 *
 * @module
 */

import { parseArgs } from "@std/cli/parse-args";
import { join, dirname, basename, extname, resolve } from "@std/path";
import { autoReturnLastExpression } from "../src/auto-return.ts";

// Lazy-loaded export module (only needed for image/PDF capture, not for --all-notebooks HTML export)
async function getExportModule() {
  return await import("../src/export/mod.ts");
}

/** Shape of a notebook for export — name, cells, and optional global variables. */
export interface NotebookExport {
  /** Display name of the notebook. */
  name: string;
  /** Cross-notebook shared variables (keyed by `@variable_name`). */
  globalVariables?: Record<string, unknown>;
  /** Ordered array of notebook cells. */
  cells: Array<{
    id: string;
    type: 'markdown' | 'code' | 'python';
    content: string;
    order: number;
    name?: string;
    description?: string;
    showDescription?: boolean;
    visibility?: string;
  }>;
}

const args = parseArgs(Deno.args, {
  string: ["input", "output", "format", "cell", "width", "page", "page-name", "server", "root"],
  boolean: ["all", "help", "no-caption", "no-title", "show-code", "all-notebooks", "self-contained", "lite-runner", "full-bundle"],
  default: {
    format: "png",
    width: "800",
    server: "http://127.0.0.1:8030",
  },
  alias: {
    i: "input",
    o: "output",
    f: "format",
    c: "cell",
    h: "help",
    a: "all",
    w: "width",
    s: "server",
    r: "root",
  },
});

function printHelp() {
  console.log(`
eclair export CLI

Usage:
  deno task export [options]

Options:
  -i, --input <file>     Input notebook JSON file
  -o, --output <path>    Output file or directory
  -f, --format <format>  Output format: png, svg, pdf (default: png)
  -c, --cell <id>        Export specific cell by ID
  -a, --all              Export all cells as separate images
  -w, --width <px>       Output width in pixels (default: 800)
  -s, --server <url>     Server URL for data fetching (default: http://127.0.0.1:8030)
  -r, --root <path>      Content root directory (for multi-project support)
  --all-notebooks        Export all notebooks in --root as standalone HTML files
  --self-contained       Inline all JS/CSS deps for fully offline HTML (use with --all-notebooks)
  --lite-runner          Export interactive notebooks with editors + run buttons (implies --self-contained)
  --full-bundle          Bundle everything including CodeMirror for fully offline use (implies --lite-runner)
  --no-title             Don't include title in figure
  --no-caption           Don't include caption/description in figure
  --show-code            Show code in PDF export (hidden by default)
  --page <file>          Export an HTML page file as PDF
  --page-name <name>     Title for page PDF export
  -h, --help             Show this help message

Examples:
  # Export single cell as image
  deno task export -i notebook.json -c cell-1 -o cell.png

  # Export single cell as SVG
  deno task export -i notebook.json -c cell-1 -o chart.svg -f svg

  # Export all cells as images
  deno task export -i notebook.json -a -o ./images/

  # Export notebook as PDF (clean, code hidden)
  deno task export -i notebook.json -o notebook.pdf -f pdf

  # Export notebook as PDF with code visible
  deno task export -i notebook.json -o notebook.pdf -f pdf --show-code

  # Export HTML page as PDF
  deno task export --page mypage.html --page-name "Report" -o report.pdf

  # Export cell without decoration
  deno task export -i notebook.json -c cell-1 -o cell.png --no-title --no-caption

  # Export all notebooks from a project as standalone HTML
  deno task export --all-notebooks --root /path/to/project -o ./export/

  # Export self-contained HTML (works offline, email to colleagues)
  deno task export --all-notebooks --self-contained --root /path/to/project -o ./export/

  # Export interactive notebook (editable cells, run buttons, Python support)
  deno task export --all-notebooks --lite-runner --root /path/to/project -o ./export/

  # Export fully bundled notebook (CodeMirror editors work offline)
  deno task export --all-notebooks --full-bundle --root /path/to/project -o ./export/
`);
}

async function main() {
  if (args.help) {
    printHelp();
    Deno.exit(0);
  }

  // Handle --all-notebooks: batch export all notebooks as standalone HTML
  if (args["all-notebooks"]) {
    const rootDir = args.root ? resolve(Deno.cwd(), args.root) : Deno.cwd();
    const outputDir = args.output || join(rootDir, "export");
    const notebooksDir = join(rootDir, "notebooks");
    const dataDir = join(rootDir, "data");
    const showCode = args["show-code"] ?? false;
    const fullBundle = args["full-bundle"] ?? false;
    const liteRunner = fullBundle || (args["lite-runner"] ?? false);
    const selfContained = liteRunner || (args["self-contained"] ?? false);

    try {
      await Deno.stat(notebooksDir);
    } catch {
      console.error(`Notebooks directory not found: ${notebooksDir}`);
      Deno.exit(1);
    }

    await Deno.mkdir(outputDir, { recursive: true });

    // If self-contained, fetch all dependencies once (cached on disk)
    let inlinedDeps: import("./self-contained.ts").InlinedDeps | undefined;
    if (selfContained) {
      console.log(`Fetching dependencies for ${fullBundle ? 'full-bundle' : liteRunner ? 'lite-runner' : 'self-contained'} export...`);
      const { fetchAllDependencies } = await import("./self-contained.ts");
      inlinedDeps = await fetchAllDependencies(rootDir, { liteRunner, fullBundle });
      console.log("Dependencies ready.\n");
    }

    // Scan for all .notebook.json files recursively
    const notebooks = await scanNotebooks(notebooksDir);
    if (notebooks.length === 0) {
      console.log("No notebooks found.");
      Deno.exit(0);
    }

    console.log(`Found ${notebooks.length} notebook(s) in ${notebooksDir}`);
    console.log(`Output: ${outputDir}\n`);

    const exported: Array<{ name: string; file: string }> = [];

    for (const nbPath of notebooks) {
      try {
        const text = await Deno.readTextFile(nbPath);
        const notebook: NotebookExport = JSON.parse(text);
        const slug = basename(nbPath, ".notebook.json");
        const htmlFile = `${slug}.html`;

        console.log(`  Exporting: ${notebook.name} → ${htmlFile}`);

        // Pre-fetch ALL data files from disk (covers template-literal URLs too)
        let prefetchedData: Record<string, unknown> = {};
        try {
          for await (const entry of Deno.readDir(dataDir)) {
            if (!entry.isFile) continue;
            const ext = entry.name.split(".").pop()?.toLowerCase();
            if (!ext || !["json", "jsonl", "csv", "tsv", "txt", "md"].includes(ext)) continue;
            try {
              const content = await Deno.readTextFile(join(dataDir, entry.name));
              const key = `/data/${entry.name}`;
              if (ext === "json") {
                prefetchedData[key] = JSON.parse(content);
              } else {
                prefetchedData[key] = content;
              }
            } catch { /* skip */ }
          }
          console.log(`    Pre-fetched ${Object.keys(prefetchedData).length} data file(s) from disk`);
        } catch {
          // No data directory
        }

        let html: string;
        if (liteRunner && inlinedDeps) {
          const { generateLiteRunnerHead } = await import("./self-contained.ts");
          const { getLiteRunnerCSS, getLiteRunnerScript } = await import("./lite-runner-runtime.ts");
          const inlineHead = generateLiteRunnerHead(inlinedDeps, { prefetchedData, liteRunnerCSS: getLiteRunnerCSS() });
          html = generateLiteRunnerHtml(notebook, { inlineHead, runtimeScript: getLiteRunnerScript() });
        } else if (selfContained && inlinedDeps) {
          const { generateInlineHead } = await import("./self-contained.ts");
          const inlineHead = generateInlineHead(inlinedDeps, { prefetchedData });
          html = generateSelfContainedHtml(notebook, { showCode, inlineHead });
        } else {
          html = generateFullPageHtml(notebook, { showCode, prefetchedData });
        }
        await Deno.writeTextFile(join(outputDir, htmlFile), html);
        exported.push({ name: notebook.name, file: htmlFile });
      } catch (error) {
        console.error(`  Failed to export ${nbPath}:`, (error as Error).message);
      }
    }

    // Generate index.html nav page
    if (exported.length > 0) {
      const indexHtml = generateIndexHtml(exported);
      await Deno.writeTextFile(join(outputDir, "index.html"), indexHtml);
      console.log(`\nCreated: ${join(outputDir, "index.html")} (${exported.length} notebooks)`);
    }

    Deno.exit(0);
  }

  // Handle page export (doesn't require --input)
  if (args.page) {
    try {
      const pageContent = await Deno.readTextFile(args.page);
      const pageName = args["page-name"] || "Exported Page";
      const output = args.output || pageName.replace(/[^a-z0-9]/gi, "-").toLowerCase() + ".pdf";
      const width = parseInt(args.width, 10);
      const showCode = args["show-code"] ?? false;
      const serverUrl = args.server;

      console.log(`Exporting page as PDF: ${output}`);

      // Extract and pre-fetch data URLs from page content
      const allFetchUrls = new Set<string>();
      const urls = extractFetchUrls(pageContent);
      urls.forEach(url => allFetchUrls.add(url));

      let prefetchedData: Record<string, unknown> = {};
      if (allFetchUrls.size > 0) {
        console.log(`  Pre-fetching ${allFetchUrls.size} data URL(s) from ${serverUrl}...`);
        prefetchedData = await prefetchData([...allFetchUrls], serverUrl);
        const fetched = Object.keys(prefetchedData).length;
        if (fetched < allFetchUrls.size) {
          console.log(`  Warning: Only ${fetched}/${allFetchUrls.size} URLs fetched (is the server running?)`);
        }
      }

      const fullHtml = generatePageHtml(pageContent, pageName, { showCode, prefetchedData });
      const { capturePageAsPdf, closeBrowser } = await getExportModule();
      const pdf = await capturePageAsPdf(fullHtml, { width });

      await Deno.writeFile(output, pdf);
      console.log(`Created: ${output} (${pdf.length} bytes)`);
      await closeBrowser();
      return;
    } catch (error) {
      console.error("Page export failed:", error.message);
      try { const { closeBrowser } = await getExportModule(); await closeBrowser(); } catch {}
      Deno.exit(1);
    }
  }

  // Require --input for notebook operations
  if (!args.input) {
    printHelp();
    Deno.exit(1);
  }

  try {
    // Load notebook
    const notebookPath = args.input;
    const notebookText = await Deno.readTextFile(notebookPath);
    const notebook: NotebookExport = JSON.parse(notebookText);

    const width = parseInt(args.width, 10);
    const format = args.format as "png" | "svg" | "pdf";

    if (format === "pdf") {
      // Export as PDF
      const output = args.output || notebook.name.replace(/[^a-z0-9]/gi, "-").toLowerCase() + ".pdf";
      const showCode = args["show-code"] ?? false;
      const serverUrl = args.server;
      console.log(`Exporting notebook as PDF: ${output}${showCode ? " (with code)" : " (code hidden)"}`);

      // Extract and pre-fetch data URLs from all cells
      const allFetchUrls = new Set<string>();
      for (const cell of notebook.cells) {
        if (cell.type === "code") {
          const urls = extractFetchUrls(cell.content);
          urls.forEach(url => allFetchUrls.add(url));
        }
      }

      let prefetchedData: Record<string, unknown> = {};
      if (allFetchUrls.size > 0) {
        console.log(`  Pre-fetching ${allFetchUrls.size} data URL(s) from ${serverUrl}...`);
        prefetchedData = await prefetchData([...allFetchUrls], serverUrl);
        const fetched = Object.keys(prefetchedData).length;
        if (fetched < allFetchUrls.size) {
          console.log(`  Warning: Only ${fetched}/${allFetchUrls.size} URLs fetched (is the server running?)`);
        }
      }

      // Generate page HTML with pre-fetched data
      const pageHtml = generateFullPageHtml(notebook, { showCode, prefetchedData });
      const { capturePageAsPdf } = await getExportModule();
      const pdf = await capturePageAsPdf(pageHtml, { width });

      await Deno.writeFile(output, pdf);
      console.log(`Created: ${output} (${pdf.length} bytes)`);
    } else if (args.cell) {
      // Export single cell
      const output = args.output || `${args.cell}.${format}`;
      console.log(`Exporting cell ${args.cell} as ${format}: ${output}`);

      const { exportCellAsImage } = await getExportModule();
      const result = await exportCellAsImage(notebook, args.cell, {
        format,
        width,
        includeTitle: !args["no-title"],
        includeCaption: !args["no-caption"],
      });

      await Deno.writeFile(output, result.data);
      console.log(`Created: ${output} (${result.data.length} bytes)`);
    } else if (args.all) {
      // Export all cells
      const outputDir = args.output || "./export";
      await Deno.mkdir(outputDir, { recursive: true });
      console.log(`Exporting all cells to: ${outputDir}`);

      const { exportCellAsImage } = await getExportModule();
      const codeCells = notebook.cells.filter(
        (c) => c.type === "code" && c.visibility !== "deactivated"
      );

      for (const cell of codeCells) {
        try {
          console.log(`  Capturing cell: ${cell.id}`);
          const result = await exportCellAsImage(notebook, cell.id, {
            format,
            width,
            includeTitle: !args["no-title"],
            includeCaption: !args["no-caption"],
          });

          const outputPath = join(outputDir, result.filename);
          await Deno.writeFile(outputPath, result.data);
          console.log(`  Created: ${outputPath}`);
        } catch (error) {
          console.error(`  Failed to export ${cell.id}:`, error.message);
        }
      }
    } else {
      console.error("Please specify --cell <id>, --all, or --format pdf");
      Deno.exit(1);
    }
  } catch (error) {
    console.error("Export failed:", error.message);
    Deno.exit(1);
  } finally {
    try { const { closeBrowser } = await getExportModule(); await closeBrowser(); } catch {}
  }
}

/**
 * Extract URLs that the cell code might fetch from
 */
export function extractFetchUrls(code: string): string[] {
  const urls: string[] = [];
  // Match fetch('/path') or fetch("/path")
  const fetchRegex = /fetch\s*\(\s*['"](\/[^'"]+)['"]/g;
  let match;
  while ((match = fetchRegex.exec(code)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}

/**
 * Pre-fetch data from URLs
 */
async function prefetchData(urls: string[], serverBaseUrl: string): Promise<Record<string, unknown>> {
  const data: Record<string, unknown> = {};
  for (const url of urls) {
    try {
      const fullUrl = serverBaseUrl + url;
      const response = await fetch(fullUrl);
      if (response.ok) {
        // Try to parse as JSON, fall back to text
        const contentType = response.headers.get("content-type") || "";
        if (contentType.includes("json")) {
          data[url] = await response.json();
        } else {
          data[url] = await response.text();
        }
      }
    } catch (error) {
      console.warn(`  [Prefetch] Failed to fetch ${url}:`, error.message);
    }
  }
  return data;
}

/**
 * Generate full page HTML for PDF export
 */
function generateFullPageHtml(
  notebook: NotebookExport,
  options: { showCode?: boolean; prefetchedData?: Record<string, unknown> } = {}
): string {
  const { showCode = false, prefetchedData = {} } = options;

  const visibleCells = notebook.cells.filter(
    (c) => c.visibility !== "deactivated"
  );

  const cellsHtml = visibleCells
    .map((cell) => {
      if (cell.type === "markdown") {
        // Use data attribute for markdown parsing in browser
        const escaped = escapeHtml(cell.content);
        return `<div class="cell-block markdown-cell" data-markdown="${escaped.replace(/"/g, '&quot;')}"></div>`;
      }
      if (cell.type === "python") {
        // Hide python code when showCode is false
        if (!showCode) {
          return `<div class="cell-block python-output" data-cell-id="${cell.id}"><!-- Python cell output would appear here --></div>`;
        }
        return `<pre class="cell-block python-placeholder">${escapeHtml(cell.content)}</pre>`;
      }

      const cellId = "cell_" + cell.id.replace(/-/g, "_");
      const escapedContent = cell.content.replace(/<\/script>/gi, "<\\/script>");

      let html = `<div class="cell-block">`;
      if (cell.description && cell.showDescription !== false) {
        const escapedDesc = escapeHtml(cell.description);
        html += `<div class="cell-description" data-markdown="${escapedDesc.replace(/"/g, '&quot;')}"></div>\n`;
      }

      html += `<div id="${cellId}" class="cell-output" data-cell-id="${cell.id}"></div>
<script type="module">
await window.celineReady;
celine.cell("${cellId}", async () => {
${escapedContent}
});
</script>
</div>`;

      return html;
    })
    .join("\n\n");

  // CSS to hide code when showCode is false
  const hideCodeStyle = !showCode ? `
    .python-placeholder { display: none !important; }
  ` : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(notebook.name)}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://esm.sh/jsr/@celine/celine@4.1.0/cell.css" />
  <script>
    window.celineReady = new Promise(resolve => {
      window._celineResolve = resolve;
    });

    // Pre-fetched data from server (embedded at build time)
    window.__prefetchedData = ${JSON.stringify(prefetchedData)};

    // Override fetch to use pre-fetched data for relative URLs
    const originalFetch = window.fetch;
    window.fetch = async (url, options) => {
      if (typeof url === 'string' && url.startsWith('/')) {
        if (window.__prefetchedData[url] !== undefined) {
          const data = window.__prefetchedData[url];
          if (typeof data === 'string') {
            return new Response(data, {
              status: 200,
              headers: { 'Content-Type': 'text/plain' }
            });
          }
          return new Response(JSON.stringify(data), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }
      }
      return originalFetch(url, options);
    };
  </script>
  <script type="module">
    import { CelineModule } from 'https://esm.sh/jsr/@celine/celine@4.1.0';
    import * as htl from 'https://esm.run/htl@0.3.1';
    import * as Plot from 'https://esm.run/@observablehq/plot@0.6.16';
    import * as Inputs from 'https://esm.run/@observablehq/inputs@0.12.0';
    import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7/+esm';
    import { marked } from 'https://esm.run/marked@12.0.0';
    window.htl = htl;
    window.Plot = Plot;
    window.Inputs = Inputs;
    window.d3 = d3;
    window.marked = marked;
    window.celine = CelineModule.usingNewObservableRuntimeAndModule(document);

    // Parse all markdown content
    document.querySelectorAll('[data-markdown]').forEach(el => {
      const md = el.getAttribute('data-markdown');
      if (md) {
        el.innerHTML = marked.parse(md);
      }
    });

    window._celineResolve();
  </script>
  <style>
    /* ========== Print Styles ========== */
    @media print {
      body { max-width: none; margin: 0; padding: 2cm; }
      .cell-block { page-break-inside: avoid; break-inside: avoid; }
      .cell-output { page-break-inside: avoid; break-inside: avoid; }
      .markdown-cell { page-break-inside: avoid; break-inside: avoid; }
      svg { page-break-inside: avoid; break-inside: avoid; }
    }

    /* ========== Base ========== */
    body {
      max-width: 65ch;
      margin: 3rem auto;
      padding: 0 1rem;
      font-family: system-ui, -apple-system, sans-serif;
      line-height: 1.75;
      color: #374151;
    }

    /* ========== Headings ========== */
    h1, h2, h3, h4, h5, h6 {
      color: #111827;
      font-weight: 600;
      line-height: 1.25;
      letter-spacing: -0.015em;
    }
    h1 {
      font-size: 2.25em;
      margin-top: 0;
      margin-bottom: 0.8888889em;
    }
    h2 {
      font-size: 1.5em;
      margin-top: 1.5em;
      margin-bottom: 0.75em;
      padding-bottom: 0.25em;
      border-bottom: 1px solid #e5e7eb;
    }
    h3 {
      font-size: 1.25em;
      margin-top: 1.4em;
      margin-bottom: 0.6em;
    }
    h4 {
      font-size: 1em;
      margin-top: 1.25em;
      margin-bottom: 0.5em;
    }
    h5, h6 {
      font-size: 0.875em;
      margin-top: 1.25em;
      margin-bottom: 0.4em;
    }
    h6 { color: #6b7280; }

    /* ========== Paragraphs ========== */
    p {
      margin-top: 1em;
      margin-bottom: 1em;
    }

    /* ========== Links ========== */
    a {
      color: #2563eb;
      text-decoration: underline;
      text-underline-offset: 2px;
      font-weight: 500;
    }
    a:hover { color: #1d4ed8; }

    /* ========== Bold/Strong ========== */
    strong, b {
      color: #111827;
      font-weight: 600;
    }

    /* ========== Italic ========== */
    em, i { font-style: italic; }

    /* ========== Inline Code ========== */
    code {
      color: #1f2937;
      background-color: #f3f4f6;
      padding: 0.2em 0.4em;
      border-radius: 0.25rem;
      font-size: 0.875em;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-weight: 500;
    }

    /* ========== Code Blocks ========== */
    pre {
      color: #e5e7eb;
      background-color: #1f2937;
      overflow-x: auto;
      font-size: 0.875em;
      line-height: 1.7142857;
      margin-top: 1.5em;
      margin-bottom: 1.5em;
      border-radius: 0.375rem;
      padding: 0.875em 1.125em;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    pre code {
      background-color: transparent;
      padding: 0;
      font-size: inherit;
      font-weight: normal;
      color: inherit;
      border-radius: 0;
    }

    /* ========== Blockquotes ========== */
    blockquote {
      font-style: italic;
      color: #6b7280;
      border-left: 4px solid #e5e7eb;
      margin-top: 1.25em;
      margin-bottom: 1.25em;
      padding-left: 1em;
    }
    blockquote p { margin: 0.5em 0; }
    blockquote p:first-child { margin-top: 0; }
    blockquote p:last-child { margin-bottom: 0; }

    /* ========== Horizontal Rule ========== */
    hr {
      border: none;
      border-top: 1px solid #e5e7eb;
      margin-top: 2.5em;
      margin-bottom: 2.5em;
    }

    /* ========== Lists ========== */
    ul, ol {
      margin-top: 1em;
      margin-bottom: 1em;
      padding-left: 1.625em;
    }
    ul { list-style-type: disc; }
    ol { list-style-type: decimal; }
    li {
      margin-top: 0.375em;
      margin-bottom: 0.375em;
    }
    ul ul, ul ol, ol ul, ol ol {
      margin-top: 0.5em;
      margin-bottom: 0.5em;
    }
    li::marker { color: #9ca3af; }
    ol > li::marker {
      color: #6b7280;
      font-weight: 500;
    }

    /* ========== Tables ========== */
    table {
      width: 100%;
      table-layout: auto;
      text-align: left;
      margin-top: 1.5em;
      margin-bottom: 1.5em;
      font-size: 0.875rem;
      line-height: 1.5;
      border-collapse: separate;
      border-spacing: 0;
      border: 1px solid #e5e7eb;
      border-radius: 0.5rem;
      overflow: hidden;
      background-color: white;
    }
    thead { background-color: #f3f4f6; }
    thead th {
      color: #6b7280;
      font-weight: 500;
      vertical-align: middle;
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid #e5e7eb;
    }
    tbody tr { transition: background-color 0.15s; }
    tbody tr:hover { background-color: rgba(0, 0, 0, 0.025); }
    tbody td {
      vertical-align: middle;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #e5e7eb;
    }
    tbody tr:last-child td { border-bottom: none; }
    tbody td:first-child { font-weight: 500; }

    /* ========== Images ========== */
    img {
      margin-top: 1.5em;
      margin-bottom: 1.5em;
      border-radius: 0.375rem;
      max-width: 100%;
    }
    svg { max-width: 100%; height: auto; }

    /* ========== Keyboard Input ========== */
    kbd {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.875em;
      padding: 0.125em 0.375em;
      border-radius: 0.25rem;
      border: 1px solid #d1d5db;
      background-color: #f9fafb;
      box-shadow: 0 1px 0 #d1d5db;
    }

    /* ========== Cell Blocks ========== */
    .cell-block { margin: 2rem 0; }

    /* ========== Cell Descriptions ========== */
    .cell-description {
      background: #f9fafb;
      border-left: 3px solid #6366f1;
      padding: 0.75rem 1rem;
      margin: 0 0 1rem 0;
      border-radius: 0 0.25rem 0.25rem 0;
    }
    .cell-description h2, .cell-description h3, .cell-description h4 {
      margin-top: 0;
      border-bottom: none;
      padding-bottom: 0;
      font-size: 1.1em;
    }
    .cell-description p { margin: 0.5em 0; }
    .cell-description p:first-child { margin-top: 0; }
    .cell-description p:last-child { margin-bottom: 0; }
    .cell-description code { background: #e5e7eb; }

    /* ========== Markdown Cells ========== */
    .markdown-cell { margin: 1.5rem 0; }
    .markdown-cell > *:first-child { margin-top: 0; }
    .markdown-cell > *:last-child { margin-bottom: 0; }

    /* ========== Python Placeholder ========== */
    .python-placeholder {
      background: #fef3c7;
      border: 1px solid #f59e0b;
      border-radius: 0.5rem;
      padding: 1rem;
      margin: 1rem 0;
      font-family: monospace;
      font-size: 0.875rem;
      color: #92400e;
    }
    ${hideCodeStyle}
  </style>
</head>
<body>
<h1>${escapeHtml(notebook.name)}</h1>
${cellsHtml}
</body>
</html>`;
}

/**
 * Generate a fully self-contained HTML page with all JS/CSS inlined.
 * The output works offline when opened in Chrome via file://.
 */
export function generateSelfContainedHtml(
  notebook: NotebookExport,
  options: {
    showCode?: boolean;
    inlineHead: string;
  }
): string {
  const { showCode = false, inlineHead } = options;

  const visibleCells = notebook.cells.filter(
    (c) => c.visibility !== "deactivated"
  );

  const cellsHtml = visibleCells
    .map((cell) => {
      if (cell.type === "markdown") {
        const escaped = escapeHtml(cell.content);
        return `<div class="cell-block markdown-cell" data-markdown="${escaped.replace(/"/g, '&quot;')}"></div>`;
      }
      if (cell.type === "python") {
        if (!showCode) {
          return `<div class="cell-block python-output" data-cell-id="${cell.id}"><!-- Python cell output would appear here --></div>`;
        }
        return `<pre class="cell-block python-placeholder">${escapeHtml(cell.content)}</pre>`;
      }

      const cellId = "cell_" + cell.id.replace(/-/g, "_");
      // Transform @variable references to window._notebook.variable (same as live app's wrapCellCode)
      let transformedContent = cell.content.replace(/@([a-zA-Z_][a-zA-Z0-9_]*)/g, 'window._notebook.$1');
      const escapedContent = transformedContent.replace(/<\/script>/gi, "<\\/script>");
      // Auto-return the last expression so multi-statement cells produce visible results
      const autoReturnedContent = autoReturnLastExpression(escapedContent);

      // Determine variable name for storing result (cell.name or slug of cell.id)
      const varName = cell.name || cell.id.replace(/[^a-zA-Z0-9]/g, '_');
      const storeResult = `window._notebook['${varName}'] = result;`;

      let html = `<div class="cell-block">`;
      if (cell.description && cell.showDescription !== false) {
        const escapedDesc = escapeHtml(cell.description);
        html += `<div class="cell-description" data-markdown="${escapedDesc.replace(/"/g, '&quot;')}"></div>\n`;
      }

      html += `<div id="output-${cell.id}" class="cell-output" data-cell-id="${cell.id}"></div>
<script type="module">
await window.celineReady;
// Chain cells sequentially so @variable references from earlier cells are available
window._prevCell = window._prevCell.then(async () => {
  const output = document.getElementById("output-${cell.id}");
  const inspector = new window._CelineInspector(output);
  try {
    const result = await (async () => {
${autoReturnedContent}
    })();
    if (result !== undefined) {
      // Store result in notebook namespace for @variable references
      ${storeResult}
      // Detect arrays of objects → interactive data table
      if (Array.isArray(result) && result.length > 0 && typeof result[0] === 'object' && result[0] !== null) {
        const uid = '${cellId}_tbl';
        window['_d_'+uid] = result;
        window['_c_'+uid] = Object.keys(result[0]);
        output.innerHTML = window._exportDataTableHtml('_d_'+uid, '_c_'+uid);
        if (window.Alpine) window.Alpine.initTree(output);
      }
      // Detect plain objects → interactive JSON viewer
      else if (result && typeof result === 'object' && !(result instanceof Element) && !(result instanceof Node) && !Array.isArray(result)) {
        const uid = '${cellId}_json';
        window['_j_'+uid] = result;
        output.innerHTML = window._exportJsonViewerHtml('_j_'+uid);
        if (window.Alpine) window.Alpine.initTree(output);
      }
      // Everything else (DOM elements, primitives, etc.) → standard inspector
      else {
        inspector.fulfilled(result, "${cellId}");
      }
    }
  } catch(e) {
    inspector.rejected(e, "${cellId}");
  }
});
</script>
</div>`;

      return html;
    })
    .join("\n\n");

  const hideCodeStyle = !showCode ? `
    .python-placeholder { display: none !important; }
  ` : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(notebook.name)}</title>
${inlineHead}
  <style>
    /* ========== Print Styles ========== */
    @media print {
      body { max-width: none; margin: 0; padding: 2cm; }
      .cell-block { page-break-inside: avoid; break-inside: avoid; }
      .cell-output { page-break-inside: avoid; break-inside: avoid; }
      .markdown-cell { page-break-inside: avoid; break-inside: avoid; }
      svg { page-break-inside: avoid; break-inside: avoid; }
    }

    /* ========== Base ========== */
    /* !important needed to override Tailwind Preflight reset (injected dynamically after these styles) */
    body {
      max-width: 65ch !important;
      margin: 3rem auto !important;
      padding: 0 1rem !important;
      font-family: system-ui, -apple-system, sans-serif !important;
      line-height: 1.75 !important;
      color: #374151 !important;
    }

    /* ========== Headings ========== */
    h1, h2, h3, h4, h5, h6 {
      color: #111827 !important;
      font-weight: 600 !important;
      line-height: 1.25 !important;
      letter-spacing: -0.015em;
    }
    h1 { font-size: 2.25em !important; margin-top: 0 !important; margin-bottom: 0.8888889em !important; }
    h2 { font-size: 1.5em !important; margin-top: 1.5em !important; margin-bottom: 0.75em !important; padding-bottom: 0.25em; border-bottom: 1px solid #e5e7eb; }
    h3 { font-size: 1.25em !important; margin-top: 1.4em !important; margin-bottom: 0.6em !important; }
    h4 { font-size: 1em !important; margin-top: 1.25em !important; margin-bottom: 0.5em !important; }
    h5, h6 { font-size: 0.875em !important; margin-top: 1.25em !important; margin-bottom: 0.4em !important; }
    h6 { color: #6b7280 !important; }
    p { margin-top: 1em !important; margin-bottom: 1em !important; }
    a { color: #2563eb; text-decoration: underline; text-underline-offset: 2px; font-weight: 500; }
    a:hover { color: #1d4ed8; }
    strong, b { color: #111827; font-weight: 600 !important; }
    em, i { font-style: italic; }
    code { color: #1f2937; background-color: #f3f4f6; padding: 0.2em 0.4em; border-radius: 0.25rem; font-size: 0.875em; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-weight: 500; }
    pre { color: #e5e7eb; background-color: #1f2937; overflow-x: auto; font-size: 0.875em !important; line-height: 1.7142857; margin-top: 1.5em !important; margin-bottom: 1.5em !important; border-radius: 0.375rem; padding: 0.875em 1.125em; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    pre code { background-color: transparent; padding: 0; font-size: inherit; font-weight: normal; color: inherit; border-radius: 0; }
    blockquote { font-style: italic; color: #6b7280; border-left: 4px solid #e5e7eb; margin-top: 1.25em !important; margin-bottom: 1.25em !important; padding-left: 1em; }
    blockquote p { margin: 0.5em 0 !important; }
    blockquote p:first-child { margin-top: 0 !important; }
    blockquote p:last-child { margin-bottom: 0 !important; }
    hr { border: none; border-top: 1px solid #e5e7eb; margin-top: 2.5em !important; margin-bottom: 2.5em !important; }
    ul, ol { margin-top: 1em !important; margin-bottom: 1em !important; padding-left: 1.625em !important; }
    ul { list-style-type: disc !important; }
    ol { list-style-type: decimal !important; }
    li { margin-top: 0.375em !important; margin-bottom: 0.375em !important; }
    ul ul, ul ol, ol ul, ol ol { margin-top: 0.5em; margin-bottom: 0.5em; }
    li::marker { color: #9ca3af; }
    ol > li::marker { color: #6b7280; font-weight: 500; }
    table { width: 100%; table-layout: auto; text-align: left; margin-top: 1.5em; margin-bottom: 1.5em; font-size: 0.875rem; line-height: 1.5; border-collapse: separate; border-spacing: 0; border: 1px solid #e5e7eb; border-radius: 0.5rem; overflow: hidden; background-color: white; }
    thead { background-color: #f3f4f6; }
    thead th { color: #6b7280; font-weight: 500; vertical-align: middle; padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid #e5e7eb; }
    tbody tr { transition: background-color 0.15s; }
    tbody tr:hover { background-color: rgba(0, 0, 0, 0.025); }
    tbody td { vertical-align: middle; padding: 0.75rem 1rem; border-bottom: 1px solid #e5e7eb; }
    tbody tr:last-child td { border-bottom: none; }
    tbody td:first-child { font-weight: 500; }
    img { margin-top: 1.5em; margin-bottom: 1.5em; border-radius: 0.375rem; max-width: 100%; }
    svg { max-width: 100%; height: auto; }
    kbd { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 0.875em; padding: 0.125em 0.375em; border-radius: 0.25rem; border: 1px solid #d1d5db; background-color: #f9fafb; box-shadow: 0 1px 0 #d1d5db; }
    .cell-block { margin: 2rem 0; }
    .cell-description { background: #f9fafb; border-left: 3px solid #6366f1; padding: 0.75rem 1rem; margin: 0 0 1rem 0; border-radius: 0 0.25rem 0.25rem 0; }
    .cell-description h2, .cell-description h3, .cell-description h4 { margin-top: 0; border-bottom: none; padding-bottom: 0; font-size: 1.1em; }
    .cell-description p { margin: 0.5em 0; }
    .cell-description p:first-child { margin-top: 0; }
    .cell-description p:last-child { margin-bottom: 0; }
    .cell-description code { background: #e5e7eb; }
    .markdown-cell { margin: 1.5rem 0; }
    .markdown-cell > *:first-child { margin-top: 0; }
    .markdown-cell > *:last-child { margin-bottom: 0; }
    .python-placeholder { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 0.5rem; padding: 1rem; margin: 1rem 0; font-family: monospace; font-size: 0.875rem; color: #92400e; }
    /* Xit-style checkbox items */
    .xit-item { list-style: none; margin-left: -1.625em; padding-left: 0; }
    .xit-checkbox { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-weight: 600; margin-right: 0.5em; display: inline; }
    .xit-text { display: inline; }
    .xit-open .xit-checkbox, .xit-checkbox:not([class*="xit-checkbox-"]) { color: #6b7280; }
    .xit-checkbox-active { color: #06b6d4 !important; }
    .xit-text-active { color: #1f2937; }
    .xit-checkbox-question { color: #eab308 !important; }
    .xit-text-question { color: #1f2937; }
    .xit-checkbox-obsolete { color: #9ca3af !important; }
    .xit-text-obsolete { color: #9ca3af !important; text-decoration: line-through; }
    .xit-checkbox-done { color: #9ca3af !important; }
    .xit-text-done { color: #9ca3af !important; text-decoration: line-through; }
    .table-wrapper { overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 1.5em 0; border: 1px solid #e5e7eb; border-radius: 0.5rem; }
    ${hideCodeStyle}
  </style>
</head>
<body>
<h1>${escapeHtml(notebook.name)}</h1>
${notebook.globalVariables && Object.keys(notebook.globalVariables).length > 0 ? `<script>
// Pre-loaded global variables (cross-notebook references)
Object.assign(window._notebook, ${JSON.stringify(notebook.globalVariables)});
</script>` : ''}
${cellsHtml}
</body>
</html>`;
}

/**
 * Generate HTML for page PDF export
 */
function generatePageHtml(
  pageContent: string,
  _pageName: string,
  options: { showCode?: boolean; prefetchedData?: Record<string, unknown> } = {}
): string {
  const { showCode = false, prefetchedData = {} } = options;

  // For pages that are already full HTML documents, inject scripts directly
  const isFullHtml = pageContent.includes('<html') || pageContent.includes('<!DOCTYPE');

  if (isFullHtml) {
    let html = pageContent;

    // Inject fetch override right after the opening <script> tag (before celineReady setup)
    // This ensures fetch is overridden before any module scripts run
    const hasPrefetchData = Object.keys(prefetchedData).length > 0;
    if (hasPrefetchData) {
      const fetchOverride = `<script>
    // Pre-fetched data from server (embedded at export time)
    window.__prefetchedData = ${JSON.stringify(prefetchedData)};
    const originalFetch = window.fetch;
    window.fetch = async (url, options) => {
      if (typeof url === 'string' && url.startsWith('/')) {
        if (window.__prefetchedData[url] !== undefined) {
          const data = window.__prefetchedData[url];
          if (typeof data === 'string') {
            return new Response(data, { status: 200, headers: { 'Content-Type': 'text/plain' } });
          }
          return new Response(JSON.stringify(data), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
      }
      return originalFetch(url, options);
    };
  </script>\n`;

      // Inject right after <head> or after first <meta charset>
      const headMatch = html.match(/<head[^>]*>/i);
      if (headMatch) {
        const insertPos = headMatch.index! + headMatch[0].length;
        html = html.slice(0, insertPos) + '\n  ' + fetchOverride + html.slice(insertPos);
      }
    }

    // Inject prose styles with !important to override Tailwind Preflight (dynamically generated)
    const extraStyles = `<style>
    /* Override Tailwind Preflight heading resets - !important needed because Tailwind CDN injects styles at runtime */
    h1, h2, h3, h4, h5, h6 { color: #111827 !important; font-weight: 600 !important; line-height: 1.25 !important; letter-spacing: -0.015em !important; }
    h1 { font-size: 2.25em !important; margin-top: 0 !important; margin-bottom: 0.889em !important; }
    h2 { font-size: 1.5em !important; margin-top: 1.5em !important; margin-bottom: 0.75em !important; padding-bottom: 0.25em !important; border-bottom: 1px solid #e5e7eb !important; }
    h3 { font-size: 1.25em !important; margin-top: 1.4em !important; margin-bottom: 0.6em !important; }
    h4 { font-size: 1em !important; margin-top: 1.25em !important; margin-bottom: 0.5em !important; }
    h5, h6 { font-size: 0.875em !important; margin-top: 1.25em !important; margin-bottom: 0.4em !important; }
    h6 { color: #6b7280 !important; }
    p { margin-top: 1em !important; margin-bottom: 1em !important; }
    a { color: #2563eb !important; text-decoration: underline !important; text-underline-offset: 2px !important; }
    a:hover { color: #1d4ed8 !important; }
    strong, b { color: #111827 !important; font-weight: 600 !important; }
    ul, ol { margin-top: 1em !important; margin-bottom: 1em !important; padding-left: 1.625em !important; }
    ul { list-style-type: disc !important; }
    ol { list-style-type: decimal !important; }
    li { margin-top: 0.375em !important; margin-bottom: 0.375em !important; }
    li::marker { color: #9ca3af !important; }
    code { color: #1f2937 !important; background-color: #f3f4f6 !important; padding: 0.2em 0.4em !important; border-radius: 0.25rem !important; font-size: 0.875em !important; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important; }
    pre { color: #e5e7eb !important; background-color: #1f2937 !important; overflow-x: auto !important; font-size: 0.875em !important; line-height: 1.714 !important; margin-top: 1.5em !important; margin-bottom: 1.5em !important; border-radius: 0.375rem !important; padding: 0.875em 1.125em !important; }
    pre code { background-color: transparent !important; padding: 0 !important; font-size: inherit !important; color: inherit !important; }
    blockquote { font-style: italic !important; color: #6b7280 !important; border-left: 4px solid #e5e7eb !important; margin: 1.25em 0 !important; padding-left: 1em !important; }
    hr { border: none !important; border-top: 1px solid #e5e7eb !important; margin: 2.5em 0 !important; }
    table { width: 100% !important; border-collapse: separate !important; border-spacing: 0 !important; border: 1px solid #e5e7eb !important; border-radius: 0.5rem !important; overflow: hidden !important; }
    thead { background-color: #f3f4f6 !important; }
    thead th { color: #6b7280 !important; font-weight: 500 !important; padding: 0.75rem 1rem !important; text-align: left !important; border-bottom: 1px solid #e5e7eb !important; }
    tbody td { padding: 0.75rem 1rem !important; border-bottom: 1px solid #e5e7eb !important; }
    tbody tr:last-child td { border-bottom: none !important; }
    img { max-width: 100% !important; border-radius: 0.375rem !important; }
    svg { max-width: 100% !important; height: auto !important; }
    @media print {
      body { max-width: none !important; margin: 0 !important; padding: 2cm !important; }
      svg { page-break-inside: avoid !important; break-inside: avoid !important; }
    }
    ${!showCode ? `
    code-cell pre,
    code-cell .code-editor,
    .code-block,
    .echo,
    pre[class*="language-"] { display: none !important; }
    ` : ""}
  </style>`;

    // Insert before </head>
    html = html.replace('</head>', extraStyles + '\n</head>');

    return html;
  }

  // Fallback for non-HTML page content (plain HTML fragments)
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Export</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
${pageContent}
</body>
</html>`;
}

/**
 * Generate a Lite Runner HTML export — fully interactive, with editors and run buttons.
 * Uses Observable Runtime for reactive cell execution (same engine as the live app).
 */
export function generateLiteRunnerHtml(
  notebook: NotebookExport,
  options: {
    inlineHead: string;
    runtimeScript: string;
  }
): string {
  const { inlineHead, runtimeScript } = options;

  const visibleCells = notebook.cells.filter(
    (c) => c.visibility !== "deactivated"
  );

  const cellsHtml = visibleCells
    .map((cell) => {
      if (cell.type === "markdown") {
        const escaped = escapeHtml(cell.content);
        return `<div class="lite-cell markdown-cell" data-cell-id="${cell.id}" data-cell-type="markdown">
  <div data-markdown="${escaped.replace(/"/g, '&quot;')}"></div>
</div>`;
      }

      const cellName = cell.name || cell.id.replace(/[^a-zA-Z0-9]/g, '_');
      const typeBadge = cell.type === 'python'
        ? '<span class="cell-type-badge python">Python</span>'
        : '<span class="cell-type-badge">JS</span>';

      let html = `<div class="lite-cell" data-cell-id="${cell.id}" data-cell-type="${cell.type || 'code'}" data-cell-name="${escapeHtml(cellName)}">`;

      // Description
      if (cell.description && cell.showDescription !== false) {
        const escapedDesc = escapeHtml(cell.description);
        html += `\n  <div class="cell-description" data-markdown="${escapedDesc.replace(/"/g, '&quot;')}"></div>`;
      }

      // Header with name, type badge, controls
      html += `\n  <div class="cell-header">
    <div class="cell-header-left">
      ${cell.name ? `<span class="cell-name">@${escapeHtml(cell.name)}</span>` : ''}
      ${typeBadge}
    </div>
    <div class="cell-controls">
      <button class="cell-action-btn copy-code-btn" title="Copy code">Copy</button>
      <button class="cell-action-btn toggle-editor-btn">Hide Code</button>
      <button class="cell-action-btn run-cell-btn" title="Run (Shift+Enter)">&#9654; Run</button>
      <span class="cell-status"></span>
    </div>
  </div>`;

      // Editor container (CodeMirror will mount here)
      html += `\n  <div class="cell-editor"></div>`;

      // Output container with hover actions
      html += `\n  <div class="cell-output-wrap">
    <div class="cell-output-actions" data-cell-id="${cell.id}"></div>
    <div class="cell-output" id="output-${cell.id}"></div>
  </div>`;

      html += `\n</div>`;
      return html;
    })
    .join("\n\n");

  // Embed notebook data as JSON for the runtime to consume
  const notebookJson = JSON.stringify({
    name: notebook.name,
    globalVariables: notebook.globalVariables || {},
    cells: visibleCells.map(c => ({
      id: c.id,
      type: c.type,
      name: c.name,
      content: c.content,
      order: c.order,
      visibility: c.visibility,
    })),
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(notebook.name)}</title>
${inlineHead}
  <style>
    @media print {
      body { max-width: none; margin: 0; padding: 2cm; }
      .lite-cell { page-break-inside: avoid; break-inside: avoid; }
      #lite-toolbar { display: none; }
      .cell-header { display: none; }
      .cell-editor { display: none; }
    }
    body {
      max-width: 65ch !important;
      margin: 3rem auto !important;
      padding: 0 1rem !important;
      font-family: system-ui, -apple-system, sans-serif !important;
      line-height: 1.75 !important;
      color: #374151 !important;
    }
    h1, h2, h3, h4, h5, h6 { color: #111827 !important; font-weight: 600 !important; line-height: 1.25 !important; }
    h1 { font-size: 2.25em !important; margin-top: 0 !important; margin-bottom: 0.889em !important; }
    h2 { font-size: 1.5em !important; margin-top: 1.5em !important; margin-bottom: 0.75em !important; padding-bottom: 0.25em; border-bottom: 1px solid #e5e7eb; }
    h3 { font-size: 1.25em !important; margin-top: 1.4em !important; margin-bottom: 0.6em !important; }
    p { margin-top: 1em !important; margin-bottom: 1em !important; }
    a { color: #2563eb; text-decoration: underline; }
    strong, b { color: #111827; font-weight: 600 !important; }
    code { color: #1f2937; background-color: #f3f4f6; padding: 0.2em 0.4em; border-radius: 0.25rem; font-size: 0.875em; font-family: ui-monospace, monospace; }
    pre code { background: transparent; padding: 0; }
    ul, ol { margin-top: 1em !important; margin-bottom: 1em !important; padding-left: 1.625em !important; }
    ul { list-style-type: disc !important; }
    ol { list-style-type: decimal !important; }
    li { margin-top: 0.375em !important; margin-bottom: 0.375em !important; }
    svg { max-width: 100%; height: auto; }
    .cell-description { background: #f9fafb; border-left: 3px solid #6366f1; padding: 0.75rem 1rem; margin: 0; border-radius: 0; }
    .cell-description h2, .cell-description h3 { margin-top: 0; border-bottom: none; padding-bottom: 0; font-size: 1.1em; }
    .cell-description p { margin: 0.5em 0; }
    .cell-description p:first-child { margin-top: 0; }
    .cell-description p:last-child { margin-bottom: 0; }
    .markdown-cell { margin: 1.5rem 0; }
    .markdown-cell > div > *:first-child { margin-top: 0; }
    .markdown-cell > div > *:last-child { margin-bottom: 0; }
    .callout { border-left: 4px solid #d1d5db; border-radius: 0.375rem; padding: 0.75rem 1rem; margin: 1rem 0; font-size: 0.9375rem; }
    .callout .callout-title { font-weight: 600; margin-bottom: 0.25rem; text-transform: capitalize; }
    .callout-note { background: #eff6ff; border-color: #3b82f6; color: #1e3a5f; }
    .callout-note .callout-title { color: #2563eb; }
    .callout-tip { background: #f0fdf4; border-color: #22c55e; color: #14532d; }
    .callout-tip .callout-title { color: #16a34a; }
    .callout-info { background: #eff6ff; border-color: #06b6d4; color: #164e63; }
    .callout-info .callout-title { color: #0891b2; }
    .callout-important { background: #faf5ff; border-color: #a855f7; color: #3b0764; }
    .callout-important .callout-title { color: #9333ea; }
    .callout-warning { background: #fffbeb; border-color: #f59e0b; color: #78350f; }
    .callout-warning .callout-title { color: #d97706; }
    .callout-caution { background: #fef2f2; border-color: #ef4444; color: #7f1d1d; }
    .callout-caution .callout-title { color: #dc2626; }
  </style>
</head>
<body>
<h1>${escapeHtml(notebook.name)}</h1>
<div id="lite-toolbar">
  <button id="run-all-btn" class="toolbar-btn">&#9654; Run All</button>
  <div class="toolbar-separator"></div>
  <button id="hide-all-btn" class="toolbar-btn">&#8863; Hide All Code</button>
  <span id="pyodide-status"></span>
</div>
${cellsHtml}
<script id="notebook-data" type="application/json">${notebookJson}</script>
${runtimeScript}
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

/**
 * Recursively scan a directory for .notebook.json files
 */
async function scanNotebooks(dir: string): Promise<string[]> {
  const results: string[] = [];
  try {
    for await (const entry of Deno.readDir(dir)) {
      const entryPath = join(dir, entry.name);
      if (entry.isDirectory && !entry.name.startsWith("_") && !entry.name.startsWith(".")) {
        const nested = await scanNotebooks(entryPath);
        results.push(...nested);
      } else if (entry.isFile && entry.name.endsWith(".notebook.json")) {
        results.push(entryPath);
      }
    }
  } catch {
    // Directory doesn't exist or isn't readable
  }
  results.sort();
  return results;
}

/**
 * Pre-fetch data from disk instead of a running server.
 * Maps /data/filename.json → reads from dataDir/filename.json
 */
export async function prefetchDataFromDisk(urls: string[], dataDir: string): Promise<Record<string, unknown>> {
  const data: Record<string, unknown> = {};
  for (const url of urls) {
    // Only handle /data/* URLs
    const match = url.match(/^\/data\/(.+)$/);
    if (!match) continue;

    const filename = match[1];
    // Security: no path traversal
    if (filename.includes("..") || filename.includes("/")) continue;

    const filePath = join(dataDir, filename);
    try {
      const content = await Deno.readTextFile(filePath);
      if (filename.endsWith(".json")) {
        data[url] = JSON.parse(content);
      } else {
        data[url] = content;
      }
    } catch {
      // File not found, skip
    }
  }
  return data;
}

/**
 * Generate a simple index.html nav page linking to all exported notebooks
 */
function generateIndexHtml(notebooks: Array<{ name: string; file: string }>): string {
  const links = notebooks
    .map(nb => `      <li><a href="${nb.file}">${escapeHtml(nb.name)}</a></li>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Notebooks</title>
  <style>
    body { max-width: 65ch; margin: 3rem auto; padding: 0 1rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1f2937; }
    h1 { font-size: 1.5em; color: #111827; margin-bottom: 1.5rem; }
    ul { list-style: none; padding: 0; }
    li { margin: 0.5rem 0; }
    a { color: #2563eb; text-decoration: none; font-size: 1.1em; }
    a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <h1>Notebooks</h1>
  <ul>
${links}
  </ul>
</body>
</html>`;
}

// Only run CLI when executed directly (not when imported as a library)
if (import.meta.main) {
  main();
}
