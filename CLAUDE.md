# Eclair

Keep this file semantically aligned with `AGENTS.md`. If either file is updated, update the other in the same change.

Interactive notebook platform for data visualization. Built on the Celine runtime (`@celine/celine` on JSR), Observable Plot, D3, Alpine.js, and Pyodide. Deno-native.

## Architecture

- `main.ts` — Hono server and `createApp()` export for programmatic embedding. Serves frontend from Eclair's own directory, content (notebooks, data) from `--root` project directory when provided. Also exposes `/api/data-files` endpoints for listing and uploading data files.
- `cli/export.ts` — Export notebooks as PNG/SVG/PDF/HTML. Supports `--root`, `--all-notebooks`, `--self-contained`, `--lite-runner`, `--full-bundle`.
- `cli/self-contained.ts` — Inlines all JS/CSS dependencies for offline HTML exports.
- `cli/lite-runner-runtime.ts` — Interactive export runtime with CodeMirror editors.
- `frontend/` — HTML partials built via `deno task build:html` into `frontend/index.html`.
- `src/inference.ts` — AI provider abstraction (Anthropic, Groq, custom OpenAI-compatible) for visualization generation. Supports client-side provider overrides.
- `src/config.ts` — Optional `EclairConfig` type and loader for consumer project configs.
- `src/cache/` — In-memory fetch cache (50MB, 5-min TTL).
- `src/queue/` — Task queue with concurrency limits.

## Key paths

When `--root` is provided, Eclair separates app files from project content:
- **App paths** (always from Eclair's directory): `frontend/index.html`, `examples/`
- **Content paths** (from `--root` when provided): `notebooks/`, `data/`

## Running

```bash
deno task dev                                    # Develop Eclair itself (port 8030)
deno task serve                                  # Production mode
deno run -A main.ts --root /path/to/project      # Serve external project content
```

## Exporting

```bash
deno task export:html                            # Export all notebooks as self-contained HTML
deno run -A cli/export.ts -i notebook.json --all -o ./images/   # Export one notebook to images
deno run -A cli/export.ts --all-notebooks --self-contained --root /path -o ./export/
deno run -A cli/export.ts --all-notebooks --lite-runner --root /path -o ./export/    # Interactive
deno run -A cli/export.ts --all-notebooks --full-bundle --root /path -o ./export/    # Fully offline
```

## Testing changes

- After `main.ts` changes: restart server, verify notebook list loads at `localhost:8030`
- After frontend partial changes: `deno task build:html` then reload browser
- After export changes: run `deno task export:html` and open an exported file

## Conventions

- Notebooks: `.notebook.json` files with `cells` array (types: `markdown`, `code`, `python`)
- Pages: `.page.html` files in `notebooks/`
- Slides: `.slides.html` files in `notebooks/`
- Documents: `.doc.md` files in `notebooks/`
- Examples: `.example.json` files in `examples/`
- Data: JSON/JSONL/CSV/TSV/TXT/MD served from `/data/:filename` endpoint; uploadable via `/api/data-files`
- Cross-notebook variables via `@variable_name` syntax
- Python cells run via Pyodide (browser) or UV (`POST /api/python` server-side)

## Cell types and globals

- `code` cells: JS/TS in Observable Runtime. Globals: `Plot`, `d3`, `htl`, `Inputs`, `notebook`, `celine`
- `markdown` cells: CommonMark rendered as HTML
- `python` cells: Pyodide (CPython in WASM). NumPy, pandas, scipy, scikit-learn available.
- Library loaders: `celine.library.L()` (Leaflet), `celine.library.mermaid()`, `celine.library.dot()` (Graphviz), `celine.library.tex()` (KaTeX)

## Environment variables

- `ANTHROPIC_API_KEY` / `OPENAI_API_KEY` / `GROQ_API_KEY` / `CUSTOM_API_KEY` — for AI chat
- `INFERENCE_PROVIDER` — `"anthropic"` (default), `"openai"`, `"groq"`, or `"custom"`
- `ANTHROPIC_MODEL` / `OPENAI_MODEL` / `GROQ_MODEL` / `CUSTOM_MODEL` — override default model names
- `CUSTOM_BASE_URL` — base URL for custom OpenAI-compatible provider
- `PORT` — server port (default 8030)

## Multi-project adoption

Three tiers for using Eclair in other projects — see `docs/guides/README.md`:
1. **Full server**: `deno run -A jsr:@yawnxyz/eclair --root .` — interactive notebooks
2. **Runtime only**: Import `@celine/celine` from JSR — embed charts in your own app
3. **Static export**: `deno run -A jsr:@yawnxyz/eclair/export --all-notebooks --self-contained --root . -o ./export/`

Published on JSR as `@yawnxyz/eclair`. Source: https://github.com/janzheng/eclair

See also: `docs/multi-project-architecture.md`, `templates/`

## Templates and skills

- `templates/` — Starter files for each adoption tier, plus an agent skill template
- `templates/skill/SKILL.md` — Agent skill for working with Eclair notebooks (download from GitHub repo or copy from templates/)
