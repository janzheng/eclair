# Eclair Templates

Starter files for adopting Eclair in your project. Copy the tier that matches your needs.

See [docs/guides/README.md](../docs/guides/README.md) for help choosing a tier.

## Tier 1: Full Server

Copy `tier-1-full-server/` contents to your project root. Gives you the full interactive notebook experience via `deno run -A jsr:@yawnxyz/eclair --root .`.

```bash
# From the Eclair repo or download from https://github.com/janzheng/eclair/tree/main/templates
cp -r templates/tier-1-full-server/* .
# Edit deno.json and eclair.config.ts for your project
```

## Tier 2: Runtime Only

Copy `tier-2-runtime-only/` for a minimal example of embedding Eclair charts in your own web app via JSR import.

```bash
cp -r templates/tier-2-runtime-only/ ./eclair-example/
# Open index.html in a browser to see it work
```

## Tier 3: Static Export

Copy `tier-3-static-export/` for a convenience script that wraps the export CLI.

```bash
cp templates/tier-3-static-export/export.sh ./
chmod +x export.sh
./export.sh
```

## Agent Skill

Copy `skill/SKILL.md` into your project's skills directory so agents know how to work with Eclair notebooks.

```bash
mkdir -p skills/eclair
# Download from GitHub or copy from templates/
cp templates/skill/SKILL.md skills/eclair/
```

Templates and skills are also available at: https://github.com/janzheng/eclair/tree/main/templates
