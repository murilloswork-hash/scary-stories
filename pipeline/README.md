# Daily horror episode pipeline

Makes one narrated, captioned, 1080p horror episode (about 4–6 minutes) from a story file, using a fixed library of pre-rendered 3D locations. A whole run takes about 20–30 minutes on 2 CPU cores.

```bash
export WORK=/home/claude/work
pipeline/setup.sh                       # installs tools, voice model, font; copies plates into $WORK/plates
pipeline/make_episode.sh story.txt "Card line 1|Card line 2|Card line 3|Card line 4" $WORK/master.mp4
python3 pipeline/finalize.py $WORK/master.mp4 HOOK_START HOOK_DUR $WORK/final.mp4   # cold open + upload encode
cd $WORK && python3 /home/claude/scary-stories/pipeline/qa.py episode final.mp4        # must print RESULT: PASS
python3 pipeline/thumb.py $WORK/plates/PLATE.png - "NEVER OPEN FOR *THREE*" $WORK/thumb.jpg
python3 pipeline/short.py $WORK/master.mp4 START DUR "Headline for the Short" $WORK/short.mp4
```

The full posting procedure is in `../PROCEDURE.md`.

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
!sting                 a musical sting (low boom + strings), use on scares
!anyname               any other event name, for crossfade shots in shots.json
SHOT black
!knock 3
!beat 3.0
```

`pipeline/example_story.txt` is a complete working episode (The Lake House Rule). End with a `black` shot.

## Custom shots (required: new locations every episode)

Put `$WORK/shots.json` next to the run. Any shot name in it overrides the library, and its plates are read from `$WORK/plates/`:

```json
{"bedroom": {"plates": ["ep_bedroom_a", "ep_bedroom_b"], "mode": "crossfade", "event": "figure", "xfade": 2.5,
             "shake": 8, "drift": 2.5, "push": 0.07, "lift": 6, "gain": 1.5, "tension": true, "tick": true},
 "shore":   {"plates": ["ep_shore"], "ripple": 600, "fog": {"dens": 0.5, "col": [58,52,46], "speed": 16},
             "outside": true, "lake": true}}
```

- `mode`: "static" (default), "crossfade" (A→B when the story hits `!<event>`), "progress" (A→B slowly across the shot), or "flicker" (B flashes in at random; `rate` defaults to 0.1).
- `push`: zoom over the shot. `drift`: handheld sway in px. `shake`: jolt on knocks. `pan`: [dx, dy] over the shot. `lift`/`gain`: brightness grade. `ripple`: water distortion below that y pixel. `fog`: needs `<plate>_z.png`.
- Sound tags: `outside` (wind), `lake` and `lake_far` (water), `tension` (rising drone), `tick` (clock).

The opening shot always carries the title card for its first 5.3 seconds; narration starts after it.

## Library shots (at most 3 per episode)

| Shot | What is on screen |
|---|---|
| `road` | Night drive down a gravel road through a pine forest, headlights, fog. |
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

Each shot lasts as long as its narration, so keep any one shot under about 45 seconds. Aim for 700–950 words of narration in total.

Check `../episodes.md` so premises, settings and shot sequences aren't repeated.
