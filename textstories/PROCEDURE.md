# Text-story videos: two a day

Each run makes one new cartoon text-message story for the user's new TikTok account. This is separate from the horror channel: never scary, never mix the two.

**Never post anything.** The user adds a popular song in TikTok and posts it by hand. Finish by sending the video to the user in the run's chat.

## Steps, in order
1. `bash textstories/setup.sh`.
2. Read all of `LOG.md`: user feedback, past stories, past improvements, ideas. User feedback beats everything else here. If the memory tools are available, also check the user's notes on the text-story account for newer feedback, and add it to the log.
3. **Choose one real improvement for this video** (see "Improving"). Write it down before you start.
4. **Story.** Write 3 different concepts, each with its first line and its last line. Drop any that share a premise, relationship or twist with the last 21 stories. Keep the strongest.
   - **Express the song (user's rule, 2026-12-31: "I need these more expressing the song"). This beats every other story rule here, including line counts, twists and clues.**
     1. Before writing, list what the song goes through in order (who says what to whom, what they feel, what changes, what stays unsolved). Each scene is one of those moments, in the same order. If a scene has no matching moment in the song, cut it. Still no lyrics, no reworded lyrics, and the title is never a line.
     2. Feeling before plot. One simple situation, two people, few places. No side characters, gadgets, clues or busy story. If it needs explaining, it's too much.
     3. 9 to 13 short lines. More than half of the video has no talking, so the song can be heard. Set `"caption_out": 0.55` so captions leave after the voice.
     4. Turn feelings into pictures: a bed that tears in half, a light that dims. At least three pictures like that, new ones each time.
     5. Faces carry it: use `tired`, `sad`, `droop`, `tear`, `look`, slow pushes in, and long holds.
     6. Things in the picture move on the beat (stars, lights, a phone glow, a heartbeat).
     7. End the way the song ends. If the song solves nothing, neither does the video.
     8. Ask the reviewer to score "how well does it express this song" from 1 to 10. Under 8, change it and build again.
     See `stories/2026-12-31-same-stars`.
   - "You" story, 9 to 13 lines, and exactly 60 seconds (59 to 60, never over): TikTok plays 60 seconds of a song (user's rule, 2026-12-29). With a `bpm`, the beats add up to the bpm number. `make.py` fails anything else. Never pad: every line moves the story. First line hooks in under 2 seconds and raises a question. Something changes every 2 to 4 seconds. The end is a turn the viewer didn't see coming, funny or touching, and makes them want to send it to someone.
   - **The plot must add up.** Write one sentence for each, and show every one on screen: who the people are and what they are to each other; what "you" keep doing; why today is different; what the other person does; the moment "you" understand; what "you" do about it; how it ends. Each scene must be caused by the one before. A stranger should be able to retell it after one watch, with the sound off.
   - **Dramatic endings** (the user asked for this on 2026-12-29). The last 10 to 12 seconds are the most important part after the hook. Write the ending first, then the story that leads to it.
     1. Raise the stakes right before it: "you" have to choose, or are about to find out. Something real can be lost.
     2. One final turn that changes how the whole story looks, and it must be a different kind of turn from the last 3 videos (a choice, a reveal, someone at the door, a message that comes too late, the tables turning, silence). Set up fairly, never random.
     3. Show it, don't explain it. The last image does the work and the last line is 6 words or fewer.
     4. Build it: slow the cuts down, push the camera in, leave 1 to 2 seconds with no talking, then land the turn on a strong beat with `boom`. Use `heartbeat` or `riser` before it, not both every time.
     5. End within 3 seconds of the turn. No wrap-up, no lesson, no "and then everyone was fine" scene after it.
     6. It can hurt, or be petty, or be satisfying, but it can't be neat every time. At most one in three videos ends happy.
     Dramatic means emotional stakes: still nothing scary, no deaths, no violence, no self-harm.
     In the independent review, ask the reviewer to rate the ending from 1 to 10 for impact and say what would make it hit harder. Under 8, rewrite the ending and build again.
   - **Reward a second watch** when the story allows it: hide one fair clue in the first 10 seconds, and bring one early line or image back later with a new meaning.
   - **It must be catchy** (the user asked for this on every video). Test it before building; if any answer is no, rewrite:
     1. First line: 6 words or fewer, a command, a confession or a bold claim that makes people need the next line ("Don't answer that text."). Never start with scene-setting.
     2. First frame: something is already moving or already wrong, and it makes sense with the sound off.
     3. Specific and relatable: at least two details people will recognise from their own phone or life.
     4. A question stays open until the last 5 seconds.
     5. The last line is one people would quote, comment or send to someone. No moral, no lecture.
     6. Read it aloud: cut every line that could go without losing the story.
   - Rotate relationships (mom, dad, best friend, sibling, ex, crush, coworker, grandparent, old teacher, group chat) and moods (funny, sweet, petty, bittersweet, proud). Never the same mood or relationship as the video before.
   - **Song first, script second** (the user asked for scripts that match the songs more). Do this before writing anything:
     1. Take the next song from `SONGS.md` and follow the rules and notes there. The user picks the songs.
     2. **Read the full lyrics** (web search, then the web-fetch agent; Shazam pages usually have them) and list what happens in them: who did what, places, objects, how it ends. The story has to follow those events, in original words (the user asked for this on 2026-12-29, after a story that only matched the mood). Never build a story on the title alone. Also web search its meaning (who is speaking, what the problem is, how it ends) and its BPM. If sources give half or double the tempo, use the 65 to 100 version.
     3. Write one sentence: "This song is about ___, so the story is ___." Same situation, same side of the argument, same feeling. If the story would fit any other sad song just as well, it isn't close enough.
     4. Put `bpm` in story.json and give every line `beats` instead of `min`, so every cut lands on the beat. Use 2, 4, 6 or 8. Start a new part of the story every 8 or 16 beats.
     5. Your own words only. Never quote, closely reword or finish a lyric, and don't use the title as a line.
   - Leave room for the music: short lines, slow pace, at least two spots of 1 to 1.5 seconds with no talking (use `gap`), and one clear big moment at 15 to 26 seconds where the song can hit. Funny or sweet stories still need to work over a slow song.
   - Look: mostly night, city lights, rain, neon, car, balcony, bedroom glow, rich purples, blues and ambers.
   - Plain spoken words. Cut any line that only repeats the one before.
   - Original only: no lyrics, no copied scripts, no real people, brands or known characters. No death, self-harm, abuse, sex, drugs or slurs. Couples are adults.
5. **Build** `textstories/stories/YYYY-MM-DD-slug/` with `story.json` and `scenes.js`. Copy the format from `stories/they-said-you-changed` and `stories/home-safe`. Vary the places, characters, outfits and colors; don't reuse one look all week.
   **New people every time** (user's rule, 2026-12-29: no copy and paste characters, and change things up in every video).
   - List everyone on screen in story.json: `"cast": {"You": {...}, "Name": {...}}`, and draw them only as `kid(t,mood,{...CAST.You,seat:'x'},x)`. Profile pictures are `avatar(x,y,size,CAST.Name,background)`, never `face`, so they always match. `make.py` stops if anyone looks like someone from an older video or if two people share a hair style. Never get around that check. `same_cast_as` is only for a sequel or new version the user asked for.
   - Build each look from: `sk` and `ear` (skin, vary it widely), `hair` and `hi` (hair color and highlight), `style` (curls, locs, long, fade, swoop, bob, afro, pony, buns, braids, bald), `top` and `dk` (outfit color and its shade), `fit` (hoodie, tee, stripes, jacket with `in`, turtle, overall, logo), `hat` (beanie, cap, with `hatc`, `hatc2`), and extras: `glasses` (a color) with `round`, `beard`, `freckles`, `lashes`, `studs`, `chain`, `band`, `shades`, `size` (.92 to 1.06), `hw` and `hh` (head width and height, .93 to 1.07).
   - Give people different names, ages and personalities too, and mix who "you" is: sometimes a girl, sometimes a guy.
   - `"theme"` in story.json changes the phone and caption colors: `me`, `them`, `bg1`, `bg2`, `screen`, `frame`, `glow`, `hi`. Pick a new set each video. It has to stay easy to read.
   - Also change at least three of these from the last video: the main place, the kind of opening shot, the weather or time of day, how the twist is shown, camera moves, how it ends. Don't reuse a whole scene drawing from an older story: the dog, the gate, the U-turn, the string-light dinner and the window reveal are used up. So are the typing dots reveal, the "Not Delivered" ending, the laundromat and the midnight deadline.
6. `python3 textstories/make.py STORYDIR stills`, then look at `sheet.jpg` and at several `s_*.jpg` full size. Check: words match the captions, no text cut off or overlapping, no garbled characters, hands and faces intact, phone times and dates make sense, right person says each line. Then go through this list one at a time: clocks and dates run in order and travel times add up; phone picture matches the character; same outfit and hair all the way through; nothing behind or in front of people that shouldn't be there; the picture shows what the caption says; plates, hands and phones clear of the caption; nobody texts while driving (they pull over first). Fix and repeat until clean.
7. `python3 textstories/make.py STORYDIR full`. It must print CHECKS PASSED. Then look at `seconds.jpg`, one frame for every second, and go through the step 6 list again on the finished video. Never send a video that fails.
8. **Independent review.** Have a separate agent that hasn't seen your work read the script and look at frames from the finished video. Ask for: any mistake, the weakest 3 seconds, and whether the ending lands. Fix real mistakes and the weakest moment, then rerun step 7.
9. **Log.** Add the story and this video's improvement to `LOG.md`. Commit only `textstories/` files (never video, audio or model files) and push to main. If the push is rejected because another run pushed, `git pull --rebase origin main` and push again.
10. **Send.** SendUserFile the finished mp4 with the voiceover (the user wants the voice on every video; send captions only just when asked), then one short plain message:
    - title
    - caption to paste. It must sound like a real person typed it on their phone (the user said the old ones sounded AI generated): lowercase, short, under about 10 words, a bit blunt or funny, like a comment to a friend. No "who caught the clue" or "tag someone" lines, no neat two-part sentences, no slogans, no em dashes, at most one emoji and usually none. 2 or 3 hashtags at most. Good: "nah the dog knew the whole time", "i would've ate that plate in the car". Same rules for the comment to pin.
    - the song it was written for, what the song is about in one line, and one backup song, and the second where the big moment lands. The song goes in through TikTok's Add sound: about 35 to 40% volume, since there is less talking now, so the voice stays clear. Never put a copyrighted song in the file, and never quote lyrics.
    - "New today:" the improvement, in one line
    If something can't be fixed, send no video and say plainly what failed.

## Improving
Make one improvement a viewer would notice in every video, and keep every earlier one. Go in this order: a request or complaint from the user; view and watch-time numbers, if the new account is ever connected (the "spooky" account is the horror one, don't use its numbers); the weakest point in the last review; the ideas list in the log.
Good ones: hands that gesture, lip movement, a new room, walking, better transitions, closer caption timing, a stronger opening shot, new sounds. Put reusable work in `engine.js` or `make.py` so later days get it. After changing either, run `stills` on `stories/home-safe` and look, to be sure nothing older broke.
Be honest in the log about what worked. Don't claim a video did better without numbers.

## Free only
Voices are Kokoro (free). Default is `af_heart`. Others: af_bella, af_nicole, am_michael, am_fenrir, am_puck. Never spend vidIQ credits.

## Format notes
- `story.json` line: `scene` (unique name), `caption` (`|` splits screens, about 22 characters each), `say` (spoken words), `beats` (scene length in beats, with a top-level `bpm`) or `min` (shortest length in seconds), optional `voice`, `speed`, `gap`, `hold: 1` (no caption until the voice starts, so it can't spoil a turn), `until` (seconds into the scene when the caption goes away, for a silent last image). Sounds in `sfx`: `[scene, seconds into it, kind, length]`; kinds: pop, pop2, typing, chime, thud, ring, rain, buzz, whoosh, beep, boom (deep hit for the reveal), heartbeat (tension), riser (builds up to a cut, give it a length), scrub (brush strokes on the beat, give it a length), drip, tap (running water, length), clink.
- `scenes.js` sets `window.SC = {scene: (t,u,t0) => ...}`: t = video time, u = 0 to 1 through the scene, t0 = scene start. Canvas is 1080x1920. Captions sit at y 1500; keep important things between y 260 and 1400.
- Every cut snaps in automatically. `window.SHAKE={scene: second}` shakes the picture, for a phone buzz.
- Close-up typing: `typer(t,e,{name,P,bg,sub,time,skin,label,msgs,keep,ops,hover})` draws a phone with a keyboard and two thumbs that type and delete letter by letter. Slow it down enough to read, and check that no half-typed word looks like a slur (avoid deleting or typing "night"). Mood `talk` moves the mouth.
- `engine.js` has: `cam` (zoom), `room`, `kitchen`, `car`, `office`, `loft(t,day)` (city bedroom, 0 night to 1 morning), `cafe`, `dinner(t,options,people)` (apartment table), `drive(t,mood,person)` (night driving), `kid(t,mood,person,x)` (moods: bed = neutral, smile, laugh, fear = shocked, mom = worried, side = annoyed, smirk, sleep; person options: `style:'locs'|'long'`, `hat:'beanie'|'party'`, `shades`, `hands:'none'|'mug'`, `seat:'car'|'desk'|'bed'|'table'`), `shell` + `head` (phone), `bub` (text bubble), `face` (avatar), `heart`, `txt`, `rr`, `el`, `lim`, `pop`, `ez`.
- Talking characters: put `"voices": {"Name": "am_michael"}` at the top of story.json and `"who": "Name"` on a line. For two people in one scene use `"parts": [{"who","text","voice","speed","pause"}]` (a part with no `who` is the narrator). In scenes.js pass `lip: lip(NOW,'Name')` to `kid`; always `NOW`, never `t`, or the mouth goes out of sync. `look: 12` or `look: -12` points someone's eyes right or left.
- Song tools: mood `tired` (heavy eyes); person options `droop` (0 to 1.5, head sinks), `tear`, `lookY`, `brow`; `caption_out` in story.json; a fifth value on a sound is its volume; `heartbeat` follows `bpm`.
- Moving cuts: `window.MOVE={scene:'up'}` (also down, left, right, in) makes the camera travel into that scene. `ink(word,X,Y,size,color,k,{w,her})` writes a word by hand as k goes 0 to 1 (letters in `GLY`; add missing ones). `python3 textstories/make.py STORYDIR at 1.5,3,7.25` renders only those seconds into `at.jpg`.
