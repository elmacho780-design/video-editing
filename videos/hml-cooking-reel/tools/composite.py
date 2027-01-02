#!/usr/bin/env python3
"""The final file in ONE encode: the take, the twelve stock clips in the pass window, the lossless graphics layer over both, and
the audio (audio/out/final.wav: her voice untouched plus the music).
- The base is the camera file decoded once and flipped back (it was filmed mirrored: hflip is an exact swap of pixels), in its
  own YUV 4:2:0, BT.709, limited range, straight to the encoder. No scaling, no colour conversion of her footage. The take ends
  at 50.27 s; its last frame is held under the roller door (which covers the whole frame).
- Each stock clip is decoded from its in-point (edit/clips.json), put on 30 fps, scaled to cover the window (572x322, Lanczos)
  with its own matrix read as it is tagged (BT.601 where tagged so, else BT.709) and written in BT.709 limited range like the
  take, then laid into the window at (64,312) from its switch frame (window.SF of src/edit.js, in edit/events.json) until the
  next one. Every switch happens while the graphics' shutter covers the whole window.
- The graphics are converted from RGB with the same BT.709 limited-range matrix, so their colours match.
- All streams are put on the same exact time base (1/30 s, frame n at n).
- x264 at CRF 12, High profile, constant 30 fps, tagged BT.709 like the source.
Run from the project folder: python3 tools/composite.py [OUT]   (CRF can be set in the environment)"""
import json, os, subprocess, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else 'renders/hml-cooking-reel.mp4'
CRF = os.environ.get('CRF', '12'); os.makedirs(os.path.dirname(OUT) or '.', exist_ok=True)
NSRC, WX, WY, WW, WH = 1508, 64, 312, 572, 322
E = json.load(open('edit/events.json')); SF = [e['f'] for e in sorted((e for e in E['ev'] if e['k'] == 'sf'), key=lambda e: e['i'])]
clips = json.load(open('edit/clips.json'))
N = int(subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames',
                        '-of', 'csv=p=0', 'out/overlay.mkv'], capture_output=True, text=True).stdout.strip())
audio = 'audio/out/final.wav'
inputs = ['-i', 'src/take.mov', '-i', 'out/overlay.mkv', '-i', audio]
fc = [f'[0:v]hflip,tpad=stop_mode=clone:stop={N - NSRC},trim=end_frame={N},settb=1/30,setpts=N[b0]']
for c in clips:
    k = c['k']; a, b = SF[k], SF[k + 1]; nf = b - a
    f = os.path.join('stock', c['file'])
    tag = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_space', '-of', 'csv=p=0', f],
                         capture_output=True, text=True).stdout.strip()
    m = 'bt601' if tag in ('smpte170m', 'bt470bg') else 'bt709'
    inputs += ['-ss', f"{c['in']:.3f}", '-t', f'{nf / 30 + 1:.3f}', '-i', f]
    fc.append(f'[{k + 3}:v]fps=30,scale=w={WW}:h={WH}:force_original_aspect_ratio=increase:in_color_matrix={m}:out_color_matrix=bt709:'
              f'in_range=tv:out_range=tv:flags=lanczos+accurate_rnd+full_chroma_int,crop={WW}:{WH},setsar=1,format=yuv420p,'
              f'trim=end_frame={nf},settb=1/30,setpts=N+{a}[c{k}]')
    fc.append(f'[b{k}][c{k}]overlay=x={WX}:y={WY}:format=yuv420:eof_action=pass[b{k + 1}]')
fc.append('[1:v]settb=1/30,setpts=N,scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuva420p[ov]')
fc.append(f'[b{len(clips)}][ov]overlay=format=yuv420:alpha=straight:eof_action=pass,format=yuv420p[v]')
cmd = ['ffmpeg', '-nostdin', '-hide_banner', '-loglevel', 'error', '-y', *inputs, '-filter_complex', ';'.join(fc),
       '-map', '[v]', '-map', '2:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', CRF, '-tune', 'film', '-profile:v', 'high', '-level:v', '4.2',
       '-pix_fmt', 'yuv420p', '-r', '30', '-g', '60', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
       '-c:a', 'aac', '-b:a', '320k', '-ar', '44100', '-movflags', '+faststart', '-t', f'{N / 30:.4f}', OUT]
subprocess.run(cmd, check=True)
print(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,size:stream=codec_name,width,height,r_frame_rate,color_space,color_transfer,color_primaries,color_range',
                      '-of', 'compact', OUT], capture_output=True, text=True).stdout)
r = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', OUT, '-map', '0:a', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print('\n'.join(l for l in r.splitlines() if l.strip().startswith(('I:', 'Peak:')))[-200:])
print(OUT)
