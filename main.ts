/**
 * Eclair — interactive notebook server for data visualization.
 *
 * Run as a CLI server or import `createApp` for programmatic embedding.
 *
 * @example CLI usage
 * ```sh
 * deno run -A jsr:@yawnxyz/eclair --root ./my-project
 * ```
 *
 * @example Programmatic usage
 * ```ts
 * import { createApp } from "@yawnxyz/eclair";
 * const { app, port } = await createApp({ root: "./my-project" });
 * Deno.serve({ port }, app.fetch);
 * ```
 *
 * @module
 */
import { Hono } from "hono";
import { parseArgs } from "@std/cli/parse-args";
import { resolve, join } from "@std/path";
import {
  createProvider,
  parseTemplateResponse,
  VISUALIZATION_SYSTEM_PROMPT,
  type ChatMessage,
} from "./src/inference.ts";
import { FetchCache } from "./src/cache/mod.ts";
import { TaskQueue } from "./src/queue/mod.ts";
import { loadConfig, type EclairConfig } from "./src/config.ts";

export type { EclairConfig };

/**
 * Create an Eclair Hono app instance.
 * Use this for programmatic embedding; CLI users get this automatically via `import.meta.main`.
 */
export async function createApp(options?: { root?: string; port?: number }): Promise<{
  app: Hono;
  eclairRoot: string;
  contentRoot: string;
  projectConfig: EclairConfig | undefined;
  port: number;
}> {

const ALLOWED_DATA_EXTENSIONS = ["json", "jsonl", "csv", "tsv", "txt", "md"];
const ALLOWED_EXPORT_EXTENSIONS = ["json", "jsonl", "csv", "tsv", "txt", "md"];

function validateDataFilename(filename: string): string | null {
  const ext = filename.split(".").pop()?.toLowerCase() || "";
  if (!ALLOWED_DATA_EXTENSIONS.includes(ext) || filename.includes("..") || filename.includes("/") || filename.includes("\\")) {
    return "Invalid filename or extension. Allowed: " + ALLOWED_DATA_EXTENSIONS.join(", ");
  }
  return null;
}

async function prefetchDataFiles(contentRoot: string): Promise<Record<string, unknown>> {
  const prefetchedData: Record<string, unknown> = {};
  const dataDir = join(contentRoot, "data");
  try {
    for await (const entry of Deno.readDir(dataDir)) {
      if (!entry.isFile) continue;
      const ext = entry.name.split(".").pop()?.toLowerCase();
      if (!ext || !ALLOWED_EXPORT_EXTENSIONS.includes(ext)) continue;
      try {
        const content = await Deno.readTextFile(join(dataDir, entry.name));
        const key = `/data/${entry.name}`;
        prefetchedData[key] = ext === "json" ? JSON.parse(content) : content;
      } catch { /* skip unreadable files */ }
    }
    console.log(`[Export] Pre-fetched ${Object.keys(prefetchedData).length} data file(s) from ${dataDir}`);
  } catch {
    console.log("[Export] No data/ directory found, skipping prefetch");
  }
  return prefetchedData;
}

const eclairRoot = new URL(".", import.meta.url).pathname;
const contentRoot = options?.root
  ? resolve(Deno.cwd(), options.root) + "/"
  : eclairRoot;

// Load optional project config (eclair.config.ts in content root)
const projectConfig = await loadConfig(contentRoot);
if (projectConfig) {
  console.log(`[Config] Project: ${projectConfig.project}`);
}

const app = new Hono();

// Initialize cache and queue systems
const fetchCache = new FetchCache({
  maxSize: 50 * 1024 * 1024, // 50MB
  maxEntries: 1000,
  defaultTtl: 5 * 60 * 1000, // 5 minutes
});

const taskQueue = new TaskQueue({
  globalConcurrency: 5,
  perDomainConcurrency: 2,
  inferenceConcurrency: 2,
  maxConcurrentTasks: 10,
});

console.log("[Cache] Initialized with 50MB max size");
console.log("[Queue] Initialized with concurrency limits");
if (options?.root) {
  console.log(`[Root] Serving content from: ${contentRoot}`);
}

// Pre-load frontend HTML at startup.
// Uses URL-based fetch so it works both locally (file://) and from JSR (https://).
const indexHtmlUrl = new URL("frontend/index.html", import.meta.url);
let indexHtmlContent = "";
try {
  const resp = await fetch(indexHtmlUrl);
  if (resp.ok) {
    indexHtmlContent = await resp.text();
  } else {
    console.warn(`[Frontend] Could not load frontend/index.html (${resp.status})`);
  }
} catch (error) {
  console.warn("[Frontend] Could not load frontend/index.html:", error);
}

// API: Fetch proxy - allows browser to fetch any URL without CORS issues
// Now with caching and in-flight deduplication
app.post("/api/fetch", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { url, options, binary, skipCache, forceRefresh } = body;

  if (!url) {
    return c.json({ error: "URL required" }, 400);
  }

  try {
    const result = await fetchCache.fetch(url, options, {
      binary,
      skipCache,
      forceRefresh,
    });

    console.log(
      "[Fetch Proxy]",
      options?.method || "GET",
      url,
      result.fromCache ? "(cached)" : "(fetched)"
    );

    return c.json({
      success: true,
      data: result.data,
      contentType: result.contentType,
      fromCache: result.fromCache,
    });
  } catch (error) {
    console.error("[Fetch Proxy] Error:", error);
    const status = typeof (error as { status?: number }).status === "number"
      ? (error as { status: number }).status
      : 500;
    return c.json({ error: (error as Error).message }, status);
  }
});

// API: Cache management endpoints
// API: Project config (from eclair.config.ts in content root)
app.get("/api/config", (c) => {
  return c.json(projectConfig ?? null);
});

app.get("/api/cache/stats", (c) => {
  return c.json(fetchCache.stats());
});

app.post("/api/cache/clear", async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const { pattern } = body;

  if (pattern) {
    const cleared = fetchCache.invalidate(pattern);
    console.log(`[Cache] Invalidated ${cleared} entries matching: ${pattern}`);
    return c.json({ success: true, cleared, pattern });
  }

  const cleared = fetchCache.clear();
  console.log(`[Cache] Cleared all ${cleared} entries`);
  return c.json({ success: true, cleared });
});

// API: Queue management endpoints
app.get("/api/queue/stats", (c) => {
  return c.json(taskQueue.stats());
});

// API: Execute server-side code in isolated Deno subprocess (kept for Python/advanced use)
app.post("/api/execute", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { code, context } = body;

  if (!code) {
    return c.json({ error: "Code required" }, 400);
  }

  try {
    // Wrap code to return JSON result
    const wrappedCode = `
const context = ${JSON.stringify(context || {})};
const __result = await (async () => {
${code}
})();
console.log(JSON.stringify({ success: true, result: __result }));
`;

    // Execute in isolated Deno subprocess with only network access
    const command = new Deno.Command("deno", {
      args: [
        "eval",
        "--allow-net",  // Allow fetch/network
        "--no-prompt",  // Don't prompt for permissions
        wrappedCode,
      ],
      stdout: "piped",
      stderr: "piped",
    });

    const process = command.spawn();

    // Set timeout (5 minutes for slow science APIs) with guaranteed resolution
    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      try { process.kill(); } catch {}
    }, 300000);

    const result = await Promise.race([
      process.output(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Process timed out")), 305000)
      ),
    ]);
    clearTimeout(timeoutId);

    if (timedOut) {
      return c.json({ error: "Execution timed out (5 minutes)" }, 408);
    }

    const { code: exitCode, stdout, stderr } = result;

    const output = new TextDecoder().decode(stdout);
    const errors = new TextDecoder().decode(stderr);

    if (exitCode !== 0) {
      return c.json({
        error: errors || "Execution failed",
        exitCode
      }, 400);
    }

    // Parse the JSON output
    try {
      const lines = output.trim().split('\n');
      const lastLine = lines[lines.length - 1];
      const result = JSON.parse(lastLine);
      return c.json(result);
    } catch {
      // Return raw output if not JSON
      return c.json({ success: true, result: output, raw: true });
    }
  } catch (error) {
    console.error("Execute error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// API: Execute Python code via UV
app.post("/api/python", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { code, packages, context } = body;

  if (!code) {
    return c.json({ error: "Code required" }, 400);
  }

  try {
    // Create a temporary Python script
    const tempDir = await Deno.makeTempDir();
    const scriptPath = `${tempDir}/script.py`;

    // Wrap code to output JSON result
    const wrappedCode = `
import json
import sys

# Inject context as globals
context = ${JSON.stringify(context || {})}

# User code
${code}

# If there's a result variable, output it
if 'result' in dir():
    print("__RESULT_START__")
    print(json.dumps(result, default=str))
    print("__RESULT_END__")
`;

    await Deno.writeTextFile(scriptPath, wrappedCode);

    // Install packages if specified
    if (packages && packages.length > 0) {
      // Validate package names to prevent flag injection
      const validPkgName = /^[a-zA-Z0-9_\-.\[\]>=<!, ]+$/;
      const sanitized = packages.filter((p: string) =>
        typeof p === 'string' && validPkgName.test(p) && !p.startsWith('-')
      );
      if (sanitized.length === 0) {
        return c.json({ error: "No valid package names provided" }, 400);
      }
      console.log("[Python] Installing packages:", sanitized);
      const uvAdd = new Deno.Command("uv", {
        args: ["pip", "install", "--quiet", ...sanitized],
        stdout: "piped",
        stderr: "piped",
      });
      const addResult = await uvAdd.output();
      if (addResult.code !== 0) {
        const stderr = new TextDecoder().decode(addResult.stderr);
        console.warn("[Python] Package install warning:", stderr);
      }
    }

    // Run Python via UV
    const command = new Deno.Command("uv", {
      args: ["run", "python", scriptPath],
      stdout: "piped",
      stderr: "piped",
      cwd: tempDir,
    });

    const process = command.spawn();

    // Set timeout (5 minutes) with guaranteed resolution
    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      try { process.kill(); } catch {}
    }, 300000);

    const pyResult = await Promise.race([
      process.output(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Process timed out")), 305000)
      ),
    ]);
    clearTimeout(timeoutId);

    if (timedOut) {
      try { await Deno.remove(tempDir, { recursive: true }); } catch {}
      return c.json({ error: "Python execution timed out (5 minutes)" }, 408);
    }

    const { code: exitCode, stdout, stderr } = pyResult;

    // Cleanup temp files
    try {
      await Deno.remove(tempDir, { recursive: true });
    } catch {}

    const output = new TextDecoder().decode(stdout);
    const errors = new TextDecoder().decode(stderr);

    if (exitCode !== 0) {
      return c.json({
        error: errors || "Python execution failed",
        exitCode,
        output
      }, 400);
    }

    // Extract result from output
    const resultMatch = output.match(/__RESULT_START__\n([\s\S]*?)\n__RESULT_END__/);
    if (resultMatch) {
      try {
        const result = JSON.parse(resultMatch[1]);
        return c.json({ success: true, result });
      } catch {
        return c.json({ success: true, result: resultMatch[1], raw: true });
      }
    }

    // Return raw output if no result marker
    return c.json({ success: true, result: output || "No output", raw: true, stderr: errors });
  } catch (error) {
    console.error("Python execute error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// API: Chat endpoint for AI cell generation
app.post("/api/chat", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { message, history, cells, variables, providerSettings, dataFiles, pageContent } = body;

  if (!message) {
    return c.json({ error: "Message required" }, 400);
  }

  try {
    const provider = createProvider(providerSettings);

    // Build context from existing cells
    let cellContext = "";
    if (cells && cells.length > 0) {
      cellContext = "\n\nExisting notebook cells:\n" + cells
        .filter((cell: { type: string }) => cell.type === "code")
        .map((cell: { id: string; content: string }, i: number) => `Cell ${i + 1} (${cell.id}):\n${cell.content}`)
        .join("\n\n");
    }

    // Add computed variable values
    let variableContext = "";
    if (variables && Object.keys(variables).length > 0) {
      variableContext = "\n\nComputed @variables (current values):\n" +
        Object.entries(variables)
          .map(([name, value]) => `@${name}: ${JSON.stringify(value)}`)
          .join("\n");
    }

    // Add available data files
    let dataContext = "";
    if (dataFiles && Array.isArray(dataFiles) && dataFiles.length > 0) {
      dataContext = "\n\nAvailable data files (fetch via /data/filename, or reference as @variable_name):\n" +
        dataFiles.map((f: { name: string; size: number; ext: string } | string) => {
          if (typeof f === 'string') return `- /data/${f}`;
          const slug = f.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9]/g, '_');
          const kb = (f.size / 1024).toFixed(1);
          return `- /data/${f.name} (${kb} KB, @${slug})`;
        }).join("\n");
    }

    // Add page content for page-type items
    let pageContext = "";
    if (pageContent) {
      pageContext = "\n\nCurrent page HTML content:\n" + (
        pageContent.length > 5000 ? pageContent.slice(0, 5000) + "\n...(truncated)" : pageContent
      );
    }

    // Build messages with conversation history
    const messages: ChatMessage[] = [
      { role: "system", content: VISUALIZATION_SYSTEM_PROMPT + cellContext + variableContext + dataContext + pageContext },
    ];

    // Include prior conversation history
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        if (msg.role === "user" || msg.role === "assistant") {
          messages.push({ role: msg.role, content: msg.content });
        }
      }
    }

    messages.push({ role: "user", content: message });

    const response = await provider.chat(messages);
    const { template, templateName } = parseTemplateResponse(response.content);

    return c.json({
      content: response.content,
      template,
      templateName,
      model: response.model,
    });
  } catch (error) {
    console.error("Chat error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// Types for notebook scanning
interface NotebookCell {
  id: string;
  type: 'markdown' | 'code' | 'python';
  content: string;
  order: number;
  description?: string;
  showDescription?: boolean;
}

interface NotebookFile {
  name: string;
  order?: number;
  autoRun?: boolean;
  cells: NotebookCell[];
}

interface FolderMeta {
  name: string;
  icon?: string;
  order?: number;
}

interface NotebookTree {
  folders: Array<{ id: number; name: string; parentId: number | null; order: number }>;
  items: Array<{ id: number; name: string; folderId: number | null; order: number; type?: 'notebook' | 'page' | 'document' | 'slides'; source?: 'filesystem' }>;
  notebooks: Record<number, { cells: NotebookCell[]; metadata: { createdAt: string; autoRun?: boolean } }>;
  pages: Record<number, { html: string; metadata: { createdAt: string } }>;
  documents: Record<number, { content: string; metadata: { createdAt: string } }>;
  slides: Record<number, { html: string; metadata: { createdAt: string } }>;
  nextItemId: number;
  nextFolderId: number;
}

// Scan notebooks directory and return tree structure
async function scanNotebooksDir(basePath: string): Promise<NotebookTree> {
  let itemId = 1;
  let folderId = 1;
  const result: NotebookTree = {
    folders: [],
    items: [],
    notebooks: {},
    pages: {},
    documents: {},
    slides: {},
    nextItemId: 1,
    nextFolderId: 1
  };

  async function scanDir(dirPath: string, parentFolderId: number | null, depth: number = 0): Promise<void> {
    // Read folder metadata if exists
    let folderMeta: FolderMeta | null = null;
    try {
      const metaPath = `${dirPath}/_folder.json`;
      const metaContent = await Deno.readTextFile(metaPath);
      folderMeta = JSON.parse(metaContent);
    } catch {
      // No metadata file, derive from folder name
    }

    // List directory entries
    const entries: Deno.DirEntry[] = [];
    try {
      for await (const entry of Deno.readDir(dirPath)) {
        entries.push(entry);
      }
    } catch (error) {
      console.error(`Failed to read directory ${dirPath}:`, error);
      return;
    }

    // Sort entries by name for consistent ordering
    entries.sort((a, b) => a.name.localeCompare(b.name));

    // Two-pass scan: notebooks first (they have explicit order), then pages/slides/docs
    // This prevents interleaving when items share the same order numbers
    let notebookOrder = 0;

    // Pass 1: Directories and notebooks
    for (const entry of entries) {
      const entryPath = `${dirPath}/${entry.name}`;

      if (entry.isDirectory && !entry.name.startsWith('_') && !entry.name.startsWith('.')) {
        // Create folder entry
        const currentFolderId = folderId++;

        // Try to read subfolder metadata
        let subFolderMeta: FolderMeta | null = null;
        try {
          const subMetaPath = `${entryPath}/_folder.json`;
          const subMetaContent = await Deno.readTextFile(subMetaPath);
          subFolderMeta = JSON.parse(subMetaContent);
        } catch {
          // No metadata, derive from folder name
        }

        const folderName = subFolderMeta?.name || entry.name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

        result.folders.push({
          id: currentFolderId,
          name: subFolderMeta?.icon ? `${subFolderMeta.icon} ${folderName}` : folderName,
          parentId: parentFolderId,
          order: subFolderMeta?.order ?? notebookOrder++
        });

        // Recurse into subdirectory
        await scanDir(entryPath, currentFolderId, depth + 1);

      } else if (entry.isFile && entry.name.endsWith('.notebook.json')) {
        // Parse notebook file
        try {
          const content = await Deno.readTextFile(entryPath);
          const notebook: NotebookFile = JSON.parse(content);
          const currentItemId = itemId++;

          result.items.push({
            id: currentItemId,
            name: notebook.name,
            folderId: parentFolderId,
            order: notebook.order ?? notebookOrder++,
            type: 'notebook',
            source: 'filesystem'
          });

          result.notebooks[currentItemId] = {
            cells: notebook.cells,
            metadata: {
              createdAt: new Date().toISOString(),
              autoRun: notebook.autoRun ?? true
            }
          };
        } catch (error) {
          console.error(`Failed to parse notebook ${entryPath}:`, error);
        }
      }
    }

    // Pass 2: Pages, documents, slides (ordered after notebooks, grouped by filename)
    let contentOrder = 1000; // Start after notebooks so they sort separately

    for (const entry of entries) {
      const entryPath = `${dirPath}/${entry.name}`;

      if (entry.isFile && entry.name.endsWith('.page.html')) {
        // Parse page file
        try {
          const html = await Deno.readTextFile(entryPath);
          const currentItemId = itemId++;

          // Derive name from filename: pulsar-signals.page.html → Pulsar Signals
          const baseName = entry.name.replace('.page.html', '');
          const displayName = baseName.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

          result.items.push({
            id: currentItemId,
            name: `📄 ${displayName}`,
            folderId: parentFolderId,
            order: contentOrder++,
            type: 'page',
            source: 'filesystem'
          });

          result.pages[currentItemId] = {
            html,
            metadata: {
              createdAt: new Date().toISOString()
            }
          };
        } catch (error) {
          console.error(`Failed to read page ${entryPath}:`, error);
        }

      } else if (entry.isFile && entry.name.endsWith('.doc.md')) {
        // Parse document file (Markdown)
        try {
          const content = await Deno.readTextFile(entryPath);
          const currentItemId = itemId++;

          const baseName = entry.name.replace('.doc.md', '');
          const displayName = baseName.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

          result.items.push({
            id: currentItemId,
            name: `📝 ${displayName}`,
            folderId: parentFolderId,
            order: contentOrder++,
            type: 'document',
            source: 'filesystem'
          });

          result.documents[currentItemId] = {
            content,
            metadata: {
              createdAt: new Date().toISOString()
            }
          };
        } catch (error) {
          console.error(`Failed to read document ${entryPath}:`, error);
        }

      } else if (entry.isFile && entry.name.endsWith('.slides.html')) {
        // Parse slides file
        try {
          const html = await Deno.readTextFile(entryPath);
          const currentItemId = itemId++;

          const baseName = entry.name.replace('.slides.html', '');
          const displayName = baseName.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

          result.items.push({
            id: currentItemId,
            name: `📊 ${displayName}`,
            folderId: parentFolderId,
            order: contentOrder++,
            type: 'slides',
            source: 'filesystem'
          });

          result.slides[currentItemId] = {
            html,
            metadata: {
              createdAt: new Date().toISOString()
            }
          };
        } catch (error) {
          console.error(`Failed to read slides ${entryPath}:`, error);
        }
      }
    }
  }

  await scanDir(basePath, null);

  result.nextItemId = itemId;
  result.nextFolderId = folderId;

  return result;
}

// API: List notebooks from filesystem
app.get("/api/notebooks", async (c) => {
  try {
    const notebooksDir = join(contentRoot, "notebooks");

    // Check if notebooks directory exists
    try {
      await Deno.stat(notebooksDir);
    } catch {
      // Directory doesn't exist, return empty tree
      return c.json({
        folders: [],
        items: [],
        notebooks: {},
        pages: {},
        documents: {},
        slides: {},
        nextItemId: 1,
        nextFolderId: 1
      });
    }

    const tree = await scanNotebooksDir(notebooksDir);
    console.log(`[Notebooks API] Loaded ${tree.items.length} items from filesystem`);
    return c.json(tree);
  } catch (error) {
    console.error("Notebooks API error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// Types for examples
interface ExampleFile {
  id: string;
  name: string;
  icon: string;
  description: string;
  type: string;
  category?: string;
  order?: number;
  code: string;
}

// Scan examples directory and return list
async function scanExamplesDir(basePath: string): Promise<ExampleFile[]> {
  const examples: ExampleFile[] = [];

  try {
    for await (const entry of Deno.readDir(basePath)) {
      if (entry.isFile && entry.name.endsWith('.example.json')) {
        try {
          const content = await Deno.readTextFile(`${basePath}/${entry.name}`);
          const example: ExampleFile = JSON.parse(content);
          examples.push(example);
        } catch (error) {
          console.error(`Failed to parse example ${entry.name}:`, error);
        }
      }
    }
  } catch (error) {
    console.error(`Failed to read examples directory:`, error);
  }

  // Sort by order, then by name
  examples.sort((a, b) => {
    if ((a.order ?? 999) !== (b.order ?? 999)) {
      return (a.order ?? 999) - (b.order ?? 999);
    }
    return a.name.localeCompare(b.name);
  });

  return examples;
}

// API: List examples from filesystem
app.get("/api/examples", async (c) => {
  try {
    const examplesDir = join(eclairRoot, "examples");

    // Check if examples directory exists
    try {
      await Deno.stat(examplesDir);
    } catch {
      // Directory doesn't exist, return empty array
      return c.json([]);
    }

    const examples = await scanExamplesDir(examplesDir);
    console.log(`[Examples API] Loaded ${examples.length} examples from filesystem`);
    return c.json(examples);
  } catch (error) {
    console.error("Examples API error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// ========== Export API Endpoints ==========

// Export cell as image
app.post("/api/export/cell-image", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { notebook, cellId, format = "png", width = 800 } = body;

  if (!notebook || !cellId) {
    return c.json({ error: "Notebook and cellId required" }, 400);
  }

  try {
    // Dynamic import to avoid loading heavy dependencies unless needed
    const { exportCellAsImage } = await import("./src/export/mod.ts");

    const result = await exportCellAsImage(notebook, cellId, {
      format,
      width,
      includeTitle: true,
      includeCaption: true,
    });

    // Return as base64
    const base64 = btoa(String.fromCharCode(...result.data));
    return c.json({
      success: true,
      data: base64,
      mimeType: result.mimeType,
      filename: result.filename,
    });
  } catch (error) {
    console.error("Export cell image error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// Export notebook as PDF
app.post("/api/export/pdf", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { notebook, options = {} } = body;

  if (!notebook) {
    return c.json({ error: "Notebook required" }, 400);
  }

  try {
    const { capturePageAsPdf, closeBrowser } = await import("./src/export/mod.ts");

    // Generate page HTML
    const pageHtml = generateNotebookPageHtml(notebook);

    const pdf = await capturePageAsPdf(pageHtml, options);
    await closeBrowser();

    // Return as base64
    const base64 = btoa(String.fromCharCode(...pdf));
    return c.json({
      success: true,
      data: base64,
      mimeType: "application/pdf",
      filename: `${notebook.name || "notebook"}.pdf`,
    });
  } catch (error) {
    console.error("Export PDF error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// Helper function to generate page HTML for PDF export
function generateNotebookPageHtml(notebook: { name: string; cells: Array<{ id: string; type: string; content: string; description?: string; showDescription?: boolean; visibility?: string }> }): string {
  const visibleCells = notebook.cells.filter(c => c.visibility !== "deactivated");

  const cellsHtml = visibleCells.map(cell => {
    if (cell.type === "markdown") {
      const escaped = escapeHtml(cell.content);
      return `<div class="markdown-content" data-markdown="${escaped.replace(/"/g, "&quot;")}"></div>`;
    }
    if (cell.type === "python") {
      return `<pre class="python-placeholder">${escapeHtml(cell.content)}</pre>`;
    }

    const cellId = "cell_" + cell.id.replace(/-/g, "_");
    const escapedContent = cell.content.replace(/<\/script>/gi, "<\\/script>");

    let html = "";
    if (cell.description && cell.showDescription !== false) {
      const escapedDesc = escapeHtml(cell.description);
      html += `<div class="cell-description markdown-content" data-markdown="${escapedDesc.replace(/"/g, "&quot;")}"></div>\n`;
    }

    html += `<div id="${cellId}" class="cell-output" data-cell-id="${cell.id}"></div>
<script type="module">
await window.celineReady;
celine.cell("${cellId}", async () => {
${escapedContent}
});
</script>`;

    return html;
  }).join("\n\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(notebook.name)}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.min.js"></script>
  <link rel="stylesheet" href="https://esm.sh/jsr/@celine/celine@4.1.0/cell.css" />
  <script>
    window.celineReady = new Promise(resolve => {
      window._celineResolve = resolve;
    });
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
    window.celine = CelineModule.usingNewObservableRuntimeAndModule(document);
    document.querySelectorAll('[data-markdown]').forEach(el => {
      const md = el.getAttribute('data-markdown');
      if (!md) return;
      let html = marked.parse(md);
      if (typeof DOMPurify !== 'undefined') {
        html = DOMPurify.sanitize(html, { ADD_TAGS: ['iframe'], ADD_ATTR: ['target', 'allow', 'allowfullscreen'] });
      }
      el.innerHTML = html;
    });
    window._celineResolve();
  </script>
  <style>
    @media print { body { max-width: none; margin: 0; padding: 2cm; } }
    body { max-width: 65ch; margin: 3rem auto; padding: 0 1rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1f2937; }
    h1, h2, h3 { color: #111827; font-weight: 600; line-height: 1.25; }
    h1 { font-size: 2.25em; margin-top: 0; margin-bottom: 0.889em; }
    svg { max-width: 100%; height: auto; }
    .cell-description { background: #f9fafb; border-left: 3px solid #d1d5db; padding: 0.75rem 1rem; margin: 1rem 0; border-radius: 0.25rem; }
    .python-placeholder { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 0.5rem; padding: 1rem; margin: 1rem 0; font-family: monospace; font-size: 0.875rem; color: #92400e; }
  </style>
</head>
<body>
<h1>${escapeHtml(notebook.name)}</h1>
${cellsHtml}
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

// Export notebook or page as self-contained HTML (works offline)
app.post("/api/export/self-contained", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { notebook, pageHtml, pageName, slidesHtml, slidesName, showCode = false } = body;

  if (!notebook && !pageHtml && !slidesHtml) {
    return c.json({ error: "Either notebook, pageHtml, or slidesHtml required" }, 400);
  }

  try {
    const { fetchAllDependencies, generateInlineHead } = await import("./cli/self-contained.ts");
    const { extractFetchUrls, prefetchDataFromDisk, generateSelfContainedHtml: genHtml } = await import("./cli/export.ts");

    const deps = await fetchAllDependencies(contentRoot);

    const prefetchedData = await prefetchDataFiles(contentRoot);

    const inlineHead = generateInlineHead(deps, { prefetchedData });

    let html: string;

    if (slidesHtml) {
      // Slides export — wrap in self-contained presentation template
      html = generateSelfContainedSlidesHtml(slidesHtml, slidesName || "Untitled Slides", inlineHead);
    } else if (pageHtml) {
      // Page/Document export — wrap raw HTML in self-contained template
      html = generateSelfContainedPageHtml(pageHtml, pageName || "Untitled Page", inlineHead);
    } else {
      // Notebook export — generate from cell data
      html = genHtml(notebook, { showCode, inlineHead });
    }

    return c.json({ success: true, html });
  } catch (error) {
    console.error("Self-contained export error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// ── Lite Runner Export API ──────────────────────────────────────────────
app.post("/api/export/lite-runner", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { notebook } = body;

  if (!notebook) {
    return c.json({ error: "notebook required" }, 400);
  }

  try {
    const { fetchAllDependencies, generateLiteRunnerHead } = await import("./cli/self-contained.ts");
    const { generateLiteRunnerHtml } = await import("./cli/export.ts");
    const { getLiteRunnerCSS, getLiteRunnerScript } = await import("./cli/lite-runner-runtime.ts");

    const deps = await fetchAllDependencies(contentRoot);

    const prefetchedData = await prefetchDataFiles(contentRoot);

    const inlineHead = generateLiteRunnerHead(deps, {
      prefetchedData,
      liteRunnerCSS: getLiteRunnerCSS(),
    });
    const runtimeScript = getLiteRunnerScript();
    const html = generateLiteRunnerHtml(notebook, { inlineHead, runtimeScript });

    return c.json({ success: true, html });
  } catch (error) {
    console.error("Lite runner export error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// ── Full Bundle Export API (CodeMirror bundled for offline) ──────────────
app.post("/api/export/full-bundle", async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: "Invalid JSON body" }, 400); }
  const { notebook } = body;

  if (!notebook) {
    return c.json({ error: "notebook required" }, 400);
  }

  try {
    const { fetchAllDependencies, generateLiteRunnerHead } = await import("./cli/self-contained.ts");
    const { generateLiteRunnerHtml } = await import("./cli/export.ts");
    const { getLiteRunnerCSS, getLiteRunnerScript } = await import("./cli/lite-runner-runtime.ts");

    const deps = await fetchAllDependencies(contentRoot, { fullBundle: true });

    const prefetchedData = await prefetchDataFiles(contentRoot);

    const inlineHead = generateLiteRunnerHead(deps, {
      prefetchedData,
      liteRunnerCSS: getLiteRunnerCSS(),
    });
    const runtimeScript = getLiteRunnerScript();
    const html = generateLiteRunnerHtml(notebook, { inlineHead, runtimeScript });

    return c.json({ success: true, html });
  } catch (error) {
    console.error("Full bundle export error:", error);
    return c.json({ error: (error as Error).message }, 500);
  }
});

// Helper: wrap page HTML in self-contained template
function generateSelfContainedPageHtml(pageHtml: string, name: string, inlineHead: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(name)}</title>
${inlineHead}
  <style>
    /* !important needed to override Tailwind Preflight reset (injected dynamically after these styles) */
    body { max-width: 65ch !important; margin: 3rem auto !important; padding: 0 1rem !important; font-family: system-ui, -apple-system, sans-serif !important; line-height: 1.6 !important; color: #1f2937 !important; }
    h1, h2, h3, h4, h5, h6 { color: #111827 !important; font-weight: 600 !important; line-height: 1.25 !important; }
    h1 { font-size: 2.25em !important; margin-top: 0 !important; margin-bottom: 0.889em !important; }
    h2 { font-size: 1.5em !important; margin-top: 2em !important; margin-bottom: 1em !important; padding-bottom: 0.3em; border-bottom: 1px solid #e5e7eb; }
    h3 { font-size: 1.25em !important; margin-top: 1.6em !important; margin-bottom: 0.6em !important; }
    p { margin-top: 1.25em !important; margin-bottom: 1.25em !important; }
    a { color: #2563eb; text-decoration: underline; text-underline-offset: 2px; font-weight: 500; }
    a:hover { color: #1d4ed8; }
    strong, b { color: #111827; font-weight: 600 !important; }
    code { color: #1f2937; background-color: #f3f4f6; padding: 0.2em 0.4em; border-radius: 0.25rem; font-size: 0.875em; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    pre code { background: transparent; padding: 0; font-size: inherit; color: inherit; }
    pre { color: #e5e7eb; background-color: #1f2937; overflow-x: auto; font-size: 0.875em !important; line-height: 1.714; margin: 1.714em 0 !important; border-radius: 0.375rem; padding: 0.857em 1.143em; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    blockquote { font-style: italic; color: #6b7280; border-left: 4px solid #e5e7eb; margin: 1.6em 0 !important; padding-left: 1em; }
    hr { border: none; border-top: 1px solid #e5e7eb; margin: 3em 0 !important; }
    ul, ol { margin: 1.25em 0 !important; padding-left: 1.625em !important; }
    ul { list-style-type: disc !important; }
    ol { list-style-type: decimal !important; }
    li { margin: 0.5em 0 !important; }
    table { width: 100%; text-align: left; margin: 2em 0; font-size: 0.875rem; border-collapse: collapse; }
    thead th { font-weight: 600; padding: 0.75rem; border-bottom: 2px solid #e5e7eb; }
    tbody td { padding: 0.75rem; border-bottom: 1px solid #e5e7eb; }
    img { margin: 2em 0; border-radius: 0.375rem; max-width: 100%; }
    svg { max-width: 100%; height: auto; }
    .cell-description { background: #f9fafb; border-left: 3px solid #d1d5db; padding: 0.75rem 1rem; margin: 1rem 0; border-radius: 0.25rem; }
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
    /* Table wrapper */
    .table-wrapper { overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 1.5em 0; border: 1px solid #e5e7eb; border-radius: 0.5rem; }
  </style>
</head>
<body>
${pageHtml}
</body>
</html>`;
}

// Helper: wrap slides HTML in self-contained presentation template
function generateSelfContainedSlidesHtml(slidesHtml: string, name: string, inlineHead: string): string {
  // Base64-encode the slides HTML to avoid </script> breaking the HTML parser
  const slidesBase64 = btoa(Array.from(new TextEncoder().encode(slidesHtml), b => String.fromCharCode(b)).join(''));
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(name)}</title>
${inlineHead}
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #111; color: #fff; height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
    .slide-viewport { flex: 1; display: flex; align-items: center; justify-content: center; padding: 2rem 4rem; min-height: 0; }
    .slide-content { width: 100%; max-width: 56rem; background: #fff; color: #111827; border-radius: 0.5rem; padding: 3rem 4rem; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); min-height: 400px; display: flex; flex-direction: column; justify-content: center; font-size: 1.25rem; line-height: 1.5; }
    .slide-content script { display: none !important; }
    .slide-content h1 { font-size: 2.5em; font-weight: 700; line-height: 1.15; margin: 0 0 0.4em; color: #111827; letter-spacing: -0.025em; }
    .slide-content h2 { font-size: 1.75em; font-weight: 600; line-height: 1.2; margin: 0 0 0.4em; color: #1f2937; }
    .slide-content h3 { font-size: 1.25em; font-weight: 600; line-height: 1.3; margin: 0 0 0.35em; color: #374151; }
    .slide-content p { font-size: 1.125em; line-height: 1.6; margin: 0 0 0.65em; color: #374151; }
    .slide-content ul, .slide-content ol { font-size: 1.125em; line-height: 1.6; margin: 0 0 0.65em; padding-left: 1.5em; color: #374151; }
    .slide-content ul { list-style-type: disc; }
    .slide-content ol { list-style-type: decimal; }
    .slide-content li { margin: 0.2em 0; }
    .slide-content li::marker { color: #9ca3af; }
    .slide-content code { background: #f3f4f6; padding: 0.1em 0.3em; border-radius: 0.2em; font-size: 0.9em; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .slide-content pre { background: #1f2937; color: #e5e7eb; padding: 0.8em; border-radius: 0.3em; overflow-x: auto; font-size: 0.8em; line-height: 1.6; margin: 0.65em 0; }
    .slide-content pre code { background: transparent; padding: 0; color: inherit; font-size: inherit; }
    .slide-content img { max-width: 100%; height: auto; border-radius: 0.3em; margin: 0.65em 0; }
    .slide-content svg { max-width: 100%; height: auto; }
    .slide-content table { width: 100%; border-collapse: collapse; margin: 0.65em 0; font-size: 1em; }
    .slide-content th { font-weight: 600; text-align: left; padding: 0.4em 0.6em; border-bottom: 2px solid #e5e7eb; color: #374151; }
    .slide-content td { padding: 0.4em 0.6em; border-bottom: 1px solid #e5e7eb; }
    .slide-content strong { font-weight: 600; color: #111827; }
    .slide-content blockquote { border-left: 3px solid #d1d5db; padding-left: 0.8em; color: #6b7280; font-style: italic; margin: 0.65em 0; }
    .slide-content.slide-two-column { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5em; align-content: start; }
    .slide-content.slide-two-column > .col { min-width: 0; }
    .slide-content.slide-two-column > :not(.col) { grid-column: 1 / -1; }
    .slide-nav { display: flex; align-items: center; justify-content: center; gap: 1rem; padding: 1rem; background: transparent; }
    .slide-nav button { background: rgba(255,255,255,0.1); border: none; color: #9ca3af; padding: 0.5rem 1rem; border-radius: 0.375rem; cursor: pointer; font-size: 1rem; }
    .slide-nav button:hover:not(:disabled) { color: #fff; background: rgba(255,255,255,0.2); }
    .slide-nav button:disabled { opacity: 0.3; cursor: default; }
    .slide-counter { color: #9ca3af; font-family: ui-monospace, monospace; font-size: 0.875rem; }
    .observablehq { margin: 0.65em 0; }
  </style>
</head>
<body>
  <div class="slide-viewport">
    <div class="slide-content" id="slide-container"></div>
  </div>
  <div class="slide-nav">
    <button id="prev-btn" onclick="navigateSlide(-1)">&larr; Prev</button>
    <span class="slide-counter" id="slide-counter">1 / 1</span>
    <button id="next-btn" onclick="navigateSlide(1)">Next &rarr;</button>
  </div>
  <script id="slide-data" type="text/plain">${slidesBase64}</script>
  <script type="module">
    await window.celineReady;

    // Monkey-patch celine.cell to bypass Observable runtime scheduling (rAF stalls in exports)
    if (window._CelineInspector && window.celine) {
      const origCell = window.celine.cell.bind(window.celine);
      window.celine.cell = function(name, fn) {
        const target = document.getElementById(name);
        if (target && fn && window._CelineInspector) {
          const inspector = new window._CelineInspector(target);
          try {
            const result = fn();
            if (result && typeof result.then === 'function') {
              result.then(v => { if (v !== undefined) inspector.fulfilled(v, name); })
                    .catch(e => inspector.rejected(e, name));
            } else if (result !== undefined) {
              inspector.fulfilled(result, name);
            }
          } catch(e) { inspector.rejected(e, name); }
        } else {
          origCell(name, fn);
        }
      };
    }

    // Decode base64-encoded slide HTML
    const b64 = document.getElementById('slide-data').textContent.trim();
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const raw = new TextDecoder().decode(bytes);
    const tmp = document.createElement('div');
    tmp.innerHTML = raw;
    const sections = Array.from(tmp.querySelectorAll('section'));
    if (sections.length === 0) {
      // If no <section> tags, treat entire content as one slide
      sections.push(tmp);
    }

    let currentSlide = 0;
    const container = document.getElementById('slide-container');
    const counter = document.getElementById('slide-counter');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    function showSlide(index) {
      currentSlide = Math.max(0, Math.min(index, sections.length - 1));
      const section = sections[currentSlide];
      container.innerHTML = section.innerHTML;
      container.className = 'slide-content';
      if (section.dataset?.layout === 'two-column') {
        container.classList.add('slide-two-column');
      }
      counter.textContent = (currentSlide + 1) + ' / ' + sections.length;
      prevBtn.disabled = currentSlide === 0;
      nextBtn.disabled = currentSlide >= sections.length - 1;

      // Execute scripts in the slide
      container.querySelectorAll('script').forEach(oldScript => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach(attr => {
          if (attr.name === 'contenteditable' || attr.name === 'class') return;
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode.replaceChild(newScript, oldScript);
      });
    }

    window.navigateSlide = function(delta) {
      showSlide(currentSlide + delta);
    };

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); showSlide(currentSlide + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); showSlide(currentSlide - 1); }
      if (e.key === 'f' || e.key === 'F') { document.documentElement.requestFullscreen?.().catch(() => {}); }
      if (e.key === 'Escape') { document.exitFullscreen?.().catch(() => {}); }
    });

    showSlide(0);
  </script>
</body>
</html>`;
}

// Serve data files from /data folder
// List available data files with metadata
app.get("/api/data-files", async (c) => {
  const files: { name: string; size: number; ext: string }[] = [];
  try {
    const dataDir = join(contentRoot, "data");
    const entries: Deno.DirEntry[] = [];
    for await (const entry of Deno.readDir(dataDir)) {
      if (entry.isFile) entries.push(entry);
    }
    const results = await Promise.all(
      entries
        .filter(e => {
          const ext = e.name.split(".").pop()?.toLowerCase() || "";
          return ALLOWED_DATA_EXTENSIONS.includes(ext);
        })
        .map(async (entry) => {
          const ext = entry.name.split(".").pop()?.toLowerCase() || "";
          const stat = await Deno.stat(join(dataDir, entry.name)).catch(() => null);
          return { name: entry.name, size: stat?.size ?? 0, ext };
        })
    );
    files.push(...results);
  } catch { /* no data directory */ }
  return c.json({ files });
});

// Upload / create a data file
app.post("/api/data-files", async (c) => {
  try {
    const body = await c.req.json();
    const { filename, content } = body;
    if (!filename || typeof filename !== "string" || !content || typeof content !== "string") {
      return c.json({ error: "filename and content are required" }, 400);
    }
    const validationError = validateDataFilename(filename);
    if (validationError) {
      return c.json({ error: validationError }, 400);
    }
    const ext = filename.split(".").pop()?.toLowerCase() || "";
    const dataDir = join(contentRoot, "data");
    await Deno.mkdir(dataDir, { recursive: true });
    await Deno.writeTextFile(join(dataDir, filename), content);
    const size = new TextEncoder().encode(content).byteLength;
    return c.json({ success: true, file: { name: filename, size, ext } });
  } catch (e) {
    return c.json({ error: String(e) }, 500);
  }
});

app.get("/data/:filename", async (c) => {
  const filename = c.req.param("filename");
  const validationError = validateDataFilename(filename);
  if (validationError) {
    return c.json({ error: "Invalid filename" }, 400);
  }
  const ext = filename.split(".").pop()?.toLowerCase() || "";

  try {
    const dataPath = join(contentRoot, "data", filename);
    const content = await Deno.readTextFile(dataPath);

    if (ext === "json") {
      return c.json(JSON.parse(content));
    }

    // CSV, TSV, TXT — return as plain text
    const contentType = ext === "csv" ? "text/csv" : ext === "tsv" ? "text/tab-separated-values" : "text/plain";
    return new Response(content, { headers: { "Content-Type": contentType } });
  } catch (error) {
    console.error("Data file error:", error);
    if (error instanceof SyntaxError) {
      return c.json({ error: "Invalid JSON in data file" }, 422);
    }
    return c.json({ error: "Data file not found" }, 404);
  }
});

// Main page - serve frontend HTML (only for non-API paths)
app.get("/*", async (c) => {
  // Return 404 for unmatched API routes instead of serving HTML
  if (c.req.path.startsWith('/api/')) {
    return c.json({ error: "Not found" }, 404);
  }

  if (!indexHtmlContent) {
    return c.text("Frontend build missing. Run: deno task build:html", 500);
  }
  return c.html(indexHtmlContent);
});

const port = options?.port
  ?? parseInt(Deno.env.get("PORT") || String(projectConfig?.server?.port ?? 8030));

return { app, eclairRoot, contentRoot, projectConfig, port };
} // end createApp

// CLI entry point — only runs when executed directly (not when imported as a library)
if (import.meta.main) {
  await import("@std/dotenv/load");
  const cliArgs = parseArgs(Deno.args, { string: ["root"], alias: { r: "root" } }) as { root?: string };
  const { app, port } = await createApp({ root: cliArgs.root });
  console.log(`Eclair running at http://localhost:${port}`);
  Deno.serve({ port }, app.fetch);
}
