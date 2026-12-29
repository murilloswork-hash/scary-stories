# Song queue for unsent.stories

The user picks the songs. Each run takes the first row that says "next up", in order, and never skips or swaps one.
At the start of a run, change its status to "making (date, time)" and push, so two runs can't take the same song. When the video is sent, change it to "done (date)" with the story's title. If a run fails, set it back to "next up".
If nothing is "next up", choose a popular R&B or melodic rap song that isn't in this table, add it as "my pick", and ask the user for more songs in the final message.

| # | Song | Status | Notes |
|---|---|---|---|
| 1 | Come and See Me, PARTYNEXTDOOR ft. Drake | done (2026-12-29) | Forty Minutes, and Forty Minutes (The Other Guy). 85 BPM |
| 2 | Redemption, Drake (Views, 2016) | next up | See below |
| 3 | Fucking Fans, Drake (Certified Lover Boy, 2021) | next up | See below |

## Notes

**Redemption.** About someone full of regret, conflicted, searching for the right words to say to an ex, wanting forgiveness and time. Two sites list 120 BPM, so use `"bpm": 120` with 6 or 8 beats a scene (3 or 4 seconds). The story should be about being the one who messed up and trying to find the words. Not a "they did me wrong" story. The last two stories were about being let down, so this one flips the side.

**Fucking Fans.** About admitting he cheated while he was away, how it made his partner look and feel crazy for suspecting it, and being sorry too late. The BPM wasn't found on 2026-12-29: look it up, and if two sources don't agree, leave `bpm` out, use `min` lengths, and tell the user the cuts aren't matched to the beat. The story: "you" are the one who lied, and it catches up with you. Keep it clean: nothing sexual on screen or in the words, all adults, no real people, no celebrity or "fans" plot that points at a real person. Write the title as "F***ing Fans" in anything the user will paste.

Never quote or closely reword lyrics from either song.
