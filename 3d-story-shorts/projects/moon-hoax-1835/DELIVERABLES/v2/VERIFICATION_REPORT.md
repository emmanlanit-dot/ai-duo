# Verification Report — 08_moon_hoax v2

## Status
**NOT COMPLETE — full 1,991-frame master MP4 not yet rendered.**

### Test vs. full master (important)
- **30-frame test render (frames 0-29): PASSED** — produced `1080×1920`, `30/1` fps, `h264`, 30 frames, 1.003 s. This validates the render pipeline only.
- **Full master render (1991 frames): NOT DONE** — must be run on the creator's GPU machine per `FINAL_RENDER_INSTRUCTIONS.md`. No full or placeholder MP4 exists. This report covers all checks that can be performed in the cloud environment. The final H.264/AAC master must be rendered on the creator's GPU machine using the command in `VERSIONS.md` / the final render command; see "Pending" below.

## Project
- Project: `3d-story-shorts/projects/moon-hoax-1835`
- Video id: `08_moon_hoax`
- Version: v2 (character animation upgrade + pre-render visual fixes)
- v1 left untouched in `DELIVERABLES/v1`

## Checks performed (cloud)
- Gates: `VIDEO=08_moon_hoax npx tsx --tsconfig src/videos/08_moon_hoax/tsconfig.json src/engine/check/gates.ts`
  - Result: **PASS — hard=0, waived=0, warnings=0**
- Cloud render pipeline test: rendered 30 frames (0-29) with `REMOTION_LOOK=full` and `LD_LIBRARY_PATH=/tmp/sysroot/usr/lib/x86_64-linux-gnu:...`; ffprobe confirms 1080×1920, 30/1 fps, h264, 30 frames, 1.003 s. Confirms the render path works in this environment (full 1991-frame master not attempted — ~3 h, exceeds command limit).
- TypeScript: no new errors introduced by v2 edits (pre-existing errors only in `kits/suburb/suburb.tsx`, unused by this video).
- Stills rendered at 1080×1920, `REMOTION_LOOK=full` and inspected (frame descriptions):
  - `paper`: frames 132, 155, 180 — editor reads against the composing stone; no clipping/camera-inside issues.
  - `creatures`: frames 593, 620, 650, 680 — full bison visible; no crop.
  - Additional earlier stills (60, 340, 500, 900, 1000, 1250, 1610) inspected for poses/designs.
- Character designs, proportions, faces, outfits and line weight: unchanged (animation-only upgrade).
- v1 deliverables: not modified.

## Known environment limitation
- Cloud runner has no Georgia font (and no fonts directory). Canvas-drawn newspaper mastheads, headlines, signs and captions render blank in cloud stills. This is an environment artefact, not a code defect; on a machine with Georgia (or `ttf-mscorefonts`) installed they render normally. Frame 270 (`source`) must be inspected on the creator's machine to confirm typography.

## Font preparation (creator's machine)
Install Microsoft core fonts (includes Georgia) before rendering, e.g.:
- Debian/Ubuntu: `sudo apt-get install ttf-mscorefonts-installer` then `sudo fc-cache -fv`
- Or copy `Georgia.ttf` / `Georgia Bold.ttf` into the system fonts directory and run `fc-cache -fv`.
Verify with `fc-list | grep -i georgia`.

## Pending — must be completed on the creator's GPU machine
1. Run gates (must be hard 0).
2. Render master: 1080×1920, 30 fps, 1991 frames, ≈66.35 s, H.264 video, AAC stereo 48 kHz audio.
3. Output path: `DELIVERABLES/v2/08_moon_hoax_v2.mp4`.
4. Verify with ffprobe:
   - video: width=1080, height=1920, r_frame_rate=30/1, nb_frames=1991, codec_name=h264
   - audio: codec_name=aac, channels=2, sample_rate=48000
   - format duration ≈66.35
5. Inspect spot frames: 60, 132, 270 (typography), 340, 593 (corrected bison shot), 900, 1250, 1610.
6. Watch full video for glitches, stiff animation, clipping, missing text, broken transitions, audio sync.

## Delivered in v2 so far
- `DELIVERABLES/v2/thumbnail.png` — dedicated thumbnail (large Moon, 1835 newspaper, "THE MOON HOAX!", no branding).
- `DELIVERABLES/v2/preview_contact_sheet.png` — preview contact sheet.
- `DELIVERABLES/v2/VERIFICATION_REPORT.md` — this report.

## Remaining issues
- Master MP4 not rendered (blocked on creator's GPU machine; cloud render would take ~3 h and exceed the 5-min command limit).
- Font-dependent text unverified in cloud (see above).