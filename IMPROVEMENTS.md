# Improvement log

Every run reads this before making a video and adds an entry after posting (see "Make every video better than the last" in PROCEDURE.md).

## Checklist: defects never to repeat
- Camera too close on blocky heads: the head is cut off, or hair fills the frame. Keep the camera about 5+ units from a face at fov 40–44, and look at the frame.
- A face at caption height (around y 1300–1450): the caption hides the mouth. Aim so faces sit above y 1250.
- A camera behind a character when the shot needs their face. The avatar faces +z at yaw 0, so put the camera on the side the face points to.
- The same character with a different model or colours in a later shot. Reuse one avatar setup for each character throughout.
- Overlay text that contradicts itself, e.g. a "NEXT BLINK" timer that counts up. Overlays and counters must match the narration in time.
- Changing expressions with a face that has extra features (eyebrows, smile). Blink and change expressions on the same base face.
- White tile or floor under a strong spotlight looks blown out. Lower the key light in those shots.
- Story holes, such as where the loved one was during the scare. One line fixes it, and the line must be shown on screen.
- Wording that echoes a past title (e.g. "wave back" after "Don't Wave Back").
- A raised arm hidden behind the head when a swimmer waves. Check gestures in a test frame.
- Characters holding hands or touching: join the inner arms (use `armTo` in Never Finish the Song), keep bodies about 0.4 units apart, and check a burst of frames. An arm made narrower than normal needs its shoulder moved in, or it looks detached.
- A rule whose consequence the story then breaks (e.g. "that's how it finds you" when it already found them). Test every plot beat against the rule.
- "Next morning, the relative is wrong" ending: used in Lifeguard, Don't Answer Twice and Never Finish the Song. Don't use it in the next few videos.
- A hand drawn as one block over a mouth looks like a long nose. Use `palm` + `cover` (four fingers) from Cover the Last One.
- An overlay hand or thumb whose lower end is visible looks like a severed finger. Run it off the edge of the frame.
- Round hair puffs on both sides of a head look like a famous mouse. Use braids instead.
- A prop that changes in the story (e.g. a "?" photo that has been uncovered) must look changed in every later shot.
- Two characters side by side at fov 44-50 get cut off. Use fov 58-62 from about 8 units, one of them 1 unit further back.
- A recurring character lit red or by a streetlight looks like a different person (The Stop That Isn't There). Keep a neutral key light on faces.
- A character (e.g. the mayor) standing between the camera and the subject in crowd shots, or a dolly that starts inside a roof (One Too Many). Check the first and last frame of every camera move.
- Covering a mouth to stay silent (Never Finish the Song, Cover the Last One, queued It Knows Your Name) and "it's you, the viewer" endings (Never Finish the Song, Cover the Last One): don't use either in the next few videos.

- A carried pet or child needs a visible forearm underneath, with legs tucked clear of the carrier's feet (see `carry` and `fore` in The Elevator Says It's Full).
- An on-screen meter or headline (y 236-382) covering the monster's eyes. Aim the camera so the face sits below y 400.
- Things inside a cupboard showing through its closed doors. Keep them well behind the door plane, and make doors swing outward.

## Open ideas to try
- Put a character in more of the shots in the middle of the video. Four empty-set shots in a row felt slow (Lifeguard, 31–35 s).
- Add a bit more animation: walking cycles, the head turning slowly toward the camera, hands reaching.
- Test whether a part 2 or series hook at the end ("Comment for PART 2") gets more comments than "FOLLOW FOR MORE".
- Change the colour scheme from video to video (warm, green or red) so the channel doesn't look like a template.

## Solved
- Keep the hook moving from frame 1 with the threat's face clearly visible (done in Never Finish the Song, Cover the Last One and The Stop That Isn't There).

## Log
- 2026-12-30 Our Town Has ONE Too Many People (Daily Short + TikTok, Kai & Benji, user-approved script, 29.5 s / 67 s):
  - **Numbers before this one:** the two Kai & Benji Shorts lead YouTube by far (1,442 and 1,016 views, ~1.4% likes); older non-Roblox Shorts sit at 96-813. So this one keeps Kai and Benji and a number the viewer tracks (the POPULATION sign).
  - **New this time:** a whole walled town (ring of 12 houses, stone wall, iron portcullis, POPULATION sign, streetlights that turn red); a cast of 13 (mayor, baker, twins, seven villagers); a sunny treehouse memory that dissolves block by block when the narrator realises the town has no trees; static-filled memory cards; a house count with numbered tags and a red "?"; a dark kitchen with a blank photo; a 9 o'clock bell and a ticking clock in the sound; cold blue, red lock-down and warm memory colours.
  - **Reviewer found:** the mayor blocking the camera in the crowd pan (both videos); a dolly starting inside a house roof; a streetlight shot with no faces and a roof in the foreground; hands that didn't meet on "grabbed my hand"; raised cheering arms hidden behind Kai's head; the glitch turning Kai's face white; a photo with two figures when only one person vanished; Benji's cap clipped; a "floating plank" arm in the treehouse; the dark house still well lit; a 3.4 s end card; 31-36 s too static; a description echoing "The Motel Has 8 Rooms. Tonight I Counted 9." All fixed before posting (new dolly paths, mayor hidden, faces shot for the red lamps, hands meet between the two at hip height, glitch jitters instead of fading, one figure in the photo, darker house, 2.9 s end card, a searching head turn and faster push at 31-36 s, new description).
  - **Left as is:** Benji's lie working is the user-approved story ("my best friend had lied for me"); a lone "THE" caption for half a second at 8 s; "always N, tonight N+1" is close to The Ninth Door (user-approved concept).
  - **Next time:** check every crowd shot for a character standing between the camera and the subject (the mayor, roofs, lamps), and check a burst of frames at the first and last second of every dolly. Avoid "always N, tonight N+1" openings for a while. Keep faces in shots about lights or gates.
  - **Build note:** one shared `common.js` (sets, cast, overlays) plus a `timeline.js` per cut, joined into each `shots.js` with `cat`, made the Short and the TikTok share every set and fix. Rendering both full videos at once on 2 cores takes about twice as long each.
- 2026-12-29 The Elevator Says It's Full (TikTok only, night, 68 s):
  - **Numbers before this one:** average watch time was best for Cover the Last One (19.3 s) and Don't Answer Twice (18.4 s); The Stop That Isn't There had 14.6 s in its first hours. So the tracker here carries the twist itself: a load screen climbs 9, 30, 45, 60, 72, 84, 95, FULL, and then reads 0%.
  - **New this time:** the twist is told by a number; the viewer sees the threat before the character does; a dog whose gaze is the clue; elevator music that slows down and sinks as the load climbs; three new sets (elevator, burgundy corridor, teal bedroom) and a four-armed climber; a neutral key light on faces throughout; a comment prompt on the end card ("DID YOU LOOK UP?").
  - **Reviewers found (two rounds):** the hook screen showed a different floor from the story; props poking through closed closet doors; Zoe sinking through the floor under the bed; the dog's paws passing through her shoes and nothing holding him up; the creature was a faceless box in the twist shot; a hand not touching the lock; the dog's ear on Zoe's mouth; no reason why she didn't get out on seven; getting out didn't save her. All fixed before posting.
  - **Left as minor:** 5-12 s is still the most likely place to swipe; 48-53 s is the second; the creature's hands look a little like waving on the corridor ceiling.
  - **Next time:** keep the threat on screen somewhere in 5-12 s (a shadow, an eye, a wrong detail in the cheerful shot). Don't use "it followed them home" endings (The Stop That Isn't There, this one) or "did you look?" prompts for a few videos.
  - **Build note:** start long renders with `setsid nohup ... < /dev/null & disown`, and never `sleep` in the same call: a timed-out call kills the render. When a segment render changes a set piece, check the frame on each side of every splice. `ffmpeg ... select='between(n,A,B)',tile` shows them all at once.
- 2026-12-29 The Stop That Isn't There (TikTok only, evening, 74 s):
  - **Numbers before this one:** average watch time was best for Cover the Last One (20.6 s), then Don't Answer Twice (18.4 s). Both have something the viewer tracks, so this one has a route tracker (12 stops, a red "FINN" stop that appears) and a clue the viewer can check in every shot (breath clouds).
  - **New this time:** a whole bus inside and out (school-bus nose, folding doors, glowing two-line LED stop sign); breath clouds as the clue (everyone's breath fogs except the copy's); a hook that starts wide through the door and rushes into the grin; falling snow; a clue planted before the payoff (the copy is faintly visible in the dark back seat at 51 s, before the reveal at 65 s); a different ending (the threat follows them home and the real relative is fine); cold blue and amber colours.
  - **Reviewer found:** the fake Mom's skin looked darker under red light (it read as a colour swap); the back-window copy was washed red and didn't read as Mom; the real Mom's hair looked darker than the copy's under the streetlight; a black frame where the camera sat inside Finn; a highlight ellipse drawn across her mouth; small captions on long chunks; close-ups that cut off the top of the head; "waving" echoed "Don't Wave Back"; a hole about how it got on the bus. All fixed before posting (one Mom model with a neutral key light in every shot, the "I never checked the back seat" line). Left as minor: 9-13 s is the softest stretch; the idea (a copy given away by a missing body signal) is close to Lifeguard.
  - **Next time:** light a recurring character the same way in every shot; never colour a face with red light, use a red rim and keep a neutral key on the face. A camera near characters who move between shots can end up inside them, so check a frame at the start of every shot. Find a new kind of clue (not a missing body signal). Cut setup lines harder in the first 15 s.
  - **Build note:** for small fixes, render only the changed frame ranges with `render.py seg A B sX.mp4` and splice them in with one ffmpeg `trim`/`concat` pass over p1+p2. Run the long ffmpeg pass with nohup: a tool call is cut off after 2 minutes and leaves a truncated file. `sleep` in the shell may not wait; `python3 -c "import time;time.sleep(100)"` does.
- 2026-12-29 Cover the Last One (TikTok only, morning, 71 s):
  - **Numbers before this one:** average watch time was best for Never Finish the Song (15.9 s) and Don't Answer Twice (18.5 s); both have a count the viewer follows. So this one has a checklist (RED LIGHTS / CROWN / SCREAM) that ticks off as the picture comes true.
  - **New this time:** real rendered photos used inside the story (`snap`, `strip`, `photo`); a clue visible from 21 s that only makes sense at 44 s (the arm); the threat stays on screen for the whole first line and lurks in the calm shots; something wrong in the calm scene after the scare (every arcade screen smiles); a different kind of ending; neon pink and blue, then red.
  - **Reviewer found:** a floating thumb in the hook; braid clipping through a sleeve; a bored face at a tense moment; hands down with no scream shown; a caption over the "6" card; Dex grinning after the attack; a 4 s still end card. All fixed before posting. Left as minor: 23.5-27 s and 43-48 s are the slowest parts; "SMILE" touches the monster's chin.
  - **Next time:** no more than 4 s on one photo or overlay; show hands moving, not switching between frames; see whether the checklist lifts watch time above 18.5 s.
  - **Build note:** adding effects can push the true peak over the limit after AAC. `alimiter=limit=0.6,loudnorm=I=-15:TP=-4` on raw.wav fixed it. Run `sound.py` once before starting a full render, so a sound error shows up straight away.
- 2026-12-28 Never Finish the Song (TikTok only, night, 72 s):
  - **New this time:** a tune the viewer can finish themselves, shown as a note counter on screen; a hook that moves from frame 1 and starts on the scary grin; a character in nearly every middle shot; a head turning 180 degrees; a green then warm yellow colour scheme; four new sets (bedroom, air duct, street, kitchen); a comment prompt on the end card ("DID YOU HUM IT?").
  - **Engine:** `|` in a caption forces a new caption group, so sentences don't run together.
  - **Reviewer found:** the rule's consequence contradicted the plot; Milo floated when carried; arms clipped or looked detached; four seconds with no faces after the big scare; the end card "?" sat under TikTok's buttons. All of them were fixed before posting.
  - **Next time:** put something wrong in the calm scene after the big scare (the breakfast is still the slowest part); a different kind of ending; compare watch time with Don't Answer Twice (22 s average, the best so far) to see whether the sound hook helps.
  - **Build note:** for a small fix, render only the changed frames with `render.py seg` and splice them into p1/p2 instead of rendering everything again.
- 2026-12-28 If the Lifeguard Isn't Blinking (TikTok only, 70 s):
  - **New this time:** the pool, porch and bedroom sets; a counter overlay synced to the narration; a blink stopwatch payoff; the copy's wet hair and a drip effect; new `calm`, `stare`, `smile`, `shut` and `shutflat` faces and a `bare` avatar kind in the engine.
  - **Reviewer found:** the porch Theo used a different model; the timer was labelled backwards; the blink was a face swap; the counter lagged the narration; dark or overexposed shots; faces cut off or hidden; a story hole about where Theo was; a "wave back" echo. All of them were fixed before posting.
  - **Next time:** fewer empty-set shots in a row, and a moving hook from frame 1.
  - **Build note:** a 70 s render takes about 17 minutes. Run `make.sh full` with nohup in the background and poll, because a tool call times out after 10 minutes.
