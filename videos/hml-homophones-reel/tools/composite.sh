#!/bin/sh
# The final file in ONE encode: the take with the lossless graphics layer (out/overlay.mkv) laid over it, and the audio
# (audio/out/final.wav: her voice untouched plus the music).
# - The base is the camera file decoded once and flipped back (it was filmed mirrored: hflip is an exact swap of pixels), in
#   its own YUV 4:2:0, BT.709, limited range, straight to the encoder (the only lossy step after the camera's own). No scaling,
#   no colour conversion of the footage.
# - The take ends at 16.5 s; its last frame is held under the dark room and the neon wall (which covers the whole frame).
# - The graphics are converted from RGB with the same BT.709 limited-range matrix, so their colours match.
# - Both streams are put on the same exact time base (1/30 s, frame n at n): with setpts=N/30/TB the overlay's millisecond
#   timestamps could round so that one frame of the graphics was a frame late (it happened at 6.8 s on the first encode).
# - x264 at CRF 12 (visually lossless even in fast movement), High profile, constant 30 fps, tagged BT.709 like the source.
# Run from the project folder: sh tools/composite.sh   (OUT and CRF can be set, e.g. OUT=renders/test.mp4 CRF=17)
set -e
OUT=${OUT:-renders/hml-homophones-reel.mp4}; CRF=${CRF:-12}; mkdir -p renders
NSRC=496
N=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 out/overlay.mkv)
ffmpeg -nostdin -hide_banner -loglevel error -y -i src/take.mov -i out/overlay.mkv -i audio/out/final.wav -filter_complex \
  "[0:v]hflip,tpad=stop_mode=clone:stop=$((N - NSRC)),trim=end_frame=$N,settb=1/30,setpts=N[base];\
[1:v]settb=1/30,setpts=N,scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuva420p[ov];\
[base][ov]overlay=format=yuv420:alpha=straight:eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 2:a -c:v libx264 -preset slow -crf $CRF -tune film -profile:v high -level:v 4.2 -pix_fmt yuv420p -r 30 -g 60 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 320k -ar 44100 -movflags +faststart -t "$(echo "$N/30" | bc -l)" "$OUT"
ffprobe -v error -show_entries format=duration,bit_rate,size:stream=codec_name,width,height,r_frame_rate,color_space,color_transfer,color_primaries,color_range -of compact "$OUT"
ffmpeg -nostdin -hide_banner -i "$OUT" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" | tail -2
echo "$OUT"
