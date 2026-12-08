# FINAL_RENDER_INSTRUCTIONS — 08_moon_hoax v2

## Scope
- Render the approved v2 master only. v1 (`DELIVERABLES/v1`) is untouched and must not be modified.
- Do not alter character designs, animation, environments, camera work or the approved paper/creatures framing fixes.
- Output: `DELIVERABLES/v2/08_moon_hoax_v2.mp4` (1080×1920, 30 fps, 1991 frames, ~66.35 s, H.264 + AAC stereo 48 kHz).

## 1) Font preparation (required for mastheads/headlines/signs)
```bash
sudo apt-get install ttf-mscorefonts-installer
sudo fc-cache -fv
fc-list | grep -i georgia
```
If Georgia is still missing, copy `Georgia.ttf` / `Georgia Bold.ttf` into the system fonts dir, then `sudo fc-cache -fv`.

## 2) Gates (must be hard 0)
```bash
cd /path/to/3d-story-shorts/projects/moon-hoax-1835
export VIDEO=08_moon_hoax
cd code
npx tsx --tsconfig src/videos/08_moon_hoax/tsconfig.json src/engine/check/gates.ts
```

## 3) Render silent master
```bash
export VIDEO=08_moon_hoax
export REMOTION_LOOK=full
export LD_LIBRARY_PATH=/tmp/sysroot/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH
npx remotion render src/index.ts Video ../DELIVERABLES/v2/08_moon_hoax_v2_silent.mp4 \
  --concurrency=4 --crf 17 --pixel-format yuv420p
```
Expected: 1991 frames, ~66.35 s. Concurrency must not exceed 4 (seekToFrame errors above).

## 4) Mux narration audio
```bash
FF=ffmpeg; [ -x node_modules/ffmpeg-static/ffmpeg ] && FF=node_modules/ffmpeg-static/ffmpeg
"$FF" -y -v error -i ../DELIVERABLES/v2/08_moon_hoax_v2_silent.mp4 -i public/moonhoax/voice.wav \
  -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart \
  ../DELIVERABLES/v2/08_moon_hoax_v2.mp4
```

## 5) ffprobe verification
```bash
FFPROBE=node_modules/ffprobe-static/bin/linux/x64/ffprobe
"$FFPROBE" -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames,codec_name -show_entries format=duration -of default=nw=1 ../DELIVERABLES/v2/08_moon_hoax_v2.mp4
"$FFPROBE" -v error -select_streams a:0 -show_entries stream=codec_name,channels,sample_rate -of default=nw=1 ../DELIVERABLES/v2/08_moon_hoax_v2.mp4
```
Expected video: width=1080, height=1920, r_frame_rate=30/1, nb_frames=1991, codec_name=h264, duration≈66.35.
Expected audio: codec_name=aac, channels=2, sample_rate=48000.

## 6) Frame inspection checklist
- 60: hook pose/design
- 132: paper shot — editor readable against composing stone
- 270: source shot — newspaper masthead/headlines render (Georgia)
- 340: claim shot
- 593: creatures shot — full bison visible
- 900: batmen shot
- 1250: boom shot
- 1610: reaction/twist shot

## 7) Full playback inspection
Watch the complete video for visual glitches, stiff animation, clipping, missing text, broken transitions and audio sync. Do not report completion until all pass.

## Package contents
- `DELIVERABLES/v2/thumbnail.png` — dedicated thumbnail (no branding)
- `DELIVERABLES/v2/preview_contact_sheet.png` — preview
- `DELIVERABLES/v2/VERIFICATION_REPORT.md`
- `DELIVERABLES/v2/FINAL_RENDER_INSTRUCTIONS.md`
- (after render) `DELIVERABLES/v2/08_moon_hoax_v2.mp4`