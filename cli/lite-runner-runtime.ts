/**
 * Lite Runner Runtime — client-side JavaScript that powers the interactive
 * self-contained notebook export. This module exports the runtime as a
 * template string to be embedded in the exported HTML.
 *
 * The runtime uses the Observable Runtime (via CelineModule) for reactive
 * cell definitions — the same engine the live app uses. CodeMirror 6
 * provides per-cell editors. Pyodide is lazy-loaded for Python cells.
 */

/**
 * Returns the <script type="module"> block containing the Lite Runner runtime.
 * This is embedded at the end of the exported HTML body.
 */
export function getLiteRunnerScript(): string {
  return `<script type="module">
await window.celineReady;

// ── State ───────────────────────────────────────────────────────────────
const notebookData = JSON.parse(document.getElementById('notebook-data').textContent);
const cells = notebookData.cells.filter(c => c.visibility !== 'deactivated');

// Observable Runtime state (not on Alpine to avoid Proxy conflicts)
let celineInstance = null;
let runtimeModule = null;
const cellVariables = {};   // cellId → Observable variable
const editorInstances = {}; // cellId → CodeMirror EditorView
const cellLastCode = {};    // cellId → last-defined code (for dirty detection)

// ── Observable Runtime Init ─────────────────────────────────────────────
// Reuse the runtime created by generateInlineHead() — creating a second
// instance causes "defined more than once" errors in the Observable Runtime.
celineInstance = window.celine;
runtimeModule = celineInstance.module;

// Inject pre-loaded global variables — but skip any that match cell names,
// since those cells will be executed by the lite runner and would cause
// "defined more than once" errors in the Observable Runtime.
if (notebookData.globalVariables) {
  const cellNames = new Set(cells.map(c => (c.name || c.id).replace(/[^a-zA-Z0-9]/g, '_')));
  for (const [slug, val] of Object.entries(notebookData.globalVariables)) {
    if (cellNames.has(slug)) continue;
    runtimeModule.variable().define(slug, [], () => val);
  }
}

// ── Cell Dependency Parsing ─────────────────────────────────────────────
function parseCellDependencies(content) {
  // Strip comments and string literals before scanning for @refs
  const stripped = content
    .replace(/\\/\\/.*$/gm, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .replace(/"(?:[^"\\\\]|\\\\.)*"/g, '')
    .replace(/'(?:[^'\\\\]|\\\\.)*'/g, '')
    .replace(/\`(?:[^\`\\\\]|\\\\.)*\`/g, '');

  const refs = new Set();
  const regex = /@([a-zA-Z_][a-zA-Z0-9_]*)/g;
  let match;
  while ((match = regex.exec(stripped)) !== null) {
    refs.add(match[1]);
  }
  const cleanedCode = content.replace(/@([a-zA-Z_][a-zA-Z0-9_]*)/g, '$1');
  return { inputs: [...refs], cleanedCode };
}

function autoReturnLastExpression(code) {
  const trimmed = code.trimEnd();
  if (!trimmed) return code;
  const NON_RETURNABLE = /^(const |let |var |if\\s*[\\({]|else\\s|else\\{|for\\s*[\\({]|while\\s*[\\({]|do\\s*[\\{]|do\\s|switch\\s*\\(|try\\s*\\{|try\\s|catch\\s*\\(|finally\\s*\\{|throw |class |function[\\s*(]|function\\*|async\\s+function|import |export |return\\b|break\\b|continue\\b|\\/\\/|\\/\\*|\\{)/;
  let depth = 0, inString = null, inLC = false, inBC = false, tplDepth = 0, last = 0;
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i], nx = trimmed[i + 1];
    if (inLC) { if (ch === '\\n') inLC = false; continue; }
    if (inBC) { if (ch === '*' && nx === '/') { inBC = false; i++; } continue; }
    if (inString) {
      if (ch === '\\\\') { i++; continue; }
      if (inString === '\`') {
        if (ch === '\`') { inString = null; continue; }
        if (ch === '$' && nx === '{') { tplDepth++; inString = null; depth++; i++; continue; }
      } else if (ch === inString) { inString = null; }
      continue;
    }
    if (tplDepth > 0 && ch === '}' && depth > 0) { depth--; tplDepth--; inString = '\`'; continue; }
    if (ch === '"' || ch === "'" || ch === '\`') { inString = ch; continue; }
    if (ch === '/' && nx === '/') { inLC = true; i++; continue; }
    if (ch === '/' && nx === '*') { inBC = true; i++; continue; }
    if (ch === '{' || ch === '(' || ch === '[') { depth++; continue; }
    if (ch === '}' || ch === ')' || ch === ']') { depth--; continue; }
    if (depth === 0 && (ch === ';' || ch === '\\n')) {
      let j = i + 1;
      while (j < trimmed.length && ' \\t\\n\\r;'.includes(trimmed[j])) j++;
      if (j < trimmed.length) last = j;
    }
  }
  const stmt = trimmed.substring(last).trim();
  if (!stmt || stmt.startsWith('//') || stmt.startsWith('/*') || NON_RETURNABLE.test(stmt)) return code;
  const trailing = code.slice(trimmed.length);
  return trimmed.substring(0, last) + 'return ' + trimmed.substring(last) + trailing;
}

function wrapForRuntime(content) {
  content = content.trim();
  if (content.includes('celine.cell(')) return content;
  if (content.startsWith('return ')) return content;
  return 'return (async () => { ' + autoReturnLastExpression(content) + ' })()';
}

// ── Smart Output Rendering ──────────────────────────────────────────────
function renderSmartOutput(outputEl, result) {
  outputEl.innerHTML = '';

  // DOM node
  if (result instanceof Node) {
    outputEl.appendChild(result);
    return;
  }

  // Array of objects → data table
  if (Array.isArray(result) && result.length > 0 && typeof result[0] === 'object' && result[0] !== null) {
    const uid = 'lt_' + Math.random().toString(36).slice(2, 8);
    const columns = [];
    const columnSet = new Set();
    result.slice(0, 10).forEach(row => {
      Object.keys(row).forEach(k => { if (!columnSet.has(k)) { columnSet.add(k); columns.push(k); } });
    });
    window['_d_' + uid] = result;
    window['_c_' + uid] = columns;
    outputEl.innerHTML = window._exportDataTableHtml('_d_' + uid, '_c_' + uid);
    if (window.Alpine) window.Alpine.initTree(outputEl);
    return;
  }

  // Plain object → JSON viewer
  if (result && typeof result === 'object' && !(result instanceof Element) && !Array.isArray(result)) {
    const uid = 'lt_' + Math.random().toString(36).slice(2, 8);
    window['_j_' + uid] = result;
    outputEl.innerHTML = window._exportJsonViewerHtml('_j_' + uid);
    if (window.Alpine) window.Alpine.initTree(outputEl);
    return;
  }

  // Primitive
  if (result !== undefined) {
    const pre = document.createElement('pre');
    pre.className = 'cell-output-primitive';
    pre.textContent = typeof result === 'string' ? result : JSON.stringify(result, null, 2);
    outputEl.appendChild(pre);
  }
}

// ── Cell Observer (pending/fulfilled/rejected) ──────────────────────────
function createCellObserver(cellId) {
  return {
    pending() {
      const outputEl = document.getElementById('output-' + cellId);
      const statusEl = document.querySelector('[data-cell-id="' + cellId + '"] .cell-status');
      if (outputEl) outputEl.innerHTML = '<span class="cell-running">Running...</span>';
      if (statusEl) { statusEl.textContent = '⟳'; statusEl.className = 'cell-status status-running'; }
    },
    fulfilled(value) {
      const outputEl = document.getElementById('output-' + cellId);
      const statusEl = document.querySelector('[data-cell-id="' + cellId + '"] .cell-status');
      if (statusEl) { statusEl.textContent = '✓'; statusEl.className = 'cell-status status-success'; }
      if (value !== undefined && outputEl) {
        renderSmartOutput(outputEl, value);
      } else if (outputEl) {
        outputEl.innerHTML = '';
      }
      // Show/update output actions (Save PNG etc.) after a tick to let DOM settle
      setTimeout(() => updateOutputActions(cellId), 50);
    },
    rejected(error) {
      const outputEl = document.getElementById('output-' + cellId);
      const statusEl = document.querySelector('[data-cell-id="' + cellId + '"] .cell-status');
      if (statusEl) { statusEl.textContent = '✗'; statusEl.className = 'cell-status status-error'; }
      if (outputEl) {
        outputEl.innerHTML = '<pre class="cell-error">' + escapeHtml(error?.message || String(error)) + '</pre>';
      }
    }
  };
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ── Define a Cell in the Observable Runtime ─────────────────────────────
function defineCell(cell) {
  const cellName = (cell.name || cell.id).replace(/[^a-zA-Z0-9]/g, '_');
  const { inputs, cleanedCode } = parseCellDependencies(cell.content);
  const wrappedBody = wrapForRuntime(cleanedCode);

  const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
  let innerFn;
  try {
    innerFn = new AsyncFunction(...inputs, 'Plot', 'htl', 'Inputs', 'd3', 'celine', wrappedBody);
  } catch (syntaxError) {
    console.error('[LiteRunner] Syntax error in cell "' + cellName + '":', syntaxError);
    // Show error immediately
    const outputEl = document.getElementById('output-' + cell.id);
    if (outputEl) outputEl.innerHTML = '<pre class="cell-error">SyntaxError: ' + escapeHtml(syntaxError.message) + '</pre>';
    return;
  }

  const definition = (...depValues) => {
    return innerFn(...depValues, window.Plot, window.htl, window.Inputs, window.d3, window.celine);
  };

  // Clean up previous variables (for re-run)
  if (cellVariables[cell.id]) {
    try { cellVariables[cell.id].delete(); } catch (_) {}
  }
  if (cellVariables[cell.id + '_value']) {
    try { cellVariables[cell.id + '_value'].delete(); } catch (_) {}
  }

  // viewof variable — the raw cell result (displayed via observer)
  const observer = createCellObserver(cell.id);
  const viewofVar = runtimeModule.variable(observer);
  viewofVar.define('viewof ' + cellName, inputs, definition);
  cellVariables[cell.id] = viewofVar;

  // Value variable — auto-detects DOM Inputs vs plain values
  const valueVar = runtimeModule.variable();
  valueVar.define(cellName, ['viewof ' + cellName], (input) => {
    if (input && typeof input.addEventListener === 'function' && 'value' in input) {
      return celineInstance.library.Generators.input(input);
    }
    return input;
  });
  cellVariables[cell.id + '_value'] = valueVar;
  cellLastCode[cell.id] = cell.content;
}

// ── Redefine Cell (called on Run button click) ──────────────────────────
function redefineCell(cellId, { force = false } = {}) {
  const cell = cells.find(c => c.id === cellId);
  if (!cell) return;

  // Read current editor content
  const editor = editorInstances[cellId];
  if (editor) {
    cell.content = editor.state.doc.toString();
  }

  // Skip if code hasn't changed (unless forced) — avoids resetting inputs
  if (!force && cellLastCode[cellId] === cell.content) return;

  defineCell(cell);
}

// ── CodeMirror Editor Setup ─────────────────────────────────────────────
async function mountEditors() {
  // CodeMirror is loaded as ESM from CDN (bundled via blob URL in head)
  const CM = window._CodeMirror;
  if (!CM) {
    console.warn('[LiteRunner] CodeMirror not loaded, editors disabled');
    // Fallback: show textareas
    for (const cell of cells) {
      if (cell.type === 'markdown') continue;
      const editorEl = document.querySelector('[data-cell-id="' + cell.id + '"] .cell-editor');
      if (!editorEl) continue;
      const textarea = document.createElement('textarea');
      textarea.className = 'cell-textarea-fallback';
      textarea.value = cell.content;
      textarea.rows = Math.min(20, cell.content.split('\\n').length + 1);
      textarea.addEventListener('input', () => { cell.content = textarea.value; });
      editorEl.appendChild(textarea);
    }
    return;
  }

  for (const cell of cells) {
    if (cell.type === 'markdown') continue;
    const editorEl = document.querySelector('[data-cell-id="' + cell.id + '"] .cell-editor');
    if (!editorEl) continue;

    const lang = cell.type === 'python' ? CM.python() : CM.javascript();

    const runOnShiftEnter = CM.EditorView.domEventHandlers({
      keydown(event, view) {
        if (event.key === 'Enter' && event.shiftKey) {
          event.preventDefault();
          redefineCell(cell.id);
          return true;
        }
      }
    });

    const editor = new CM.EditorView({
      doc: cell.content,
      extensions: [
        CM.basicSetup,
        lang,
        runOnShiftEnter,
        CM.EditorView.theme({
          '&': { fontSize: '13px' },
          '.cm-content': { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' },
          '.cm-gutters': { backgroundColor: '#f9fafb', borderRight: '1px solid #e5e7eb' },
        }),
      ],
      parent: editorEl,
    });

    editorInstances[cell.id] = editor;
  }
}

// ── Export Chart as PNG (client-side SVG → Canvas → PNG) ─────────────────
function exportChartAsPng(cellId) {
  const outputEl = document.getElementById('output-' + cellId);
  if (!outputEl) return;
  const svg = outputEl.querySelector('svg');
  if (!svg) return;

  const svgData = new XMLSerializer().serializeToString(svg);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = function() {
    const scale = 2; // retina
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth * scale;
    canvas.height = img.naturalHeight * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    // White background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, img.naturalWidth, img.naturalHeight);
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);

    canvas.toBlob(function(blob) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (cellId || 'chart') + '.png';
      a.click();
      URL.revokeObjectURL(a.href);
    }, 'image/png');
  };
  img.src = url;
}

// ── Wire Up Output Actions (appears after cell renders) ──────────────────
function updateOutputActions(cellId) {
  const actionsEl = document.querySelector('.cell-output-actions[data-cell-id="' + cellId + '"]');
  const outputEl = document.getElementById('output-' + cellId);
  if (!actionsEl || !outputEl) return;

  actionsEl.innerHTML = '';

  // If output contains an SVG, show "Save PNG" button
  if (outputEl.querySelector('svg')) {
    const btn = document.createElement('button');
    btn.className = 'output-action-btn';
    btn.textContent = 'Save PNG';
    btn.addEventListener('click', () => exportChartAsPng(cellId));
    actionsEl.appendChild(btn);
  }
}

// ── Wire Up All Buttons ──────────────────────────────────────────────────
function wireButtons() {
  // Per-cell Run
  document.querySelectorAll('.run-cell-btn').forEach(btn => {
    const cellEl = btn.closest('.lite-cell');
    if (!cellEl) return;
    const cellId = cellEl.getAttribute('data-cell-id');
    btn.addEventListener('click', () => redefineCell(cellId, { force: true }));
  });

  // Run All
  const runAllBtn = document.getElementById('run-all-btn');
  if (runAllBtn) {
    runAllBtn.addEventListener('click', () => {
      for (const cell of cells) {
        if (cell.type === 'markdown') continue;
        redefineCell(cell.id);
      }
    });
  }

  // Hide All / Show All toggle
  let allHidden = false;
  const hideAllBtn = document.getElementById('hide-all-btn');
  if (hideAllBtn) {
    hideAllBtn.addEventListener('click', () => {
      allHidden = !allHidden;
      document.querySelectorAll('.lite-cell[data-cell-type="code"], .lite-cell[data-cell-type="python"]').forEach(el => {
        if (allHidden) {
          el.classList.add('editor-collapsed');
        } else {
          el.classList.remove('editor-collapsed');
        }
      });
      // Update per-cell toggle buttons to match
      document.querySelectorAll('.toggle-editor-btn').forEach(b => {
        b.textContent = allHidden ? 'Show Code' : 'Hide Code';
      });
      hideAllBtn.innerHTML = allHidden ? '&#9633; Show All Code' : '&#8863; Hide All Code';
    });
  }

  // Per-cell toggle editor
  document.querySelectorAll('.toggle-editor-btn').forEach(btn => {
    const cellEl = btn.closest('.lite-cell');
    if (!cellEl) return;
    btn.addEventListener('click', () => {
      cellEl.classList.toggle('editor-collapsed');
      btn.textContent = cellEl.classList.contains('editor-collapsed') ? 'Show Code' : 'Hide Code';
    });
  });

  // Per-cell Copy Code
  document.querySelectorAll('.copy-code-btn').forEach(btn => {
    const cellEl = btn.closest('.lite-cell');
    if (!cellEl) return;
    const cellId = cellEl.getAttribute('data-cell-id');
    btn.addEventListener('click', () => {
      const cell = cells.find(c => c.id === cellId);
      const editor = editorInstances[cellId];
      const code = editor ? editor.state.doc.toString() : (cell ? cell.content : '');
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
      });
    });
  });
}

// ── Boot Sequence ───────────────────────────────────────────────────────
// 1. Define all cells in the Observable Runtime (auto-executes in dependency order)
for (const cell of cells) {
  if (cell.type === 'markdown') continue;
  defineCell(cell);
}

console.log('[LiteRunner] All cells defined, Runtime executing in dependency order');

// 2. Mount CodeMirror editors
await mountEditors();

// 3. Wire up buttons
wireButtons();

// 4. Offline detection — show banner if CDN resources failed to load
if (!window._CodeMirror || window._cdnLoadFailed) {
  const banner = document.createElement('div');
  banner.id = 'offline-banner';
  banner.innerHTML = '<span>Some features are unavailable offline. CodeMirror editors are using a basic fallback.' +
    (cells.some(c => c.type === 'python') ? ' Python cells require an internet connection for Pyodide.' : '') +
    '</span><button onclick="this.parentElement.remove()" style="background:none;border:none;color:inherit;font-size:1.25rem;cursor:pointer;padding:0 0.25rem;line-height:1;" title="Dismiss">&times;</button>';
  banner.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.625rem 1rem;margin:0 0 1rem 0;background:#fef3c7;border:1px solid #f59e0b;border-radius:0.5rem;color:#92400e;font-size:0.8125rem;line-height:1.4;';
  const toolbar = document.getElementById('lite-toolbar');
  if (toolbar) {
    toolbar.parentNode.insertBefore(banner, toolbar.nextSibling);
  } else {
    document.body.prepend(banner);
  }
}

console.log('[LiteRunner] Ready');
</script>`;
}

/**
 * Returns the CSS for the Lite Runner UI
 */
export function getLiteRunnerCSS(): string {
  return `
    /* ── Command Bar ───────────────────────────────────────── */
    #lite-toolbar {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.75rem;
      margin-bottom: 1.5rem;
      border: 1px solid #e5e7eb;
      border-radius: 0.5rem;
      background: #f9fafb;
      position: sticky;
      top: 0;
      z-index: 50;
      font-size: 0.8125rem;
      box-shadow: 0 1px 2px rgba(0,0,0,0.04);
    }
    .toolbar-btn {
      padding: 0.3rem 0.625rem;
      background: white;
      color: #374151;
      border: 1px solid #d1d5db;
      border-radius: 0.375rem;
      font-size: 0.8125rem;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      white-space: nowrap;
    }
    .toolbar-btn:hover { background: #f3f4f6; border-color: #9ca3af; }
    .toolbar-btn:active { background: #e5e7eb; }
    .toolbar-separator {
      width: 1px;
      height: 1.25rem;
      background: #d1d5db;
      margin: 0 0.125rem;
    }
    #pyodide-status {
      font-size: 0.75rem;
      color: #6b7280;
      margin-left: auto;
    }

    /* ── Cell Structure ─────────────────────────────────────── */
    .lite-cell {
      margin: 1.5rem 0;
      border: 1px solid #e5e7eb;
      border-radius: 0.5rem;
      overflow: hidden;
    }
    .lite-cell.markdown-cell {
      border: none;
      overflow: visible;
    }

    .cell-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.25rem 0.5rem;
      background: #f9fafb;
      border-bottom: 1px solid #e5e7eb;
      font-size: 0.75rem;
      color: #6b7280;
    }
    .cell-header-left {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .cell-name {
      font-weight: 600;
      font-family: ui-monospace, monospace;
      color: #4b5563;
    }
    .cell-type-badge {
      font-size: 0.6875rem;
      padding: 0.0625rem 0.375rem;
      border-radius: 0.25rem;
      background: #e5e7eb;
      color: #6b7280;
    }
    .cell-type-badge.python {
      background: #fef3c7;
      color: #92400e;
    }

    .cell-controls {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }
    .cell-action-btn {
      padding: 0.125rem 0.5rem;
      background: #f3f4f6;
      border: 1px solid #d1d5db;
      border-radius: 0.25rem;
      font-size: 0.6875rem;
      cursor: pointer;
      color: #374151;
      white-space: nowrap;
    }
    .cell-action-btn:hover { background: #e5e7eb; }
    .run-cell-btn { font-size: 0.75rem; }
    .toggle-editor-btn {
      background: transparent;
      color: #6b7280;
    }
    .toggle-editor-btn:hover { background: #f3f4f6; }

    /* ── Output Actions (copy/export overlay) ──────────────── */
    .cell-output-wrap {
      position: relative;
    }
    .cell-output-actions {
      position: absolute;
      top: 0.375rem;
      right: 0.375rem;
      display: flex;
      gap: 0.25rem;
      opacity: 0;
      transition: opacity 0.15s;
      z-index: 5;
    }
    .cell-output-wrap:hover .cell-output-actions {
      opacity: 1;
    }
    .output-action-btn {
      padding: 0.1875rem 0.5rem;
      background: rgba(255,255,255,0.92);
      border: 1px solid #d1d5db;
      border-radius: 0.25rem;
      font-size: 0.6875rem;
      cursor: pointer;
      color: #6b7280;
      backdrop-filter: blur(4px);
    }
    .output-action-btn:hover { background: #f3f4f6; color: #374151; }

    /* ── Status Indicators ──────────────────────────────────── */
    .cell-status {
      font-size: 0.75rem;
      width: 1.25rem;
      text-align: center;
    }
    .status-running { color: #f59e0b; }
    .status-success { color: #10b981; }
    .status-error { color: #ef4444; }

    /* ── Editor ─────────────────────────────────────────────── */
    .cell-editor {
      border-bottom: 1px solid #e5e7eb;
    }
    .editor-collapsed .cell-editor {
      display: none;
    }
    .cell-editor .cm-editor {
      max-height: 400px;
    }
    .cell-textarea-fallback {
      width: 100%;
      padding: 0.75rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.8125rem;
      line-height: 1.5;
      border: none;
      outline: none;
      resize: vertical;
      background: #fafafa;
    }

    /* ── Output ─────────────────────────────────────────────── */
    .cell-output {
      padding: 0.75rem;
    }
    .cell-output:empty {
      display: none;
    }
    .cell-running {
      color: #6b7280;
      font-size: 0.8125rem;
      font-style: italic;
    }
    .cell-error {
      color: #dc2626;
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 0.375rem;
      padding: 0.75rem;
      font-family: ui-monospace, monospace;
      font-size: 0.8125rem;
      white-space: pre-wrap;
      margin: 0;
    }
    .cell-output-primitive {
      color: #1f2937;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 0.375rem;
      padding: 0.75rem;
      font-family: ui-monospace, monospace;
      font-size: 0.8125rem;
      line-height: 1.5;
      overflow: auto;
      margin: 0;
      white-space: pre-wrap;
    }
  `;
}

/**
 * Returns the CodeMirror ESM bundle entry for deno_emit.
 */
export const CODEMIRROR_BUNDLE_ENTRY = `
  export { EditorView, basicSetup } from 'https://esm.sh/@codemirror/basic-setup@0.20.0';
  export { EditorState } from 'https://esm.sh/@codemirror/state@6';
  export { javascript } from 'https://esm.sh/@codemirror/lang-javascript@6';
  export { python } from 'https://esm.sh/@codemirror/lang-python@6';
`;
