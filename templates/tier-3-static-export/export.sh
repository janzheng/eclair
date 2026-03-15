#!/bin/bash
# Eclair Export Script
# Generates self-contained HTML from project notebooks.
#
# Prerequisites:
#   - Deno installed
#   - Notebooks in ./notebooks/
#
# Usage:
#   ./export.sh              # Self-contained (read-only)
#   ./export.sh interactive  # Lite runner (editable, needs CDN)
#   ./export.sh offline      # Full bundle (editable, fully offline)

set -e

OUTPUT_DIR="./export"
MODE="${1:-self-contained}"

case "$MODE" in
  interactive)
    echo "Exporting as interactive lite-runner..."
    deno run -A jsr:@yawnxyz/eclair/export --all-notebooks --lite-runner --root . -o "$OUTPUT_DIR"
    ;;
  offline)
    echo "Exporting as fully offline bundle..."
    deno run -A jsr:@yawnxyz/eclair/export --all-notebooks --full-bundle --root . -o "$OUTPUT_DIR"
    ;;
  *)
    echo "Exporting as self-contained HTML..."
    deno run -A jsr:@yawnxyz/eclair/export --all-notebooks --self-contained --root . -o "$OUTPUT_DIR"
    ;;
esac

echo ""
echo "Done! Open $OUTPUT_DIR/index.html in a browser."
