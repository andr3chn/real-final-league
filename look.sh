f=v/$1/$1.mp4;d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
ffmpeg -y -v error -i $f -vf "fps=20/$d,scale=200:-1,tile=10x2" -frames:v 1 -q:v 3 /tmp/film/look-$1.jpg
