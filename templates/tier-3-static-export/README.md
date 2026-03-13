# Tier 3: Static Export Template

Generate self-contained HTML files from Eclair notebooks.

## Quick start

```bash
# Set ECLAIR_PATH
export ECLAIR_PATH=/path/to/eclair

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

- `ECLAIR_PATH` set to canonical Eclair directory
- Notebooks in `./notebooks/` (standard `.notebook.json` format)
- Data files in `./data/` (referenced by notebook cells via `fetch('/data/...')`)

## Re-exporting after changes

Just run `./export.sh` again. It regenerates all HTML files from current notebook and data state.
