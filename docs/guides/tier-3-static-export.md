# Tier 3: Static Export

Generate self-contained HTML files from notebooks. Zero-install sharing — open in any browser.

## When to use

- Sharing notebooks with collaborators who don't have Deno
- Archiving notebooks for offline viewing
- Publishing to a static site or GitHub Pages
- Email attachments of interactive visualizations

## Three sub-levels

| Sub-level | Flag | Editing | Offline | Size |
|---|---|---|---|---|
| Self-contained | `--self-contained` | Read-only | Yes | ~2.8MB |
| Lite Runner | `--lite-runner` | Editable (CodeMirror) | Partial (needs CDN for editor) | ~2.8MB |
| Full Bundle | `--full-bundle` | Editable (CodeMirror bundled) | Fully offline | ~2.9MB |

## Commands

Export all notebooks in a project:

```bash
# Read-only self-contained HTML
deno run -A $ECLAIR_PATH/cli/export.ts --all-notebooks --self-contained --root . -o ./export/

# Interactive with editors (CodeMirror from CDN)
deno run -A $ECLAIR_PATH/cli/export.ts --all-notebooks --lite-runner --root . -o ./export/

# Fully offline interactive (CodeMirror bundled)
deno run -A $ECLAIR_PATH/cli/export.ts --all-notebooks --full-bundle --root . -o ./export/
```

Export from the Eclair repo itself:

```bash
cd $ECLAIR_PATH
deno task export:html
```

Export a single notebook:

```bash
deno run -A $ECLAIR_PATH/cli/export.ts -i notebooks/topic/analysis.notebook.json --all -o ./images/ -f png
deno run -A $ECLAIR_PATH/cli/export.ts -i notebooks/topic/analysis.notebook.json -o ./export/analysis.pdf -f pdf
```

## What gets generated

```
export/
├── index.html                 # Navigation page linking to all notebooks
├── topic-analysis.html        # Self-contained notebook (all deps inlined)
├── topic-other.html           # Another notebook
└── ...
```

Each HTML file includes:
- All JavaScript dependencies (D3, Observable Plot, Alpine.js, etc.) inlined
- All CSS inlined
- All data files prefetched and embedded as JSON
- Observable Runtime for reactive cell execution
- Interactive data tables and JSON viewers

## How it works

The export CLI:
1. Scans `notebooks/` for all `.notebook.json` files
2. Starts a temporary Eclair server to prefetch data
3. Fetches and caches all CDN dependencies (stored in `.cache/self-contained/`)
4. Bundles ESM modules via `deno_emit`
5. Generates standalone HTML with everything inlined
6. Creates an `index.html` navigation page

## Opening exported files

Self-contained HTML works via `file://` protocol in Chrome. Just double-click the file.

**Note**: Some browsers restrict `file://` access. Chrome works best.

## Updating

After modifying notebooks or data, re-run the export command to regenerate HTML files.

## Templates

See `templates/tier-3-static-export/` for a convenience wrapper script.
