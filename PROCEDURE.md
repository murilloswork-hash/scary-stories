# How each scheduled run works

Two scheduled tasks use this file. **Episode runs** (Mon/Wed/Fri) make and post one new full episode. **Shorts runs** (Tue/Thu/Sat/Sun) post one queued Short. Windsor.ai's free plan allows only **1 YouTube upload per day** (resets at midnight Pacific), so an episode run never uploads a Short and a Shorts run never uploads an episode. A TikTok post worked on the same day as a YouTube upload (2026-12-24), so TikTok doesn't seem to use up that limit. Full episodes never go to TikTok.

Goal: original, high-quality, catchy horror that viewers enjoy, and that stays eligible for YouTube monetization. YouTube demonetizes whole channels for "inauthentic content" (mass-produced, template-like videos with little variation), so **every episode must look and feel different**.

Never post a video that has not passed every check below. If something can't be fixed, post nothing and tell the user exactly what failed.

Constants: YouTube account id for Windsor.ai = `210251`. TikTok (`tiktok_organic`) account id = `_0001BvE_whLeNejc9RMWE1BNdKncEEJvXTi` ("spooky"). Repo = `murilloswork-hash/scary-stories`. Raw file URL = `https://raw.githubusercontent.com/murilloswork-hash/scary-stories/main/<path>`. Times are America/Los_Angeles.

---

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

6. **Automatic checks.** `cd $WORK && python3 /home/claude/scary-stories/pipeline/qa.py episode final.mp4` must print `RESULT: PASS`. Make a 12-frame contact sheet of `final.mp4` and look at it.

7. **Thumbnail and Short.**
   - Thumbnail: `python3 pipeline/thumb.py $WORK/plates/<clean plate>.png - "2-4 WORD *HOOK*" $WORK/thumb.jpg`. Use a clean plate (no captions) and a short, punchy text with one red word.
   - Short (**most viewers find the channel through Shorts, so give it real care**): write a separate **70–90 word** script in `episodes/<slug>/short.txt` that runs **25–35 seconds** (`qa.py` fails anything over 38). Short length matters: on the first Shorts, viewers who stayed past the start watched only 21–62% on average. See "Vertical Shorts" in `pipeline/README.md`.
     - **The first line is a strange rule anyone understands instantly**, 5–11 words, spoken over the scariest image within the first second. No introduction or setup. Example: "If a chair comes down full, never stop the lift." Formats to rotate, never the same one twice in a row: "Never ___ when ___", "In this town, nobody ___ after dark", "If you hear ___, don't ___", "Always count the ___ before you ___". The rule must come from the episode itself, and be original.
     - Structure: rule (0–3 s), one line of who and where (3–7 s), the rule gets tested (7–20 s), it is broken or fails (20–30 s), cut on the most tense moment. One idea only. Cut every sentence that doesn't raise tension.
     - The headline is the rule in 3–5 words. The title states the rule too.
     - Short sentences, a new shot every 3–6 s, one animated figure, and a `!sting` on the reveal.
     - End on the cliffhanger. Never give away the episode's twist.
     - Render 4–5 vertical plates in `episodes/<slug>/short_scenes.py`, then run `make_short.sh short.txt "HEADLINE" $WORK/short.mp4 $WORK/tiktok.mp4`. The 4th argument makes the TikTok version, which ends on "Full story on YouTube". `qa.py short` must PASS.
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
   - Description: 2–4 spoiler-free sentences, then "🎧 Best with headphones, lights off." and "A new original horror story every Monday, Wednesday and Friday." End with 3 hashtags.
   - Timing: before 18:55 → `privacy_status` "private" with `publish_at` today 19:00 including the correct UTC offset (-08:00 in winter, -07:00 in summer). Otherwise → "public".
   - If the upload says the daily limit is reached, do not retry. Tell the user and leave the video in `episodes/` for the next Shorts-free day.

10. **Thumbnail.** Call `youtube_update_video_thumbnail` with the raw URL of `thumbs/<slug>.jpg`. If YouTube refuses because the channel isn't verified, add `"<video_id>": "thumbs/<slug>.jpg"` to `thumbs/pending.json` and continue. Also retry every entry already in `thumbs/pending.json`, and remove the ones that succeed.

11. **Queue the Short.** Save `short.mp4` as `queue/shorts/<YYYY-MM-DD>-<slug>.mp4` with a matching `.json` file: `title` (≤70 chars, ends with " #shorts"), `description` (a hook line, "Watch the full story, <Title>: https://www.youtube.com/watch?v=<id>", hashtags), `tags`, `episode_video_id`, `tiktok_caption` (the rule, then "Full story on YouTube.", then "Made with AI.", then 4–5 hashtags such as #horrorstory #scarystories #creepy and always #aigenerated; at most 170 characters, no links. The AI wording is required: the posting tool can't switch on TikTok's own AI label, and TikTok accepts disclosure in the description). Save `tiktok.mp4` as `queue/tiktok/<same name>.mp4`.

12. **Clean up and log.** `git rm` `episodes/<slug>.mp4`. Keep `episodes/<slug>/scenes.py`, `story.txt` and `shots.json` as a record. Add a row to `episodes.md` with the date, title, one-line premise, new locations used, and the YouTube URL. Commit and push.

13. **Tell the user.** Send one short message: the title, link, publish time, review result, and any notes (for example, thumbnail pending verification).

## Shorts run

1. Clone the repo as above, then run setup (only the fonts and tools are needed).
2. Retry every entry in `thumbs/pending.json`, and remove the ones that succeed.
3. If `queue/shorts/` has no `.mp4`, stop without messaging the user.
4. Take the **oldest** queued Short. Run `qa.py short` on it; it must PASS. Confirm its raw URL returns HTTP 200.
5. Upload it with `youtube_upload_video`, account `210251`, using its `.json` metadata: `privacy_status` "public", `category_id` "24", `made_for_kids` false. If the daily limit is reached, stop and try again next run.
6. If a queued Short is longer than 38 s because it was made before December 25, 2026, that single length check may be ignored.
7. **TikTok, same Short.** If `queue/tiktok/<same name>.mp4` exists, run `qa.py short` on it, confirm its raw URL returns HTTP 200, then call `tiktok_organic_create_video_post` once with the TikTok account id, that raw URL and `tiktok_caption`. If the caption has no "Made with AI" and #aigenerated, add them first. It publishes immediately.
   - Do this even if the YouTube upload was refused, and never let a TikTok problem stop or undo the YouTube upload.
   - "TikTok returned no post id" still means it was posted. After an unclear error or timeout, check `get_action_history` first and never post the same video twice.
   - If TikTok isn't connected, the plan limit is reached, or posting fails, skip it, keep the file in `queue/tiktok/`, and tell the user what to do. Don't go back later to old TikTok files.
8. Clean up what was posted: after a YouTube success, `git rm` the Short's `.mp4` and `.json` and add its URL to that episode's row in `episodes.md`. After a TikTok success, `git rm` the TikTok `.mp4` and add "TikTok: posted <date>" to the row. Before removing the `.json`, make sure TikTok is done or skipped. Commit and push.
9. Send the user one short message: the YouTube link, and whether TikTok was posted.

## What we've learned (update this when the numbers change)

- 2026-12-24: the first Short in the new format (real figures, full screen, rule as its first line) had 690 views in 4 hours. The four older Shorts had 96–196 in total each. Full episodes had 0–6 views, so Shorts are how people find the channel.
- Small horror channels with breakout Shorts often use simple visuals and one instantly clear rule. The idea and the first second matter more than realism. If time runs short, protect the script, the opening shot and the animated scare first.
