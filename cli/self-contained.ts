/**
 * Self-contained HTML export utilities.
 * Fetches and inlines all JS/CSS dependencies so exported notebooks
 * work offline when opened in Chrome via file://.
 */

import { join } from "@std/path";
import { bundle } from "jsr:@deno/emit@0.46.0";

// ── Dependency Configuration ────────────────────────────────────────────

/** Libraries that have UMD/global builds (set window.* automatically) */
const UMD_DEPS: Record<string, { url: string; global: string }> = {
  d3: {
    url: "https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js",
    global: "d3",
  },
  marked: {
    url: "https://cdn.jsdelivr.net/npm/marked@12.0.0/marked.min.js",
    global: "marked",
  },
  dompurify: {
    url: "https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.min.js",
    global: "DOMPurify",
  },
  tailwindcss: {
    url: "https://cdn.tailwindcss.com",
    global: "tailwind",
  },
  iconify: {
    url: "https://code.iconify.design/3/3.1.1/iconify.min.js",
    global: "Iconify",
  },
  alpineCollapse: {
    url: "https://cdn.jsdelivr.net/npm/@alpinejs/collapse@3.x.x/dist/cdn.min.js",
    global: "AlpineCollapse",
  },
  alpinejs: {
    url: "https://cdn.jsdelivr.net/npm/alpinejs@3/dist/cdn.min.js",
    global: "Alpine",
  },
};

/** CSS to inline */
const CSS_DEPS: Record<string, string> = {
  inspectorCss: "https://unpkg.com/@observablehq/inspector@5.0.1/src/style.css",
  cellCss: "https://esm.sh/jsr/@celine/celine@4.1.0/cell.css",
};

/** ESM libraries to bundle via deno_emit (produces self-contained code) */
const ESM_BUNDLE_ENTRY = `
  export { CelineModule } from 'https://esm.sh/jsr/@celine/celine@4.1.0';
  export * as htl from 'https://esm.run/htl@0.3.1';
  export * as Plot from 'https://esm.run/@observablehq/plot@0.6.16';
  export * as Inputs from 'https://esm.run/@observablehq/inputs@0.12.0';
`;

// ── Types ───────────────────────────────────────────────────────────────

export interface InlinedDeps {
  /** UMD script contents keyed by name */
  umdScripts: Record<string, string>;
  /** CSS contents keyed by name */
  styles: Record<string, string>;
  /** Single bundled ESM containing CelineModule, htl, Plot, Inputs */
  esmBundle: string;
  /** Optional: bundled CodeMirror 6 for lite-runner mode */
  codeMirrorBundle?: string;
}

// ── Cache ───────────────────────────────────────────────────────────────

const CACHE_DIR = ".cache/self-contained";

async function ensureCacheDir(rootDir: string): Promise<string> {
  const dir = join(rootDir, CACHE_DIR);
  await Deno.mkdir(dir, { recursive: true });
  return dir;
}

function cacheKey(url: string): string {
  // Simple hash from URL
  let hash = 0;
  for (let i = 0; i < url.length; i++) {
    hash = ((hash << 5) - hash + url.charCodeAt(i)) | 0;
  }
  return Math.abs(hash).toString(36);
}

async function fetchWithCache(
  url: string,
  cacheDir: string
): Promise<string> {
  const key = cacheKey(url);
  const cachePath = join(cacheDir, key);

  try {
    return await Deno.readTextFile(cachePath);
  } catch {
    // Not cached, fetch
  }

  console.log(`  Fetching: ${url}`);
  const resp = await fetch(url);
  if (!resp.ok) {
    throw new Error(`Failed to fetch ${url}: ${resp.status}`);
  }
  const content = await resp.text();
  await Deno.writeTextFile(cachePath, content);
  return content;
}

// ── Public API ──────────────────────────────────────────────────────────

/**
 * Fetch all dependencies needed for self-contained export.
 * Results are cached to disk for fast subsequent exports.
 */
export async function fetchAllDependencies(
  rootDir: string = Deno.cwd(),
  _options: { liteRunner?: boolean; fullBundle?: boolean } = {}
): Promise<InlinedDeps> {
  const cacheDir = await ensureCacheDir(rootDir);

  // Fetch UMD scripts, CSS, and ESM bundle in parallel
  const [umdScripts, styles, esmBundle] = await Promise.all([
    fetchUmdDeps(cacheDir),
    fetchCssDeps(cacheDir),
    bundleEsmDeps(cacheDir),
  ]);

  // Optionally bundle CodeMirror for fully-offline interactive exports
  let codeMirrorBundle: string | undefined;
  if (_options.fullBundle) {
    codeMirrorBundle = await bundleCodeMirrorDeps(cacheDir);
  }

  return { umdScripts, styles, esmBundle, codeMirrorBundle };
}

async function fetchUmdDeps(
  cacheDir: string
): Promise<Record<string, string>> {
  const results: Record<string, string> = {};
  await Promise.all(
    Object.entries(UMD_DEPS).map(async ([name, { url }]) => {
      results[name] = await fetchWithCache(url, cacheDir);
    })
  );
  return results;
}

async function fetchCssDeps(
  cacheDir: string
): Promise<Record<string, string>> {
  const results: Record<string, string> = {};
  await Promise.all(
    Object.entries(CSS_DEPS).map(async ([name, url]) => {
      let css = await fetchWithCache(url, cacheDir);
      // Strip @import statements (we inline those separately)
      css = css.replace(/@import\s+url\([^)]+\)\s*;?/g, "/* [inlined separately] */");
      // Strip font-face references to external files (won't work offline)
      css = css.replace(/@font-face\s*\{[^}]*url\(['"]\.\//g, (match) => {
        return match; // Keep font-face but they'll gracefully degrade
      });
      results[name] = css;
    })
  );
  return results;
}

async function bundleEsmDeps(cacheDir: string): Promise<string> {
  const cacheFile = join(cacheDir, "esm-bundle.js");

  try {
    return await Deno.readTextFile(cacheFile);
  } catch {
    // Not cached, bundle
  }

  console.log("  Bundling ESM dependencies (CelineModule, Plot, htl, Inputs)...");
  const result = await bundle(
    new URL(`data:text/javascript,${encodeURIComponent(ESM_BUNDLE_ENTRY)}`)
  );
  await Deno.writeTextFile(cacheFile, result.code);
  return result.code;
}

async function bundleCodeMirrorDeps(cacheDir: string): Promise<string> {
  const cacheFile = join(cacheDir, "codemirror-bundle.js");

  try {
    return await Deno.readTextFile(cacheFile);
  } catch {
    // Not cached, bundle
  }

  const { CODEMIRROR_BUNDLE_ENTRY } = await import("./lite-runner-runtime.ts");
  console.log("  Bundling CodeMirror 6 (editors, JS + Python language support)...");
  const result = await bundle(
    new URL(`data:text/javascript,${encodeURIComponent(CODEMIRROR_BUNDLE_ENTRY)}`)
  );
  await Deno.writeTextFile(cacheFile, result.code);
  return result.code;
}

/**
 * Generate the inline <script> and <style> blocks for the HTML <head>.
 * This replaces all CDN references with inlined code.
 */
export function generateInlineHead(
  deps: InlinedDeps,
  options: {
    prefetchedData?: Record<string, unknown>;
  } = {}
): string {
  const { prefetchedData = {} } = options;

  // 1. Inlined CSS
  const cssBlocks = Object.values(deps.styles)
    .map((css) => `<style>\n${css}\n</style>`)
    .join("\n");

  // 2. Prefetched data + fetch override
  const prefetchScript = `<script>
    window.celineReady = new Promise(resolve => {
      window._celineResolve = resolve;
    });

    // Notebook variable namespace — cells store results here, @variable refs resolve from here
    window._notebook = {};

    // Sequential cell execution chain — module scripts run async, so we chain them
    window._prevCell = Promise.resolve();

    // Pre-fetched data (embedded at export time)
    window.__prefetchedData = ${JSON.stringify(prefetchedData)};

    // Override fetch for relative URLs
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
  </script>`;

  // 3. Interactive component factories + CSS (must be before Alpine.js)
  const componentScript = `<style>
    /* Data Table Styles */
    .data-table-output { font-size: 0.875rem; }
    .data-table-output .table-toolbar { display: flex; align-items: center; justify-content: space-between; padding: 0.5rem 0; gap: 0.5rem; }
    .data-table-output .search-input { height: 28px; padding: 0.25rem 0.5rem; font-size: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.25rem; outline: none; width: 200px; }
    .data-table-output .search-input:focus { border-color: #3b82f6; box-shadow: 0 0 0 1px #3b82f6; }
    .data-table-output .table-container { border: 1px solid #e5e7eb; border-radius: 0.5rem; overflow: hidden; }
    .data-table-output .table-scroll { max-height: 400px; overflow: auto; }
    .data-table-output table { width: 100%; border-collapse: collapse; font-size: 0.8125rem; margin: 0 !important; }
    .data-table-output thead { position: sticky; top: 0; z-index: 10; background: #f9fafb; }
    .data-table-output th { padding: 0.5rem 0.75rem; text-align: left; font-weight: 500; color: #6b7280; border-bottom: 1px solid #e5e7eb; cursor: pointer; white-space: nowrap; user-select: none; }
    .data-table-output th:hover { background: #f3f4f6; }
    .data-table-output th .sort-icon { margin-left: 0.25rem; opacity: 0.5; }
    .data-table-output th.sorted .sort-icon { opacity: 1; color: #2563eb; }
    .data-table-output td { padding: 0.5rem 0.75rem; border-bottom: 1px solid #f3f4f6; max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .data-table-output td:hover { white-space: normal; word-break: break-word; }
    .data-table-output tr:hover td { background: #fafafa; }
    .data-table-output .pagination { display: flex; align-items: center; justify-content: space-between; padding: 0.5rem 0.75rem; border-top: 1px solid #e5e7eb; background: #f9fafb; font-size: 0.75rem; color: #6b7280; }
    .data-table-output .pagination button { padding: 0.25rem 0.5rem; border: 1px solid #d1d5db; border-radius: 0.25rem; background: white; font-size: 0.75rem; cursor: pointer; }
    .data-table-output .pagination button:hover:not(:disabled) { background: #f3f4f6; }
    .data-table-output .pagination button:disabled { opacity: 0.5; cursor: not-allowed; }
    .data-table-output .view-toggle { display: flex; border: 1px solid #e5e7eb; border-radius: 0.25rem; overflow: hidden; }
    .data-table-output .view-toggle button { padding: 0.25rem 0.5rem; border: none; background: white; cursor: pointer; color: #6b7280; display: flex; align-items: center; justify-content: center; }
    .data-table-output .view-toggle button svg { display: block; }
    .data-table-output .view-toggle button:hover { background: #f3f4f6; }
    .data-table-output .view-toggle button.active { background: #dbeafe; color: #2563eb; }
    /* JSON Viewer Styles */
    .json-viewer-output { font-size: 0.875rem; }
    .json-viewer-output .json-toolbar { display: flex; align-items: center; justify-content: space-between; padding: 0.5rem 0; }
    .json-viewer-output .json-container { border: 1px solid #e5e7eb; border-radius: 0.5rem; overflow: hidden; background: #f9fafb; }
    .json-viewer-output .json-pre { margin: 0 !important; padding: 0.75rem !important; font-family: ui-monospace, monospace !important; font-size: 0.8125rem !important; line-height: 1.5 !important; color: #1f2937 !important; background: #f9fafb !important; overflow: auto; max-height: 400px; }
    .json-viewer-output .copy-btn { padding: 0.25rem 0.5rem; border: 1px solid #d1d5db; border-radius: 0.25rem; background: white; font-size: 0.75rem; cursor: pointer; display: inline-flex; align-items: center; gap: 0.25rem; white-space: nowrap; flex-direction: row; }
    .json-viewer-output .copy-btn:hover { background: #f3f4f6; }
    .json-viewer-output .copy-btn svg { display: inline-block; vertical-align: middle; }
    /* JSON syntax coloring — matches Monaco json-light theme */
    .json-key { color: #a31515; }
    .json-string { color: #0451a5; }
    .json-number { color: #098658; }
    .json-boolean { color: #0000ff; }
    .json-null { color: #0000ff; }
    .json-bracket { color: #1f2937; }
    .json-collapsed { color: #9ca3af; font-style: italic; cursor: pointer; }
    .json-collapsed:hover { color: #6b7280; }
    /* Callout / admonition styles (GitHub-style > [!NOTE] etc.) */
    .callout { border-left: 4px solid #d1d5db; border-radius: 0.375rem; padding: 0.75rem 1rem; margin: 1rem 0; font-size: 0.9375rem; }
    .callout .callout-title { font-weight: 600; margin-bottom: 0.25rem; text-transform: capitalize; }
    .callout p:last-child { margin-bottom: 0; }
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
    /* Observable output pre blocks */
    .observablehq pre, .cell-output pre { color: #1f2937; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 0.375rem; padding: 0.75rem; font-family: ui-monospace, monospace; font-size: 0.8125rem; line-height: 1.5; overflow: auto; }
  </style>
  <script>
    /* Interactive component factories for self-contained exports */

    // Data table component (search, sort, pagination, table/JSON toggle)
    window._dataTableComponent = function(dataVar, colsVar) {
      return {
        data: window[dataVar],
        columns: window[colsVar],
        viewMode: 'table',
        searchQuery: '',
        sortColumn: null,
        sortDirection: 'asc',
        currentPage: 0,
        pageSize: 25,
        getFilteredData() {
          var result = this.data;
          if (this.searchQuery.trim()) {
            var q = this.searchQuery.toLowerCase();
            result = result.filter(function(row) {
              return Object.values(row).some(function(v) { return String(v).toLowerCase().includes(q); });
            });
          }
          if (this.sortColumn) {
            var col = this.sortColumn;
            var dir = this.sortDirection;
            result = result.slice().sort(function(a, b) {
              var va = a[col], vb = b[col];
              if (va < vb) return dir === 'asc' ? -1 : 1;
              if (va > vb) return dir === 'asc' ? 1 : -1;
              return 0;
            });
          }
          return result;
        },
        getPaginatedData() {
          var start = this.currentPage * this.pageSize;
          return this.getFilteredData().slice(start, start + this.pageSize);
        },
        getTotalPages() {
          return Math.ceil(this.getFilteredData().length / this.pageSize);
        },
        toggleSort(col) {
          if (this.sortColumn === col) {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
          } else {
            this.sortColumn = col;
            this.sortDirection = 'asc';
          }
        },
        formatCell(v) {
          if (v === null || v === undefined) return '';
          if (typeof v === 'object') return JSON.stringify(v);
          return String(v);
        },
        escapeHtml(str) {
          var div = document.createElement('div');
          div.textContent = str;
          return div.innerHTML;
        },
        renderRows() {
          var self = this;
          return this.getPaginatedData().map(function(row) {
            return '<tr>' + self.columns.map(function(col) {
              return '<td>' + self.escapeHtml(self.formatCell(row[col])) + '</td>';
            }).join('') + '</tr>';
          }).join('');
        },
        getJsonHtml() {
          return this._syntaxHighlight(JSON.stringify(this.data, null, 2));
        },
        _syntaxHighlight(json) {
          return json.replace(/("(\\\\u[a-fA-F0-9]{4}|\\\\[^u]|[^\\\\"])*"(\\s*:)?|\\b(true|false|null)\\b|-?\\d+(?:\\.\\d*)?(?:[eE][+\\-]?\\d+)?)/g, function(match) {
            var cls = 'json-number';
            if (/^"/.test(match)) {
              if (/:$/.test(match)) { cls = 'json-key'; match = match.replace(/:$/, ''); return '<span class="' + cls + '">' + match + '</span>:'; }
              else { cls = 'json-string'; }
            } else if (/true|false/.test(match)) { cls = 'json-boolean'; }
            else if (/null/.test(match)) { cls = 'json-null'; }
            return '<span class="' + cls + '">' + match + '</span>';
          });
        },
        copyJson() {
          navigator.clipboard.writeText(JSON.stringify(this.data, null, 2));
        }
      };
    };

    // JSON viewer component (syntax highlighting, copy button)
    window._jsonViewerComponent = function(dataVar) {
      return {
        data: window[dataVar],
        copied: false,
        getJsonHtml() {
          return this._syntaxHighlight(JSON.stringify(this.data, null, 2));
        },
        _syntaxHighlight(json) {
          return json.replace(/("(\\\\u[a-fA-F0-9]{4}|\\\\[^u]|[^\\\\"])*"(\\s*:)?|\\b(true|false|null)\\b|-?\\d+(?:\\.\\d*)?(?:[eE][+\\-]?\\d+)?)/g, function(match) {
            var cls = 'json-number';
            if (/^"/.test(match)) {
              if (/:$/.test(match)) { cls = 'json-key'; match = match.replace(/:$/, ''); return '<span class="' + cls + '">' + match + '</span>:'; }
              else { cls = 'json-string'; }
            } else if (/true|false/.test(match)) { cls = 'json-boolean'; }
            else if (/null/.test(match)) { cls = 'json-null'; }
            return '<span class="' + cls + '">' + match + '</span>';
          });
        },
        copyJson() {
          var self = this;
          navigator.clipboard.writeText(JSON.stringify(this.data, null, 2));
          this.copied = true;
          setTimeout(function() { self.copied = false; }, 2000);
        }
      };
    };

    // HTML template generators for notebook cell exports (called at runtime)
    window._exportDataTableHtml = function(dataVar, colsVar) {
      return '<div class="data-table-output" x-data="_dataTableComponent(\\''+dataVar+'\\',\\''+colsVar+'\\')">' +
        '<div class="table-toolbar">' +
          '<div style="display:flex;align-items:center;gap:0.5rem;">' +
            '<input type="text" class="search-input" placeholder="Search..." x-model="searchQuery" @input="currentPage=0">' +
            '<span style="font-size:0.75rem;color:#6b7280;" x-text="getFilteredData().length+\\' rows\\'"></span>' +
          '</div>' +
          '<div class="view-toggle">' +
            '<button :class="{active:viewMode===\\'table\\'}" @click="viewMode=\\'table\\'" title="Table view"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/></svg></button>' +
            '<button :class="{active:viewMode===\\'json\\'}" @click="viewMode=\\'json\\'" title="JSON view"><span style="font-size:12px;font-weight:600;">{ }</span></button>' +
          '</div>' +
        '</div>' +
        '<template x-if="viewMode===\\'table\\'">' +
          '<div class="table-container"><div class="table-scroll"><table>' +
            '<thead><tr><template x-for="col in columns" :key="col"><th @click="toggleSort(col)" :class="{sorted:sortColumn===col}"><span x-text="col"></span><span class="sort-icon" x-show="sortColumn===col"><span x-show="sortDirection===\\'asc\\'" style="font-size:10px;">&#9650;</span><span x-show="sortDirection===\\'desc\\'" style="font-size:10px;">&#9660;</span></span></th></template></tr></thead>' +
            '<tbody x-html="renderRows()"></tbody>' +
          '</table></div>' +
          '<div class="pagination" x-show="getTotalPages()>1"><span x-text="\\'Page \\'+(currentPage+1)+\\' of \\'+getTotalPages()"></span><div style="display:flex;gap:0.25rem;"><button @click="currentPage=Math.max(0,currentPage-1)" :disabled="currentPage===0">Prev</button><button @click="currentPage=Math.min(getTotalPages()-1,currentPage+1)" :disabled="currentPage>=getTotalPages()-1">Next</button></div></div>' +
          '</div>' +
        '</template>' +
        '<template x-if="viewMode===\\'json\\'">' +
          '<div class="json-viewer-output"><div class="json-toolbar"><span style="font-size:0.75rem;color:#6b7280;">JSON Object</span><button class="copy-btn" @click="copyJson()"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy</button></div><div class="json-container"><pre class="json-pre" x-html="getJsonHtml()"></pre></div></div>' +
        '</template>' +
      '</div>';
    };

    window._exportJsonViewerHtml = function(dataVar) {
      return '<div class="json-viewer-output" x-data="_jsonViewerComponent(\\''+dataVar+'\\')">' +
        '<div class="json-toolbar"><span style="font-size:0.75rem;color:#6b7280;">JSON Object</span>' +
          '<button class="copy-btn" @click="copyJson()"><span x-show="!copied"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy</span><span x-show="copied" style="color:#059669;">&#10003; Copied</span></button>' +
        '</div>' +
        '<div class="json-container"><pre class="json-pre" x-html="getJsonHtml()"></pre></div>' +
      '</div>';
    };
  </script>`;

  // 4. UMD scripts (D3, marked, Tailwind, Alpine.js, etc.)
  //    Tailwind CDN includes Preflight (CSS reset) which strips heading styles.
  //    We configure it to disable Preflight so page/notebook template styles aren't overridden.
  const umdBlocks = Object.entries(deps.umdScripts)
    .map(([name, code]) => {
      let block = `<script>/* ${name} (UMD) */\n${code}\n</script>`;
      // Insert Tailwind config BEFORE the Tailwind script to disable Preflight
      if (name === "tailwindcss") {
        block = `<script>tailwind = { config: { corePlugins: { preflight: false } } };</script>\n` + block;
      }
      return block;
    })
    .join("\n");

  // 4. ESM bundle (CelineModule, Plot, htl, Inputs) — loaded via blob URL
  //    The bundle uses `export { CelineModule, Plot, htl, Inputs }` so we
  //    need to import it as a module and assign globals.
  const esmLoaderScript = `<script type="module">
    // Load bundled ESM dependencies via blob URL (works offline in Chrome)
    const code = ${JSON.stringify(deps.esmBundle)};
    const blob = new Blob([code], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const mod = await import(url);
    URL.revokeObjectURL(url);

    // Assign globals
    window.htl = mod.htl;
    window.Plot = mod.Plot;
    window.Inputs = mod.Inputs;
    window.CelineModule = mod.CelineModule;

    // Initialize Eclair runtime
    window.celine = mod.CelineModule.usingNewObservableRuntimeAndModule(document);

    // Expose the Inspector class for direct rendering (bypasses runtime scheduling)
    // The Observable runtime uses requestAnimationFrame which doesn't fire in
    // background tabs and can cause issues in static exports.
    window._CelineInspector = mod.CelineModule._Inspector || (function() {
      // Extract Inspector from the bundle by creating a temporary observer
      const tmpDiv = document.createElement('div');
      tmpDiv.id = '__celine_tmp_inspector__';
      document.body.appendChild(tmpDiv);
      const inspector = window.celine.observer('__celine_tmp_inspector__');
      document.body.removeChild(tmpDiv);
      const prev = document.querySelector('.observablehq:last-of-type');
      if (prev && !prev.id) prev.remove();
      return inspector.constructor;
    })();

    // Parse markdown cells
    document.querySelectorAll('[data-markdown]').forEach(el => {
      const md = el.getAttribute('data-markdown');
      if (md) {
        let html = window.marked.parse(md);
        if (window.DOMPurify) {
          html = window.DOMPurify.sanitize(html, { ADD_TAGS: ['iframe'], ADD_ATTR: ['target', 'allow', 'allowfullscreen'] });
        }
        // Post-process: convert GitHub-style callouts > [!NOTE], > [!TIP], etc.
        html = html.replace(/<blockquote>\\s*<p>\\s*\\[!(NOTE|TIP|INFO|IMPORTANT|WARNING|WARN|CAUTION)\\]\\s*(?:<br\\s*\\/?>)?\\s*([\\s\\S]*?)<\\/p>\\s*<\\/blockquote>/gi,
          function(m, type, body) {
            type = type.toUpperCase();
            if (type === 'WARN') type = 'WARNING';
            var title = type.charAt(0) + type.slice(1).toLowerCase();
            var icons = { NOTE: '\\u{1F4DD}', TIP: '\\u{1F4A1}', INFO: '\\u{2139}\\uFE0F', IMPORTANT: '\\u{2757}', WARNING: '\\u{26A0}\\uFE0F', CAUTION: '\\u{1F6D1}' };
            return '<div class="callout callout-' + type.toLowerCase() + '"><p class="callout-title">' + (icons[type] || '') + ' ' + title + '</p><p>' + body.trim() + '</p></div>';
          }
        );
        el.innerHTML = html;
      }
    });

    // Signal ready
    window._celineResolve();
  </script>`;

  return [cssBlocks, prefetchScript, componentScript, umdBlocks, esmLoaderScript].join("\n");
}

/**
 * Generate the inline <head> for Lite Runner (interactive) exports.
 * Extends the standard inline head with CodeMirror editor support.
 */
export function generateLiteRunnerHead(
  deps: InlinedDeps,
  options: {
    prefetchedData?: Record<string, unknown>;
    liteRunnerCSS: string;
  }
): string {
  const { prefetchedData = {}, liteRunnerCSS } = options;

  // Get the standard head (CSS, prefetch, components, UMD, ESM)
  const standardHead = generateInlineHead(deps, { prefetchedData });

  // CodeMirror 6 — use bundled version if available, otherwise load from CDN
  let codeMirrorLoader: string;
  if (deps.codeMirrorBundle) {
    codeMirrorLoader = `<script type="module">
    try {
      const code = ${JSON.stringify(deps.codeMirrorBundle)};
      const blob = new Blob([code], { type: 'text/javascript' });
      const url = URL.createObjectURL(blob);
      const mod = await import(url);
      URL.revokeObjectURL(url);
      window._CodeMirror = { EditorView: mod.EditorView, EditorState: mod.EditorState, basicSetup: mod.basicSetup, javascript: mod.javascript, python: mod.python };
    } catch (e) {
      console.warn('[LiteRunner] Bundled CodeMirror failed to load, using textarea fallback:', e);
    }
  </script>`;
  } else {
    codeMirrorLoader = `<script type="module">
    try {
      const [
        { EditorView, basicSetup },
        { EditorState },
        { javascript },
        { python },
      ] = await Promise.all([
        import('https://esm.sh/@codemirror/basic-setup@0.20.0'),
        import('https://esm.sh/@codemirror/state@0.20.0'),
        import('https://esm.sh/@codemirror/lang-javascript@0.20.0'),
        import('https://esm.sh/@codemirror/lang-python@0.20.0'),
      ]);
      window._CodeMirror = { EditorView, EditorState, basicSetup, javascript, python };
    } catch (e) {
      console.warn('[LiteRunner] CodeMirror failed to load from CDN, using textarea fallback:', e);
      window._cdnLoadFailed = true;
    }
  </script>`;
  }

  // Lite Runner CSS
  const liteRunnerStyle = `<style>\n${liteRunnerCSS}\n</style>`;

  return [standardHead, liteRunnerStyle, codeMirrorLoader].join("\n");
}

/**
 * Clear the self-contained dependency cache.
 */
export async function clearCache(rootDir: string = Deno.cwd()): Promise<void> {
  try {
    await Deno.remove(join(rootDir, CACHE_DIR), { recursive: true });
  } catch {
    // Already clean
  }
}
