#!/usr/bin/env bash
# Gera pacotes prontos a carregar no Claude: prontas-a-usar/<nome>/SKILL.md + <nome>.zip
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=prontas-a-usar
rm -rf "$OUT" && mkdir -p "$OUT"
for f in $(find skills -name '*.md' | sort); do
  name=$(sed -n 's/^name: *//p' "$f" | head -1)
  mkdir -p "$OUT/$name"
  cp "$f" "$OUT/$name/SKILL.md"
  (cd "$OUT" && zip -qrX "$name.zip" "$name")
done
echo "$(ls "$OUT"/*.zip | wc -l) skills empacotadas em $OUT/"
