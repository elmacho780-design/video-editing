"""First pass over the take: faster-whisper large-v3 with word timestamps and no prompt (what is heard is what was said).
The take is five English sentences, then one Mongolian sentence, so it runs twice: English and Mongolian.
Writes edit/pass1_en.json and edit/pass1_mn.json (source seconds). Run from the project folder: $LIB/.venv/bin/python tools/pass1.py"""
import os, json, subprocess, time
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mp4'), '-af', 'pan=mono|c0=c0', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
t = time.time(); m = WhisperModel('large-v3', device='cpu', compute_type='int8')
for lang in ('en', 'mn'):
    segs, _ = m.transcribe(x, language=lang, word_timestamps=True, beam_size=5, vad_filter=True)
    words = [{'w': w.word.strip(), 't0': round(w.start, 2), 't1': round(w.end, 2), 'p': round(w.probability, 2)} for s in segs for w in s.words]
    json.dump(words, open(os.path.join(ROOT, 'edit', f'pass1_{lang}.json'), 'w'), ensure_ascii=False, indent=1)
    print(lang, ' '.join(f"{w['w']}@{w['t0']:.2f}-{w['t1']:.2f}" for w in words))
print('took %.0f s' % (time.time() - t))
