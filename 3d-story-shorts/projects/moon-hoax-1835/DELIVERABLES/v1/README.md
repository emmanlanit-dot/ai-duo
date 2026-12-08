# DELIVERABLES / v1

Spec: 1080×1920, 30 fps, H.264 High, yuv420p, AAC 192 kb/s 48 kHz, faststart, ≈66.35 s.

| File | Status |
|---|---|
| `08_moon_hoax_v1.mp4` | master — render with `tools/render_film.sh` on a GPU machine |
| `08_moon_hoax_v1_silent.mp4` | picture lock (same script, no audio) |

Checks before delivery (`tools/render_film.sh` prints them):

- video stream 1080×1920, 30/1 fps, ~1991 frames, H.264
- audio stream AAC, 2 ch, 48000 Hz, within 0.1 s of the picture
- spot-check frames 0, 200, 690, 900, 1200, 1610, 1920 against
  `code/out/contact_sheet.png` (the still grid inspected in the cloud pass)
- captions do not collide with faces at 1.0× on a 1080×1920 phone frame
