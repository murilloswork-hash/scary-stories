#!/bin/bash
# Usage: make_short.sh SHORT_STORY.txt "HEADLINE" SHORT.mp4     (full-screen vertical Short with its own script, shots and animation)
# Reads $WORK/short_shots.json and vertical plates from $WORK/vplates/ (rendered with VERT=1 OUT=$WORK/vplates/).
set -e
BASE=${WORK:-/home/claude/work}; HERE=$(cd "$(dirname "$0")" && pwd); STORY=$(realpath "$1"); export HEADLINE="$2"; OUTF=$(realpath -m "$3")
export VERT=1 WORK=$BASE/short; mkdir -p $WORK; ln -sfn $BASE/models $WORK/models; ln -sfn $BASE/fonts $WORK/fonts; ln -sfn $BASE/vplates $WORK/plates
cp $BASE/short_shots.json $WORK/shots.json
bash $HERE/make_episode.sh "$STORY" "" $WORK/master.mp4
ffmpeg -v error -y -i $WORK/master.mp4 -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUTF"
ls -la "$OUTF"
