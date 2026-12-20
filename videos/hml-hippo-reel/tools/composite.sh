#!/bin/sh
# The final file in ONE encode: the take with the lossless graphics layer (out/overlay.mkv) laid over it, and the audio
# (audio/out/final.wav: her voice untouched plus the music).
# - The base is tools/camera.py pipe: the camera file decoded once, flipped back (it was filmed mirrored; a flip is an exact swap
#   of pixels), with the camera moves on the table shot (from 26.4 s). Every frame before the moves passes through byte for byte,
#   in its own YUV 4:2:0, BT.709, limited range, straight to the encoder (the only lossy step after the camera's own).
# - The take ends at 45.4 s; its last frame is held under the end card (which covers the whole frame).
# - The graphics are converted from RGB with the same BT.709 limited-range matrix, so their colours match.
# - x264 at CRF 12 (visually lossless even in fast movement), High profile, constant 30 fps, tagged BT.709 like the source.
# An optional lighter copy (not made; Batu did not need one): OUT=renders/hml-hippo-reel-phone.mp4 CRF=17 MAXRATE=8M sh tools/composite.sh
# (the same single encode from the camera file, with x264's rate capped at 8 Mbit/s: about 45 MB, more than Instagram keeps anyway).
# Run from the project folder: sh tools/composite.sh
set -e
LIB=${LIB:-/root/lemo-opuscar}
OUT=${OUT:-renders/hml-hippo-reel.mp4}; CRF=${CRF:-12}; mkdir -p renders
RATE=''; [ -n "$MAXRATE" ] && RATE="-maxrate $MAXRATE -bufsize $(echo "$MAXRATE" | sed 's/M$//' | awk '{print $1*2}')M"
N=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 out/overlay.mkv)
"$LIB/.venv/bin/python" tools/camera.py pipe | ffmpeg -nostdin -hide_banner -loglevel error -y \
  -f rawvideo -pix_fmt yuv420p -s 1080x1920 -framerate 30 -i - -i out/overlay.mkv -i audio/out/final.wav -filter_complex \
  "[0:v]tpad=stop_mode=clone:stop=$((N - 1362)),trim=end_frame=$N,setpts=N/30/TB[base];\
[1:v]setpts=N/30/TB,scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuva420p[ov];\
[base][ov]overlay=format=yuv420:alpha=straight:eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 2:a -c:v libx264 -preset slow -crf $CRF $RATE -tune film -profile:v high -level:v 4.2 -pix_fmt yuv420p -r 30 -g 60 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 320k -ar 44100 -movflags +faststart -t "$(echo "$N/30" | bc -l)" "$OUT"
ffprobe -v error -show_entries format=duration,bit_rate:stream=codec_name,width,height,r_frame_rate,color_space,color_transfer,color_primaries,color_range -of compact "$OUT"
ffmpeg -nostdin -hide_banner -i "$OUT" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" | tail -2
echo "$OUT"
