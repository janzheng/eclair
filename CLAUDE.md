# Eclair

Interactive notebook platform for data visualization. Built on the Celine runtime (`@celine/celine` on JSR), Observable Plot, D3, Alpine.js. Deno-native.

## Architecture

- `main.ts` — Hono server. Serves frontend from Eclair's own directory, content (notebooks, data) from `--root` project directory when provided.
- `cli/export.ts` — Export notebooks as PNG/SVG/PDF/HTML. Supports `--root`, `--all-notebooks`, `--self-contained`, `--lite-runner`, `--full-bundle`.
- `cli/self-contained.ts` — Inlines all JS/CSS dependencies for offline HTML exports.
- `cli/lite-runner-runtime.ts` — Interactive export runtime with CodeMirror editors.
- `frontend/` — HTML partials built via `deno task build:html` into `frontend/index.html`.
- `src/inference.ts` — AI provider abstraction (Anthropic, Groq) for visualization generation.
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
- Slides: `.slides.json` files in `notebooks/`
- Examples: `.example.json` files in `examples/`
- Data: JSON/CSV served from `/data/:filename` endpoint
- Cross-notebook variables via `@variable_name` syntax

## Environment variables

- `ANTHROPIC_API_KEY` / `GROQ_API_KEY` — for AI chat
- `INFERENCE_PROVIDER` — `"anthropic"` (default) or `"groq"`
- `PORT` — server port (default 8030)

## Multi-project adoption

Three tiers for using Eclair in other projects — see `docs/guides/README.md`:
1. **Full server**: `$ECLAIR_PATH/main.ts --root .` — interactive notebooks
2. **Runtime only**: Import `@celine/celine` from JSR — embed charts in your own app
3. **Static export**: Generate self-contained HTML via CLI

See also: `docs/multi-project-architecture.md`, `templates/`
