#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CLIPS="$ROOT/video/clips"
AUDIO="$ROOT/video/audio"
OUT_MP4="$ROOT/assets/butter-squishy-story.mp4"
OUT_WEBM="$ROOT/assets/butter-squishy-story.webm"
LOGO="$ROOT/assets/butter-squishy-logo.png"

for f in scene-01.mp4 scene-02.mp4 scene-03.mp4 scene-04.mp4 scene-05.mp4; do
  if [[ ! -f "$CLIPS/$f" ]]; then
    echo "Missing clip: $CLIPS/$f"
    echo "Generate all 5 clips using video/STORYBOARD_AND_PROMPTS.md first."
    exit 1
  fi
done

echo "Assembling 1920x1080 web-optimized Butter Squishy brand video..."

# Normalize each clip to 1920x1080, 24fps, yuv420p, and concat with 0.5s crossfades
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

for i in 1 2 3 4 5; do
  ffmpeg -y -i "$CLIPS/scene-0${i}.mp4" \
    -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,format=yuv420p" \
    -an -c:v libx264 -preset fast -crf 18 "$TMP/s${i}.mp4"
done

# Overlay official logo gently on Scene 1 and Scene 5
ffmpeg -y -i "$TMP/s1.mp4" -loop 1 -i "$LOGO" \
  -filter_complex "[1:v]scale=320:-1,format=rgba,fade=t=in:st=0.6:d=0.6:alpha=1,fade=t=out:st=4.0:d=0.6:alpha=1[lg];[0:v][lg]overlay=x=70:y=60:shortest=1" \
  -c:v libx264 -preset fast -crf 18 "$TMP/s1_logo.mp4"

ffmpeg -y -i "$TMP/s5.mp4" -loop 1 -i "$LOGO" \
  -filter_complex "[1:v]scale=480:-1,format=rgba,fade=t=in:st=0.5:d=0.6:alpha=1[lg];[0:v]drawbox=x=0:y=0:w=iw:h=ih:color=#FAF6EB@0.32:t=fill:enable='gte(t,0.4)'[bg];[bg][lg]overlay=x=(W-w)/2:y=(H-h)/2-45:shortest=1,drawtext=text='butter-squishy.net':fontcolor=#153A8A:fontsize=52:x=(w-text_w)/2:y=(h/2)+110:enable='gte(t,0.8)'" \
  -c:v libx264 -preset fast -crf 18 "$TMP/s5_logo.mp4"

printf "file '%s'\nfile '%s'\nfile '%s'\nfile '%s'\nfile '%s'\n" \
  "$TMP/s1_logo.mp4" "$TMP/s2.mp4" "$TMP/s3.mp4" "$TMP/s4.mp4" "$TMP/s5_logo.mp4" > "$TMP/list.txt"

ffmpeg -y -f concat -safe 0 -i "$TMP/list.txt" -c copy "$TMP/merged.mp4"

if [[ -f "$AUDIO/music.mp3" ]]; then
  ffmpeg -y -i "$TMP/merged.mp4" -i "$AUDIO/music.mp3" \
    -shortest -c:v libx264 -preset slow -crf 24 -movflags +faststart -pix_fmt yuv420p \
    -c:a aac -b:a 128k -af "afade=t=out:st=29:d=3,volume=0.8" "$OUT_MP4"
else
  ffmpeg -y -i "$TMP/merged.mp4" \
    -c:v libx264 -preset slow -crf 24 -movflags +faststart -pix_fmt yuv420p "$OUT_MP4"
fi

# Generate WebM companion
ffmpeg -y -i "$OUT_MP4" -c:v libvpx-vp9 -crf 33 -b:v 0 -row-mt 1 -c:a libopus -b:a 96k "$OUT_WEBM"

echo "Done!"
ls -lh "$OUT_MP4" "$OUT_WEBM"
