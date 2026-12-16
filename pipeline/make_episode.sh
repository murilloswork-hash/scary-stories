#!/bin/bash
# Usage: make_episode.sh STORY.txt "Card line 1|Card line 2|Card line 3|Card line 4" OUT.mp4
set -e
WORK=${WORK:-/home/claude/work}; HERE=$(cd "$(dirname "$0")" && pwd); export WORK
STORY=$(realpath "$1"); CARD="$2"; OUTF=$(realpath -m "$3")
cd $WORK
echo "[1/6] narration"; python3 $HERE/narrate.py "$STORY" v2
echo "[2/6] voice processing"
ffmpeg -v error -y -i v2_nar.wav -af "aresample=48000,highpass=f=70,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=3500:t=q:w=1.5:g=1.5,acompressor=threshold=0.12:ratio=3:attack=10:release=200,aecho=0.85:0.6:23|47:0.10|0.06" nar48.wav
ffmpeg -v error -y -i v2_thing.wav -af "aresample=48000,rubberband=pitch=0.84:formant=preserved,highpass=f=90,lowpass=f=6500,aecho=0.8:0.85:60|130|260:0.35|0.25|0.15,volume=1.6" thing48.wav
echo "[3/6] sound effects + mix"; python3 $HERE/sfx.py
ffmpeg -v error -y -i mix_raw.wav -af loudnorm=I=-15:TP=-1.5:LRA=14 -ar 48000 -c:a aac -b:a 192k mix.m4a
if [ -n "$CARD" ]; then echo "[4/6] card plate"; (cd $HERE/blender && PCT=67 SAMP=20 OUT=$WORK/plates/ CARD_LINES="$CARD" python3 scenes.py card 2>&1 | grep -E "RENDERED|rror" ); else echo "[4/6] card skipped"; fi
echo "[5/6] picture"; rm -rf v2scenes; python3 $HERE/compose.py
echo "[6/6] assemble"
ffmpeg -v error -y -f concat -safe 0 -i v2list.txt -c copy v2_video.mp4
ffmpeg -v error -y -i v2_video.mp4 -i mix.m4a -map 0:v -map 1:a -c:v libx264 -crf 26 -preset veryfast -vf "hqdn3d=0:0:3:3" -c:a copy -shortest -movflags +faststart "$OUTF"
ls -la "$OUTF"
