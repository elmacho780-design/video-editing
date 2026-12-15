#!/bin/sh
# The final file in ONE encode: the original phone file (frame for frame, never re-timed or re-coloured) with the lossless
# graphics layer (out/overlay.mkv) laid over it, and the audio (audio/out/final.wav: her voice untouched plus the music).
# - The take is 720x1280; it is scaled once to 1080x1920 (Lanczos, in its own YUV 4:2:0, BT.709, limited range, no colour
#   conversion) so the graphics are drawn at full Reels resolution. That scale and the final encode are the only steps after
#   the phone's own.
# - The graphics are converted from RGB with the same BT.709 limited-range matrix, so their colours match.
# - x264 at CRF 12 (visually lossless even in fast movement), High profile, constant 30 fps, tagged BT.709 like the source.
# Run from the project folder: sh tools/composite.sh
set -e
OUT=renders/hml-intonation-reel.mp4; mkdir -p renders
N=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 out/overlay.mkv)
ffmpeg -nostdin -hide_banner -loglevel error -y -i src/take.mp4 -i out/overlay.mkv -i audio/out/final.wav -filter_complex \
  "[0:v]trim=end_frame=$N,setpts=N/30/TB,scale=1080:1920:flags=lanczos+accurate_rnd+full_chroma_int[base];\
[1:v]setpts=N/30/TB,scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuva420p[ov];\
[base][ov]overlay=format=yuv420:alpha=straight:eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 2:a -c:v libx264 -preset slow -crf 12 -tune film -profile:v high -level:v 4.2 -pix_fmt yuv420p -r 30 -g 60 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 320k -ar 44100 -movflags +faststart -t "$(echo "$N/30" | bc -l)" "$OUT"
ffprobe -v error -show_entries format=duration,bit_rate:stream=codec_name,width,height,r_frame_rate,color_space,color_transfer,color_primaries,color_range -of compact "$OUT"
ffmpeg -nostdin -hide_banner -i "$OUT" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" | tail -2
echo "$OUT"
