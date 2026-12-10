# 06_everyone_has_a_clone — opening 10 s (v1)

Roblox-style opening of **Everyone Has a Clone**. Only the first 10 seconds are built; the rest of the
approved script is untouched.

## Beats (real voice time)
| time | picture | narration |
|---|---|---|
| 0.0–2.0 | CU of the physical town notice board, slow push-in | "In this town, everyone has a clone." |
| 2.0–4.4 | pull back to the street; two identical mothers walk toward each other, a child and an identical double pass on the far sidewalk | |
| 4.4–7.4 | they stop, turn 30° toward camera, step close; arc to a two-shot, then a tight two-head CU | "If yours sees your face, it takes your place." |
| 7.4–8.3 | faces meet; soft light pulse; the real mother is gone | "The real you disappears." |
| 8.3–9.5 | the double walks into the empty spot and turns to us; the neighbour steps back, hand up | |

## Files
- `timeline.ts` — real word times (Whisper on the final processed voice), captions 1–3 words, `CAP_HI` key words.
- `stage.ts` — walking (integrated speed, planted feet), the pair, the double, the child pair, the neighbour.
- `takes.ts` — one continuous camera take, 7 keys, every move has a reason.
- `set.tsx` — `<Suburb />`, `<StreetNotice />`, three cars, five Roblox characters, the swap pulse.
- `look.ts` — `rbxsoft` only (R4). `solids.ts` — suburb solids + board + cars, no waivers.

## Voice
- Text: the three approved lines. Voice: edge-tts `en-US-AriaNeural`, rate −15 % (ElevenLabs ran out of credits mid-job).
- Kit treatment applied: pitch ×1.36, speed ×1.25 (`asetrate` + `atempo`), loudnorm −14 LUFS, mono 48 kHz.
- `public/06_everyone_has_a_clone/voice.wav` (9.52 s) + `bed.wav` (low rumble, −25 dB mean, ~11 dB under the voice).
- Word times are measured on `voice.wav`, not guessed.

## Engine changes (shared, additive)
- `engine/kits/suburb/signs.tsx` — new `StreetNotice` prop (real board + printed canvas face).
- `engine/render/Video.tsx` — optional `CAP_HI` word highlight (no change for stories without it).
- `package.json` — `@types/react` pinned to 18 (was 19 against React 18; that caused ~340 type errors).
- `engine/VERSION` → v3, log line added to `ENGINE.md`.

## Checks
- Gates: **PASS, hard 0, waived 0, warnings 0**.
- TypeScript: no errors in this story or the new sign file. 29 pre-existing engine errors remain
  (`chars_full/faceLight.ts` missing rbx TODs, `process` types in checkers, `suburb.tsx` Vector2).

## Preview
- The review cut is silent: `--props='{"voice":false,"captions":false}'`. The narration and caption files
  stay in the story, so the same commit renders with sound by passing `true` to both.
- `out/06/preview.mp4` — 540×960, 30 fps, 286 frames (9.54 s), h264 + AAC.
- `out/06/contact_sheet.png` — one frame every 0.5 s (5 × 4).
- Stills: `out/06/f*.png`, `q250.png` (8.33 s), `q285.png` (last frame).

## Known issues / next
- `useMats()` (grocery kit) crashes the headless renderer in this sandbox; this story returns `null`
  from `useSetData` (the suburb kit builds its own materials). The examples `01`/`03` still call it and
  crash here for that reason.
- Camera: the wide and final shots sit low and far, so the road fills the bottom third. Raise `el` and
  shorten the subject radius.
- The two children are doubles on the far sidewalk; at 540 px wide they read as small purple figures.
- The swap is a soft glow between the faces; no flash frame, no sound yet.
- No music; only the rumble bed.
- The rest of the film is not built.
