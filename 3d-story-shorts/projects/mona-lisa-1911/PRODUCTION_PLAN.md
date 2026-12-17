# The Man Who Stole the Mona Lisa — production plan

**Video id:** `09_mona_lisa` · **Project:** `mona-lisa-1911`
**Status:** approved visual direction; 28-cut B-roll storyboard waiting for approval. No build, voice
or render has started.

## 1 · Scope

One 1080×1920, 30 fps, 55–65 s short, six story beats cut into **28 shots**, about 163 spoken words.
**19 of the 28 are B-roll** (37.6 s, 58 %): Louvre exterior at dawn, gallery establishing, frame
insert, print shop, pegs, empty wall, closed doors, Paris street, service stair, glass flashback,
painting on a chair, room wide, suitcase, Florence street, hotel entry, painting on the bed, 1914
Louvre, and a final close-up of the painting. Stylised 3D characters with white round heads in
highly detailed 1911 Louvre, Paris and Florence sets. Narration, large white subtitles with a dark
outline, sound design. Rendered in GitHub Actions, free tier, in chunks, with a stitch-only recovery
path. No paid services.

## 2 · What stays frozen

- Every existing character in `engine/chars/` and `engine/chars_full/`: looks, faces, proportions,
  outfits, line weight. No edits to existing entries.
- `moon-hoax-1835`, `molasses-flood*`, every delivered film and `v1` of anything: read-only.
- The production kit in `kit_inbox/`: read-only.
- `3d-story-shorts/template/`: unchanged.

New work lands in a new project folder and in new engine files only.

## 3 · Engine work (shared, so later videos inherit it)

| area | file | work |
|---|---|---|
| Materials | `engine/kits/louvre1911/mats.ts` (new) | procedural canvas textures: parquet de Versailles, damask, carved gilt gesso, marble, dressed stone, velvet, brass, glass, craquelure varnish, rag paper, ink, wallpaper, terracotta, carpet, zinc roof, cobbles, wet stone, painted sign lettering |
| Sets | `engine/kits/louvre1911/kit.tsx` (new) | `SalonCarre`, `ServiceStair`, `ParisStreet1911`, `ParisRoom`, `FlorenceGallery`, `HotelRoom`, `PrintShop`, `LouvreExterior`, `FlorenceStreet`; each with construction detail (moulding profiles, frame carving, stair nosings, bolted rail flanges, shutter louvers, panel gaps, arcade voussoirs, press frame bolts) and placed wear. `LouvreExterior` is built once and dressed three times (dawn / closed crowd / 1914 queue); the hotel entry is part of `FlorenceStreet` |
| Camera rigs | `engine/look/rig.ts` | crane up/down, low lateral track and top-down 45° tilt, used by 12 of the B-roll cuts; smooth ease, no shake |
| Hero prop | `engine/kits/louvre1911/mona.tsx` (new) | the *Mona Lisa*: 77 × 53 cm poplar panel, 96 × 72 cm gilt frame, glass, craquelure, dark varnish, small specular, museum label; painted procedurally, no image files |
| Cast | `engine/chars/charparts.ts` + `rig.tsx` | new cast members `peruggia`, `beroud`, `geri`, `poggi`, `gendarme`, `carabiniere`, `louvreGuard`; same skeleton, head construction, ink and face model as the frozen cast. New outfit families `smock` (worker blouse) and `frock` (long coat), painted by the shared body builder; existing outfits untouched |
| Look | `engine/look/look.ts` | three presets: `louvreDawn` (skylight, dust, warm gilding), `parisNight` (candle + rain window), `florenceWinter` (north window + green lamp); all keep the toon bands and ink outlines |
| Checks | `engine/check/*` | no change expected; new props go into the video's `solids.ts` |

Every engine change gets a line in `engine/ENGINE.md` and a `VERSION` bump. All open videos re-run
their gates after the bump.

## 4 · Story module

New `code/src/videos/09_mona_lisa/` only:

| file | content |
|---|---|
| `timeline.ts` | generated from the voice: words, 1–3 word captions, shot starts |
| `stage.ts` | who is where, per frame, with walk/turn/reach/carry/react beats and timed expressions |
| `takes.ts` | 28 takes in six beat groups, 1–2 camera keys each, word-synced moves, one 0.7 s flashback, four dissolves |
| `broll.ts` | the 19 B-roll cuts: per-cut camera lane, foreground element, speed curve and hold frames, so no insert is a still |
| `look.ts` | time-of-day schedule: dawn, morning, overcast day, night, winter day, evening, 1914 daylight |
| `set.tsx` | kit selection, story props, the 1911 and 1914 gallery dressings, audio files |
| `solids.ts` | gate geometry for easels, desks, beds, trunk, stair rail, crowd lanes; `GATE_WAIVERS` empty unless a written reason is accepted |
| `VERSION`, `ENGINE`, `tsconfig.json` | v1 markers and the engine version used |

Start from the newest engine copy (`moon-hoax-1835/code`), remove its `08_moon_hoax` story files and
its `public/moonhoax` audio, keep the engine, then add the new module. No engine file is edited
inside a video folder.

## 5 · Voice and sound

1. Generate **three short samples** of the hook with the connected text-to-speech voice; the user
   picks one.
2. Generate the **whole script in one session**, six clips, same voice and settings.
3. Normalise to −16 LUFS; word timings from the transcription; run `timeline.py`.
4. Music bed: solo piano and low strings, 1910s salon feel, 12–15 dB under the voice.
5. SFX: boots, clock, door, paper, crowd, cab, rain, shutters, camera shutters. Tucked 8–12 dB
   under the voice.

No character dialogue and no invented quotes. The only written text in the film is the signature
"Leonardo" on the letter, the museum label, and period signs built in the engine.

## 6 · Build order

1. **Sets first.** Build the nine locations and the hero prop; render one still per location, plus
   the three dressings of the Louvre facade.
2. **B-roll passes.** Build the 19 B-roll cuts before the cast blocking. Each one gets a foreground
   element, a camera lane and a light rig, and is checked as a still: does it read in 1.3 s?
3. **Cast.** Add the new members and outfits; check one face-to-face still against the frozen cast
   for construction and line weight.
4. **Stage.** Block the 9 character cuts with grey-box characters; check floor contact, paths and
   prop clearances. Then match the character cuts to the inserts on the shared word anchors.
5. **Camera.** Set the 28 takes; check framing at 1080×1920, headroom and caption space. Check that
   no two neighbour cuts share the same framing size.
6. **Light.** Apply the presets (louvreDawn, printNight, parisOvercast, parisNight, florenceWinter,
   hotelEvening, gallery1914); check value structure: faces lead in the character close-ups, the
   painting leads in 4.3, 5.5, 6.2 and 6.6.
7. **Voice.** Record, time, generate `timeline.ts`, re-time all 28 cuts to the words.
8. **Gates.** Hard 0. Then contact sheets.
9. **Stills review.** One frame per cut, plus one after each word event: 40+ stills. Fix and repeat.
10. **Render.** GitHub Actions, chunked. Nothing renders before the user approves the stills.

## 7 · Checks before render

- Gates: LOGIC, FLOOR, CAMIN, CAMFACE, CROP, OCCL, FGBLOCK at **hard 0**; warnings reviewed.
- Contact sheet: one frame per cut (28) and one after each word-synced event (40+ stills).
- Look: faces identical to the approved cast; every set surface states its material; wear has a
  cause; three depth layers; no blown-out room; no clean set.
- B-roll: every insert has a foreground element and a moving camera; no insert is a still card; no
  two neighbour cuts use the same framing size; the press, the street, the stair and the hotel each
  read in under 1.5 s.
- Captions: 1–3 words, readable, never over a face, the pegs, the signature or the painting.
- History: no claim on screen that is not in `script.md`'s fact map. The print shop, the service
  stair, the hotel entry and the 1914 queue are illustrative settings, not documented events.
- Period: horse cab, not a motor car; hand press, not a rotary; no bare heads in the 1914 queue.

## 8 · Render plan (GitHub Actions, free)

Reuse the proven Moon Hoax pipeline, not a new one:

1. `coldframe.yml`-style workflow with a new `video: 09_mona_lisa` input: 20 chunk jobs, each about
   97 frames, then a validate job, then a stitch job.
2. Each chunk uploads its own artifact with 7-day retention. A failed chunk re-runs alone.
3. Stitch: concat, `-r 30` re-encode, audio mux, `ffprobe` table, `RESULT: PASS/FAIL` via
   `tools/stitch-verify.sh`.
4. If only the stitch fails, `stitch.yml` re-runs the stitch on the existing chunk artifacts. No
   chunk is rendered twice.
5. Keep the chunk artifacts until the final MP4 passes the checks.

The creator has an Android phone only, so the render never runs locally. Cloud stills are for review;
the master is assembled in Actions.

## 9 · Verification of the final file

- `ffprobe`: 1080×1920, 30/1 fps, one video stream, one audio stream, duration in the 55–65 s window.
- Contact sheet: one frame per shot from the final MP4.
- Audio: loudness near −14 LUFS, voice clear over the bed.
- Watch the full 64 s once, start to finish, before delivery.

## 10 · Risks and open items

| risk | handling |
|---|---|
| The actual reference clip is not in this workspace; the look follows the user's written description and the approved boards | Confirmed by the user; boards are the visual contract |
| Adding Peruggia touches `charparts.ts` | New entries only; existing looks byte-checked; gate stills compared with frozen frames |
| Cloud runner has no system fonts → canvas lettering can render blank | Bundle the font files in the project; verify the signature and labels in a cloud still |
| A 1080p CPU render is slow in Actions | 20 chunks, artifact retention, stitch-only recovery (already proven on Moon Hoax) |
| Crowd scenes can hide the subject | Crowd lanes in `solids.ts`; OCCL/FGBLOCK gates; keep the hero in the front third |
| 28 cuts at 1080p raise per-frame cost and chunk memory | Nine locations are built once; B-roll reuses them; 20 chunks of ~97 frames, 24 if a chunk runs out of memory; one shadow light per set |
| B-roll can look like filler | Every insert is pinned to a spoken phrase in `STORYBOARD.md`; the stills review checks that each one reads in under 1.5 s |
| Fast cutting can feel choppy | Cuts land on words, 4-frame minimum distance from a caption change, 4 dissolves at time and place changes |
| Historical overreach | Fact map and wording rules in `script.md`; no quotes; "helped build", "about seven months", "he said" |

## 11 · Approvals

1. **Storyboard and visual direction** — now.
2. **Voice sample** — after the board is approved.
3. **Check stills** — before the full render.
4. **Final MP4** — after verification.

No full render starts without step 3.
