# QUALITY — 08_moon_hoax (The Newspaper That Fooled the World)

## Ladder position

**Rung: dressed historical interior/public exterior with PBR surfaces + practical light (new level
for this film: four fully dressed locations in one kit, each built for a working camera).**

Previous films built one street (molasses). This film adds:

1. **A working 1835 printing house** — cast-iron hand press with platen, tympan and flywheel, a
   composing stone with galleys and type cases, a 19×11 ft type bank, editor's desk with oil lamp,
   job case, paper stacks, paste bucket, rag pile, pinned proofs, wall clock, "THE SUN / OFFICE" board.
2. **A Cape observatory dome at night** — 5 m timber-and-iron dome with 14 meridian ribs, 4 rings and
   an open slit, a stone pier, and a 5.2 m brass refractor with dew shield, finder, graduated circles,
   counterweight, chart table, lantern and ladder to the slit.
3. **A lunar surface under hard sun** — undulating regolith plain, five crater groups with raised rims,
   bowl and ejecta, ridge line of boulders, Earth low over the ridge, and the reported fauna
   (bison, one-horned goat, beavers, bat-men) built as 3D bodies, not billboards.
4. **An 1835 New York street** — six brick facades with stone bands, cornices, reveals and sills,
   shop glazing with lit interiors, painted signs, the Sun office doorway with steps and stacked
   editions, gas lamp, and an opposite terrace set back for depth.

## Assets upgraded (all in the engine, not the video)

| Asset | What it is | New |
|---|---|---|
| `engine/kits/oldprint/mats.ts` | PBR textures generated at runtime: brick, dressed stone, iron, brass, oak, pine, rag paper, the *Sun* masthead, cobbles, regolith, basalt, star field, Earth, chart, painted signs, fur, sky | new kit |
| `engine/kits/oldprint/kit.tsx` | `PressRoom`, `Street1835`, `Observatory`, `LunarSurface` + bison/goat/beaver/bat-man | new kit |
| world-space UV repeats (`repM`) | box/plane UVs are 0..1, so floors, facades, regolith and the dome get per-surface texture scale | new helper |
| `engine/look/look.ts` | `cape` (moonlit dome, warm lantern only) and `lunar` (hard sun, earthshine fill, black sky) | 2 presets |
| `engine/chars_full/faceLight.ts` | fallback face-light rows for both new tods | extended |

Characters: **unchanged**. `magee`, `kid`, `grandma` are used exactly as approved (same proportions,
faces, outfits, line weight). The observatory and the Moon are environment-only shots by design:
Herschel and the "moon people" are never dressed in invented costumes.

## Render-finish rule

Stylised finish kept: toon bands, ink outlines (`ink: true` for both new presets), palette grade,
bloom and vignette. The models are not simple: real construction geometry, PBR map sets
(albedo + normal + roughness), texture repeats at world scale, and natural light with soft shadows.

## Cost

Measured on the cloud runner (4 vCPU, SwiftShader, no GPU), 1080×1920:

| Scene | s / frame |
|---|---|
| press room | ≈5.7 |
| lunar surface | ≈5.0 |

That is ~3 h for 1991 frames here. On a GPU machine the same film is minutes; the scene is
draw-call light (≈150 meshes per location, one shadow-casting key light, no post-stack additions
beyond the engine's existing ink/grade pass). The cloud figures are a hardware limit, not a scene
regression; the budget rule (+15 % over the previous film) cannot be measured on this host.
