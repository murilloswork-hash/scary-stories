#!/bin/bash
# One-time setup per session: installs tools, downloads the voice model and font, copies the plate library.
set -e
WORK=${WORK:-/home/claude/work}; HERE=$(cd "$(dirname "$0")" && pwd)
mkdir -p $WORK/models $WORK/fonts $WORK/plates
pip install --break-system-packages -q kokoro-onnx soundfile scipy opencv-python-headless bpy cairocffi 2>&1 | grep -v WARNING || true
[ -f $WORK/models/kokoro-v1.0.onnx ] || curl -sSfL -o $WORK/models/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
[ -f $WORK/models/voices-v1.0.bin ] || curl -sSfL -o $WORK/models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
[ -f $WORK/fonts/HomemadeApple.ttf ] || curl -sSfL -o $WORK/fonts/HomemadeApple.ttf https://raw.githubusercontent.com/google/fonts/main/apache/homemadeapple/HomemadeApple-Regular.ttf
[ -f $WORK/fonts/Anton-Regular.ttf ] || curl -sSfL -o $WORK/fonts/Anton-Regular.ttf https://raw.githubusercontent.com/google/fonts/main/ofl/anton/Anton-Regular.ttf
cp -n $HERE/plates/* $WORK/plates/
echo "setup ok"
