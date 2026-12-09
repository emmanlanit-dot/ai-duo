#!/usr/bin/env bash
# Join the coldframe chunk files (h264-mkv + PCM-16), mux the narration and
# verify the master. Used by .github/workflows/coldframe.yml (full render) and
# .github/workflows/stitch.yml (recovery from chunks that are already rendered).
#
# Env: PARTS (dir with chunk-*.mkv), OUT_DIR, FILE (output name),
#      TOTAL, FPS, WIDTH, HEIGHT, EXPECTED_CHUNKS (0 = no check), REPORT.
set -euo pipefail

PARTS="${PARTS:-parts}"
OUT_DIR="${OUT_DIR:-final}"
FILE="${FILE:?FILE is required}"
TOTAL="${TOTAL:-1991}"
FPS="${FPS:-30}"
WIDTH="${WIDTH:-1080}"
HEIGHT="${HEIGHT:-1920}"
EXPECTED_CHUNKS="${EXPECTED_CHUNKS:-0}"
REPORT="${REPORT:-verification.md}"

fail() { echo "::error::$*"; exit 1; }

command -v ffmpeg > /dev/null || fail "ffmpeg is not installed"
command -v ffprobe > /dev/null || fail "ffprobe is not installed"

mkdir -p "$OUT_DIR"

mapfile -t parts < <(find "$PARTS" -type f -name 'chunk-*.mkv' | sort)
count="${#parts[@]}"
echo "Chunks found: $count in $PARTS"
if [ "$count" -eq 0 ]; then
  fail "No chunk-*.mkv files in $PARTS. Check the run id you used."
fi
if [ "$EXPECTED_CHUNKS" -gt 0 ] && [ "$count" -ne "$EXPECTED_CHUNKS" ]; then
  fail "Expected $EXPECTED_CHUNKS chunks, found $count. Download the full chunk set."
fi
for p in "${parts[@]}"; do printf '  %s (%s bytes)\n' "$p" "$(stat -c %s "$p")"; done

list="$(mktemp)"
for p in "${parts[@]}"; do printf "file '%s'\n" "$p"; done > "$list"
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i "$list" -c copy joined.mkv

# The PCM chunks join sample-exactly. The final video is encoded once with -r 30:
# a stream copy from MKV to MP4 makes ffmpeg report 29.97 (30000/1001), which
# fails the 30 FPS requirement; re-encoding keeps exactly 30/1.
ffmpeg -hide_banner -loglevel error -y -i joined.mkv -map 0:v:0 -map "0:a:0?" \
  -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 320k -ar 48000 -ac 2 -movflags +faststart "$OUT_DIR/$FILE"

OUT="$OUT_DIR/$FILE"
probe_stream() { ffprobe -v error -select_streams "$1" -show_entries "stream=$2" -of default=nw=1:nk=1 "$OUT"; }
W=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of default=nw=1:nk=1 "$OUT")
H=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of default=nw=1:nk=1 "$OUT")
RFR=$(probe_stream v:0 r_frame_rate)
VC=$(probe_stream v:0 codec_name)
FRAMES=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of default=nw=1:nk=1 "$OUT")
AC=$(probe_stream a:0 codec_name)
CH=$(probe_stream a:0 channels)
SR=$(probe_stream a:0 sample_rate)
DUR=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$OUT")
DUR_OK=$(awk -v d="$DUR" -v f="$FPS" -v n="$TOTAL" 'BEGIN{e=n/f; print (d>=e-0.10 && d<=e+0.10) ? "PASS" : "FAIL"}')
# Extradata guard: the chunks exist only if the playable stream decodes.
DECODE=$(ffmpeg -hide_banner -v error -i "$OUT" -f null - 2>&1 | head -5 || true)
if [ -n "$DECODE" ]; then echo "Decode warnings:"; echo "$DECODE"; fi

FAIL=0
chk() {
  local name="$1" got="$2" want="$3" result=PASS
  if [ "$got" != "$want" ]; then result=FAIL; FAIL=$((FAIL + 1)); fi
  echo "| $name | $got | $want | $result |" >> "$REPORT"
}
{
  echo "# Verification report — $FILE"
  echo
  echo "| Property | Got | Expected | Result |"
  echo "|---|---|---|---|"
} > "$REPORT"
chk "Chunks joined" "$count" "$EXPECTED_CHUNKS"
chk "Video codec" "$VC" "h264"
chk "Width" "$W" "$WIDTH"
chk "Height" "$H" "$HEIGHT"
chk "Frame rate" "$RFR" "30/1"
chk "Frame count" "$FRAMES" "$TOTAL"
chk "Audio codec" "$AC" "aac"
chk "Audio channels" "$CH" "2"
chk "Audio sample rate" "$SR" "48000"
echo "| Duration (s) | $DUR | ~$(awk -v f="$FPS" -v n="$TOTAL" 'BEGIN{printf "%.2f", n/f}') | $DUR_OK |" >> "$REPORT"
if [ "$DUR_OK" != "PASS" ]; then FAIL=$((FAIL + 1)); fi
echo >> "$REPORT"
if [ "$FAIL" -eq 0 ]; then
  echo "RESULT: PASS — $FRAMES frames, $W×$H, $RFR, $VC, AAC ${CH}ch ${SR}Hz, ${DUR}s." >> "$REPORT"
else
  echo "RESULT: FAIL — $FAIL check(s) failed." >> "$REPORT"
fi
cat "$REPORT"
if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then cat "$REPORT" >> "$GITHUB_STEP_SUMMARY"; fi
if [ "$FAIL" -ne 0 ]; then fail "Verification failed"; fi
