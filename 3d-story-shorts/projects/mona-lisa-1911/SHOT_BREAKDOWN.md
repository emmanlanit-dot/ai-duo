# The Man Who Stole the Mona Lisa — shot breakdown (B-roll cut)

Planning values at 30 fps. The recorded voice will move the cuts; `timeline.ts` is the source of
truth after voice. 28 cuts, 1935 frames, 64.5 s. **B** = B-roll (19), **A** = character shot (9).

| beat | cuts | frames | time | sets |
|---|---|---|---|---|
| 1 `hook` | 1.1–1.4 | 0–254 | 0.0–8.5 | Louvre exterior (quay), Salon Carré |
| 2 `empty` | 2.1–2.4 | 255–554 | 8.5–18.5 | Print shop, Salon Carré |
| 3 `search` | 3.1–3.4 | 555–869 | 18.5–29.0 | Louvre exterior (court), Paris street, service stair |
| 4 `thief` | 4.1–4.5 | 870–1244 | 29.0–41.5 | Peruggia's Paris room, Louvre (flashback) |
| 5 `dealer` | 5.1–5.5 | 1245–1589 | 41.5–53.0 | Florence street, Geri's gallery |
| 6 `arrest` | 6.1–6.6 | 1590–1934 | 53.0–64.5 | Hotel room, Louvre exterior, Salon Carré 1914 |

B-roll total: **1128 frames / 37.6 s / 58 %**. Character total: **807 frames / 26.9 s / 42 %**.
Two B-roll cuts (2.4, 3.4) contain background players.

---

## Beat 1 · `hook` · 0–254 · 8.5 s

**Narration:** "A workman walked out of the Louvre with the Mona Lisa under his smock." (starts at 1.2)

### 1.1 `br-louvre-dawn` B · 0–74 · 2.5 s
- **Narration:** none. Room tone, water, a distant cart.
- **Picture:** the Louvre from the quay. Mist band on the water, wet cobbles, a lit gas lamp left of
  frame, a moored barge as a dark shape, the long facade and pavilion roof behind.
- **Camera:** key 1 at (0.0, 0.9, 9.0) low on the cobbles, look at (0, 6.0, 0); key 2 cranes to
  (0.0, 2.2, 8.2) over the 75 frames. Slow, no shake.
- **Light:** pre-dawn blue key from the left, warm 800 K rim on the roof edges, lamp as the only
  practical. Thin volumetric mist, 12 m falloff.
- **Depth:** foreground lamp post and cobbles, midground quay wall and water, background facade and sky.
- **Sound:** water lapping, a gull, a distant cart wheel, low wind.
- **Gate risks:** lamp post crossing the facade (CROP); no camera dip into the water plane (CAMIN);
  mist must not flatten the facade values (look check).

### 1.2 `br-gallery-wide` B · 75–134 · 2.0 s
- **Narration:** "A workman walked out of the Louvre" enters here.
- **Picture:** the Salon Carré at dawn. Three hard shafts from the skylight grid, dust in each, long
  parquet, a run of giant gilt frames down the right wall, the small frame last.
- **Camera:** dolly track from (-6.0, 1.40, 4.0) to (-2.4, 1.44, 2.4), look at (0, 1.7, -2.0).
- **Light:** dawn skylight key through the grid, warm bounce off the parquet, deep brown shadow in
  the boiserie; dust sprites in the shafts.
- **Depth:** foreground parquet sheen, midground stanchions and busts, background frames and door.
- **Sound:** a clock, a long hall reverb, a door hinge far off.
- **Gate risks:** dolly must clear the stanchion line (CAMIN); shafts must not clip the frames to
  white (look check).

### 1.3 `br-frame-cu` B · 135–164 · 1.0 s
- **Narration:** "with the Mona Lisa".
- **Picture:** one carved gilt frame corner, gesso scroll, gold leaf wear at the high point, dust on
  the top edge, the small brass label below at the edge of frame.
- **Camera:** push from 0.55 m to 0.40 m, focus racks from the carving to the label.
- **Light:** one soft shaft raking across the carving, 15° off the surface so the relief reads.
- **Depth:** foreground dust motes, midground carving, background damask in soft focus.
- **Sound:** cloth, a faint breath of room tone.
- **Gate risks:** label must be in-engine lettering with the bundled font (SIGN); no texture text.

### 1.4 `hook` A · 165–254 · 3.0 s
- **Narration:** "under his smock."
- **Cast:** Peruggia. One guard far in the background, walking away.
- **Action:** 165–195 he walks away from camera, hand flat on the hidden frame, head turned right.
  195–230 he reaches the tall door and pushes it. 230–254 he is through; the door swings; the
  gallery is empty.
- **Camera:** key 1 (-2.8, 1.45, 1.2) look at his chest; key 2 tracks back to (-1.2, 1.38, 0.9) and
  rises 6 cm. Rear three-quarter, he stays in the lower third.
- **Light:** same dawn shafts; his white head carries the brightest value; the gold corner catches
  a shaft on "smock".
- **Depth:** foreground parquet and a stanchion, midground Peruggia, background door and gallery.
- **Sound:** quick boots on parquet, cloth rustle, the door latch.
- **Gate risks:** head near the door frame (CROP); the painting must not intersect the smock
  (LOGIC); camera must not pass through the door (CAMIN).

---

## Beat 2 · `empty` · 255–554 · 10.0 s

**Narration:** "August, nineteen eleven. The next morning, the painter Louis Béroud came to copy it.
He found four iron pegs and an empty wall."

### 2.1 `br-press` B · 255–299 · 1.5 s
- **Narration:** "August, nineteen eleven."
- **Picture:** print shop at night. Iron letterpress, inked rollers turning under a bare bulb, a
  fresh stack of broadsheets on the delivery board, ink pots, a rag with black fingermarks, brick
  wall, stone floor with ink stains.
- **Camera:** low angle at (0.7, 0.85, 1.2), look at the roller nip; slow slide right 0.25 m.
- **Light:** one warm bulb at 2.2 m, hard falloff to blue-black corners, wet ink specular.
- **Depth:** foreground ink pot and rag, midground rollers and stack, background brick and posters.
- **Sound:** press clack, roller hiss, paper slap.
- **Gate risks:** the masthead must be engine lettering, no gibberish (SIGN); moving roller parts
  must not alias (flicker check).

### 2.2 `empty` A · 300–419 · 4.0 s
- **Narration:** "The next morning, the painter Louis Béroud came to copy it."
- **Cast:** Béroud, one guard.
- **Action:** 300–340 he sets the easel and looks at the wall. 340–380 he freezes, brush half raised,
  then sets the brush down. 380–419 he steps closer and looks left and right.
- **Camera:** over his right shoulder at (2.2, 1.60, 2.4), look at the wall; push to (1.1, 1.56, 1.3).
- **Light:** cold skylight, soft shadows, warm gilding, dust motes in one shaft.
- **Depth:** foreground easel edge and paint box, midground Béroud, background damask and frames.
- **Sound:** brush tap on the easel, a stool scrape, a low museum hum.
- **Gate risks:** easel between camera and Béroud (FGBLOCK); boater must not clip the frame edge (CROP).

### 2.3 `br-pegs` B · 420–488 · 2.3 s
- **Narration:** "He found four iron pegs".
- **Picture:** four small iron pegs in the damask, each with a hard shadow down-left. A faint darker
  rectangle where the painting hung; one peg is slightly bent; dust on the pegs.
- **Camera:** CU at 0.45 m, tilt down the four pegs over 40 frames, rack to the shadow line.
- **Light:** raking shaft from the right, 25°, so each peg throws a long shadow.
- **Depth:** foreground damask weave, midground pegs, background soft wall.
- **Sound:** near silence, one distant footstep.
- **Gate risks:** pegs must read at 0.45 m without aliasing (SIZE); caption goes to 78 % (CAPT).

### 2.4 `br-empty-wall` B, with cast · 489–554 · 2.2 s
- **Narration:** "and an empty wall."
- **Cast:** one guard, walking past behind the rope; he slows and stops at the gap.
- **Picture:** the empty wall between two giant gilt frames. The gap is exactly one frame wide. The
  guard's shadow crosses it.
- **Camera:** wide at (0.6, 1.60, 4.2) look at the gap, slow creep left 0.3 m.
- **Light:** flat north skylight so the absence reads as a clean shape, brass and gold as the only
  warm notes.
- **Depth:** foreground velvet rope, midground guard, background the gap and two frames.
- **Sound:** footsteps, a clock, the hum.
- **Gate risks:** guard must stay behind the rope (FLOOR/LOGIC); rope must not cut the gap (OCCL);
  caption at 78 % (CAPT).

---

## Beat 3 · `search` · 555–869 · 10.5 s

**Narration:** "The Louvre closed its doors. Police questioned the museum staff — and even Pablo
Picasso. The painting was gone for two years."

### 3.1 `br-louvre-closed` B · 555–629 · 2.5 s
- **Narration:** "The Louvre closed its doors."
- **Picture:** the Louvre court in overcast daylight. Doors shut, a police barrier, a crowd of hats
  and coats pressing behind it, two gendarmes at the door, wet stone.
- **Camera:** key 1 high at (0, 8.5, 7.0) on the facade; key 2 cranes down to (0, 1.7, 4.4) on the
  barrier and crowd over 75 frames.
- **Light:** flat overcast key, cool; warm shop light behind the crowd; no hard shadows.
- **Depth:** foreground barrier and a hatted shoulder, midground crowd and gendarmes, background
  doors and carved facade.
- **Sound:** crowd murmur, a whistle, boots, a camera shutter.
- **Gate risks:** crowd density hides the doors (OCCL); crane must clear the arch (CAMIN); no bare
  heads, no modern hats (period check).

### 3.2 `search` A · 630–719 · 3.0 s
- **Narration:** "Police questioned the museum staff — and even Pablo Picasso."
- **Cast:** newsboy, gendarme, woman, blurred crowd behind.
- **Action:** 630–660 the newsboy waves the sheet and points. 660–695 the gendarme reads, frowns,
  folds the paper. 695–719 the woman pulls her coat closed and turns away.
- **Camera:** lateral track from (-1.6, 1.45, 2.2) to (1.6, 1.45, 2.2), all three at 2.4 m, blurred
  crowd at 4 m.
- **Light:** overcast key plus a warm shop window as a side fill on the woman; faces stay the
  brightest values.
- **Depth:** foreground a passing shoulder, midground the three, background shopfront and kiosk.
- **Sound:** paper, crossing voices without words, a cab bell.
- **Gate risks:** the three must not overlap (OCCL); crowd blur must not be a still card (look check);
  the newspaper is engine lettering only (SIGN).

### 3.3 `br-paris-street` B · 720–779 · 2.0 s
- **Narration:** "The painting was gone for two years."
- **Picture:** Paris avenue at dusk. Horse cab and one omnibus passing, gas lamps lit, painted signs,
  Morris column, wet cobbles with long reflections, lit shopfronts.
- **Camera:** low tracking at (0, 0.55, 1.2) along the kerb, moving 2.4 m left to right; the cab
  crosses frame in the middle of the move.
- **Light:** blue dusk key, warm gas pools, specular streaks in the wet stone; cab lanterns moving.
- **Depth:** foreground kerb and puddle, midground cab and lamps, background facades and sky.
- **Sound:** hooves, iron tyres, a bell, a sign creak, a distant train.
- **Gate risks:** hooves must meet the cobbles (FLOOR); no wheel slip; the reflection must not
  double the cab (look check); no motor cars except the far omnibus (period check).

### 3.4 `br-stair` B, with cast · 780–869 · 3.0 s
- **Narration:** none. This is the picture's answer to "gone for two years".
- **Cast:** two detectives, one guard above on the landing.
- **Picture:** the service stair. The lamp beam finds the empty frame, its torn canvas lining and
  broken glass on the landing. Buckets, brooms, a brass service plate.
- **Camera:** low track up the treads from (0.4, 0.9, 3.4) to (0.2, 1.4, 0.9), settle on the frame;
  slight tilt up at the end.
- **Light:** one dim bulb above, a hand lamp as a moving key, cold stone, warm brass.
- **Depth:** foreground iron rail and tread nose, midground detectives, background frame and door.
- **Sound:** boots on stone, glass crunch, lamp hiss, a door closing below.
- **Gate risks:** the rail must stay between camera and the detectives, not through them (CAMIN,
  OCCL); loose glass on the floor (LOGIC); no detective foot inside the frame (FLOOR).

---

## Beat 4 · `thief` · 870–1244 · 12.5 s

**Narration:** "The thief was Vincenzo Peruggia, twenty-nine, an Italian workman who had helped build
the glass case around the painting. He kept it in his Paris flat, in a trunk with a false bottom."

### 4.1 `thief` A · 870–989 · 4.0 s
- **Narration:** "The thief was…" then "Vincenzo Peruggia, twenty-nine".
- **Cast:** Peruggia alone.
- **Action:** 870–915 he kneels at the trunk and lifts the lid. 915–950 he glances at the window.
  950–989 his face turns into the candlelight on his name.
- **Camera:** key 1 behind his shoulder at (1.9, 1.50, 2.0), look at the trunk; key 2 slow arc to
  (1.2, 1.40, 1.4) and a 10° pan left.
- **Light:** candle key from the left at 0.9 m, cool window fill from the right, shutter stripe on
  the wallpaper.
- **Depth:** foreground trunk lid and candle, midground Peruggia, background stove and bed.
- **Sound:** rain, the trunk lid, a floorboard, a cart below.
- **Gate risks:** his knee must meet the floor (FLOOR); trunk lid must not clip his shoulder (LOGIC);
  camera arc must clear the chair (CAMIN).

### 4.2 `br-glassflash` B · 990–1010 · 0.7 s
- **Narration:** "who had helped build the glass case around the painting."
- **Picture:** flashback, Louvre light. Two gloved hands seat a glass panel into the gilt rebate;
  the glass edge catches a shaft; a screwdriver turns one screw.
- **Camera:** CU at 0.35 m, 6-frame push, 6-frame hold, cut out. Slightly cooler and grainier than
  the room to read as memory.
- **Light:** the same dawn shaft as beat 1, so the two moments connect.
- **Depth:** foreground hands and glass edge, midground frame rebate, background gallery bokeh.
- **Sound:** glass on wood, one screw, a breath; the rain returns on the cut out.
- **Gate risks:** this must return to the exact 4.1 staging (continuity); gloved hand scale (SIZE);
  0.7 s is short — no captions over it (CAPT).

### 4.3 `br-painting-chair` B · 1011–1079 · 2.3 s
- **Narration:** "He kept it in his Paris flat".
- **Picture:** the painting leaning against the chair. Gilt frame, dark varnish, craquelure, the
  hands, the smile. One candle specular on the varnish.
- **Camera:** CU from 1.1 m to 0.75 m, rack from the frame edge to the smile.
- **Light:** candle at the left, very warm; cool blue edge from the window on the right; the painting
  is the brightest warm object in the film so far.
- **Depth:** foreground chair back, midground painting, background wallpaper in shadow.
- **Sound:** rain, a small house creak, the candle guttering.
- **Gate risks:** the painting must not clip the chair (LOGIC); no glass reflection of the room
  (look check); craquelure must not alias (texture check).

### 4.4 `br-room-wide` B · 1080–1169 · 3.0 s
- **Narration:** "in a trunk with a false bottom."
- **Picture:** the whole room from the door. Rain window with zinc rooftops, stove and flue,
  washbasin, shelf of tins, bed, Peruggia small at the trunk in candlelight.
- **Camera:** wide at (-2.4, 1.55, 3.2), look at (0.2, 1.0, 0.4); slow dolly to (-1.9, 1.50, 2.8).
- **Light:** one candle (warm, 0.9 m), blue rain window (cool, 3 m), shutter stripe; a dark
  foreground door jamb to frame the shot.
- **Depth:** foreground door jamb and floorboards, midground Peruggia and trunk, background window.
- **Sound:** rain on glass, a drip in the basin, a distant bell.
- **Gate risks:** figure too small to read (SIZE) — hold him in the lower right third; window must
  not blow out (look check); dolly must not clip the bed (CAMIN).

### 4.5 `br-suitcase` B · 1170–1244 · 2.5 s
- **Narration:** "false bottom."
- **Picture:** the open leather suitcase with folded shirts, the trunk open beside it, the false
  bottom lifted clear and leaning on the trunk edge, a candle stub, a tin cup.
- **Camera:** top-down 45° at (0.5, 1.7, 1.0), slow tilt down to the false bottom over 60 frames.
- **Light:** candle from the left, a cool edge on the leather; dust and a fingerprint on the case.
- **Depth:** foreground suitcase handle, midground false bottom, background floorboards.
- **Sound:** leather, a shirt fold, wood on wood.
- **Gate risks:** the false bottom must read as a separate board, not a shadow (look check); no
  lettering on the case (period check).

---

## Beat 5 · `dealer` · 1245–1589 · 11.5 s

**Narration:** "Then a letter signed "Leonardo" reached Alfredo Geri, an art dealer in Florence. A man
offered him the Mona Lisa. Geri called the director of the Uffizi."

### 5.1 `br-florence` B · 1245–1304 · 2.0 s
- **Narration:** "Then a letter…" then "in Florence".
- **Picture:** a narrow Florence street, cold morning. Ochre and terracotta plaster, stone window
  surrounds, louvred shutters, iron lanterns, an awning shopfront with a lit window, laundry lines,
  a cart, the cathedral dome faint in the haze.
- **Camera:** low lateral track from (-2.0, 1.2, 1.0) to (2.0, 1.2, 1.0); a cart crosses at 1.1 s.
- **Light:** cold north key, warm shop window and lantern pools, breath-cold haze, wet flagstones.
- **Depth:** foreground flagstones and a bollard, midground cart and shopfront, background dome.
- **Sound:** a bicycle bell, footsteps, a shutter, a distant bell.
- **Gate risks:** wet stone reflections must not mirror the sky flatly (look check); cart wheels on
  stone (FLOOR); no gibberish shop lettering (SIGN).

### 5.2 `br-letter` B · 1305–1364 · 2.0 s
- **Narration:** "a letter signed "Leonardo"".
- **Picture:** a handwritten letter on a desk, wax seal broken, a letter opener, a ledger corner, the
  green glass lamp. Only "Leonardo" is lit and legible; the body text is out of focus and reads as
  handwriting, no invented content.
- **Camera:** CU at 0.30 m, slow push to 0.24 m; rack focus from the seal to the signature.
- **Light:** green lamp from the left, cold window from the right, the paper as the brightest surface.
- **Depth:** foreground letter opener, midground the signature, background lamp and ledgers.
- **Sound:** paper under a thumb, a clock, a distant street.
- **Gate risks:** only the signature is legible (SIGN); the body text must be unreadable but
  handwritten in form (look check); caption moves to 78 % (CAPT).

### 5.3 `dealer` A · 1365–1439 · 2.5 s
- **Narration:** "reached Alfredo Geri, an art dealer in Florence."
- **Cast:** Geri. Poggi's shadow passes the door at the end.
- **Action:** 1365–1400 he turns the letter under the lamp. 1400–1425 he reads the signature and
  looks up. 1425–1439 he turns his head toward the door.
- **Camera:** CU at 0.9 m, pull back to 1.7 m; small pan right at the end.
- **Light:** cold north window from the left, warm green lamp bounce on his cheek and collar.
- **Depth:** foreground stacked frames, midground Geri, background door and wall hanging.
- **Sound:** paper, spectacles, a chair, a door bell far off.
- **Gate risks:** spectacles must catch a highlight (look check); frames must not cut his head (OCCL).

### 5.4 `br-hotel` B · 1440–1493 · 1.8 s
- **Narration:** "A man offered him the Mona Lisa."
- **Picture:** the Hotel Tripoli entry. Painted sign over the door, a lit lobby door, a porter's
  stand, brass plate, wet stone step, a coat passing the doorway.
- **Camera:** wide at (0, 1.55, 4.0), slow push to 3.2 m, sign in the upper third.
- **Light:** winter daylight on the stone, warm lobby glow through the glass, a wet specular on the
  step.
- **Depth:** foreground wet step and a bollard, midground doorway, background the lit lobby.
- **Sound:** a door, a case set down, a bell, muffled voices without words.
- **Gate risks:** the sign must be engine lettering and period-correct (SIGN); the coat must not
  cross the sign (OCCL/CROP); the doorway must not blow out (look check).

### 5.5 `br-unwrap` A, insert with cast · 1494–1589 · 3.2 s
- **Narration:** "Geri called the director of the Uffizi."
- **Cast:** Geri, Poggi, Peruggia in the charcoal coat.
- **Action:** 1494–1530 Peruggia lays the painting on the desk and draws the cloth away.
  1530–1560 the three lean in; Poggi lifts his spectacles. 1560–1589 Geri reaches for the telephone
  and the frame holds on the painting.
- **Camera:** over the desk at (0.2, 1.55, 1.9), push to (0.0, 1.30, 1.15) on the painting.
- **Light:** cold north window, warm green lamp on the desk, gilding throwing warm bounce, dust in
  the beam. The painting is the brightest warm object.
- **Depth:** foreground desk edge and ledger, midground the painting and hands, background the three
  faces and stacked frames.
- **Sound:** cloth, the desk, a telephone bell, a clock.
- **Gate risks:** three characters around one desk (OCCL, FGBLOCK); the painting's face must clear
  the caption (CAPT); hands must not intersect the frame (LOGIC).

---

## Beat 6 · `arrest` · 1590–1934 · 11.5 s

**Narration:** "Geri and the Uffizi director examined it in his hotel room. Police arrested Peruggia
the next day. He said he wanted it back in Italy. He served about seven months. The stolen painting
returned to Paris — and became the most famous painting in the world."

### 6.1 `arrest` A · 1590–1664 · 2.5 s
- **Narration:** "Police arrested Peruggia the next day."
- **Cast:** Peruggia, two carabinieri, Geri and Poggi at the door.
- **Action:** 1590–1620 the first carabiniere reads from a folded paper. 1620–1645 Peruggia sits on
  the bed, calm, hands on his knees. 1645–1664 the second carabiniere steps in and lifts the cloth.
- **Camera:** wide two-shot at (2.6, 1.55, 3.0), slow push to 2.2 m.
- **Light:** warm gas lamp left, cold shutter slats right, a pool on the bed, dark corners.
- **Depth:** foreground wardrobe edge, midground the men and bed, background shutters and wallpaper.
- **Sound:** paper, boot, a carriage outside, shutter rattle.
- **Gate risks:** painting must already be visible on the bed (SIZE); four figures in one room
  (OCCL); bicorne must clear the door head (CROP).

### 6.2 `br-painting-bed` B · 1665–1709 · 1.5 s
- **Narration:** "He said he wanted it back in Italy."
- **Picture:** the painting on the bed, half out of the cloth, a carabiniere's white glove at the
  frame edge, gaslight across the varnish, the bedspread pattern under it.
- **Camera:** CU at 0.55 m, tilt from the glove to the smile over 40 frames.
- **Light:** warm gas lamp at 3/4 left, cold blue from the shutter slats, one soft specular.
- **Depth:** foreground bedspread fold and glove, midground painting, background gas lamp glow.
- **Sound:** cloth, a glove creak, the lamp.
- **Gate risks:** glove must not cover the hands in the painting (OCCL); caption at 78 % (CAPT).

### 6.3 `br-reaction` A · 1710–1754 · 1.5 s
- **Narration:** "He served about seven months."
- **Cast:** Peruggia.
- **Action:** he looks at the painting, then at the officer. One slow blink. No dialogue.
- **Camera:** tight CU at 0.6 m, 20° arc left to right.
- **Light:** warm key on one cheek, cool rim on the other; the head is the brightest value.
- **Depth:** foreground out-of-focus shoulder, midground his face, background bokeh lamp.
- **Sound:** a breath, the lamp, a distant street.
- **Gate risks:** face must not go under the caption (CAPT); eyes must not cross the frame edge.

### 6.4 `br-louvre-1914` B · 1755–1793 · 1.3 s
- **Narration:** "The stolen painting returned to Paris".
- **Picture:** the Louvre in daylight, a long queue of hats and coats at the doors, press camera
  flashes, a gendarme at the head of the line.
- **Camera:** crane from (0, 5.0, 6.0) down to (0, 1.8, 4.2) on the queue and doors.
- **Light:** bright winter daylight, warm stone, cool shadows, flash pops as small white blooms.
- **Depth:** foreground hatted heads, midground queue and gendarme, background doors and facade.
- **Sound:** crowd, shutter clicks, a whistle, boots.
- **Gate risks:** 1.3 s is short — one clear read of the queue (SIZE); flash blooms must not clip the
  doors (look check); same facade as 1.1 and 3.1 (continuity).

### 6.5 `recovery` A, wide · 1794–1889 · 3.2 s
- **Narration:** "— and became the most famous painting in the world."
- **Cast:** 1914 crowd (12–16), one guard at the rope, two press photographers.
- **Action:** 1794–1830 the crowd leans in; a photographer raises the camera; the guard holds the
  rope. 1830–1889 the camera cranes up and back; the painting stays centred; the crowd fills the
  lower frame.
- **Camera:** key 1 low behind the crowd at (2.0, 1.50, 3.2) look at the painting; key 2 crane up to
  (0.6, 2.6, 4.4) over 60 frames.
- **Light:** gallery daylight from above, warm gilding, soft bloom on the varnish, cool shadows in
  the crowd; the painting is the brightest warm object.
- **Depth:** foreground hats and shoulders, midground rope and guard, background painting on its pegs.
- **Sound:** crowd murmur, shutters, footsteps, a soft music lift.
- **Gate risks:** crowd hides the painting (OCCL) — keep a clear lane to the frame; crane must not
  enter the cornice (CAMIN); caption at 76 % (CAPT).

### 6.6 `br-smile` B · 1890–1934 · 1.5 s
- **Narration:** "…most famous painting in the world." (last words)
- **Picture:** the painting face-on, fill the frame. Craquelure, dark varnish, one soft specular, the
  hands at the bottom edge.
- **Camera:** slow 8 px push, no pan; the move stops on the final word and holds 12 frames.
- **Light:** gallery daylight from the upper left, bloom on the varnish, no glass reflection.
- **Depth:** shallow; the frame edge is the only foreground.
- **Sound:** the music resolves; the crowd drops under it.
- **Gate risks:** no lettering over the painting (CAPT); the hold must not look like a freeze
  (flicker check).

---

## B-roll asset reuse

| asset | used by | note |
|---|---|---|
| Louvre facade | 1.1, 3.1, 6.4 | built once, three dressings: dawn / closed crowd / 1914 queue |
| Salon Carré | 1.2, 1.3, 1.4, 2.2–2.4, 6.5, 6.6 | one shell, 1911 and 1914 dressings |
| Mona Lisa prop | 1.3, 1.4 (corner), 4.2, 4.3, 5.5, 6.2, 6.5, 6.6 | one hero prop; the only painting that is built in detail |
| Paris street | 3.3 | cab, omnibus, kiosk, Morris column |
| Paris room | 4.1, 4.3, 4.4, 4.5 | one room, four angles |
| Florence street | 5.1, 5.4 | hotel entry is part of the same set |
| Print shop | 2.1 | new, insert only |

---

## Audio plan

- One narrator, six clips (one per beat), same voice and settings, normalised to −16 LUFS.
- Music bed: solo piano and low strings, 1910s salon feel, 12–15 dB under the voice, never stops.
- SFX per cut as listed, tucked 8–12 dB under the voice, no cartoon boings. B-roll carries most of
  the atmosphere: water and gulls, press, crowd, hooves, rain, glass, paper, shutters.
- No spoken dialogue from any character; no invented quotes.

## Caption plan

- 1–3 words, generated from the voice timings.
- White Archivo Black, black stroke, centred, 72–74 % height (78 % in 2.3, 2.4, 5.2 and 6.2; 76 % in
  6.5).
- Never over a face, the four pegs, the letter signature, or the painting. No caption during 1.1.
- Cuts are placed so the caption does not change within 4 frames of a cut.
