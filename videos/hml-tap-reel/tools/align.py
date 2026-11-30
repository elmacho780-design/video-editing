"""Word timings for the captions and the cues: faster-whisper large-v3 (Mongolian) on each stretch of speech between her pauses
(silencedetect -38 dB), with Batu's transcript line as the initial prompt and no VAD. Writes edit/align.json (source seconds).
The Cyrillic is Claude's reading of Batu's Latin transcript, for Batu to check. Run: $LIB/.venv/bin/python tools/align.py"""
import os, json, subprocess, difflib, time
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LINES = [
    (0.0, 3.42, 'Хүмүүс надаас асуудаг, энэ кранийг'),
    (3.42, 5.55, 'яаж янзалдаг вэ? Би энэ талаар'),
    (5.55, 14.38, 'юу ч мэдэхгүй. Аан, харин хүүхдийнхээ англи хэлний түвшинг яаж ахиулах вэ, олон улсын олимпиадад яаж бэлдэх вэ гэвэл'),
    (14.38, 26.87, 'та бүхэн манай дээр хүрэлцэн ирээрэй. Манайх англи хэлний бүх ангиуддаа 12-р сарын шинэ элсэлт авч эхэллээ. Хэрэв илүү их мэдээлэл авахыг хүсвэл доорх утасны дугаараар холбогдоорой.'),
    (26.87, 28.26, 'За, амжилт хүсье.'),
]
SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-af', 'pan=mono|c0=c0', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
t = time.time(); m = WhisperModel('large-v3', device='cpu', compute_type='int8'); out = []
for i, (a, b, text) in enumerate(LINES):
    for prompt in (None, text):
        segs, _ = m.transcribe(x[int(a * SR):int(b * SR)], language='mn', word_timestamps=True, beam_size=5, initial_prompt=prompt, vad_filter=False)
        words = [{'w': w.word.strip(), 't0': round(w.start + a, 2), 't1': round(w.end + a, 2), 'p': round(w.probability, 2)} for s in segs for w in s.words]
        heard = ' '.join(w['w'] for w in words); sim = difflib.SequenceMatcher(None, heard.lower(), text.lower()).ratio()
        tag = 'prompted' if prompt else 'bare'
        print(f'--- {i + 1} [{a}-{b}] {tag} sim {sim:.2f}\n  ' + ' '.join(f"{w['w']}@{w['t0']:.2f}-{w['t1']:.2f}" for w in words), flush=True)
    out.append({'id': i + 1, 'take': [a, b], 'text': text, 'heard': heard, 'sim': round(sim, 3), 'words': words})
json.dump(out, open(os.path.join(ROOT, 'edit', 'align.json'), 'w'), ensure_ascii=False, indent=1)
print('took %.0f s' % (time.time() - t))
