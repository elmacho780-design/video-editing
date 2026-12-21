"""Her word onsets from the voice envelope (10 ms RMS of the left channel; a burst is above -36 dBFS, gaps under 60 ms merged).
Whisper (edit/pass1_*.json, tools/pass1.py) names the words but puts their starts about 0.5 s early on this take, so the edit
uses these onsets (P, ASK, CW in src/edit.js). Writes edit/onsets.txt. Run: $LIB/.venv/bin/python tools/onsets.py"""
import os, subprocess, numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-af', 'pan=mono|c0=c0', '-f', 'f32le', '-'],
                                 capture_output=True, check=True).stdout, np.float32)
hop = 441; n = len(x) // hop
db = 20 * np.log10(np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1)) + 1e-9)
on, segs, i = db > -36, [], 0
while i < n:
    if on[i]:
        j = i
        while j < n and on[j]: j += 1
        if segs and i - segs[-1][1] < 6: segs[-1][1] = j
        else: segs.append([i, j])
        i = j
    else: i += 1
lines = [f'{a / 100:6.2f}-{b / 100:6.2f}  peak {db[a:b].max():5.1f} dBFS' for a, b in segs if b - a >= 5]
open(os.path.join(ROOT, 'edit', 'onsets.txt'), 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
