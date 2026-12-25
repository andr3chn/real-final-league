#!/bin/bash
# render.sh <id>: scene -> finished video v/<id>/<id>.mp4 and poster
cd /home/claude/film; id=$1; set -e
python3 shoot.py $id dump; python3 mix.py $id
n=$(python3 -c "import json;print(int(json.load(open('v/$id/sfx.json'))['dur']*30))"); h=$((n/2)); d=/tmp/film/$id; mkdir -p $d
if [ "$2" = tail ]; then # story already rendered, only the frames after it
 o=$(for p in 0 1; do ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $d/p$p.mp4; done | paste -sd+ | bc)
 python3 shoot.py $id clip $o $n $d/p2.mp4; printf "file $d/p0.mp4\nfile $d/p1.mp4\nfile $d/p2.mp4\n" > $d/l.txt
else
nice python3 shoot.py $id clip 0 $h $d/p0.mp4 & a=$!; nice python3 shoot.py $id clip $h $n $d/p1.mp4 & b=$!; wait $a; wait $b
printf "file $d/p0.mp4\nfile $d/p1.mp4\n" > $d/l.txt
fi
ffmpeg -y -v error -f concat -safe 0 -i $d/l.txt -i v/$id/a.wav -af loudnorm=I=-15:TP=-1.5:LRA=11 -c:v libx264 -crf 25 -maxrate 1400k -bufsize 2800k -preset slow -tune animation -pix_fmt yuv420p -c:a aac -b:a 112k -ar 44100 -movflags +faststart -shortest v/$id/$id.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 v/$id/$id.mp4
