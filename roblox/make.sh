#!/bin/bash
# make.sh STORYDIR prep            -> voices + timing (prints when each line starts) + sound
# make.sh STORYDIR still 0.5 3 ... -> test frames in $BUILD/st/
# make.sh STORYDIR full OUT.mp4    -> full render (about 5 minutes for 35 s)
set -e
export RBX=${RBX:-/home/claude/rbx}; HERE=$(cd "$(dirname "$0")" && pwd); D=$(cd "$1" && pwd); shift; CMD=$1; shift
B=$RBX/build/$(basename $D); mkdir -p $B; OUT=$([ "$CMD" = full ] && realpath -m "$1" || true); cd $B
cp $HERE/{index.html,voice.py,sfx.py,render.py} $D/{lines.json,sound.py} .; cat $HERE/engine.js $D/shots.js $HERE/tail.js > main.js
[ -e node_modules ] || ln -s $RBX/node_modules node_modules
[ -f tl.json ] && [ tl.json -nt $D/lines.json ] && [ "$CMD" != prep ] || python3 voice.py
if [ "$CMD" = still ]; then python3 render.py still "$@"; exit; fi
python3 sound.py; ffmpeg -y -v error -i raw.wav -af loudnorm=I=-14:TP=-3:LRA=11 -ar 48000 mix.wav
[ "$CMD" = prep ] && { echo "build folder: $B"; exit; }
N=$(python3 -c "import json;print(int(json.load(open('tl.json'))['total']*30))"); H=$((N/2))
python3 render.py seg 0 $H p1.mp4 & A=$!; python3 render.py seg $H $N p2.mp4 & C=$!; wait $A; wait $C
printf "file p1.mp4\nfile p2.mp4\n" > c.txt
ffmpeg -y -v error -f concat -safe 0 -i c.txt -i mix.wav -map 0:v -map 1:a -vf hqdn3d=2:1:3:3 -c:v libx264 -preset fast -b:v 9M -maxrate 13M -bufsize 20M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT"
echo "done: $OUT"
