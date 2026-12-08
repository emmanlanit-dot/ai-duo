#!/bin/bash
# Render the master, mux the narration, verify the result. Run on a machine with a GPU
# (AGENTS.md rule 6); on the GPU-less cloud runner this takes ~3 h for 1991 frames.
#
#   ./tools/render_film.sh              # 1080x1920 master into DELIVERABLES/v1
#   CONC=2 ./tools/render_film.sh       # fewer browser instances (8 GB RAM or less)
set -euo pipefail

PROJ="$(cd "$(dirname "$0")/.." && pwd)"
CODE="$PROJ/code"
OUT="$PROJ/DELIVERABLES/v1"
FF="$CODE/node_modules/ffmpeg-static/ffmpeg"
FFPROBE="$CODE/node_modules/ffprobe-static/bin/linux/x64/ffprobe"
[ -x "$FF" ] || FF=ffmpeg
[ -x "$FFPROBE" ] || FFPROBE=ffprobe
CONC="${CONC:-4}"
mkdir -p "$OUT"

export VIDEO=08_moon_hoax
export REMOTION_LOOK=full
cd "$CODE"

echo "== gates"
npx tsx --tsconfig "src/videos/08_moon_hoax/tsconfig.json" src/engine/check/gates.ts

echo "== render (1080x1920, 30 fps, $CONC renderers)"
npx remotion render src/index.ts Video "$OUT/08_moon_hoax_v1_silent.mp4" \
  --concurrency="$CONC" --crf 17 --pixel-format yuv420p

echo "== mux narration"
"$FF" -y -v error \
  -i "$OUT/08_moon_hoax_v1_silent.mp4" \
  -i "$CODE/public/moonhoax/voice.wav" \
  -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 \
  -shortest -movflags +faststart \
  "$OUT/08_moon_hoax_v1.mp4"

echo "== verify"
"$FFPROBE" -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,nb_frames,codec_name \
  -show_entries format=duration -of default=nw=1 "$OUT/08_moon_hoax_v1.mp4"
"$FFPROBE" -v error -select_streams a:0 -show_entries stream=codec_name,channels,sample_rate \
  -of default=nw=1 "$OUT/08_moon_hoax_v1.mp4"

echo "master: $OUT/08_moon_hoax_v1.mp4"
