#!/usr/bin/env bash
# Codex の環境設定（Setup script）から呼ぶ。インターネットが使えるのはこの段階だけ、という前提で全部そろえる。
#   bash scripts/codex-setup.sh           画面とデータのテストまで
#   bash scripts/codex-setup.sh --words   単語や例文を増やす作業用（辞書と音声の道具も入れる。約2GB）
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
npx playwright install --with-deps chromium
if [ "${1:-}" = "--words" ]; then
  if ! command -v ffmpeg >/dev/null; then
    sudo=""; [ "$(id -u)" = 0 ] || sudo=sudo
    $sudo apt-get update -qq && $sudo apt-get install -y -qq ffmpeg python3-venv
  fi
  bash tools/spanish/setup.sh
  bash tools/audio/setup.sh
fi
npm run test:data
