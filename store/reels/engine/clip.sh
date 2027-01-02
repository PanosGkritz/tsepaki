#!/bin/bash
# ./clip.sh <name> <recording-prefix> <start> <dur> [extra delogo filters]
# Κόβει τη μπάρα κατάστασης, σβήνει το γρανάζι (AssistiveTouch) και βγάζει frames 30fps στο clips/<name>/.
set -e
U=/root/.claude/uploads/6f8e3517-c376-5fcb-a2d3-1fd9956040cb
name=$1; src=$(ls $U/$2-*.mp4); ss=$3; dur=$4; extra=${5:-}
mkdir -p clips/$name; rm -f clips/$name/*.jpg
vf="crop=1170:2392:0:140,delogo=x=972:y=1:w=180:h=170${extra:+,$extra},scale=540:-2,fps=30"
ffmpeg -v error -y -ss $ss -t $dur -i "$src" -vf "$vf" -q:v 3 clips/$name/%04d.jpg
ls clips/$name | wc -l
