# Celine Notebook Templates

Starter files for adopting Celine in your project. Copy the tier that matches your needs.

See [docs/guides/README.md](../docs/guides/README.md) for help choosing a tier.

## Tier 1: Full Server

Copy `tier-1-full-server/` contents to your project root. Gives you the full interactive notebook experience via `$CELINE_PATH/main.ts --root .`.

```bash
cp -r $CELINE_PATH/templates/tier-1-full-server/* .
# Edit deno.json, .env.example, and celine.config.ts for your project
```

## Tier 2: Runtime Only

Copy `tier-2-runtime-only/` for a minimal example of embedding Celine charts in your own web app via JSR import.

```bash
cp -r $CELINE_PATH/templates/tier-2-runtime-only/ ./celine-example/
# Open index.html in a browser to see it work
```

## Tier 3: Static Export

Copy `tier-3-static-export/` for a convenience script that wraps the export CLI.

```bash
cp $CELINE_PATH/templates/tier-3-static-export/export.sh ./
chmod +x export.sh
./export.sh
```

## Agent Skill

Copy `skill/SKILL.md` into your project's skills directory so agents know how to work with Celine notebooks.

```bash
mkdir -p skills/celine-notebook
cp $CELINE_PATH/templates/skill/SKILL.md skills/celine-notebook/
```
