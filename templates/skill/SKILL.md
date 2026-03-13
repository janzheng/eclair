---
name: celine-notebook
description: Edit, validate, and extend Celine lab notebooks. Prefer data-backed updates to existing notebooks over creating new ones.
---

# Celine Lab Notebook Skill

## Use this skill when

- User asks to update notebook charts, narratives, or interactive views
- User asks to verify notebook correctness against project data
- User asks to create new data visualizations tied to project outputs
- User asks to export or share notebooks

## Default behavior

1. Prefer editing existing notebooks and cells over creating new ones
2. Treat configured data files as source of truth for charts
3. Keep plots tied to real data fields (no synthetic replacements unless requested)
4. After edits, run export/validation and report results
5. New notebook creation requires explicit user request

## Required read-first files

1. `celine.config.ts` (if present — project metadata and policies)
2. `deno.json` (available tasks)
3. Project data files in `data/` directory

## Standard workflow

1. **Discover**: List `notebooks/` to understand what exists
2. **Read**: Open target notebook `.notebook.json` and identify cells to modify
3. **Edit**: Make minimal changes to existing cells
4. **Validate**:
   - Export touched notebooks (see commands below)
   - Confirm data keys referenced by notebook cells exist in `data/`
   - Check for runtime errors in cell code
5. **Report**: Summarize what changed, what was validated, what remains unverified

## Guardrails

- Do not remove existing notebook content unless explicitly requested
- Do not silently swap data-backed charts for mock data
- Prefer concise diffs and preserve existing notebook style
- Keep naming and chart conventions consistent with existing project notebooks

## Tier-specific commands

### Tier 1 (Full Server) projects

```bash
# Start dev server
deno task celine:dev

# Export all notebooks as self-contained HTML
deno task celine:export

# Export one notebook to images
deno run -A $CELINE_PATH/cli/export.ts -i notebooks/<topic>/<name>.notebook.json --all -o .context/renders/ --no-title --no-caption
```

### Tier 2 (Runtime Only) projects

- Charts are embedded via `<celine>` tags in content files
- Test by opening the page in a browser and checking chart renders
- Verify data fetch URLs resolve correctly

### Tier 3 (Static Export) projects

```bash
# Re-export after changes
./export.sh

# Or manually
deno run -A $CELINE_PATH/cli/export.ts --all-notebooks --self-contained --root . -o ./export/
```

## Notebook format reference

```json
{
  "name": "Notebook Name",
  "order": 0,
  "autoRun": true,
  "cells": [
    {
      "id": "unique-cell-id",
      "type": "markdown|code|python",
      "content": "cell content here",
      "name": "optional_variable_name",
      "order": 0
    }
  ]
}
```

- `type: "code"` — JavaScript with Observable Plot, D3, HTL, Inputs available
- `type: "markdown"` — Rendered as HTML
- `type: "python"` — Executed via Pyodide/UV
- Cross-cell references: use `@variable_name` to reference another cell's output
