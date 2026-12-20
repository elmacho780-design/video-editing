"""Spot checks: faster-whisper large-v3 (Mongolian) on short stretches of the take with several prompts, to settle what she says
where the full pass is unsure (the dates and times). Prints the words heard. Run: $LIB/.venv/bin/python tools/probe.py"""
import os, subprocess
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-af', 'pan=mono|c0=c0', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
m = WhisperModel('large-v3', device='cpu', compute_type='int8')
JOBS = [
    (13.1, 15.6, ['Хэдүүлээ сургалтан дээрээ', None]),
    (31.4, 35.3, ['12-р сарын 26, 27-нд амралтын өдрөөр', 'Арван хоёрдугаар сарын хорин зургаа, хорин долоонд амралтын өдрөөр', None]),
    (35.2, 38.8, ['2-оос 6 цагийн хооронд хүрэлцэн ирээд', 'хоёроос зургаан цагийн хооронд хүрэлцэн ирээд', None]),
    (40.6, 41.8, ['өгч болно', None]),
]
for a, b, prompts in JOBS:
    for p in prompts:
        segs, _ = m.transcribe(x[int(a * SR):int(b * SR)], language='mn', word_timestamps=True, beam_size=5, initial_prompt=p, vad_filter=False, temperature=0)
        print(f'[{a}-{b}] {"prompt: " + p if p else "bare"}\n   ' + ' '.join(f'{w.word.strip()}@{w.start + a:.2f}' for s in segs for w in s.words), flush=True)
