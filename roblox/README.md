# Roblox-style videos (blocky 3D characters, no Blender)

Original blocky avatars, 3D sets, on-screen texts and word-by-word captions, drawn with three.js in headless Chromium. A 35 s video renders in about 5 minutes, a 75 s one in about 12.

    export RBX=/home/claude/rbx; bash roblox/setup.sh
    bash roblox/make.sh STORYDIR prep              # voices, sound; prints the start and length of every line
    bash roblox/make.sh STORYDIR still 0.5 3 8     # test frames in $RBX/build/<story>/st/
    bash roblox/make.sh STORYDIR full OUT.mp4      # only after the test frames look right

A story folder has three files. **Copy the structure, never the content, of `examples/`.**

- `lines.json`: `tail` = seconds after the last line; `lines` = [id, spoken words, caption, voice, speed, gap after]. Write Roblox as "Roe-blocks" in the spoken words. Voices: am_fenrir, am_puck, am_michael, af_heart, af_bella, bf_emma, bm_george; `MON` = deep monster voice with red captions. Give each speaker a different voice.
- `shots.js`: `FLASH`, `END`, then `window.TOTAL` and `window.frame=t=>{...}`, which picks the scene (`sc`), poses avatars, sets lights and camera for time `t`, and pushes overlays to `post`. Time shots from `at.<line id>.t`, not typed numbers. It must leave `sc`, `blur`, `black` and `post` defined, because `tail.js` finishes the function.
- `sound.py`: `drone`, `hb` (heartbeat), `put(time, sound, volume)` with `hit screech riser crack clunk buzz tone ns`, `knock`, then `finish(bed)`.

`engine.js` gives you: `avatar({kind,skin,top,pant,shoe,pack})`, faces `nervous scared grin evil`, `box`, `door`, `window_`, `idle`, `hold` (phone), `look` (camera x,y,z, target, fov, roll), sets `S` (living room), `B` (bedroom), `Q` (hallway), overlays `toast list chat leave phone2 status peep`, and `caps`. `kind` is `kai` (hair, hoodie) or `benji` (cap); add new hair, hats, faces and props in the engine as stories need them.

Rules
- Build at least one **new set** (classroom, bus, pool, store, attic, ...) and at least one **new character look** per video, in `shots.js` or added to the engine. Do not reuse S, B or Q in two videos in a row.
- Never use the Roblox logo, real game names or characters, or another creator's character. "Roblox" may be said as a word.
- Faces must be inside the frame and not hidden by hair, shadows or overlays. Captions sit at y=1390; keep key action above it and overlays between y=230 and 1200.
- Render frames for every shot and look at them before the full render.
