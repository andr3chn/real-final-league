#!/bin/bash
# publish.sh <id>: ONLY after Andre said yes to this video. Puts it in the app for the whole league.
set -e; id=$1; cd /home/claude/film; f=v/$id/$id.mp4; [ -f $f ]
n=$id-$(sha256sum $f | cut -c1-8); cd /home/claude/app; git pull -q --ff-only origin main
cp /home/claude/film/$f public/v/$n.mp4; ffmpeg -y -v error -ss 1 -i public/v/$n.mp4 -frames:v 1 -vf scale=540:-2 -q:v 5 public/v/$n.jpg
python3 - $id $n <<'P'
import sys;i,n=sys.argv[1:];p='lib/videos.js';s=open(p).read();assert f"'{i}'" not in s,'already in the app';a='VIDEOS = {\n';assert a in s;open(p,'w').write(s.replace(a,a+f"  '{i}': '{n}',\n"))
P
npm ci --silent >/dev/null 2>&1 || npm i --silent; npm run -s check; for t in trades news server; do node test/$t.js; done
git add -A public/v lib/videos.js; git commit -qm "Trade video $id"; git push -q origin HEAD:main
cd /home/claude/film; python3 - $id <<'P'
import sys,json;d=json.load(open('waiting.json'));d[sys.argv[1]]='live';json.dump(d,open('waiting.json','w'),indent=1)
P
git add waiting.json; git commit -qm "$id is live"; git push -q origin HEAD:film; echo "pushed; live in about a minute: https://real-final-league.vercel.app/v/$n.mp4"
