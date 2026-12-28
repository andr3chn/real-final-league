#!/bin/bash
# setup.sh: get a fresh machine ready. Run from /home/claude/film (this branch) with the app's main branch in /home/claude/app
cd /home/claude/film; mkdir -p /tmp/film
python3 -c "import playwright,numpy,scipy,PIL,soundfile" 2>/dev/null || pip install -q --break-system-packages playwright numpy scipy pillow soundfile
ls /opt/pw-browsers/chromium-*/chrome-linux*/chrome >/dev/null 2>&1 || PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 -m playwright install --with-deps chromium
which ffmpeg >/dev/null || echo "MISSING ffmpeg"
for f in v/*/voice.m4a; do w=${f%m4a}wav; [ -f $w ] || ffmpeg -v error -i $f $w; done
echo ready
