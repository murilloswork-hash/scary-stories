# Song queue for unsent.stories

The user picks the songs. Each run takes the first row that says "next up", in order, and never skips or swaps one.
At the start of a run, change its status to "making (date, time)" and push, so two runs can't take the same song. When the video is sent, change it to "done (date)" with the story's title. If a run fails, set it back to "next up". If a song has said "making" for more than 4 hours and has no finished story, it's stuck: treat it as "next up" and take it before anything else. Never reserve more than one song at a time.
If nothing is "next up", choose a popular R&B or melodic rap song that isn't in this table (any status), add it as "my pick", and ask the user for more songs in the final message.

**No repeats (user's rule, 2026-12-29).** Every song in this table counts as used or taken, whatever its status. If the user suggests a song that is already here, tell them, say which video used it or which day it's planned for, and ask for a different one. Check for other spellings, features and remixes of the same song too. A part 2 on the same song is fine only if the user asks for it.

| # | Song | Status | Notes |
|---|---|---|---|
| 1 | Come and See Me, PARTYNEXTDOOR ft. Drake | done (2026-12-29) | Forty Minutes, and Forty Minutes (The Other Guy). 85 BPM |
| - | Over My Dead Body, Drake | done (2026-12-29) | They Said You Changed |
| 2 | Redemption, Drake (Views, 2016) | done (2026-12-29) | One Word. 120 BPM |
| 3 | Fucking Fans, Drake (Certified Lover Boy, 2021) | done (2026-12-29) | She Said Sorry. BPM sources disagree, not beat-matched |
| 4 | And This Is Just the Intro, Tory Lanez | done (2026-12-29) | One Empty Seat (replaced One Viewer: user said it made no sense). 69 BPM (138) |
| 5 | Since Way Back, Drake ft. PARTYNEXTDOOR | done (2026-12-29) | Two Milkshakes. BPM sources disagree, not beat-matched |
| 6 | Right My Wrongs, Bryson Tiller | done (2026-12-30) | Same Stars (user's remake, 2026-12-31), first version Tell Me Later. 133 BPM (three sources, one says 132), used as 66.5 |
| 7 | Exchange, Bryson Tiller | done (2026-12-31) | All of It. 160 to 162 BPM (three sources), used as 80.5 |
| 8 | Recognize, PARTYNEXTDOOR ft. Drake | done (2026-12-31) | Sign Out. 119 to 119.5 BPM (four sources), used as 59.75 |
| 9 | Y.D.L.R., Tory Lanez | done (2027-01-01) | Spot the Difference. 75 BPM (two sources; one adds 150 as double time). On the album Playboy (2021) |
| 10 | D.T.B. (Interlude), A Boogie wit da Hoodie (Artist, 2016) | done (2027-01-01) | Just a Toothbrush. 84 BPM (Tunebat 84, edjing 84.1, Chordify 83) |
| 11 | Wasting Time, Brent Faiyaz ft. Drake (2021) | next up | Planned Sat Jan 2, 12:37 PM run. Not researched yet: look up the meaning and BPM first |
| 12 | Location, Khalid (American Teen, 2016) | done (2026-12-29) | Broom Guy. My pick: nothing was "next up". 80 BPM |
| 13 | Hotline Bling, Drake (Views, 2015 single) | done (2026-12-30) | No Reason. My pick: nothing was "next up". 135 BPM (three sources) |

## Notes

**Redemption.** About someone full of regret, conflicted, searching for the right words to say to an ex, wanting forgiveness and time. Two sites list 120 BPM, so use `"bpm": 120` with 6 or 8 beats a scene (3 or 4 seconds). The story should be about being the one who messed up and trying to find the words. Not a "they did me wrong" story. The last two stories were about being let down, so this one flips the side.

**Fucking Fans.** About admitting he cheated while he was away, how it made his partner look and feel crazy for suspecting it, and being sorry too late. The BPM wasn't found on 2026-12-29: look it up, and if two sources don't agree, leave `bpm` out, use `min` lengths, and tell the user the cuts aren't matched to the beat. The story: "you" are the one who lied, and it catches up with you. Keep it clean: nothing sexual on screen or in the words, all adults, no real people, no celebrity or "fans" plot that points at a real person. Write the title as "F***ing Fans" in anything the user will paste.

**D.T.B.** About having your trust broken and trying to talk yourself out of catching feelings again. Make the story about one person who broke your trust, never about women or men in general, and don't spell out what the letters stand for.

**Songs 4 to 9.** Not researched yet. Look up the meaning and BPM of each one at the start of its run (procedure, "Song first, script second"). If the meaning can't be confirmed from a real source, say so in the final message instead of guessing. Songs 6 and 7 are both by Bryson Tiller and 2, 3 and 6 are all about being sorry, so make those plots clearly different.

Never quote or closely reword lyrics from any song.
