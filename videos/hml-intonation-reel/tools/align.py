"""Word timing per stretch: faster-whisper large-v3 run on each sentence separately, with the sentence as initial_prompt (English for the
five sayings, Mongolian for her closing line). Also measures each word's peak loudness, to check which word carries the stress.
Writes edit/words.json (source seconds). Run from the project folder: $LIB/.venv/bin/python tools/align.py"""
import os, json, subprocess
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mp4'), '-af', 'pan=mono|c0=c0', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
EN = 'You should have told me earlier.'
MN = 'Юм ярьж байхад өргөлтөө хаана өгч байгаагаас шалтгаалаад утга нь өөр өөр байж болдог шүү.'
STRETCH = [(0.0, 3.3, 'en', EN), (3.3, 6.85, 'en', EN), (6.85, 10.0, 'en', EN), (10.0, 13.55, 'en', EN), (13.55, 16.75, 'en', EN), (16.75, 23.0, 'mn', MN)]
m = WhisperModel('large-v3', device='cpu', compute_type='int8')
out = []
for i, (a, b, lang, txt) in enumerate(STRETCH):
    seg = x[int(a * SR):int(b * SR)]
    ss, _ = m.transcribe(seg, language=lang, word_timestamps=True, beam_size=5, initial_prompt=txt, vad_filter=False)
    ws = []
    for s in ss:
        for w in s.words:
            t0, t1 = a + w.start, a + w.end
            pk = float(np.abs(x[int(t0 * SR):int(t1 * SR)]).max()) if t1 > t0 else 0.0
            ws.append({'w': w.word.strip(), 't0': round(t0, 2), 't1': round(t1, 2), 'p': round(w.probability, 2), 'peak_db': round(20 * np.log10(pk + 1e-9), 1)})
    out.append({'i': i, 'a': a, 'b': b, 'lang': lang, 'words': ws})
    print(i, ' '.join(f"{w['w']}@{w['t0']:.2f}-{w['t1']:.2f}({w['peak_db']})" for w in ws))
json.dump(out, open(os.path.join(ROOT, 'edit', 'words.json'), 'w'), ensure_ascii=False, indent=1)
