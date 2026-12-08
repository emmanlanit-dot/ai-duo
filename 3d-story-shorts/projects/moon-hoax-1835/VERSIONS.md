# Versions — moon-hoax-1835

Append-only. A version is frozen once delivered; later work goes in a new version.

## v1 — 2026-12-08 — `08_moon_hoax`

- Title: *The Newspaper That Fooled the World* (The Great Moon Hoax, 1835)
- 1080×1920, 30 fps, 1991 frames, 66.35 s, 12 shots, 175 words, 66 captions.
- Voice: ElevenLabs "George" (British storyteller), `eleven_multilingual_v2`, stability 0.55,
  similarity 0.75, speaker boost on; 12 per-shot clips, syllable-weighted word timings, 0.22 s gaps,
  loudnorm −16 LUFS.
- Sets: press room, 1835 street, Cape observatory (night), lunar surface.
- Cast: `magee`, `kid`, `grandma` — designs unchanged.
- Gates: PASS (hard 0, waived 0, warnings 0), `OLD_TOTAL 1991`.
- Master: rendered on the creator's machine from this exact tree (cloud is stills-only, AGENTS rule 6).
- Known cloud-only artefact: no fonts in the runner → printed pages/signs blank in cloud stills.

Signature files: `code/src/videos/08_moon_hoax/{script,timeline,stage,takes,set,look,solids}.ts(x)`,
`code/src/engine/kits/oldprint/*`, `code/public/moonhoax/`.

## v2 — 2026-12-08 — character animation upgrade (natural human movement)

- Animation upgrade only: character designs, proportions, faces, outfits, line weight and visual identity unchanged.
- `engine/chars/rig.tsx` and `engine/chars_full/rig.tsx`: idle gains weight transfer + stronger breathing; walk gains hip sway, head bob and foot-contact emphasis; talk gains head nods and body sway; new actions `read`, `surprise`, `realize`, `lean`, `operate`, `carry`.
- `src/videos/08_moon_hoax/stage.ts`: richer per-shot sequences, timed expression changes, gaze targets, and enter/exit-style acting beats across all 12 shots.
- Gates: PASS (hard 0, waived 0, warnings 0). Stills rendered and inspected (frames 60, 340, 900, 1610).
- Visual fixes (pre-render, v2 only): shot 2 `paper` reframed so the editor reads against the composing stone; shot 5 `creatures` reframed so the full bison is visible; fonts/masthead verified to render on a font-capable machine (cloud runner has no Georgia).
- Master render still pending on creator's machine (AGENTS rule 6).
