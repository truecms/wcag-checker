#!/usr/bin/env bash
set -euo pipefail
mkdir -p .wcag-ai/out
for f in .wcag-ai/prompts/*.md; do
  codex run --prompt "$f" --out ".wcag-ai/out/$(basename "$f" .md).json"
done
