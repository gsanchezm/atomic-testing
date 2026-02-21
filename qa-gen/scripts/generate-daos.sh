#!/usr/bin/env bash
set -euo pipefail

# Default input file but allows overriding
API_DOC_INPUT="${1:-qa-gen/inputs/api-docs.md}"
OUT_DIR="src/api/client"

echo "== Generating DAOs from OpenAPI Documentation =="

DOCS_URL="$API_DOC_INPUT"
if [[ -f "$API_DOC_INPUT" ]]; then
  # Check if file contains a URL reference
  EXTRACTED_URL=$(grep -E '^API_DOC_URL:\s*' "$API_DOC_INPUT" 2>/dev/null | sed 's/^API_DOC_URL:\s*//' | xargs)
  if [[ -n "${EXTRACTED_URL:-}" ]]; then
    echo "Detected URL reference in $API_DOC_INPUT: $EXTRACTED_URL"
    DOCS_URL="$EXTRACTED_URL"
  else
    # Treat the file itself as the specs (if it's yaml/json)
    DOCS_URL="$API_DOC_INPUT"
  fi
fi

echo "Target: $DOCS_URL"

mkdir -p "$OUT_DIR"

# Using pnpm dlx to run openapi-typescript-codegen without permanent installation
# If openapi.json is not the correct path, try pointing to the raw JSON spec directly.
pnpm dlx openapi-typescript-codegen --input "$DOCS_URL" --output "$OUT_DIR" --client fetch

echo "== DAOs generated successfully in $OUT_DIR == "
