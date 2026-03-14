# Eclair

Interactive notebook platform for data visualization. Built on the [Celine runtime](https://jsr.io/@celine/celine) with Observable Plot, D3, Alpine.js, and Pyodide. Deno-native.

## Quick Start

```bash
# Start the development server
deno task dev

# Server runs at http://localhost:8030
```

## Features

### Cell Types

- **Code** — JavaScript/TypeScript cells running in the Observable Runtime. Full access to Plot, D3, htl, and Inputs.
- **Markdown** — Rich text cells with CommonMark rendering.
- **Python** — Python cells via Pyodide (CPython in WebAssembly). NumPy, pandas, scipy, scikit-learn, and 100+ packages available.

### Reactive Cells & @Variables

Cells can be named to create reactive dependencies using `@variable` syntax. Execution is topological — cells re-run when their dependencies change, regardless of document order.

```javascript
// Cell named "params"
return { amplitude: 3, frequency: 1.5 };

// Another cell — automatically re-executes when params changes
const { amplitude, frequency } = @params;
return Plot.plot({ marks: [Plot.line(data, { x: "t", y: d => amplitude * Math.sin(frequency * d.t) })] });
```

### Interactive Inputs

Marimo-style reactive inputs that drive downstream cells:

```javascript
// Slider, dropdown, color picker, buttons
return Inputs.range([0, 10], { label: "Amplitude", step: 0.1, value: 3 });
```

### Smart Output Rendering

- **Arrays of objects** → searchable, sortable, paginated data table
- **Plain objects** → JSON viewer with syntax highlighting
- **DOM nodes** → direct render (charts, HTML elements)
- **Markdown** → rendered HTML
- **Errors** → formatted stack traces

### Data Files

Load CSV, JSON, JSONL, TSV, Markdown, and plain text files. Data files are served from the `data/` directory and accessible as `@filename` variables in any notebook.

```javascript
// Fetch directly
const data = await fetch('/data/aapl.csv').then(r => r.text());

// Or reference by @slug (auto-parsed)
const stocks = @aapl;
```

Upload data via the UI with drag-and-drop or the inline Monaco editor.

### Charts & Visualization

**Observable Plot** (primary) — 30+ mark types including line, bar, dot, area, cell (heatmap), box, density, contour, tree, geo, image, vector, waffle, and more. Faceting, scales, tips, crosshairs, and trend lines built in.

**D3** — Full D3 v7+ for custom SVG visualizations, layouts (pie, sankey, treemap, force), geo projections, and scales.

**Built-in globals:** `Plot`, `d3`, `htl`, `Inputs`, `notebook`

### AI Chat

Generate visualization code from natural language. Supports Anthropic Claude, OpenAI, and Groq as inference providers. The AI has context about your notebook cells, @variables, and available data files.

```bash
# Configure in .env
ANTHROPIC_API_KEY=sk-...
OPENAI_API_KEY=sk-...
INFERENCE_PROVIDER=anthropic  # or "openai", "groq", "custom"

# Custom OpenAI-compatible provider (OpenRouter, Together, local, etc.)
CUSTOM_API_KEY=sk-...
CUSTOM_BASE_URL=https://openrouter.ai/api/v1
CUSTOM_MODEL=gpt-4o
```

API keys can also be configured in the UI settings panel (stored in browser localStorage).

### Python in the Browser

Full CPython via Pyodide — no server required. First load downloads the runtime (~10MB, cached), then cells reuse the interpreter.

```javascript
// Cell named "py" — loads Pyodide once
const pyodide = await loadPyodide();
return { run, runWithPackages };

// Other cells use @py
const result = await @py.runWithPackages(['numpy', 'pandas'], `
  import numpy as np
  import pandas as pd
  df = pd.DataFrame({'x': np.random.randn(100)})
  df.describe().to_dict()
`);
```

Server-side Python execution is also available via UV (`POST /api/python`).

## Example Notebooks

Eclair ships with built-in example notebooks demonstrating key capabilities:

| Notebook | Highlights |
|----------|-----------|
| **Data Visualization Basics** | Line charts, heatmaps, data-driven styling |
| **Science Examples** | Volcano plots, phage-bacteria heatmaps, linked growth curves |
| **Working with APIs** | REST API fetching, data tables, penguins scatterplot |
| **Stock Charts** | Candlestick, Bollinger Bands, MACD/RSI, Bloomberg-style dashboards |
| **Reactive Cells Demo** | Sine wave with reactive parameters, chained dependencies |
| **Interactive Inputs Demo** | Sliders, color pickers, dropdowns driving reactive plots |
| **Micrograd Neural Network** | Autograd engine, MLP training, decision boundary visualization |
| **Python in the Browser** | NumPy stats, pandas DataFrames, classic algorithms |

Plus 52 standalone example snippets covering financial charts, scientific visualizations, network graphs, maps, diagrams, and more.

## Content Formats

- **Notebooks** — `.notebook.json` files with a `cells` array
- **Pages** — `.page.html` files for custom HTML dashboards
- **Slides** — `.slides.html` files for presentations
- **Documents** — `.doc.md` files for markdown documentation

All content types appear in the sidebar and are served from the `notebooks/` directory.

## Export

### Self-Contained HTML

```bash
deno task export:html                              # All notebooks → offline HTML
```

Three HTML export modes:

| Mode | Flag | Description |
|------|------|-------------|
| **Self-contained** | `--self-contained` | All JS/CSS inlined, offline-ready |
| **Lite-runner** | `--lite-runner` | Interactive CodeMirror editors with run buttons |
| **Full-bundle** | `--full-bundle` | Lite-runner + all dependencies bundled (no CDN) |

### Images & PDF

```bash
deno task export:examples                          # All examples → PNG
deno task export:examples --format svg             # All examples → SVG
deno task export:pdf                               # Notebook → PDF

# Single notebook/cell
deno run -A cli/export.ts -i notebook.json --all -o ./images/
deno run -A cli/export.ts -i notebook.json -c cell-id -o cell.png
```

### Export API

```bash
POST /api/export/cell-image   # Single cell → PNG/SVG
POST /api/export/pdf          # Notebook → PDF
```

### CLI Options

| Option | Alias | Default | Description |
|--------|-------|---------|-------------|
| `--output <dir>` | `-o` | `./examples/images` | Output directory |
| `--format <fmt>` | `-f` | `png` | `png`, `svg`, or `pdf` |
| `--width <px>` | `-w` | `800` | Output width in pixels |
| `--caption` | `-c` | `false` | Include description as caption |
| `--self-contained` | | `false` | Inline all dependencies |
| `--lite-runner` | | `false` | Interactive export with editors |
| `--full-bundle` | | `false` | Fully offline interactive export |
| `--all-notebooks` | | `false` | Export all notebooks in directory |
| `--root <path>` | | `.` | Project root for content resolution |

## Multi-Project Support

Use Eclair in your own projects at three levels:

### Tier 1: Full Server

Run Eclair's server pointing at your project directory:

```bash
deno run -A $ECLAIR_PATH/main.ts --root .
```

Your project provides `notebooks/` and `data/`; Eclair provides the UI, runtime, and AI chat.

### Tier 2: Runtime Only

Import the Celine runtime directly from JSR to embed charts in your own app:

```html
<script type="module">
  import { Runtime } from "https://esm.sh/jsr/@celine/celine";
</script>
```

### Tier 3: Static Export

Generate self-contained HTML files from notebooks — no server needed to view:

```bash
deno run -A $ECLAIR_PATH/cli/export.ts --all-notebooks --self-contained --root . -o ./export/
```

See `templates/` for starter projects at each tier.

### Project Configuration

Create an `eclair.config.ts` at your project root:

```typescript
export default {
  project: "My Project",
  data: { liveBundle: "path/to/data" },
  server: { port: 8030 }
};
```

## Library Integrations

The notebook runtime includes library loaders for:

- **Leaflet** (`celine.library.L()`) — Interactive maps
- **Mermaid** (`celine.library.mermaid()`) — Flowcharts and diagrams
- **Graphviz** (`celine.library.dot()`) — DOT language graphs
- **KaTeX** (`celine.library.tex()`) — LaTeX equations
- **Marked** (`celine.library.md()`) — Markdown rendering

## Server API

| Endpoint | Description |
|----------|-------------|
| `GET /` | Serve frontend |
| `GET /api/tree` | Notebook directory tree |
| `GET /api/config` | Project configuration |
| `GET /data/:filename` | Serve data files |
| `POST /api/chat` | AI chat (Claude/Groq) |
| `POST /api/execute` | Run JS in isolated Deno subprocess |
| `POST /api/python` | Run Python via UV |
| `POST /api/fetch` | CORS-friendly fetch proxy with caching |
| `POST /api/export/cell-image` | Export cell as PNG/SVG |
| `POST /api/export/pdf` | Export notebook as PDF |
| `GET /api/cache/stats` | Cache hit/miss stats |
| `POST /api/cache/clear` | Clear fetch cache |

## Project Structure

```
eclair/
├── main.ts                    # Hono server entry point
├── cli/
│   ├── export.ts              # Export CLI (PNG, SVG, PDF, HTML)
│   ├── export-examples.ts     # Batch example export
│   ├── self-contained.ts      # Inline all dependencies for offline HTML
│   └── lite-runner-runtime.ts # Interactive export runtime (CodeMirror)
├── frontend/
│   └── src/html/
│       ├── partials/          # HTML partials (sidebar, chat, settings, modals)
│       └── index.template.html
├── notebooks/
│   └── examples/              # Built-in example notebooks
├── examples/
│   ├── *.example.json         # 52 example snippets
│   └── images/                # Exported example images
├── data/                      # Sample data files (CSV, JSON, TSV)
├── src/
│   ├── inference.ts           # AI provider abstraction
│   ├── config.ts              # Project config loader
│   ├── cache/                 # In-memory fetch cache
│   └── queue/                 # Task queue with concurrency limits
├── templates/                 # Starter projects for each adoption tier
└── docs/                      # Architecture and guide documentation
```

## Development

```bash
deno task dev              # Dev server with watch mode
deno task build:html       # Build frontend from partials
deno task serve            # Production server
deno task test             # Run tests
deno fmt                   # Format code
deno check main.ts         # Type check
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `ANTHROPIC_API_KEY` | — | Claude API key for AI chat |
| `OPENAI_API_KEY` | — | OpenAI API key |
| `GROQ_API_KEY` | — | Groq API key (alternative provider) |
| `INFERENCE_PROVIDER` | `anthropic` | `"anthropic"`, `"openai"`, `"groq"`, or `"custom"` |
| `ANTHROPIC_MODEL` | `claude-sonnet-4-20250514` | Override default Anthropic model |
| `OPENAI_MODEL` | `gpt-5.4` | Override default OpenAI model |
| `GROQ_MODEL` | `llama3-70b-8192` | Override default Groq model |
| `CUSTOM_API_KEY` | — | API key for custom OpenAI-compatible provider |
| `CUSTOM_BASE_URL` | — | Base URL for custom provider |
| `CUSTOM_MODEL` | `gpt-4o` | Model name for custom provider |
| `PORT` | `8030` | Server port |
| `ECLAIR_PATH` | — | Path to Eclair install (for `--root` projects) |

## Templates & Agent Skills

The `templates/` directory contains starter files for each adoption tier:

```bash
cp -r $ECLAIR_PATH/templates/tier-1-full-server/* .    # Full server project
cp -r $ECLAIR_PATH/templates/tier-2-runtime-only/ ./    # Chart embedding example
cp $ECLAIR_PATH/templates/tier-3-static-export/export.sh ./  # Export script
```

An agent skill template is also included for projects that use AI coding assistants (Claude Code, etc.):

```bash
mkdir -p skills/eclair
cp $ECLAIR_PATH/templates/skill/SKILL.md skills/eclair/
```

The skill teaches agents how to edit notebooks, validate data references, and run exports for the correct tier.

### Installing the Eclair Skill for Claude Code

To give Claude Code knowledge of Eclair's notebook format and APIs, install the agent skill into your project:

```bash
# From your project directory
mkdir -p .claude/skills/eclair
cp $ECLAIR_PATH/templates/skill/SKILL.md .claude/skills/eclair/SKILL.md
```

Once installed, Claude Code will automatically use the skill when working with `.notebook.json` files, data references, and export commands.

<!-- TODO: Update templates and skill to use JSR imports (@celine/eclair) instead of $ECLAIR_PATH file references once published to JSR -->
