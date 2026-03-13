# Tier 3: Static Export Template

Generate self-contained HTML files from Celine notebooks.

## Quick start

```bash
# Set CELINE_PATH
export CELINE_PATH=/path/to/celine-notebook

# Make executable
chmod +x export.sh

# Export (read-only)
./export.sh

# Export (interactive with editors)
./export.sh interactive

# Export (fully offline with bundled editors)
./export.sh offline
```

Output goes to `./export/`. Open `export/index.html` in a browser.

## Requirements

- `CELINE_PATH` set to canonical Celine Notebook directory
- Notebooks in `./notebooks/` (standard `.notebook.json` format)
- Data files in `./data/` (referenced by notebook cells via `fetch('/data/...')`)

## Re-exporting after changes

Just run `./export.sh` again. It regenerates all HTML files from current notebook and data state.
