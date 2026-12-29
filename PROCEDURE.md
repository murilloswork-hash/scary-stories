# How each scheduled run works

Six scheduled tasks use this file (schedule chosen by the user on 2026-12-26 and 2026-12-28; five TikToks a day: vertical video is the main product). **Episode runs** (Fridays) make and post one new full episode and queue its Short. **Daily Short runs** (Saturday to Thursday) post the queued Short if there is one, otherwise make a brand-new standalone Short, and post it to YouTube Shorts and TikTok. Windsor.ai's free plan allows only **1 YouTube upload per day** (resets at midnight Pacific), so an episode run never uploads a Short and a Daily Short run never uploads an episode. TikTok doesn't use up that limit. **Evening TikTok runs** (every day) post one extra TikTok-only story. Full episodes never go to TikTok. Every TikTok version is its own **61–90 second** cut (TikTok only pays for videos over 1 minute); the YouTube Short stays 25–35 s.

Goal: original, high-quality, catchy horror that viewers enjoy, and that stays eligible for YouTube monetization. YouTube demonetizes whole channels for "inauthentic content" (mass-produced, template-like videos with little variation), so **every episode must look and feel different**.

Never post a video that has not passed every check below. If something can't be fixed, post nothing and tell the user exactly what failed.

Constants: YouTube account id for Windsor.ai = `210251`. TikTok (`tiktok_organic`) account id = `_0001BvE_whLeNejc9RMWE1BNdKncEEJvXTi` ("spooky"). Repo = `murilloswork-hash/scary-stories`. Raw file URL = `https://raw.githubusercontent.com/murilloswork-hash/scary-stories/main/<path>`. Times are America/Los_Angeles.

## Roblox-style stories (user's choice, 2026-12-28)

From 2026-12-28 every **new** Daily Short and every TikTok-only story (Morning, Afternoon, Evening, Night) is a Roblox-style story made with `roblox/` (read `roblox/README.md`; run `roblox/setup.sh` instead of `pipeline/setup.sh`). Where the steps below talk about Blender plates, depth maps, `human.py` or `make_short.sh`, use `roblox/make.sh` instead. Everything else still applies: all content limits, `qa.py`, the Swipe test, the independent review, posting rules and logs. Friday episodes don't change.

What the hits have in common (5 Roblox horror Shorts, 255K-2.5M views). Use the pattern, **never their words, monsters, names or stories**, and never copy or lightly reword anyone's transcript:
1. The first line is a rule: "In this town, never...", "In this world, if...", "Never ... when ...". Rotate the wording.
2. The rule threatens someone the narrator loves: a sibling, parent, grandparent or best friend.
3. Something copies a voice or face they trust.
4. One small detail (a text, a sound, a habit) proves that person isn't real.
5. The last line turns on the viewer or leaves the threat open.
Don't use all five in the same order every time. Keep it spooky, not graphic: no gore, nobody shown being hurt, no child dying on screen. Don't ask viewers to like so that a monster won't get them.

**Every video must be clearly different** (YouTube can demonetize the whole channel for template-like videos): new rule, monster, set, character look and twist, checked against `shorts.md` and `episodes.md`.

Unused original rules to start from (delete each once used, and add your own): never count the kids on the school bus; if your shadow waves first, don't wave back; never accept a friend request from yourself; never finish a song you hear in the vent; if your dog barks at Mom, don't hug her; never sit in the empty chair at dinner; never pick up a toy you already threw away; if your teacher takes attendance twice, don't answer.

Kai and Benji (`roblox/examples/`) are a series: Part 1 posted 2026-12-28, Part 2 queued for 2026-12-29. Don't make a Part 3 unless the user asks. Other stories use new characters, except the user-approved Kai and Benji stories in `queue/scripts/` (standalone stories, not Part 3).

## Script queue (user-approved, 2026-12-28)

`queue/scripts/<YYYY-MM-DD>-<slug>/` holds stories the user has approved: `short.txt`, `tiktok.txt`, `visuals.md` and `meta.json`. Only the **Daily Short run** uses them, one per day, at step 4: take the oldest folder whose `not_before` is today or earlier, and use it in place of inventing a concept.
- Keep the story, rule, twist and last line. Small wording trims for timing or captions are fine. Speaker labels (`KAI:`, `BENJI:`) are not spoken, and `TEXT:` lines appear on screen only.
- Title, description, tags and TikTok caption come from `meta.json`. Every check, the Swipe test and the independent review still apply.
- If the day's YouTube upload is already used, leave the folder for the next day and invent a new TikTok-only story instead.
- After posting, `git mv` the folder to `shorts/`, log it in `shorts.md`, and include `pinned_comment` in the message so the user can pin it.
- TikTok-only runs (Morning, Afternoon, Evening, Night) never use these, and must pick concepts different from every folder here.

---

## Swipe test (required for every video: episode, Short and TikTok)

The viewer is a 15-year-old with a thumb on the screen. Any second where nothing new happens is a second they swipe away. Before the independent review:

1. Run `python3 pipeline/pacing.py short|tiktok|episode VIDEO --sheet $WORK/pace.jpg`. It must print `RESULT: PASS`. It fails any stretch with no cut and almost no movement (over 2.5 s in a Short or TikTok, over 6 s in an episode), any picture held over 7 s (Short/TikTok) or 15 s (episode) without a cut or a big change, and any still second in the first 3 s of a Short or TikTok. Falling snow and captions don't count as movement.
2. Then **watch it yourself, second by second**, on `pace.jpg` with the script beside it, as that 15-year-old. Fix every place where you would swipe, even if the check passed:
   - The first second shows the scariest image, with the face or the threat clearly visible and nothing cut off.
   - A new picture at least every 3–5 s in Shorts and TikToks (every 6–10 s in episodes): a cut to a new plate, a punch-in on the same plate (its own shot with a bigger `start_zoom`, plus `offset` to aim it), an A/B event (light on, gate down, figure appears), an animated figure, or a `!sting` jolt.
   - Anything the narration says happens (a gate coming down, a light going out, a face appearing) happens on screen at that moment.
   - No big dead areas: black or empty parts filling a third of the frame get reframed (`start_zoom`, `offset`) or replaced. Never reframe so a face or the threat is cut off.
   - Setup lines that don't raise tension get cut or shortened. When in doubt, cut.
   - No headless or faceless figure held more than ~2 s unless it's building to a reveal that comes right after.
3. Rebuild, rerun both checks, and look again. Give the reviewer `pace.jpg` and ask them specifically: "Where would a 15-year-old swipe away?"

## Episode run

1. **Setup.** Clone the repo (add_repo with push access, then clone to `/home/claude/scary-stories`). Read this file, `pipeline/README.md` and `episodes.md`. Run `export WORK=/home/claude/work; bash pipeline/setup.sh`.

2. **Concept.** Choose a premise clearly different from every entry in `episodes.md`: a different threat, rule, setting detail, twist and emotional hook. Favor ideas that are easy to pitch in one line and make people want to know the ending (a wrong detail, a voice that shouldn't exist). **Build each story around one strange rule** that can be said in a single sentence, because the rule opens the Short and sells the title. The rule, place, threat, characters and twist must all be new each time, and the way the rule plays out must differ: broken by accident, obeyed too late, misunderstood, a lie, or kept while someone else breaks it. No gore, sexual content, children in peril, real people or real places, self-harm, or anything YouTube would age-restrict.

3. **Story.** Write 700–950 words in first person, in the story file format from `pipeline/README.md`. Build tension steadily. Put the scariest moment roughly in the middle to late part, and end on a twist or a chilling last line. Use on-screen events (`!knock`, `!sting`, custom crossfade events) and `V:` lines where they land hardest. Proofread for typos: captions show every word.

4. **New scenes (required).** At least **4 new plates (locations or views) made for this episode** in Blender. At most 3 shots may reuse library plates, and never in the same order as an earlier episode. Write `episodes/<slug>/scenes.py`, which imports from `pipeline/blender/lib.py` and `pipeline/blender/scenes.py` (helpers: `reset, mats, box, plane, pine, forest, cam, light, aim, world, skygrad, render, render_depth, door_set, cabin_set`). It renders plates to `$WORK/plates/<slug>_<name>.png`, plus `_z.png` depth for outdoor shots that should get fog. Use A/B plate pairs for events (light on/off, figure absent/present, door closed/ajar).
   - **Every new plate gets a depth map** (`render_disp`) and a `move` in shots.json, so the camera really travels through the scene.
   - **Surfaces come from `real.py`** (`surface(...)` for walls, floors, wood, metal, ground and stone; `sky_light(...)` for light). Don't leave large plain-colored areas on screen. `forest` now makes real fir trees.
   - **People come from `human.py` only.** Never build them from primitive shapes. At least one scare per episode uses `render_anim` so the figure moves.
   - Preview every plate first with `PCT=33 SAMP=8`, make a contact sheet, and **look at it**. Fix anything too dark to read, blown-out lights, visible light fixtures through windows, floating or intersecting objects, missing trees or ground, or a bad composition. Then render finals with `PCT=80 SAMP=16` (about 1–2 minutes each). Watch the clock: the episode should be uploaded before 18:55, so if it is past 17:30, drop to `PCT=67`.
   - Write `$WORK/shots.json` describing each shot (format in `pipeline/README.md`) and use those shot names in the story.

5. **Make it.** Card lines are optional. Run `bash pipeline/make_episode.sh story.txt "<card lines or empty>" $WORK/master.mp4`. Choose a **hook**: 8–15 seconds of the scariest or most intriguing moment, not the ending and not a spoiler of the twist. Run `python3 pipeline/finalize.py $WORK/master.mp4 <start> <dur> $WORK/final.mp4`.

6. **Automatic checks.** `cd $WORK && python3 /home/claude/scary-stories/pipeline/qa.py episode final.mp4` must print `RESULT: PASS`. Do the **Swipe test** (above) on the episode, and later on the Short and the TikTok cut. Make a 12-frame contact sheet of `final.mp4` and look at it.

7. **Thumbnail and Short.**
   - Thumbnail: `python3 pipeline/thumb.py $WORK/plates/<clean plate>.png - "2-4 WORD *HOOK*" $WORK/thumb.jpg`. Use a clean plate (no captions) and a short, punchy text with one red word.
   - Short (**most viewers find the channel through Shorts, so give it real care**): write a separate **70–90 word** script in `episodes/<slug>/short.txt` that runs **25–35 seconds** (`qa.py` fails anything over 38). Short length matters: on the first Shorts, viewers who stayed past the start watched only 21–62% on average. See "Vertical Shorts" in `pipeline/README.md`.
     - **The first line is a strange rule anyone understands instantly**, 5–11 words, spoken over the scariest image within the first second. No introduction or setup. Example: "If a chair comes down full, never stop the lift." Formats to rotate, never the same one twice in a row: "Never ___ when ___", "In this town, nobody ___ after dark", "If you hear ___, don't ___", "Always count the ___ before you ___". The rule must come from the episode itself, and be original.
     - Structure: rule (0–3 s), one line of who and where (3–7 s), the rule gets tested (7–20 s), it is broken or fails (20–30 s), cut on the most tense moment. One idea only. Cut every sentence that doesn't raise tension.
     - The headline is the rule in 3–5 words. The title states the rule too.
     - Short sentences, a new shot every 3–6 s, one animated figure, and a `!sting` on the reveal.
     - End on the cliffhanger. Never give away the episode's twist.
     - Render 4–5 vertical plates in `episodes/<slug>/short_scenes.py`, then run `make_short.sh short.txt "HEADLINE" $WORK/short.mp4`. `qa.py short` must PASS.
     - **TikTok cut (61–90 s):** write `episodes/<slug>/tiktok.txt`, the same story told longer (about 150–210 words): same rule as the first line, more of the build-up and one extra scare, still ending on the cliffhanger. Reuse the vertical plates and add 1–2 more if a shot would run past ~12 s. Run `make_short.sh tiktok.txt "HEADLINE" $WORK/tt_tmp.mp4 $WORK/tiktok.mp4` (the 4th argument adds the end card "Full story on YouTube"). `qa.py tiktok tiktok.mp4` must PASS.
     - Make a sheet with one frame every 3 s **and** view 3 full-size frames. Check captions are centered and inside the frame, faces are visible on a phone, there are no torn edges around people or poles, and no blown-out white areas.
     - If the vertical render can't be finished, fall back to `pipeline/short.py`.

8. **Independent review (required).** Start a separate agent with the Agent tool that has not seen your work. Give it the paths to `story.txt`, the contact sheets, `thumb.jpg`, a frame of the Short, the QA output, `episodes.md`, and the planned title and description. Ask it to list concrete defects:
   - typos or caption errors, frames too dark or with visual glitches
   - story logic holes, a premise too similar to past episodes
   - a title or thumbnail that misleads or doesn't match the video
   - anything against YouTube policy or likely to be age-restricted
   - anything boring in the first 30 seconds, or a Short whose first second isn't gripping
   - people that look like mannequins, torn edges from the camera move, captions cut off

   Fix every real defect, rerun the affected steps and checks, and review again if the fixes were substantial (at most 3 rounds). If a blocking defect remains, stop and post nothing.

9. **Post the episode.**
   - Copy `final.mp4` to `episodes/<slug>.mp4` and `thumb.jpg` to `thumbs/<slug>.jpg`, then commit and push. Confirm the raw URLs return HTTP 200 with the right size.
   - Upload with Windsor.ai `youtube_upload_video`: account `210251`, `category_id` "24", `made_for_kids` false, 8–12 tags.
   - Title: curiosity-driven, at most 70 characters, honest.
   - Description: 2–4 spoiler-free sentences, then "🎧 Best with headphones, lights off." and "A new full horror story every Friday, and new Shorts almost every day." End with 3 hashtags.
   - Timing: before 18:55 → `privacy_status` "private" with `publish_at` today 19:00 including the correct UTC offset (-08:00 in winter, -07:00 in summer). Otherwise → "public".
   - If the upload says the daily limit is reached, do not retry. Tell the user and leave the video in `episodes/` for the next Shorts-free day.

10. **Thumbnail.** Call `youtube_update_video_thumbnail` with the raw URL of `thumbs/<slug>.jpg`. If YouTube refuses because the channel isn't verified, add `"<video_id>": "thumbs/<slug>.jpg"` to `thumbs/pending.json` and continue. Also retry every entry already in `thumbs/pending.json`, and remove the ones that succeed.

11. **Queue the Short.** Save `short.mp4` as `queue/shorts/<YYYY-MM-DD>-<slug>.mp4` with a matching `.json` file: `title` (≤70 chars, ends with " #shorts"), `description` (a hook line, "Watch the full story, <Title>: https://www.youtube.com/watch?v=<id>", hashtags), `tags`, `episode_video_id`, `tiktok_caption` (the rule, then "Full story on YouTube.", then 4–5 hashtags such as #horrorstory #scarystories #creepy and always #ai; at most 150 characters, no links. The user chose #ai as the AI disclosure, and it is required: the posting tool can't switch on TikTok's own AI label, and TikTok accepts disclosure in the description). Save `tiktok.mp4` as `queue/tiktok/<same name>.mp4`.

12. **Clean up and log.** `git rm` `episodes/<slug>.mp4`. Keep `episodes/<slug>/scenes.py`, `story.txt` and `shots.json` as a record. Add a row to `episodes.md` with the date, title, one-line premise, new locations used, and the YouTube URL. Commit and push.

13. **Tell the user.** Send one short message: the title, link, publish time, review result, and any notes (for example, thumbnail pending verification).

## Daily Short run

1. Clone the repo as above, read this file and `pipeline/README.md`, then run setup.
2. Retry every entry in `thumbs/pending.json`, and remove the ones that succeed.
3. **If `queue/shorts/` has a `.mp4`** whose `.json` has no `not_before` date later than today, post the oldest one (steps 3a–3e) and stop there; don't make a new Short today.
   a. Run `qa.py short` on it; it must PASS (a Short made before 2026-12-25 may be up to 38+ s). Confirm its raw URL returns HTTP 200.
   b. Upload it with `youtube_upload_video`, account `210251`, using its `.json` metadata: `privacy_status` "public", `category_id` "24", `made_for_kids` false. If the daily limit is reached, stop and try again next run.
   c. TikTok: if `queue/tiktok/<same name>.mp4` exists, run `qa.py tiktok` on it (`qa.py short` for files queued before 2026-12-26), confirm its raw URL, then post it once with `tiktok_organic_create_video_post`, the TikTok account id, that raw URL and `tiktok_caption` (add #ai if missing). See the TikTok rules below.
   d. Clean up as in step 8 below.
   e. Send the user one short message: the YouTube link, and whether TikTok was posted.
   If the `.json` says TikTok is handled separately, don't post it to TikTok.
4. **Otherwise make a new standalone Short, from `queue/scripts/` if one is due (see "Script queue").** (If a video was already uploaded to YouTube today, or the daily limit is reached, make and post only the TikTok cut today and don't queue a Short. On 2026-12-28 the YouTube upload is already used.) It is a complete mini-story, not a piece of an episode, and it must be as original and as carefully made as an episode:
   - Concept: a new strange rule, place, threat and twist, different from every entry in `episodes.md` and `shorts.md` (create `shorts.md` if missing). Same content limits as the Episode run, step 2.
   - Write `shorts/<YYYY-MM-DD>-<slug>/short.txt` (70–90 words, 25–35 s, structure as in Episode run step 7) and `tiktok.txt` (150–210 words, 61–90 s, the same story told longer). The first line is the rule. Rotate the rule format.
   - Write `short_scenes.py` there: 4–6 new vertical plates built with `real.py` surfaces and `human.py` figures, each with a depth map, plus one `render_anim` scare (20 frames). Preview at `PCT=33 SAMP=8`, look at a contact sheet, fix problems, then render finals at `PCT=80 SAMP=14`. Paint out nothing you could fix by re-rendering.
   - Build: `ENDTEXT="FOLLOW FOR MORE" make_short.sh short.txt "HEADLINE" $WORK/short.mp4`, then `make_short.sh tiktok.txt "HEADLINE" $WORK/tt_tmp.mp4 $WORK/tiktok.mp4` with `TT_ENDTEXT="FOLLOW FOR MORE"`. `qa.py short short.mp4` and `qa.py tiktok tiktok.mp4` must both PASS.
   - Check a sheet with one frame every 3 s of each video and 3 full-size frames, as in Episode run step 7. Do the **Swipe test** on both videos.
   - Independent review by a separate agent, as in Episode run step 8 (scripts, both sheets, frames, title, caption, `episodes.md` and `shorts.md`). Fix every real defect. Post nothing that still has a blocking defect.
   - Commit both videos under `queue/`, confirm the raw URLs, then post: YouTube (`title` with the rule, ≤70 chars, ending " #shorts"; a one-line hook description and 3 hashtags; 6–10 tags; public, category "24", not made for kids) and TikTok (the rule, then 3–4 hashtags and always #ai, ≤150 characters).
   - `git rm` the posted videos, keep the scripts and `short_scenes.py`, add a row to `shorts.md` (date, title, rule, YouTube URL, TikTok posted or not). Commit and push.
   - Send the user one short message: the title, YouTube link and whether TikTok was posted.
   - Rendering budget: about 2 hours. If the finals can't be finished in time, post nothing and tell the user.
5. **TikTok rules:** do this even if the YouTube upload was refused, and never let a TikTok problem stop or undo the YouTube upload. "TikTok returned no post id" still means it was posted. After an unclear error or timeout, check `get_action_history` first and never post the same video twice. If TikTok isn't connected, the plan limit is reached, or posting fails, keep the file in `queue/tiktok/` and tell the user what to do.
6. Never post a Short that hasn't passed every check.
7. Short scripts must not give away an episode's twist.
8. Clean up a queued Short after posting: after a YouTube success, `git rm` its `.mp4` and `.json` and add its URL to that episode's row in `episodes.md`. After a TikTok success, `git rm` the TikTok `.mp4` and add "TikTok: posted <date>" to the row. Before removing the `.json`, make sure TikTok is done or skipped. Commit and push.

## Evening TikTok run

Every day at about 4 pm Pacific, a third task makes one **TikTok-only** story and posts it around 7 pm. It never uploads to YouTube.

1. Clone the repo, read this file and `pipeline/README.md`, then run setup.
2. Make a brand-new standalone story exactly as in Daily Short run step 4, with these differences:
   - Only `tiktok.txt` (150–210 words, 61–90 s). No YouTube `short.txt`.
   - The concept must differ from every entry in `episodes.md` and `shorts.md`, including the Short posted earlier today, and from every story in `queue/scripts/`.
   - Build with `TT_ENDTEXT="FOLLOW FOR MORE" make_short.sh tiktok.txt "HEADLINE" $WORK/tt_tmp.mp4 $WORK/tiktok.mp4`. `qa.py tiktok tiktok.mp4` must PASS.
   - Frame checks, the **Swipe test** and the independent review by a separate agent are required, as for a Daily Short.
3. Commit the video under `queue/tiktok/`, confirm its raw URL, then post it once with `tiktok_organic_create_video_post` (caption: the rule, 3–4 hashtags, always #ai, ≤150 characters). Follow the TikTok rules in Daily Short run step 5.
4. `git rm` the video, keep the script and `short_scenes.py` under `shorts/<YYYY-MM-DD>-<slug>/`, and add a row to `shorts.md` marked "TikTok only". Commit and push.
5. Send the user one short message: the title and whether it was posted. If anything fails, post nothing and say what failed.

## Night TikTok run

Every day at about 7:30 pm Pacific, a fourth task makes one more TikTok-only story. Follow the Evening TikTok run exactly, with a concept that also differs from both of today's other videos. Mark its row in `shorts.md` "TikTok only (night)". It never uploads to YouTube.

## Morning and Afternoon TikTok runs

Added 2026-12-28 because the user wants more on TikTok. They start at about 5:15 am and 2 pm Pacific and each makes one more TikTok-only story. Follow the Evening TikTok run exactly. Mark the row in `shorts.md` "TikTok only (morning)" or "TikTok only (afternoon)". They never upload to YouTube.

## Make every video better than the last (user's instruction, 2026-12-28)

Every run that makes a video must try to make it better than the previous one, not just as good. That applies to every Daily Short, TikTok-only and Episode run.
1. **Before choosing a concept:** read `IMPROVEMENTS.md`. Then pull the YouTube and TikTok numbers for the last few posts with Windsor `get_data`: YouTube account `210251`, fields `video_title, published_at, video_view_count, video_like_count`, `date_preset` "last_7dT". Note what did best and why it might have.
2. **Pick at least 2 concrete improvements** for this video from the open items in `IMPROVEMENTS.md` and from the numbers. Examples: a stronger first second, a new kind of shot, better sound, tighter pacing, or a fix for a defect the last review found. Build them into the video.
3. **Never repeat a defect already listed** in `IMPROVEMENTS.md`. Before the independent review, check the video against that list yourself.
4. **After posting:** add a dated entry to `IMPROVEMENTS.md` covering:
   - what you improved this time
   - every defect the reviewer found
   - what to try next time
   Move an item to "Solved" once a video has done it well. Commit it with the run's other changes.
5. Mention the improvements in one line of the message to the user.

## Rules for every run that makes a new story

Runs can overlap, and five stories a day makes repeats easy, so:
1. **Claim the concept first.** Right after choosing a concept, and before building, pull the latest `main`, compare it with every row of `shorts.md` and `episodes.md` and every folder in `queue/scripts/`, then add a row to `shorts.md` marked "in progress" with the rule and twist, and push. If someone else has claimed something similar, choose again. Update that same row when the video is posted, or mark it "not posted" with the reason.
2. **Vary the shape, not just the monster.** Look at the last five rows. Use a different kind of setting, threat, twist and opening line from all of them.
3. **Never overwrite another run's push.** Before each push, `git pull --rebase origin main`; if the clone is shallow and that fails, run `git fetch --unshallow origin main` first. Never force-push. Touch only your own files and row.
4. **Retry once.** If a TikTok-only video still has a blocking defect after its review rounds, and less than 2 hours have passed, make one simpler new story (one set, two characters, few props) and put it through every check. If that fails too, post nothing and tell the user why. Never lower a check to get a video out.

## What we've learned (update this when the numbers change)

- 2026-12-28: the first Roblox-style Short (Kai & Benji Part 1) had 1,137 views and 16 likes about 5 hours after posting. That is the best of any video so far, and its like rate (~1.4%) is about 3x the older Shorts.

- 2026-12-26: Shorts views kept rising (96, 112, 197, 799) while full episodes stayed at 0–7 views. The user moved to one episode a week plus daily Shorts on YouTube and TikTok. Shorts can't carry a clickable link in the description; the user can set each Short's "Related video" to its episode in YouTube Studio.
- 2026-12-24 TikTok (The Night Lift, 47 s): viewers watched ~9 s on average, 5% to the end. Front-load tension and keep cutting every 3–5 s.

- 2026-12-24: the first Short in the new format (real figures, full screen, rule as its first line) had 690 views in 4 hours. The four older Shorts had 96–196 in total each. Full episodes had 0–6 views, so Shorts are how people find the channel.
- Small horror channels with breakout Shorts often use simple visuals and one instantly clear rule. The idea and the first second matter more than realism. If time runs short, protect the script, the opening shot and the animated scare first.
