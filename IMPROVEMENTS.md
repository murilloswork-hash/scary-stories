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

## Open ideas to try
- Keep the hook moving: start pushing in from frame 1, add a sting, and show the threat's face clearly.
- Put a character in more of the shots in the middle of the video. Four empty-set shots in a row felt slow (Lifeguard, 31–35 s).
- Add a bit more animation: walking cycles, the head turning slowly toward the camera, hands reaching.
- Test whether a part 2 or series hook at the end ("Comment for PART 2") gets more comments than "FOLLOW FOR MORE".
- Change the colour scheme from video to video (warm, green or red) so the channel doesn't look like a template.

## Log
- 2026-12-28 If the Lifeguard Isn't Blinking (TikTok only, 70 s):
  - **New this time:** the pool, porch and bedroom sets; a counter overlay synced to the narration; a blink stopwatch payoff; the copy's wet hair and a drip effect; new `calm`, `stare`, `smile`, `shut` and `shutflat` faces and a `bare` avatar kind in the engine.
  - **Reviewer found:** the porch Theo used a different model; the timer was labelled backwards; the blink was a face swap; the counter lagged the narration; dark or overexposed shots; faces cut off or hidden; a story hole about where Theo was; a "wave back" echo. All of them were fixed before posting.
  - **Next time:** fewer empty-set shots in a row, and a moving hook from frame 1.
  - **Build note:** a 70 s render takes about 17 minutes. Run `make.sh full` with nohup in the background and poll, because a tool call times out after 10 minutes.
