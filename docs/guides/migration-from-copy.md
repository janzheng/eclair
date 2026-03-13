# Migrating from a Full Celine Copy

If your project has a complete copy of Celine (e.g., a `celine-notebook/` directory containing the full app), follow these steps to switch to the `--root` pattern.

## Before you start

1. Ensure you have the canonical Celine repo:
   ```bash
   ls $CELINE_PATH/main.ts  # should exist
   ```
2. Verify Celine works:
   ```bash
   cd $CELINE_PATH && deno task dev
   ```

## Step 1: Identify your project content

Look inside your `celine-notebook/` copy for project-specific files:

| Keep (project content) | Skip (Celine app files) |
|---|---|
| `notebooks/your-topic/*.notebook.json` | `frontend/`, `cli/`, `src/` |
| `data/your-project-data.json` | `examples/`, `scripts/` (Celine's) |
| `notebooks/your-topic/_folder.json` | `main.ts`, `deno.json` (Celine's) |
| Custom scripts in `scripts/` | Sample data (aapl.csv, flare.json, etc.) |

**Tip**: Check which data files your notebooks actually reference. Search for `fetch('/data/` in your `.notebook.json` files to find the data files you need.

## Step 2: Move project content to project root

```bash
# Create directories at project root
mkdir -p notebooks data

# Copy project notebooks (adjust paths for your project)
cp -r celine-notebook/notebooks/your-topic/ notebooks/your-topic/

# Copy project data files (only the ones your notebooks reference)
cp celine-notebook/data/your-project-data.json data/
```

## Step 3: Update deno.json

Replace Celine copy tasks:

```diff
- "celine": "cd celine-notebook && deno task dev"
+ "celine:dev": "deno run -A $CELINE_PATH/main.ts --root .",
+ "celine:export": "deno run -A $CELINE_PATH/cli/export.ts --all-notebooks --self-contained --root . -o ./export/"
```

## Step 4: Add .env

```
CELINE_PATH=/absolute/path/to/celine-notebook
```

Update `.env.example` to document this for collaborators.

## Step 5: Verify

```bash
# Start Celine with --root
deno task celine:dev

# In browser at http://localhost:8030:
# - Notebook list shows your project notebooks
# - Charts render with real data (not empty/error)

# Export test
deno task celine:export
# Check export/ directory, open a file in browser
```

## Step 6: Remove the copy

Only after Step 5 passes:

```bash
# Create a safety branch first
git checkout -b remove-celine-copy

# Remove the copy
rm -rf celine-notebook/

# Verify one more time
deno task celine:dev
```

## Step 7: (Optional) Add config and skill

```bash
# Copy project config template
cp $CELINE_PATH/templates/tier-1-full-server/celine.config.ts .
# Edit with your project name and data paths

# Copy agent skill template
mkdir -p skills/celine-notebook
cp $CELINE_PATH/templates/skill/SKILL.md skills/celine-notebook/
```

## Troubleshooting

| Problem | Fix |
|---|---|
| "Notebooks directory not found" | Ensure `notebooks/` exists at project root |
| "Data file not found" / empty charts | Check that data files are in `data/` and filenames match `fetch('/data/...')` calls in notebooks |
| Port conflict | Set `PORT=8031` in `.env` or shell |
| `$CELINE_PATH` not expanding in deno tasks | Set it in shell profile, not just `.env` |
