#!/bin/bash
set -e
cd /home/claude
for d in st bf reel2 st3 v14 v13 thumbs faces; do mkdir -p $d; cp -rn kit/$d/. $d/; done
pip install --break-system-packages -q skia-python sherpa-onnx rembg numpy pillow scipy >/dev/null 2>&1 || true
if [ ! -f /tmp/sherpa-onnx-whisper-base/base-encoder.int8.onnx ]; then
  cd /tmp && curl -sL -o wb.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.tar.bz2 && tar xjf wb.tar.bz2
fi
echo "kit restaurado"
