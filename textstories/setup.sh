#!/bin/bash
# Once per session. Models go to ~/tsmodels.
set -e
pip install --break-system-packages -q kokoro-onnx soundfile scipy playwright 2>&1 | grep -i error || true
mkdir -p ~/tsmodels; cd ~/tsmodels
for f in kokoro-v1.0.int8.onnx voices-v1.0.bin; do [ -s $f ] || curl -sSfL -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
fc-list | grep -qi montserrat && fc-list | grep -qi "inter" || echo "WARNING: Montserrat or Inter font missing; install before rendering"
echo ready
