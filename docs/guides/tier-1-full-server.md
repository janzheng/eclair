# Tier 1: Full Server

Use the full Eclair server to get interactive notebook editing, AI-assisted visualization, live data exploration, and all export capabilities.

## When to use

- Research projects that need interactive data notebooks
- Projects where agents (Claude, Codex) create and edit notebooks
- When you want the full Eclair UI (sidebar, settings, AI chat)

## Prerequisites

- Deno installed

## Setup

### 1. Create project structure

```
my-project/
├── deno.json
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

### 2. Create deno.json

```json
{
  "imports": {
    "@yawnxyz/eclair": "jsr:@yawnxyz/eclair@^0.1"
  },
  "tasks": {
    "eclair:dev": "deno run -A jsr:@yawnxyz/eclair --root .",
    "eclair:export": "deno run -A jsr:@yawnxyz/eclair/export --all-notebooks --self-contained --root . -o ./export/",
    "eclair:export:interactive": "deno run -A jsr:@yawnxyz/eclair/export --all-notebooks --lite-runner --root . -o ./export/"
  }
}
```

### 3. Add .env.example (commit this)

```
ANTHROPIC_API_KEY=sk-...   # optional, for AI chat
```

### 4. (Optional) Add eclair.config.ts

```typescript
import type { EclairConfig } from "@yawnxyz/eclair/config";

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
} satisfies EclairConfig;
```

This config is loaded by Eclair at startup and exposed via `/api/config`. The `notebookPolicy` fields are informational — they guide agent skills but aren't enforced by the server.

### 5. Create a notebook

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

### 6. Run

```bash
deno task eclair:dev
# Open http://localhost:8030
```

## How --root works

Eclair always serves its own frontend (HTML, JS, CSS, examples) from its package directory. When `--root` is provided, notebook and data content comes from the project directory instead:

| Path | Source |
|------|--------|
| `frontend/index.html` | Eclair package |
| `examples/` | Eclair package |
| `notebooks/` | `--root` directory |
| `data/` | `--root` directory |

## Updating

Eclair updates automatically when you bump the version in `deno.json` or use `@^0.1` (picks up patch releases).

## Templates

See `templates/tier-1-full-server/` in the [Eclair repo](https://github.com/janzheng/eclair) for a ready-to-use starter.
