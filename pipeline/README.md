# Daily horror episode pipeline

Makes one narrated, captioned, 1080p horror episode (about 4–6 minutes) from a story file, using a fixed library of pre-rendered 3D locations. A whole run takes about 20–30 minutes on 2 CPU cores.

```bash
export WORK=/home/claude/work
pipeline/setup.sh                       # installs tools, voice model, font; copies plates into $WORK/plates
pipeline/make_episode.sh story.txt "Card line 1|Card line 2|Card line 3|Card line 4" /home/claude/out/episode.mp4
```

The second argument is the text of the handwritten note shown in the `card` shot (1–4 short lines, about 30 characters each). Pass `""` to keep the last rendered card. If the story has no `card` shot, pass `""`.

## Story file format

```
TITLE: The Lake House Rule
SHOT road
Narration sentences, one paragraph per line. The narrator is a calm female voice.
!beat 0.8              pause, in seconds
!knock 3               N slow knocks (sound + camera jolt)
V: Let me in.          a line spoken by the thing (low, echoing voice, captioned in italics)
!flash                 (door2 only) flashlight sweeps past the window
!shadow                (door3 only) feet cast a shadow in the light under the door
!salt                  (salt only) salt slides off the sill, breath fogs the glass
!dawn                  (kitchen only) window turns grey with dawn over about 10 s
!marks                 (marks only) three knuckle marks fade into the paint
SHOT black
!knock 3
!beat 3.0
```

`pipeline/example_story.txt` is a complete working episode (The Lake House Rule). The opening `road` shot carries the title card for its first 6.5 seconds. End with a `black` shot.

## Shot library (the only locations available)

| Shot | What is on screen |
|---|---|
| `road` | Night drive down a gravel road through a pine forest, headlights, fog. Must be first (title card). |
| `card` | Handwritten note on a wooden table, with reading glasses and keys. Text set per episode. |
| `cabin` | Log cabin on a lake at night, two lit windows, dock, fog drifting, water shimmering. |
| `dusk` | View from the porch over the lake, sunset fading to full night across the shot. |
| `door2` | Front door seen from inside, lamp on, side window. Knocks jolt the camera. Use `!flash`. |
| `door3` | Front door, porch light glowing under the door. Knocks jolt. Use `!shadow` for feet standing outside. |
| `hallway` | Long hallway looking toward the front door; light and shadows under the door; lamp flickers. |
| `salt` | Close-up of a windowsill with a salt line, dark trees outside. Use `!salt`. |
| `door4` | Close-up of the door, knob and deadbolt; someone is outside. Knocks jolt. |
| `kitchen` | Kitchen seen from the floor at night. Use `!dawn` for morning light. |
| `marks` | Outside face of the front door at dawn. Use `!marks`. |
| `sold` | The cabin by the lake on an overcast day with a SOLD sign. |
| `black` | Black screen. |

A shot may be used more than once. Each shot lasts as long as its narration, so keep any one shot under about 50 seconds by splitting into other shots. Aim for 600–800 words of narration in total.

Stories should be original, first person, and fit these places: a remote house in the woods by a lake, a front door, someone or something outside at night. Vary the premise each day: different rules, visitors, voices, objects and twists. The `card` can be any note (a rule, a warning, a list, a message). Check `../episodes.md` so a premise isn't repeated.
