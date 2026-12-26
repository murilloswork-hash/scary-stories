# Daily horror episode pipeline

Makes one narrated, captioned, 1080p horror episode (about 4–6 minutes) from a story file, using a fixed library of pre-rendered 3D locations. A whole run takes about 20–30 minutes on 2 CPU cores.

```bash
export WORK=/home/claude/work
pipeline/setup.sh                       # installs tools, voice model, font; copies plates into $WORK/plates
pipeline/make_episode.sh story.txt "Card line 1|Card line 2|Card line 3|Card line 4" $WORK/master.mp4
python3 pipeline/finalize.py $WORK/master.mp4 HOOK_START HOOK_DUR $WORK/final.mp4   # cold open + upload encode
cd $WORK && python3 /home/claude/scary-stories/pipeline/qa.py episode final.mp4        # must print RESULT: PASS
python3 pipeline/thumb.py $WORK/plates/PLATE.png - "NEVER OPEN FOR *THREE*" $WORK/thumb.jpg
pipeline/make_short.sh short.txt "HEADLINE" $WORK/short.mp4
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
- `start_zoom`: zoom at the start (a punch-in when used as its own shot). `offset`: [dx, dy] fixed reframe in px (negative dy shows more of the lower part).
- `push`: zoom over the shot. `drift`: handheld sway in px. `shake`: jolt on knocks. `pan`: [dx, dy] over the shot. `lift`/`gain`: brightness grade. `ripple`: water distortion below that y pixel. `fog`: needs `<plate>_z.png`.
- Sound tags: `outside` (wind), `lake` and `lake_far` (water), `tension` (rising drone), `tick` (clock).

The opening shot always carries the title card for its first 5.3 seconds; narration starts after it.

## Camera depth (use on every new plate)

Call `render_disp(OUT+name+'_d.png', near)` right after `render(...)`, with the camera and scene unchanged. `near` = distance in metres to the closest important object. If `<plate>_d.png` exists, compose.py splits the plate into depth layers and moves a real camera through it. Control it in shots.json:

`"move": {"x": 24, "y": 0, "dolly": 0.08, "sway": 6}`: sideways/vertical travel in px and forward push for the nearest object. Keep `x` within ±45 and `dolly` ≤ 0.12, or the painted-in background behind objects starts to show. Alternate directions between shots. `"cuts"` overrides the depth split points.
With a `_d.png`, fog needs no `_z.png` (`"fog": {"near": 0.5, ...}`) and snow takes `"behind": 0.45`, which draws it only on things farther than that disparity (for example outside a window).

## Realistic surfaces, light and trees: real.py

`from real import surface, sky_light`. `surface('planks', (.20,.11,.055), rough=.42, wet=.15)` gives real relief with stains, dirt in the grooves and uneven shine. Kinds and options are listed at the top of `blender/real.py`. Colors are linear, so keep walls at .15–.45. For more or less texture use `relief` (0.5 subtle, 1 normal, 1.6 ruined). `sky_light('night', .12, tint=(.6,.75,1))` after `world()` or `skygrad()` adds natural fill and reflections; use .05–.15 so scenes stay dark. Trees from `forest` are black unless lit: add one big cold light behind them and a weak one from the camera side. Working example: `blender/example_real.py`.

## People: always use human.py

`from human import human, blend, remove` gives real anatomical adults (CC0 MakeHuman meshes). Never build people from spheres, cylinders and boxes. Bodies, poses, outfits and hair are listed at the top of `blender/human.py`. Place with `loc` and `yaw` (faces -y at yaw 0). Light faces with one narrow cold SPOT from low or from the side, keep the rest dark, and add a rim light from behind. `eyes='pale'` reads as dead; `head=(turn,nod,tilt)`. Seated figures: `loc` is the seat point.

## Animated figures

`render_anim(OUT+'name', step, n, box, near, fps=11)` renders a moving figure inside a box of the frame; `step(k)` removes and rebuilds the figure using `blend(pose_a, pose_b, t)`. In shots.json: `"anim": "name", "anim_event": "lift"`, then `!lift` in the story starts it. About 15 s per frame, so use 20–26 frames. Use it on the main scare: a head lifting, turning, tilting, a hand reaching. Working example: `episodes/the-night-lift/short_scenes.py` (`window`).

## Vertical Shorts

A Short has its **own script, own vertical renders and own shots file**. It is never a crop of the episode.

```bash
VERT=1 OUT=$WORK/vplates/ PCT=80 SAMP=14 python3 episodes/<slug>/short_scenes.py <shots>
cp episodes/<slug>/short_shots.json $WORK/short_shots.json
pipeline/make_short.sh episodes/<slug>/short.txt "3-5 WORD HEADLINE" $WORK/short.mp4
```

VERT=1 makes 1080x1920 plates (lens values are relative to the narrow width, so use 60–100 mm for people). Captions are automatic, big, and timed in 2–4 word groups at two-thirds height: keep faces in the upper half.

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
