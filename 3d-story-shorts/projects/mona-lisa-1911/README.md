# The Man Who Stole the Mona Lisa

A 64-second vertical (9:16, 1080×1920, 30 fps) animated short about the 1911 theft of the
*Mona Lisa* from the Louvre, built on the shared T Channel engine.

- **Video id:** `09_mona_lisa` · **Project:** `mona-lisa-1911`
- **Status:** **milestone 1 built** — beats 1–2 (11.4 s, 342 frames), gates hard 0, preview rendered.
  Waiting for approval before the rest of the film.
- **Format:** 1080×1920, 30 fps, **28 cuts**, 163 words, about 64.5 s (voice sets the exact timing)
- **B-roll:** 19 of the 28 cuts are B-roll (37.6 s, 58 %): Louvre exterior, Louvre interior, print
  shop, Paris street, service stair, Peruggia's room and suitcase, Florence street, hotel entry,
  and the painting itself. Nine character cuts (26.9 s, 42 %) carry the people.
- **Style:** stylised 3D characters with white round heads inside highly detailed 1911 worlds,
  ink-lined toon finish, large white subtitles with a dark outline.
- **Cast:** Vincenzo Peruggia (new cast member, same construction as the frozen cast), Louis Béroud,
  Alfredo Geri, Giovanni Poggi, gendarmes, carabinieri, museum staff, 1911 and 1914 crowds.
- **Sets:** Salon Carré, service stair, Paris street, Peruggia's Paris room, Geri's Florence gallery,
  Florence hotel room, print shop, Louvre exterior, Florence street, Salon Carré again in 1914.

## The six story beats, cut into 28 shots

| beat | key | sec | cuts | narration |
|---|---|---|---|---|
| 1 | `hook` | 8.5 | 1.1 Louvre dawn **B** · 1.2 gallery wide **B** · 1.3 frame CU **B** · 1.4 walk-out **A** | A workman walked out of the Louvre with the Mona Lisa under his smock. |
| 2 | `empty` | 10.0 | 2.1 press **B** · 2.2 Béroud **A** · 2.3 four pegs **B** · 2.4 empty wall **B** | August, nineteen eleven. The next morning, the painter Louis Béroud came to copy it. He found four iron pegs and an empty wall. |
| 3 | `search` | 10.5 | 3.1 closed doors **B** · 3.2 newsboy and gendarme **A** · 3.3 Paris street **B** · 3.4 service stair **B** | The Louvre closed its doors. Police questioned the museum staff — and even Pablo Picasso. The painting was gone for two years. |
| 4 | `thief` | 12.5 | 4.1 the trunk **A** · 4.2 glass flashback **B** · 4.3 painting on chair **B** · 4.4 room wide **B** · 4.5 suitcase and false bottom **B** | The thief was Vincenzo Peruggia, twenty-nine, an Italian workman who had helped build the glass case around the painting. He kept it in his Paris flat, in a trunk with a false bottom. |
| 5 | `dealer` | 11.5 | 5.1 Florence street **B** · 5.2 the letter **B** · 5.3 Geri reads **A** · 5.4 hotel entry **B** · 5.5 unwrap **A** | Then a letter signed "Leonardo" reached Alfredo Geri, an art dealer in Florence. A man offered him the Mona Lisa. Geri called the director of the Uffizi. |
| 6 | `arrest` | 11.5 | 6.1 the arrest **A** · 6.2 painting on the bed **B** · 6.3 his face **A** · 6.4 Louvre 1914 **B** · 6.5 the recovery **A** · 6.6 the smile **B** | Geri and the Uffizi director examined it in his hotel room. Police arrested Peruggia the next day. He said he wanted it back in Italy. He served about seven months. The stolen painting returned to Paris — and became the most famous painting in the world. |

**B** = B-roll, **A** = character shot. Full frame ranges, cameras, light, props, sound and gate
risks for all 28 cuts are in `SHOT_BREAKDOWN.md`.

## Files

| file | what it holds |
|---|---|
| `script.md` | narration, fact map with sources, wording rules, what was left out |
| `STORYBOARD.md` | visual direction, B-roll rules, ten locations, the 28-cut list, beat-by-beat detail |
| `SHOT_BREAKDOWN.md` | frame ranges, action beats, camera keys, light, props, sound, gate risks per cut |
| `PRODUCTION_PLAN.md` | engine work, build order, voice, gates, GitHub Actions render, verification |
| `QUALITY.md` | environment ladder target, planned assets, protected list |
| `references/sources.md` | source list |
| `storyboard/panel_01..06.jpg` | beat boards for this approval only |
| `storyboard/panel_07..12.jpg` | B-roll boards, one per beat |

## Milestone 1 — the first ~11 s (built)

Built the Ricks Clips way: the kit engine is copied in, the first two beats are blocked, checked and
shown before any more work. `KIT_SOURCES.md` lists every kit file and engine module used.

| item | value |
|---|---|
| Kit | `animated-shorts-kit.zip`, md5 `699c52afbd68d2e1675eed25ce0e121e`; unpacked at `kit_inbox/animated-shorts-kit/` |
| Code | `code/` = the kit's `code/` (engine `v3`) + this film's story folder. Engine not forked. |
| New kit | `code/src/engine/kits/louvre1911/` — `mats.ts`, `facade.tsx`, `gallery.tsx`, `printshop.tsx` |
| New cast | `peruggia` appended to `chars/charparts.ts` (`Who`, `LOOKS`, `SHAPES`); no frozen character changed |
| Voice | ElevenLabs, George (warm storyteller), two clips assembled to one 11.4 s track at −14 LUFS |
| Cuts in the preview | 1.1 dawn 1.2 s · 1.2 gallery 1.6 s · 1.3 pegs 1.0 s · 1.4 walk-out 1.7 s · 2.1 press 1.2 s · 2.2 copyist 4.3 s |
| Checks | `VIDEO=09_mona_lisa npx tsx … gates.ts` → **PASS, hard 0** |
| Preview | `code/out/09_mona_lisa_v1_preview.mp4` (540×960) |

The recorded voice is faster than the 170 wpm plan, so the cuts are re-timed to it (the kit rule:
the voice sets the timing). The remaining beats keep their planned order and shots.

**Known gaps in this milestone** (to fix before the full film): environment detail is still the kit's
low-poly level and below the Level 5 target in `QUALITY.md`; the gallery needs more props and a true
wide; the print shop needs its operator and paper stacks in frame; the smock reads as overalls at
medium distance; no sound design bed yet.

## What is frozen

- The approved cast in `engine/chars/` and `engine/chars_full/`: no existing look, face, proportion,
  outfit or line weight changes. Peruggia is a new cast member added beside them.
- `moon-hoax-1835`, `molasses-flood*` and every delivered project: not touched, not re-rendered.
- The original production kit: not modified.

## Next step

Review the 28-cut storyboard, including the B-roll boards. On approval: build the ten sets and the
hero painting, add the cast, block the 28 cuts, record the voice, run the gates, and show check
stills before any full render. Nothing renders before that.
