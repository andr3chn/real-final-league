# Trade videos
Everything that makes the trade cartoons. One video per trade, named by the trade's id in the app.

1. `scripts.py`: add the script (capitals = yellow words, one beat per line).
2. Voice: Higgsfield `seed_audio_1_5`, reference job `f34cabfc-8578-4630-89c5-8221455aec18` ("voice 3"), prompt "Same speaker as @Audio 1 ... He says exactly this: <script in lower case>". Save as `v/<id>/voice.wav`. Costs under one credit.
3. Word times: forced alignment (torchaudio MMS_FA) into `v/al.json`, then `cues.py` writes captions and mouth movement.
4. `v/<id>/scene.js`: the staging. `GUIDE.md` explains how; every scene here is an example. New player = one line in `engine/players.js`.
5. `./render.sh <id>`: about six minutes on two cores. Output 720x1280, 5 to 8 MB.
6. In the app: put the mp4 and a jpg in `public/v`, add the id to `lib/videos.js`.
The voices here are m4a to save space: convert back to wav first (`ffmpeg -i voice.m4a voice.wav`). Scripts expect the folder at /home/claude/film.
Videos never state the score, because grades keep moving. The app shows the live grade.
