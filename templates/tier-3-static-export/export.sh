#!/bin/bash
# Celine Notebook Export Script
# Generates self-contained HTML from project notebooks.
#
# Prerequisites:
#   - CELINE_PATH set to canonical Celine Notebook directory
#   - Notebooks in ./notebooks/
#
# Usage:
#   ./export.sh              # Self-contained (read-only)
#   ./export.sh interactive  # Lite runner (editable, needs CDN)
#   ./export.sh offline      # Full bundle (editable, fully offline)

set -e

if [ -z "$CELINE_PATH" ]; then
  echo "Error: CELINE_PATH not set. Set it to your Celine Notebook directory."
  echo "  export CELINE_PATH=/path/to/celine-notebook"
  exit 1
fi

if [ ! -f "$CELINE_PATH/main.ts" ]; then
  echo "Error: $CELINE_PATH/main.ts not found. Check CELINE_PATH."
  exit 1
fi

OUTPUT_DIR="./export"
MODE="${1:-self-contained}"

case "$MODE" in
  interactive)
    echo "Exporting as interactive lite-runner..."
    deno run -A "$CELINE_PATH/cli/export.ts" --all-notebooks --lite-runner --root . -o "$OUTPUT_DIR"
    ;;
  offline)
    echo "Exporting as fully offline bundle..."
    deno run -A "$CELINE_PATH/cli/export.ts" --all-notebooks --full-bundle --root . -o "$OUTPUT_DIR"
    ;;
  *)
    echo "Exporting as self-contained HTML..."
    deno run -A "$CELINE_PATH/cli/export.ts" --all-notebooks --self-contained --root . -o "$OUTPUT_DIR"
    ;;
esac

echo ""
echo "Done! Open $OUTPUT_DIR/index.html in a browser."
