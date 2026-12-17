# QUALITY — 09_mona_lisa (The Man Who Stole the Mona Lisa)

**Status:** milestone 1 (beats 1–2, 11.4 s) built and checked; the rest is still planned. This file
is the quality contract for the build; the measured numbers go in when the rest of the sets exist.
Revision 2 adds the B-roll sets: 19 of the 28 cuts are B-roll, so the environment carries 58 % of the
film and gets the same bar as the character shots.

## Milestone 1 — measured

- Character: `peruggia` follows the kit's shape rules (white ball head `#fdf9f6`, dot eyes, line
  mouth, brush brows, `#241726` ink, thin stick limbs, ball hands, cap and smock). The frozen bank is
  byte-identical except for the appended table entries.
- Sets built: `LouvreExterior` (facade, pavilion, arcade, balustrade, mansard, door, quay, river,
  barge, lamp, mist), `SalonCarre` (parquet, damask, gilt frames, skylight, windows, empty bay with
  four pegs and label, bench, busts, rope), `PrintShop` (press, rollers, forme, type cases, sheets,
  bulb).
- Gates: **hard 0** on 342 frames.
- Ladder: the kit's own low-poly toon level, **not yet Level 5**. Detail, wear and light depth are the
  next pass; this milestone exists to confirm style, staging, camera and character identity.
- Cost: not measured (renders are stills + a 540×960 preview only).

## Ladder position

- **Start:** the Moon Hoax kit (dressed historical interior, PBR map sets, practical light).
- **Target:** advance to **Level 5 — lived-in depth**, inside the existing stylised finish.
  - Construction: carved frame profiles, boiserie mouldings and reveals, parquet inlay, stair
    nosings, bolted rail flanges, shutter louvers, panel gaps, period hinges and handles.
  - Surfaces: parquet wear at the door, hand-polished brass, dust on frame tops, rain runs on the
    window, candle wax, worn stair treads, scuffed skirting, terracotta chips.
  - Light: skylight shafts with visible dust, candle pool with a shutter stripe, north-window
    gradient, gas-lamp pools on velvet and brass, contact shadows under every object.
  - Depth: foreground props, midground action, dressed background in every shot; no clean set.
- **No regression:** the Moon Hoax, Molasses and delivered films stay as they are.

## Planned assets (new, in the engine)

| asset | before | after | what is added |
|---|---|---|---|
| `kits/louvre1911/SalonCarre` | none | L5 | parquet de Versailles, carved boiserie, coved cornice, skylight grid, four carved gilt frames, marble busts, velvet rope, four iron pegs, wall clock |
| `kits/louvre1911/ServiceStair` | none | L4 | worn stone treads, iron rail with bolted flanges, service door, buckets, brooms, empty frame and broken glass |
| `kits/louvre1911/ParisStreet1911` | none | L5 | six Haussmann facades, zinc mansard, shopfronts, gas lamps, cobbles and kerb, horse cab, Morris column, kiosk, wet patches |
| `kits/louvre1911/ParisRoom` | none | L5 | iron bed, stained wallpaper, stove and flue, washbasin, shelf, candle, rain window with rooftops, false-bottom trunk |
| `kits/louvre1911/FlorenceGallery` | none | L5 | stacked gilt frames, easels, plaster casts, partner's desk, green lamp, ledgers, terracotta, shuttered window, wall hanging |
| `kits/louvre1911/HotelRoom` | none | L4 | brass bed, wardrobe, marble washstand, patterned carpet, gas lamp, louvred shutters, false-bottom case |
| `kits/louvre1911/LouvreExterior` | none | L5 | long stone facade, arcade voussoirs, slate mansard and pavilion roofs, chimneys, balustrade, quay wall, gas lamp, moored barge, river mist, police barrier; three dressings (dawn, closed crowd, 1914 queue) |
| `kits/louvre1911/PrintShop` | none | L4 | iron letterpress frame and inked rollers, forme bed, type cases, paper stacks, ink pots, hanging bulb, brick wall, ink-stained stone floor |
| `kits/louvre1911/FlorenceStreet` | none | L5 | ochre and terracotta plaster, stone window surrounds, louvred shutters, iron lanterns, awning shopfronts, wet flagstones, laundry lines, cart, dome in haze, hotel entry with a painted sign |
| `kits/louvre1911/Suitcase` | none | L4 | worn leather case, brass clasps, stitched edges, folded shirts, false-bottom trunk board |
| `kits/louvre1911/MonaLisa` | none | hero prop | 77 × 53 cm panel, 96 × 72 cm carved gilt frame, glass, craquelure, dark varnish, specular, label |
| `chars/charparts.ts` | 13 approved cast | +1 so far (`peruggia`); +6 later | `peruggia` done; `beroud`, `geri`, `poggi`, `gendarme`, `carabiniere`, `louvreGuard` later. Existing entries unchanged |

## Protected

- [ ] Existing cast byte-identical to the approved snapshot (faces, proportions, outfits, line
      weight, rig behaviour).
- [ ] No frozen project edited, re-rendered or retrofitted.
- [ ] No engine file forked into a video folder.
- [ ] Kit folder untouched.

## Cost

Not measured yet. Budget: at most +15 % per-frame render time over Moon Hoax on the same machine and
look tier. Hero assets ≤ 40 k tris, background ≤ 8 k tris, one shadow-casting light, instanced
repeats. FULL and LITE must both look finished.

## QC before the render

**Environment**
- [ ] Each surface states its material; metal, wood, marble, stone, glass, velvet and paper are
      distinguishable in a still.
- [ ] B-roll: each of the 19 B-roll cuts has a foreground element, a midground subject and a dressed
      background; each one reads in under 1.5 s at phone size.
- [ ] Wear has a cause and a place (door wear, brass polish, dust on frame tops, stair nosings).
- [ ] Construction detail where the camera gets close (frame carving, moulding profiles, panel gaps,
      hinges, rail bolts).
- [ ] Scale checked against a 1.7 m figure: door 2.1 m, storey 3.6 m, painting 77 × 53 cm.
- [ ] Contact shadows and AO where objects meet the floor and each other.
- [ ] Light pools and shadow direction match the time of day.
- [ ] Foreground, midground and background are all dressed.

**Characters**
- [ ] Faces, proportions, outfits and line weight match the approved cast.
- [ ] Peruggia reads as the same person in shots 1, 4, 5 and 6.
- [ ] Animation: walking, turning, reaching, carrying, reacting; nobody idles.

**Integration**
- [ ] The painting is the brightest warm object in 4.3, 5.5, 6.2 and 6.6; faces lead in 1.4, 2.2
      and 6.3.
- [ ] No two neighbour cuts use the same framing size; no insert is a still card.
- [ ] No prop floats, sinks or intersects.
- [ ] Gates hard 0.
- [ ] Captions clear of faces, pegs, signature and painting.

**History**
- [ ] Every narrated claim matches the fact map in `script.md`.
- [ ] No invented quote, no violence, no real person shown as a villain.
