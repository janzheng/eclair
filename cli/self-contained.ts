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
  rootDir: string = Deno.cwd()
): Promise<InlinedDeps> {
  const cacheDir = await ensureCacheDir(rootDir);

  // Fetch UMD scripts and CSS in parallel
  const [umdScripts, styles, esmBundle] = await Promise.all([
    fetchUmdDeps(cacheDir),
    fetchCssDeps(cacheDir),
    bundleEsmDeps(cacheDir),
  ]);

  return { umdScripts, styles, esmBundle };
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

  // 3. UMD scripts (D3, marked — set window globals automatically)
  const umdBlocks = Object.entries(deps.umdScripts)
    .map(([name, code]) => `<script>/* ${name} (UMD) */\n${code}\n</script>`)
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

    // Initialize Celine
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
        el.innerHTML = window.marked.parse(md);
      }
    });

    // Signal ready
    window._celineResolve();
  </script>`;

  return [cssBlocks, prefetchScript, umdBlocks, esmLoaderScript].join("\n");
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
