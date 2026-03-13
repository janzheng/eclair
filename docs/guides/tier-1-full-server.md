# Tier 1: Full Server

Use the full Eclair server to get interactive notebook editing, AI-assisted visualization, live data exploration, and all export capabilities.

## When to use

- Research projects that need interactive data notebooks
- Projects where agents (Claude, Codex) create and edit notebooks
- When you want the full Eclair UI (sidebar, settings, AI chat)

## Prerequisites

- Deno installed
- Canonical Eclair repo cloned locally

## Setup

### 1. Set ECLAIR_PATH

Add to your shell profile (`~/.zshrc`, `~/.bashrc`):

```bash
export ECLAIR_PATH="$HOME/Desktop/Projects/_deno/design-apps/eclair"
```

Or set it per-project in `.env`:

```
ECLAIR_PATH=/absolute/path/to/eclair
```

**Note**: `$ECLAIR_PATH` must be set in the shell environment (not just `.env`) for `deno task` to expand it. If using `.env`, you'll need to `source .env` first or use full paths in tasks.

### 2. Create project structure

```
my-project/
├── deno.json
├── .env
├── .env.example
├── eclair.config.ts    (optional)
├── notebooks/
│   └── topic/
│       ├── _folder.json
│       └── analysis.notebook.json
├── data/
│   └── processed-data.json
├── scripts/             (optional)
│   └── sync-lab-data.ts
└── export/              (generated)
```

### 3. Create deno.json

```json
{
  "tasks": {
    "eclair:dev": "deno run -A $ECLAIR_PATH/main.ts --root .",
    "eclair:export": "deno run -A $ECLAIR_PATH/cli/export.ts --all-notebooks --self-contained --root . -o ./export/",
    "eclair:export:interactive": "deno run -A $ECLAIR_PATH/cli/export.ts --all-notebooks --lite-runner --root . -o ./export/"
  }
}
```

### 4. Add .env.example (commit this)

```
ECLAIR_PATH=/absolute/path/to/eclair
ANTHROPIC_API_KEY=sk-...   # optional, for AI chat
```

### 5. (Optional) Add eclair.config.ts

```typescript
export default {
  project: "my-project-name",
  data: {
    liveBundle: "./data/project-data.json",
    outputsDir: "./outputs",
  },
  notebookPolicy: {
    defaultMode: "edit-existing",
    requireDataBackedCharts: true,
    exportSmokeTest: true,
  },
};
```

This config is loaded by Eclair at startup and exposed via `/api/config`. The `notebookPolicy` fields are informational — they guide agent skills but aren't enforced by the server.

### 6. Create a notebook

Create `notebooks/topic/_folder.json`:
```json
{ "name": "My Topic", "icon": "mdi:chart-line", "order": 0 }
```

Create `notebooks/topic/analysis.notebook.json`:
```json
{
  "name": "Analysis",
  "order": 0,
  "autoRun": true,
  "cells": [
    {
      "id": "intro",
      "type": "markdown",
      "content": "# My Analysis\nThis notebook explores the project data.",
      "order": 0
    },
    {
      "id": "chart1",
      "type": "code",
      "content": "const data = await fetch('/data/processed-data.json').then(r => r.json());\nreturn Plot.plot({ marks: [Plot.dot(data, { x: 'x', y: 'y' })] });",
      "order": 1
    }
  ]
}
```

### 7. Run

```bash
deno task eclair:dev
# Open http://localhost:8030
```

## How --root works

Eclair always serves its own frontend (HTML, JS, CSS, examples) from its install directory. When `--root` is provided, notebook and data content comes from the project directory instead:

| Path | Source |
|------|--------|
| `frontend/index.html` | Eclair's directory |
| `examples/` | Eclair's directory |
| `notebooks/` | `--root` directory |
| `data/` | `--root` directory |

## Updating

When Eclair gets new features:

```bash
cd $ECLAIR_PATH
git pull
```

Your project automatically uses the updated Eclair on next `deno task eclair:dev`.

## Templates

Copy from `$ECLAIR_PATH/templates/tier-1-full-server/` for a ready-to-use starter.
