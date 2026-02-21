#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   export LLM_CMD="claude -p --model claude-opus-4-6"
#   bash qa-gen/scripts/run-all.sh qa-gen/inputs/prd.md
#
# Optional envs:
#   BATCH_SIZE=4
#   API_DOCS=qa-gen/inputs/api-docs.md   (API docs input, default: qa-gen/inputs/api-docs.md)
#   ONLY_SLICE_IDS="auth-sign-in,catalog-localization"
#   SKIP_EXTRACT=1   (if you already have slicespec.json)
#   SKIP_MINIFY=1    (if you already have slicespec.min.json)
#   VERBOSE=1        (show detailed output)

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
QAGEN="$REPO_ROOT/qa-gen"
OUT="$QAGEN/out"
PRD="${1:-$QAGEN/inputs/prd.md}"
API_DOCS_INPUT="${API_DOCS:-$QAGEN/inputs/api-docs.md}"

BATCH_SIZE="${BATCH_SIZE:-4}"
export VERBOSE="${VERBOSE:-0}"

if [[ -z "${LLM_CMD:-}" ]]; then
  echo "ERROR: set LLM_CMD first." >&2
  echo "Example:" >&2
  echo "  export LLM_CMD=\"claude -p --model claude-opus-4-6\"" >&2
  echo "  export LLM_CMD=\"ollama run llama3.1\"" >&2
  exit 1
fi

# Unset CLAUDECODE to allow nested claude CLI invocations
unset CLAUDECODE 2>/dev/null || true

mkdir -p "$OUT"

# --------------------------
# PRD URL pre-fetch (resolves URL-based PRDs to actual content)
# --------------------------
PRD_RESOLVED="$PRD"
if [[ -f "$PRD" ]]; then
  # Check if PRD file contains a URL reference
  PRD_URL=$(grep -E '^PRD_URL:\s*' "$PRD" 2>/dev/null | sed 's/^PRD_URL:\s*//' | xargs)
  if [[ -n "${PRD_URL:-}" ]]; then
    echo "== PRD: Detected URL reference: $PRD_URL =="

    # Convert GitHub blob URLs to raw URLs
    RAW_URL="$PRD_URL"
    if [[ "$RAW_URL" == *"github.com"*"/blob/"* ]]; then
      RAW_URL="${RAW_URL/github.com/raw.githubusercontent.com}"
      RAW_URL="${RAW_URL/\/blob\///}"
    fi

    PRD_FETCHED="$OUT/prd-fetched.md"
    echo "   Fetching: $RAW_URL"
    if curl -fsSL "$RAW_URL" -o "$PRD_FETCHED" 2>/dev/null; then
      echo "   OK: saved to $PRD_FETCHED ($(wc -c < "$PRD_FETCHED" | xargs) bytes)"
      PRD_RESOLVED="$PRD_FETCHED"
    elif command -v gh &>/dev/null; then
      echo "   curl failed, trying gh CLI..."
      # Extract owner/repo/path from GitHub URL
      GH_PATH=$(echo "$PRD_URL" | sed -E 's|https://github.com/([^/]+)/([^/]+)/blob/([^/]+)/(.+)|\1/\2/contents/\4|')
      if gh api "repos/$GH_PATH" --jq '.content' 2>/dev/null | base64 -d > "$PRD_FETCHED" 2>/dev/null; then
        echo "   OK: fetched via gh CLI"
        PRD_RESOLVED="$PRD_FETCHED"
      else
        echo "   WARN: Could not fetch PRD URL. Using raw prd.md file as-is." >&2
      fi
    else
      echo "   WARN: Could not fetch PRD URL (no curl success, no gh CLI). Using raw prd.md." >&2
    fi
  fi
fi

# --------------------------
# API Docs pre-fetch (resolves URL-based API docs to actual content)
# --------------------------
API_DOCS_RESOLVED=""
if [[ -f "$API_DOCS_INPUT" ]]; then
  API_DOC_URL=$(grep -E '^API_DOC_URL:\s*' "$API_DOCS_INPUT" 2>/dev/null | sed 's/^API_DOC_URL:\s*//' | xargs)
  if [[ -n "${API_DOC_URL:-}" ]]; then
    echo "== API Docs: Detected URL reference: $API_DOC_URL =="
    API_DOCS_FETCHED="$OUT/api-docs-fetched.json"
    echo "   Fetching: $API_DOC_URL"
    if curl -fsSL "$API_DOC_URL" -o "$API_DOCS_FETCHED" 2>/dev/null; then
      echo "   OK: saved to $API_DOCS_FETCHED ($(wc -c < "$API_DOCS_FETCHED" | xargs) bytes)"
      API_DOCS_RESOLVED="$API_DOCS_FETCHED"
    else
      echo "   WARN: Could not fetch API docs URL. DAOs will use TODO placeholders." >&2
    fi
  fi
fi

echo "== QA-GEN :: START =="

# --------------------------
# Phase 1: Extract slices
# --------------------------
if [[ "${SKIP_EXTRACT:-0}" != "1" ]]; then
  echo "== Phase 1: Extract slicespec =="
  EXTRACT_INPUTS=("$PRD_RESOLVED")
  if [[ -n "$API_DOCS_RESOLVED" ]]; then
    EXTRACT_INPUTS+=("$API_DOCS_RESOLVED")
    echo "   Including API docs in extraction"
  fi
  bash "$QAGEN/scripts/run.sh" "$QAGEN/prompts/01-EXTRACT-SLICES.md" "${EXTRACT_INPUTS[@]}" > "$OUT/01-extract.out.txt"

  node "$QAGEN/scripts/split-output.js" < "$OUT/01-extract.out.txt"

  # Verify extraction produced slicespec.json
  if [[ ! -f "$QAGEN/specs/slicespec.json" ]]; then
    echo "ERROR: Phase 1 did not produce slicespec.json." >&2
    echo "       Check $OUT/01-extract.out.txt for LLM output." >&2
    echo "       First 300 chars:" >&2
    head -c 300 "$OUT/01-extract.out.txt" >&2
    echo "" >&2
    exit 1
  fi
else
  echo "== Phase 1: SKIPPED (SKIP_EXTRACT=1) =="
fi

# --------------------------
# Phase 2: Minify slicespec
# --------------------------
if [[ "${SKIP_MINIFY:-0}" != "1" ]]; then
  echo "== Phase 2: Minify slicespec =="
  node "$QAGEN/scripts/build-slicespec-min.js" --in "$QAGEN/specs/slicespec.json" --out "$QAGEN/specs/slicespec.min.json"
else
  echo "== Phase 2: SKIPPED (SKIP_MINIFY=1) =="
fi

# --------------------------
# Load slice ids
# --------------------------
if [[ ! -f "$QAGEN/specs/slicespec.min.json" ]]; then
  echo "ERROR: missing $QAGEN/specs/slicespec.min.json" >&2
  exit 1
fi

# Compatible with bash 3.x (macOS default) — no mapfile needed
ALL_IDS=()
while IFS= read -r line; do
  ALL_IDS+=("$line")
done < <(
  node --input-type=module -e '
    import fs from "node:fs";
    const p = process.argv[1];
    const spec = JSON.parse(fs.readFileSync(p,"utf8"));
    for (const s of (spec.slices || [])) console.log(s.id);
  ' "$QAGEN/specs/slicespec.min.json"
)

if [[ "${#ALL_IDS[@]}" -eq 0 ]]; then
  echo "ERROR: slicespec.min.json has no slices." >&2
  exit 1
fi

# Optional filter
if [[ -n "${ONLY_SLICE_IDS:-}" ]]; then
  IFS=',' read -r -a FILTER <<< "$ONLY_SLICE_IDS"
  for i in "${!FILTER[@]}"; do FILTER[$i]="$(echo "${FILTER[$i]}" | xargs)"; done

  FILTERED=()
  for id in "${ALL_IDS[@]}"; do
    for f in "${FILTER[@]}"; do
      if [[ "$id" == "$f" ]]; then FILTERED+=("$id"); fi
    done
  done
  ALL_IDS=("${FILTERED[@]}")
fi

if [[ "${#ALL_IDS[@]}" -eq 0 ]]; then
  echo "ERROR: after ONLY_SLICE_IDS filter, there are no slice IDs to generate." >&2
  exit 1
fi

echo "== Phase 3: Generate slices in batches (BATCH_SIZE=$BATCH_SIZE) =="
echo "   Total slices: ${#ALL_IDS[@]} -> $(( (${#ALL_IDS[@]} + BATCH_SIZE - 1) / BATCH_SIZE )) batch(es)"
TOTAL="${#ALL_IDS[@]}"
BATCH_NO=1
i=0

while [[ $i -lt $TOTAL ]]; do
  batch=( "${ALL_IDS[@]:i:BATCH_SIZE}" )

  # Build JSON array string: ["a","b"] — with proper escaping
  json='['
  for j in "${!batch[@]}"; do
    item="${batch[$j]}"
    # Escape backslashes first, then double quotes
    item="${item//\\/\\\\}"
    item="${item//\"/\\\"}"
    if [[ $j -gt 0 ]]; then json+=','; fi
    json+="\"$item\""
  done
  json+=']'

  OUT_FILE="$OUT/03-batch-$(printf "%03d" "$BATCH_NO").out.txt"

  echo "-- Batch $BATCH_NO: ${batch[*]}"
  (
    cat "$QAGEN/prompts/00-CONTRACT.md"
    cat "$QAGEN/prompts/03-GENERATE-BATCH.md"
    echo ""
    echo "--- SLICESPEC ---"
    cat "$QAGEN/specs/slicespec.min.json"
    echo ""
    if [[ -n "$API_DOCS_RESOLVED" ]]; then
      echo "--- API DOCUMENTATION (OpenAPI) ---"
      echo "Use this to generate typed DAO interfaces with real request/response shapes."
      cat "$API_DOCS_RESOLVED"
      echo ""
    fi
    echo "TARGET_SLICE_IDS: $json"
    echo ""
  ) | bash -c "$LLM_CMD" > "$OUT_FILE"

  node "$QAGEN/scripts/split-output.js" < "$OUT_FILE" || {
    echo "WARN: split-output.js failed for batch $BATCH_NO (${batch[*]}). Continuing..." >&2
  }

  ((BATCH_NO++))
  ((i+=BATCH_SIZE))
done

echo ""
echo "== QA-GEN :: DONE =="
echo "Artifacts:"
echo "  $QAGEN/specs/prd.extract.md"
echo "  $QAGEN/specs/slicespec.json"
echo "  $QAGEN/specs/slicespec.min.json"
echo "  src/features/*"
