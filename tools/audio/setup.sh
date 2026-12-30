#!/usr/bin/env bash
# 音声を作る道具一式を .audio/ に入れる（約2GB。Git には入れない）。Python 3 と ffmpeg が必要。
set -euo pipefail
cd "$(dirname "$0")/../.."
command -v ffmpeg >/dev/null || { echo "ffmpeg を先に入れてください（例: sudo apt-get install -y ffmpeg / brew install ffmpeg）"; exit 1; }
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q -r tools/audio/requirements.txt
mkdir -p .audio && cd .audio
base=https://github.com/k2-fsa/sherpa-onnx/releases/download
get() { [ -d "$2" ] || { curl -fL --retry 3 -o "$2.tar.bz2" "$base/$1/$2.tar.bz2"; tar xjf "$2.tar.bz2"; rm "$2.tar.bz2"; }; }
get tts-models kokoro-multi-lang-v1_0
get asr-models sherpa-onnx-whisper-small
echo "準備完了。.venv/bin/python tools/audio/generate.py を実行できます。"
