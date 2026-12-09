#!/bin/sh
# Mux each poster's animation (out/video_<o>.mp4) with its music (audio/out/music_<o>.wav) into renders/, untouched:
# the picture is copied as rendered, the music goes in at its own level (-25 LUFS, room for Batu's voice-over; no loudnorm),
# and the music is also written as a 24-bit WAV for mixing the voice-over. Also saves the last frame as a still poster (PNG).
set -e
cd "$(dirname "$0")/.."
mkdir -p renders
for o in ${@:-hippo kgl silverzone}; do
  ffmpeg -nostdin -y -loglevel error -i out/video_$o.mp4 -i audio/out/music_$o.wav -map 0:v -map 1:a -c:v copy \
    -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart renders/hml-$o-poster.mp4
  ffmpeg -nostdin -y -loglevel error -i audio/out/music_$o.wav -c:a pcm_s24le renders/hml-$o-music.wav
  ffmpeg -nostdin -y -loglevel error -sseof -0.05 -i out/video_$o.mp4 -frames:v 1 -update 1 renders/hml-$o-poster.png
  echo "renders/hml-$o-poster.mp4  $(du -h renders/hml-$o-poster.mp4 | cut -f1)"
done
