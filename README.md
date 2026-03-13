# Eclair

Interactive notebook for data visualization using Observable Plot, D3, and more. Built on the Celine runtime ([`@celine/celine`](https://jsr.io/@celine/celine)).

## Quick Start

```bash
# Start the development server
deno task dev

# Server runs at http://localhost:8030
```

## Export Features

### CLI Export Tool

Export notebook examples as images (PNG or SVG) using the CLI tool.

```bash
# Export all examples as PNG (default)
deno task export:examples

# Export with captions (descriptions rendered below charts)
deno task export:examples --caption

# Export as SVG
deno task export:examples --format svg

# Custom output directory
deno task export:examples --output ./my-images

# Custom width
deno task export:examples --width 1200

# Combine options
deno task export:examples --caption --format png --width 800 --output ./exports
```

#### CLI Options

| Option | Alias | Default | Description |
|--------|-------|---------|-------------|
| `--output <dir>` | `-o` | `./examples/images` | Output directory |
| `--format <fmt>` | `-f` | `png` | Output format: `png` or `svg` |
| `--width <px>` | `-w` | `800` | Output width in pixels |
| `--caption` | `-c` | `false` | Include description as caption below chart |
| `--help` | `-h` | - | Show help message |

#### Requirements

- The dev server must be running (`deno task dev`) for data fetching to work
- Server should be accessible at `http://127.0.0.1:8030`

#### Supported Examples

The export tool supports 48 out of 52 examples. The following require WebAssembly runtimes and are skipped with a warning:

- `webRDemo` - WebR (R in WebAssembly)
- `pyodideDemo` - Pyodide (Python in WebAssembly)
- `gaiaDuckDB` - DuckDB (WebAssembly database)
- `sqliteDemo` - SQLite (WebAssembly database)

#### Library Support

The export tool includes mocks for these `celine.library` integrations:

- **Leaflet** (`celine.library.L()`) - Interactive maps
- **Mermaid** (`celine.library.mermaid()`) - Flowcharts and diagrams
- **Graphviz** (`celine.library.dot()`) - DOT language graphs
- **KaTeX** (`celine.library.tex()`) - LaTeX equations
- **Marked** (`celine.library.md()`) - Markdown rendering

### API Endpoints

Export functionality is also available via HTTP API:

```bash
# Export a single cell as image
POST /api/export/cell-image
Content-Type: application/json
{
  "notebookPath": "path/to/notebook.json",
  "cellId": "cell-id",
  "format": "png",
  "width": 800,
  "includeCaption": true
}

# Export notebook as PDF
POST /api/export/pdf
Content-Type: application/json
{
  "notebookPath": "path/to/notebook.json"
}
```

### UI Export

In the notebook UI, each cell has an export button that:
- Captures the cell as a PNG image
- Optionally includes the cell description as a caption
- Copies to clipboard or downloads the file

## Project Structure

```
eclair/
├── cli/                    # CLI tools
│   ├── export.ts          # Single notebook export
│   └── export-examples.ts # Batch example export
├── data/                   # Sample data files (CSV, JSON)
├── examples/              # Example notebooks and images
│   ├── *.example.json     # Example definitions
│   └── images/            # Exported example images
├── frontend/              # Web UI
│   └── src/html/          # HTML partials
├── notebooks/             # User notebooks
├── src/
│   └── export/            # Export module
│       ├── mod.ts         # Main exports
│       ├── capture.ts     # Astral-based capture
│       └── satori-figure.ts # Figure card generation
└── main.ts                # Server entry point
```

## Development

```bash
# Run tests
deno task test

# Type check
deno check main.ts

# Format code
deno fmt
```
