# Making one trade video

You write ONE file: `v/<id>/scene.js`. Read `scripts.py` (your script), `v/<id>/lines.txt` (when every line and caption is spoken), `engine/engine.js` (all helpers, props, rooms, vehicles), `engine/kit.js` (people, camera, bubbles, bursts), `engine/players.js`, and the finished example `v/1-8-d59/scene.js`. The voice, captions, mouth shapes and music are automatic. Do not edit anything outside `v/<id>/`.

## What good looks like
Vertical 720x1280 blocky cartoon, about a minute, watched on a phone by ten friends who play fantasy basketball. Silly, fast, readable at a glance.
- Every line of the script gets its own picture that ACTS OUT the words, on the word. A new shot or a clear new action at least every 2.5 seconds. Never two people just standing there while the voice talks.
- Physical comedy: things drop, slam, wobble, squash, get stuck, chase, overreact. Big poses, big mouths, surprised eyebrows. Anticipation, then hit, then a beat of reaction. The last line is the punchline: set it up visually and hold on it.
- Faces and the thing the joke is about must be large. A person who matters should fill 30-60% of the frame height. The frame is narrow: about 3 people fit side by side, so stack groups in rows or at depth.
- Captions sit at y 800-890 of 1280, centred, drawn automatically. Keep faces and key props OUT of that band (aim the camera so faces land between y 200 and y 720). Keep bubbles and big words above y 700 or below y 950. Never repeat the caption's words in a bubble; bubbles are for extra jokes and noises, max 3 words, at most one at a time.
- Keep the top 90 px free of anything important.
- People keep the same look and house all video long. Use `player('barnes')` and `manager('James')` so they match the other videos. Never draw logos or team names. No real brands.
- No jokes about a player being hurt. Nobody is bought or sold; they move house, travel, etc.

## Building blocks (see engine.js for the full list)
    const A=manager('Andre'), M=player('murray'), COP=extra('cop'), D=P.door(), R=room({wall:0xcfe3d6,door:2.6});   // make things ONCE at the top
    shot(L(0),L(1),(t,k,v)=>{ ... return{mood:'day',sx:44} });   // t = video time, k = 0..1 through the shot, v = seconds since it began
- `L(i)` start of line i, `E(i)` end of line i, `W_(i,'word',n)` the moment that word is said (prefix match, n = which occurrence). ALWAYS time actions with these, never with typed numbers. Small offsets are fine: `W_(4,'ten')+.1`.
- Shots must cover the whole video with no holes: first starts at 0, last ends at `L(99)` (= the end). After the voice ends there are `TAIL` seconds (default 1.6; set `TAIL=2.2` if the ending needs a longer hold, max 2.6).
- Everything is hidden at the start of each frame. Whatever you `act()`, `put()`, `hold()`, `drive()` or `ride()` in the shot shows up. Each frame must depend only on `t` (frames are rendered in parallel, in any order). No Math.random, no state kept between frames; use `rnd(i)`.
- `act(person,{x,y,z,r,walk,la,ra,lz,rz,talk,wide,brow,lean,hx,hy,hz,sq,blink,sit,lie,fall,px,py,tears,sweat})`: r = turn (0 faces camera, + turns to their left/screen right), la/ra = arm lift (1.5 forward, 2.9 straight up), lz/rz = arms out to the side, walk = t*9 for walking, brow -1 surprised, +.9 angry, talk 0-1, wide = mouth width, sq = squash, sit with y = seat height, lie with y = bed top. Give mouths `...say(t,a,b)` so they move with the voice only during that person's quote.
- Easing: `seg(t,a,b)` gives 0..1, wrap in `io()`, `out()`, `back()`; `mix(a,b,k)`; `hop(t,a,d,h)` a jump; `shake(t,a,size,dur)` add to camera x.
- `cam([x,y,z],[lookx,looky,lookz],roll)`. Lens is 45 degrees tall and very narrow sideways: at distance 9 you see about 7.4 tall x 4.2 wide. People are ~2.9 tall and 1.5 wide with arms. Visible width = 0.47 x distance: two people side by side need the camera ~8.5 in front of them, three need ~11, so put it further back than you think and check the edges. A slow push-in on every shot helps. Return `sx` = the x of the action so the sunlight follows, and `mood`: day, dawn, grey, night.
- Street: houses face +z (front wall z=0), lawn z 0..7, road centre z 11.5, people usually z 3-6, vehicles z 9.6. `HOME.James.position.x` is his front yard. Open a door: `HOME.James.pivot.rotation.y = 1.75*k` (doorway centre is x+1.3; a dark room is behind). At night set `HOME.X.lamp.visible=true` after opening.
- Rooms: `room({wall,floor,window,door,rug})`, then `put(R,{x:R.x})` in every shot that uses it, and place everything at R.x+...; back wall z=-3.5, camera around z 9-11, y 2.5. `R.win.material=glow(0x18204a)` for night.
- Your own props and sets: `const g=P.grp(); bx(g,w,h,d,colour,x,y,z)` then `put(g,{...})`. Signs: `P.text(['LINE ONE','LINE TWO'],w,h,{bg,c,edge})`, `'~word'` is crossed out.
- 2D: `ui(()=>{ bubble(t,a,b,'YOINK!',head(A),{c:'#ffe066',dx:-200,dy:60,z:52}); pow(t,a,...scr(x,y,z),.8); words('*4 fi 3!',W/2,250,130,1); later(t,a,b,'*FOUR','days later'); pop2(t,a,b,'*TEN!',W/2,300,140); flash(t,a); confetti(t,a,b) })`. `burst(t,a,x,y,z,{c,s,n})` 3D chunks (call it in the shot).
- Sound: `sfx('slam',W_(9,'drop'),1)` at top level (not inside a shot). Names: `python3 mix.py x --list`. Third value = loudness (1 normal). Options for some: `{n:8,gap:.2}` for steps, `{d:2}` for cheer/engine/plane. Put a sound on every visible hit, but nothing long or loud under a punchline word. `hush(a,b)` thins the music, `silence(a,b)` stops it: use silence just before the twist lands. `music({bpm:96,key:-2,feel:'minor'|'major'|'sneaky'})`.

## Checking your work
    python3 shoot.py <id> stills 0.5,2,3.4,...     # up to 10 frames a sheet -> /tmp/film/<id>/sheet0.jpg, then Read it. 1 or 2 times = big frames
    python3 shoot.py <id> dump && python3 mix.py <id>   # sound; must say the voice is at least 7 dB above everything else
Any line starting with ERR means the scene is broken. The machine is small and shared: ask for the frames you need, do not render clips or videos (the lead does that), run one command at a time.
Look at every shot at its start, its key word and its end. Look for: people cut off or facing away, faces behind captions, props floating or sunk, arms through bodies, empty or dark frames, holes between shots, bubbles off screen, things that contradict the script.

Your scene file is wrapped in its own function, so any names are fine, but `const` props used inside shots may be declared anywhere in the file. If something in engine/ is broken or missing, work around it in your own file and say so in your report.
Budget: about 6 to 10 sheets of stills in total. First write the whole scene, then look, then fix.
