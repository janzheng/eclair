# Celine Pages Implementation Plan

## Overview

Add "Celine Pages" support to the Celine Notebook app - a single unified UI that supports both:
- **Notebooks**: Cell-based, code-centric (existing)
- **Pages**: HTML-native, content-centric (new)

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Celine Notebook App                      │
├──────────────┬──────────────────────────────────────────────┤
│   Sidebar    │              Main Editor                     │
│              │                                              │
│  [+ New ▾]   │  Notebook → Cell Editor (existing)          │
│   └─Notebook │  Page → HTML Document Editor (new)          │
│   └─Page     │                                              │
│              │                                              │
│  📓 My Data  │  Both share:                                 │
│  📄 Blog Post│  - @celine/celine runtime                    │
│              │  - Observable Plot, htl, d3                  │
└──────────────┴──────────────────────────────────────────────┘
```

## Data Model Changes

### Current (Notebook only)
```typescript
items: [{ id, name, folderId, order }]
notebooks: { [id]: { cells, metadata } }
```

### New (Notebook + Page)
```typescript
items: [{ id, name, folderId, order, type: 'notebook' | 'page' }]
notebooks: { [id]: { cells, metadata } }  // For notebooks
pages: { [id]: { html, metadata } }       // For pages
```

---

## Implementation Tasks

### Phase 1: Export Notebook as Page (Simpler)

**Task 1.1: Add "Export as Page" button**
- File: `apps/celine-notebook/main.ts`
- Location: Toolbar next to existing "Export" button (~line 1229)
- Add dropdown: "Export as JSON" (existing) | "Export as Page"

**Task 1.2: Create `exportAsPage()` function**
- File: `apps/celine-notebook/main.ts`
- Location: After `exportNotebook()` (~line 3440)
- Logic:
  1. Generate HTML template with CDN imports
  2. Convert each cell to `<script class="echo" contenteditable>` block
  3. For Python cells: Add placeholder comment
  4. For Markdown cells: Render as HTML
  5. Download as `.html` file

**Task 1.3: Create Page HTML template**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${notebookName}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://esm.sh/jsr/@celine/celine@4.1.0/cell.css" />
  <script type="module">
    import { CelineModule } from 'https://esm.sh/jsr/@celine/celine@4.1.0';
    import * as htl from 'https://esm.run/htl@0.3.1';
    import * as Plot from 'https://esm.run/@observablehq/plot@0.6.16';
    import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7/+esm';
    window.htl = htl;
    window.Plot = Plot;
    window.d3 = d3;
    window.celine = CelineModule.usingNewObservableRuntimeAndModule(document);
  </script>
</head>
<body class="prose max-w-3xl mx-auto p-8">
  ${cellsAsHtml}
</body>
</html>
```

---

### Phase 2: Native Page Support in UI

**Task 2.1: Update data model**
- Add `type` field to items: `'notebook' | 'page'`
- Add `pages: {}` object for page storage
- Update `saveToStorage()` and `loadFromStorage()`

**Task 2.2: Update sidebar UI**
- Change "New Notebook" button to dropdown: "Notebook" | "Page"
- Add page icon (📄) vs notebook icon (📓)
- `createPage()` function similar to `createNotebook()`

**Task 2.3: Create Page editor component**
- Different main content area when `item.type === 'page'`
- Single large `contenteditable` div for HTML
- Preview mode toggle
- Code syntax highlighting (optional)

**Task 2.4: Implement Page storage**
- `pages: { [id]: { html: string, metadata: {} } }`
- Auto-save on blur/change
- Load page HTML when selected

**Task 2.5: Add Page-specific toolbar**
- Toggle: Edit | Preview
- Insert code block button
- Export as HTML

---

## Files to Modify

| File | Changes |
|------|---------|
| `apps/celine-notebook/main.ts` | All implementation (monolithic file) |

Key sections in main.ts:
- ~line 1106: Sidebar buttons (add dropdown)
- ~line 1229: Toolbar (add export dropdown)
- ~line 3162: `notebookApp()` data model
- ~line 3367: `createNotebook()` (add `createPage()`)
- ~line 3440: `exportNotebook()` (add `exportAsPage()`)
- ~line 3279: `loadFromStorage()` (handle pages)
- ~line 3352: `saveToStorage()` (handle pages)

---

## Implementation Order

### Deliverable 1: Export as Page (Today)
1. Add export dropdown to toolbar
2. Create `exportAsPage()` function
3. Generate self-contained HTML
4. Test with existing notebook

### Deliverable 2: Create Example Page (Today)
1. Create a sample `.html` page in `apps/celine-notebook/examples/`
2. Demonstrate the Page format

### Deliverable 3: Native Page Editor (Future)
1. Update data model
2. Add "New Page" option
3. Create page editor UI
4. Implement storage

---

## Verification

### Test Export as Page:
1. Open celine-notebook: `cd apps/celine-notebook && deno task dev`
2. Create a notebook with a few cells
3. Click "Export as Page"
4. Open the exported `.html` in browser
5. Verify cells are editable and reactive

### Test Example Page:
1. Open the example HTML file directly in browser
2. Verify contenteditable scripts work
3. Edit a cell, blur, verify re-evaluation

---

## Code Snippets

### Export as Page Function
```javascript
exportAsPage() {
  if (!this.activeNotebookId) return;
  const item = this.items.find(i => i.id === this.activeNotebookId);
  const name = item?.name || 'Untitled';

  // Generate HTML for each cell
  const cellsHtml = this.cells.map(cell => {
    if (cell.type === 'markdown') {
      return `<div class="markdown-content">${marked.parse(cell.content)}</div>`;
    }
    if (cell.type === 'python') {
      return `<!-- Python cell (requires server): \n${cell.content}\n-->`;
    }
    // Code cell
    return `
<script type="module" class="echo" contenteditable>
celine.cell("cell_${cell.id.replace(/-/g, '_')}", async () => {
${cell.content}
});
</script>`;
  }).join('\n\n');

  const html = PAGE_TEMPLATE.replace('${notebookName}', name)
                            .replace('${cellsAsHtml}', cellsHtml);

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name.replace(/[^a-z0-9]/gi, '-').toLowerCase() + '.html';
  a.click();
  URL.revokeObjectURL(url);
}
```

### Page Template Constant
```javascript
const PAGE_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\${notebookName}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://esm.sh/jsr/@celine/celine@4.1.0/cell.css" />
  <script type="module">
    import { CelineModule } from 'https://esm.sh/jsr/@celine/celine@4.1.0';
    import * as htl from 'https://esm.run/htl@0.3.1';
    import * as Plot from 'https://esm.run/@observablehq/plot@0.6.16';
    import * as Inputs from 'https://esm.run/@observablehq/inputs@0.12.0';
    import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7/+esm';
    window.htl = htl;
    window.Plot = Plot;
    window.Inputs = Inputs;
    window.d3 = d3;
    window.celine = CelineModule.usingNewObservableRuntimeAndModule(document);
  </script>
  <style>
    body { max-width: 65ch; margin: 2rem auto; padding: 0 1rem; }
    .markdown-content { margin: 1.5rem 0; }
  </style>
</head>
<body>
  <h1>\${notebookName}</h1>

\${cellsAsHtml}

</body>
</html>`;
```
