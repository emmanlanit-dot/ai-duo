# Kit sources — what this project is built from

**Kit:** `animated-shorts-kit.zip` (md5 `699c52afbd68d2e1675eed25ce0e121e`)
**Unpacked copy used:** `kit_inbox/animated-shorts-kit/` (read-only)
**Style:** Ricks Clips only. No Roblox file, no Roblox character, no realistic 3D human.

## What was read (the production specification)

| kit file | what it fixed here |
|---|---|
| `SKILL.md` | style = Ricks Clips; build ~10 s first, check, show, then the rest; never mix styles |
| `references/04_SHAPE_GUIDE.md` | head = ball with jaw, 2.5–3.2 % HW ink, tapered limbs, ball hands, wedge shoes, hat tilt, brush brows/mouth |
| `references/03_CAMERA_GRAMMAR.md` | one move per take, push-in default, travel between subjects, no still holds |
| `references/01_WORKFLOW.md` | build 10 s, gates, contact sheets, the user is the judge |
| `references/06_CHECKS.md` | logic / framing hard gates, no render on a hard fail |
| `references/07_BASIC_LIGHT.md` | one warm key, cool fill, faces stay white |
| `library/ricks-clips/characters/CHARACTERS.md` | the 20-character bank and the "make your own" recipe |
| `library/ricks-clips/characters/characters.json` | id / role / costume / shape for the same bank |
| `library/ricks-clips/environments/ENVIRONMENTS.md` | low-poly toon sets, flat toon materials, procedural canvas textures, palette |
| `code/CODE_README.md`, `code/src/engine/ENGINE.md` | folder map, gates, timeline/voice tools |

## Engine modules used (copied from the kit, one engine)

| module | use |
|---|---|
| `engine/chars/charparts.ts` | **extended** (append only): `Who` + `LOOKS['peruggia']` + `SHAPES['peruggia']`. No frozen character changed. |
| `engine/chars/rig.tsx` | `Character`, `PersonP`, `seq`, walk/idle/point/slump/cross, gaze, visemes (unchanged) |
| `engine/chars/faceLight.ts` | face light hook used by `Video.tsx` |
| `engine/core/clock.ts` | `TOTAL`, `shotAt`, `ease`, `W`, `T` |
| `engine/core/staging.ts` | `autoGaze`, `velocities` |
| `engine/camera/camera.ts`, `camera/takes_api.ts` | takes, `K`, `PROPS`, framing solver (unchanged) |
| `engine/look/look.ts`, `look/premium.ts`, `look/ink.ts`, `look/draw.ts` | light rigs (`day` / `golden` / `indoor`), toon ramp, ink pass, AO, bloom, grade, grain |
| `engine/render/Video.tsx` | composition, captions (Archivo Black, white + black stroke, ~70 % height), audio track |
| `engine/check/gates.ts`, `check_logic.ts`, `check_framing.ts` | LOGIC / FLOOR / CAMIN / CAMFACE / CROP / OCCL / FGBLOCK, gate report |
| `engine/kits/louvre1911/` | **new kit** (this film): `mats.ts`, `facade.tsx`, `gallery.tsx`, `printshop.tsx` |

Engine version written by this film: `v3` (`engine/VERSION`), log entry in `engine/ENGINE.md`.

## Character added (not a new render method)

`peruggia` is one more entry in the existing `LOOKS` / `SHAPES` tables: cap, dark work smock on the
frozen `overalls` sack, short mustache, scale 0.93. He uses `rig.tsx` unchanged, so he has the same head
colour (`#fdf9f6`), ink (`#241726`), dot eyes, line mouth, stick limbs and ball hands as the bank.

## Story files (this film only)

`code/src/videos/09_mona_lisa/`: `timeline.ts`, `stage.ts`, `takes.ts`, `set.tsx`, `look.ts`, `solids.ts`,
`VERSION`, `ENGINE`, `tsconfig.json`. No engine code lives in this folder.

## Not used

`references/roblox/*`, `library/roblox/*`, `chars/roblox.tsx`, `kits/suburb/*`, the Roblox looks.
