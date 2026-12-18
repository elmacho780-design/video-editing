#!/bin/sh
# Mux the animation (out/video.mp4) with its music into renders/, untouched: the picture is copied as rendered, the music goes in
# at its own level (no loudnorm). Two versions: the normal one (music at -16 LUFS) and one for a voice-over (music at -25 LUFS).
# Also writes both music files as 24-bit WAVs and the last frame as a still poster (PNG). Run from anywhere.
set -e
cd "$(dirname "$0")/.."
mkdir -p renders
for v in "" _vo; do
  ffmpeg -nostdin -y -loglevel error -i out/video.mp4 -i audio/out/music$v.wav -map 0:v -map 1:a -c:v copy \
    -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart renders/hml-winter-poster$v.mp4
  ffmpeg -nostdin -y -loglevel error -i audio/out/music$v.wav -c:a pcm_s24le renders/hml-winter-music$v.wav
  echo "renders/hml-winter-poster$v.mp4  $(du -h renders/hml-winter-poster$v.mp4 | cut -f1)"
done
ffmpeg -nostdin -y -loglevel error -sseof -0.05 -i out/video.mp4 -frames:v 1 -update 1 renders/hml-winter-poster.png
