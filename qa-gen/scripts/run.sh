#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   export LLM_CMD='claude -p --model claude-opus-4-6'
#   bash qa-gen/scripts/run.sh qa-gen/prompts/01-EXTRACT-SLICES.md qa-gen/inputs/prd.md > qa-gen/out/phase1.txt

if [[ -z "${LLM_CMD:-}" ]]; then
  echo "ERROR: Set LLM_CMD, e.g.: export LLM_CMD='claude -p --model claude-opus-4-6'" >&2
  exit 1
fi

if [[ $# -lt 1 ]]; then
  echo "ERROR: Missing PROMPT file" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
QA_GEN_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

PROMPT="$1"; shift

CONTRACT_DEFAULT="$QA_GEN_DIR/prompts/00-CONTRACT.md"
CONTRACT="${CONTRACT_FILE:-$CONTRACT_DEFAULT}"

if [[ ! -f "$CONTRACT" ]]; then
  echo "ERROR: Contract file not found: $CONTRACT" >&2
  exit 1
fi

if [[ ! -f "$PROMPT" ]]; then
  echo "ERROR: Prompt file not found: $PROMPT" >&2
  exit 1
fi

# Validate payload files exist
for f in "$@"; do
  if [[ ! -f "$f" ]]; then
    echo "ERROR: Payload file not found: $f" >&2
    exit 1
  fi
done

# Unset CLAUDECODE to allow nested claude CLI invocations
# (e.g., when this script is run from within a Claude Code session)
unset CLAUDECODE 2>/dev/null || true

# Remaining args are payload files (PRD, slicespec, target list, etc.)
# Use bash -c instead of eval for safer execution
cat "$CONTRACT" "$PROMPT" "$@" | bash -c "$LLM_CMD"
