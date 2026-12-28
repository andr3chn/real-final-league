# Trade videos: the daily job
One cartoon per graded trade for the league app (https://real-final-league.vercel.app). This branch holds everything that makes them. The app is the `main` branch. This README is Andre's agreed way of working.

## Rules Andre has set
- A trade gets a video only once it has its first grade (7 days). Swaps that were reversed get none.
- **Andre watches every video first. Nothing goes into the app until he says yes to that video.**
- One builder and one separate reviewer per video. No big review groups: he wants to keep usage low. At most 2 videos a day, oldest first.
- Voice: the Jamaican storyteller ("voice 3"), natural speed, never sped up or cut. Full of profanity: BOMBOCLAAT, RAASCLAAT, FUCKING.
- Every video tells a silly story ACTED OUT by the people in the trade, with a twist at the end, and shows no score in the story. About 100 to 130 words, 45 to 65 seconds.
- Players are blocky lookalikes in their real NBA team's colours. No logos, no team names, no real brands. Managers are generic.
- No jokes about injuries or a player being hurt, race, or anyone's looks. Nobody is bought or sold (they move house, travel, get swapped at a door). No jokes on players' real private lives.
- Facts (who got whom, averages, games) only from `due.py`. Do not guess.
- Every video ends on the automatic grade card with today's date. It is fine if the grade changes later.
- Do not repeat a premise. Used so far: thief at a fair trade, minibus, midnight, musical chairs, guest house, house swap, refund at the shop. Read the existing scripts for the rest.

## Start
    git clone main to /home/claude/app and this branch to /home/claude/film   (the scripts expect exactly these folders)
    cd /home/claude/film && ./setup.sh && python3 due.py
Nothing under DUE: stop. Do not message Andre, do not change anything.

## Make one video
1. **Script.** Read `scripts.py` for the voice and rhythm. Add `S['<id>']='''...'''` ABOVE the `NAMES=` line; one beat per line, CAPITALS = yellow caption words. Add names written in capitals to `NAMES`.
2. **Voice** (Higgsfield connector, under one credit each). `generate_audio_batch` (check its schema), model `seed_audio_1_5`, `medias:[{value:'f34cabfc-8578-4630-89c5-8221455aec18', role:'audio_references'}]`, prompt:
   > Same speaker as @Audio 1, same voice, same accent, same energy. A Jamaican man telling a funny street story to his friends in thick, smooth, natural Jamaican patois. Rhythmic flowing sentences, big comic emphasis on the swear words, acts out each quoted character, short natural pauses between sentences. Dry voice only, no music, no sound effects. He says exactly this: <output of `python3 -c "from scripts import S,voice;print(voice(S['<id>']))"`>

   Wait for it, download the wav with curl to `v/<id>/voice.wav`. At most 2 takes. If Higgsfield is missing or its credits are out: save the script, push, tell Andre in one sentence what he needs to do, stop.
3. **Word times.** Run `align.py` in Higgsfield's `sandbox_exec` (XL; the setup is at the top of the file; run it in the background and poll, a foreground call is cut off; keep `unset PYTHONPATH`). Pass the script text with line breaks as spaces. Paste the `ALIGN` JSON entry into `v/al.json`. Then `python3 cues.py <id>`, which writes `time.js` and `lines.txt`. A mean score under about .4 on many words means the voice said something else: listen by transcribing, or redo the take.
4. **Players.** New player = one line in `PLAYERS` in `engine/players.js` (copy a neighbour; hair, beard, skin, build). Look at the ESPN headshot for reference only: `https://a.espncdn.com/combiner/i?img=/i/headshots/nba/players/full/<espn id>.png&w=300&h=218`. Jersey = the colours of his team now.
5. **Scene.** One builder agent writes `v/<id>/scene.js` from `GUIDE.md`.
6. **Review.** One separate agent that did not build it checks stills of every shot plus `mix.py`: faces clear of captions, nothing cut off, every line acted out, the twist lands, rules above, facts match `due.py`. Fix what it finds once and re-check those shots.
7. **Render.** `python3 due.py card <id>` (today's grades), then `./render.sh <id>` in the background (about 6 minutes on two cores), then `ffprobe` (audio and video same length, 720x1280) and `./look.sh <id>`.
8. **Save.** `ffmpeg -i v/<id>/voice.wav -c:a aac -b:a 96k v/<id>/voice.m4a`; set `"<id>":"waiting"` in `waiting.json`; `git add` the changes plus `git add -f v/<id>/<id>.mp4`; commit; `git push origin HEAD:film`.
9. **Send** the mp4 to Andre in the chat, named like `James and Aston.mp4`, with one line: who it is about, and "say yes and I'll put it in the app".

## When Andre answers
- Yes: `./publish.sh <id>`, then check the printed link answers 200 and tell him it is live.
- Changes: make them, re-render, send again. No: set it to `"rejected"` in `waiting.json` and push.
- A later run finds unanswered videos under WAITING. Do not remake or resend them.

## Notes
- `waiting.json`: `waiting`, `live` or `rejected`. Any id in it is never made again by the daily run.
- Pushes to this branch never redeploy the app; pushes to `main` do.
- Not used here: Supabase, payments, any member's sign-in link. Never ask for the setup code.
