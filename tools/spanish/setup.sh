#!/usr/bin/env bash
# 綴り・性・活用を照合する辞書データを .cache/ に入れる（Git には入れない）。
# 出典: https://github.com/doozan/spanish_data （Wiktionary 由来。使う前にライセンスを確認する）
set -euo pipefail
cd "$(dirname "$0")/../.."
mkdir -p .cache
[ -d .cache/spanish_data ] || git clone -q --depth 1 https://github.com/doozan/spanish_data .cache/spanish_data
echo "準備完了。python3 tools/spanish/check.py を実行できます。"
