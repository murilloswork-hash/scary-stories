#!/bin/bash
# One-time setup per session for Roblox-style videos (no Blender needed).
set -e
export RBX=${RBX:-/home/claude/rbx}; mkdir -p $RBX; cd $RBX
pip install --break-system-packages -q kokoro-onnx soundfile opencv-python-headless playwright 2>&1 | grep -v WARNING || true
for f in kokoro-v1.0.int8.onnx voices-v1.0.bin; do [ -f $f ] || curl -sSfL -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
[ -d node_modules/three ] || { npm init -y >/dev/null; npm i three@0.18 2>/dev/null >/dev/null || npm i three >/dev/null; }
ls /opt/pw-browsers >/dev/null 2>&1 || python3 -m playwright install chromium
echo "roblox setup ok"
