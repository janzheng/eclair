#!/bin/bash
# Eclair Export Script
# Generates self-contained HTML from project notebooks.
#
# Prerequisites:
#   - ECLAIR_PATH set to canonical Eclair directory
#   - Notebooks in ./notebooks/
#
# Usage:
#   ./export.sh              # Self-contained (read-only)
#   ./export.sh interactive  # Lite runner (editable, needs CDN)
#   ./export.sh offline      # Full bundle (editable, fully offline)

set -e

if [ -z "$ECLAIR_PATH" ]; then
  echo "Error: ECLAIR_PATH not set. Set it to your Eclair directory."
  echo "  export ECLAIR_PATH=/path/to/eclair"
  exit 1
fi

if [ ! -f "$ECLAIR_PATH/main.ts" ]; then
  echo "Error: $ECLAIR_PATH/main.ts not found. Check ECLAIR_PATH."
  exit 1
fi

OUTPUT_DIR="./export"
MODE="${1:-self-contained}"

case "$MODE" in
  interactive)
    echo "Exporting as interactive lite-runner..."
    deno run -A "$ECLAIR_PATH/cli/export.ts" --all-notebooks --lite-runner --root . -o "$OUTPUT_DIR"
    ;;
  offline)
    echo "Exporting as fully offline bundle..."
    deno run -A "$ECLAIR_PATH/cli/export.ts" --all-notebooks --full-bundle --root . -o "$OUTPUT_DIR"
    ;;
  *)
    echo "Exporting as self-contained HTML..."
    deno run -A "$ECLAIR_PATH/cli/export.ts" --all-notebooks --self-contained --root . -o "$OUTPUT_DIR"
    ;;
esac

echo ""
echo "Done! Open $OUTPUT_DIR/index.html in a browser."
