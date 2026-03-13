# Celine Notebook: Adoption Guide

Three ways to use Celine in your projects, from full-featured to lightweight.

## Which tier should I use?

| | Tier 1: Full Server | Tier 2: Runtime Only | Tier 3: Static Export |
|---|---|---|---|
| **Use case** | Interactive notebook editing, AI chat, live data | Embed charts in your own web app | Share read-only notebooks with collaborators |
| **Requires** | Deno + canonical Celine repo | Just a `<script>` import | Deno + Celine CLI (one-time generation) |
| **Server** | Yes (Hono) | Your own (or none) | None |
| **Editing** | Full IDE in browser | You build the UI | Read-only (or lite-runner for editable) |
| **Data** | Live fetch via `/data/` endpoint | Your own data pipeline | Prefetched and embedded |
| **Update path** | `git pull` canonical repo | Bump JSR version | Re-run export CLI |
| **Example** | CDC phage project | Research Desk (Damascus) | Exported HTML archives |

## Decision tree

1. **Do you want the full notebook experience?** (editing, AI chat, code execution)
   - Yes -> [Tier 1: Full Server](./tier-1-full-server.md)
2. **Do you have your own web app and just want Celine charts?**
   - Yes -> [Tier 2: Runtime Only](./tier-2-runtime-only.md)
3. **Do you just need to share notebooks as static files?**
   - Yes -> [Tier 3: Static Export](./tier-3-static-export.md)

## Migrating from a full Celine copy?

See [Migration from Copy](./migration-from-copy.md) for step-by-step instructions.

## Templates

Ready-to-use starter files for each tier are in `templates/` at the Celine repo root.
