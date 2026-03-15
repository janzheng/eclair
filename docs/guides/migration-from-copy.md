# Migrating from a Full Eclair Copy

If your project has a complete copy of Eclair (e.g., an `eclair/` directory containing the full app), follow these steps to switch to the JSR package.

## Before you start

1. Ensure Deno is installed
2. Verify `deno run -A jsr:@yawnxyz/eclair --help` works

## Step 1: Identify your project content

Look inside your `eclair/` copy for project-specific files:

| Keep (project content) | Skip (Eclair app files) |
|---|---|
| `notebooks/your-topic/*.notebook.json` | `frontend/`, `cli/`, `src/` |
| `data/your-project-data.json` | `examples/`, `scripts/` (Eclair's) |
| `notebooks/your-topic/_folder.json` | `main.ts`, `deno.json` (Eclair's) |
| Custom scripts in `scripts/` | Sample data (aapl.csv, flare.json, etc.) |

**Tip**: Check which data files your notebooks actually reference. Search for `fetch('/data/` in your `.notebook.json` files to find the data files you need.

## Step 2: Move project content to project root

```bash
# Create directories at project root
mkdir -p notebooks data

# Copy project notebooks (adjust paths for your project)
cp -r eclair/notebooks/your-topic/ notebooks/your-topic/

# Copy project data files (only the ones your notebooks reference)
cp eclair/data/your-project-data.json data/
```

## Step 3: Update deno.json

Replace Eclair copy tasks with JSR imports:

```diff
- "eclair": "cd eclair && deno task dev"
+ "eclair:dev": "deno run -A jsr:@yawnxyz/eclair --root .",
+ "eclair:export": "deno run -A jsr:@yawnxyz/eclair/export --all-notebooks --self-contained --root . -o ./export/"
```

Add the import:

```json
{
  "imports": {
    "@yawnxyz/eclair": "jsr:@yawnxyz/eclair@^0.1"
  }
}
```

## Step 4: Remove .env ECLAIR_PATH

The `ECLAIR_PATH` environment variable is no longer needed. Remove it from `.env` and `.env.example`.

## Step 5: Verify

```bash
# Start Eclair with --root
deno task eclair:dev

# In browser at http://localhost:8030:
# - Notebook list shows your project notebooks
# - Charts render with real data (not empty/error)

# Export test
deno task eclair:export
# Check export/ directory, open a file in browser
```

## Step 6: Remove the copy

Only after Step 5 passes:

```bash
# Create a safety branch first
git checkout -b remove-eclair-copy

# Remove the copy
rm -rf eclair/

# Verify one more time
deno task eclair:dev
```

## Step 7: (Optional) Add config and skill

```bash
# Create eclair.config.ts at project root
# See https://github.com/janzheng/eclair/blob/main/templates/tier-1-full-server/eclair.config.ts

# Copy agent skill template
mkdir -p skills/eclair
# Download SKILL.md from https://github.com/janzheng/eclair/blob/main/templates/skill/SKILL.md
```

## Troubleshooting

| Problem | Fix |
|---|---|
| "Notebooks directory not found" | Ensure `notebooks/` exists at project root |
| "Data file not found" / empty charts | Check that data files are in `data/` and filenames match `fetch('/data/...')` calls in notebooks |
| Port conflict | Set `PORT=8031` in `.env` or shell |
