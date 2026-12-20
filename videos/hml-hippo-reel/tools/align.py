"""Word timings for the captions and the cues: faster-whisper large-v3 (Mongolian) on each stretch of speech between her pauses
(split at her pauses), with Batu's transcript line as the initial prompt and no VAD. Writes edit/align.json (source seconds).
The Cyrillic is Claude's reading of Batu's Latin transcript, for Batu to check. Run: $LIB/.venv/bin/python tools/align.py"""
import os, json, subprocess, difflib, time
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LINES = [   # one stretch per sentence, split at her pauses (from edit/pass1.json); the take's two whip pans are at 13.7 and 26.4 s
    (0.0, 3.5, '3-р сарын 13-нд Хиппо олимпиад болох гэж байна.'),
    (3.5, 13.15, 'За үүнтэй холбогдуулаад манайхаас 3 нэмэх 1 буюу 3 сараар бүртгүүлээд 1 сар үнэгүй явах олимпиадын бэлтгэл ангидаа элсэлт авч эхэллээ.'),
    (13.15, 26.0, 'Хэдүүлээ сургалтан дээрээ Хиппогийн гаргасан албан ёсны номнуудаасаа үгсийн сан, дүрэм, унших, бичих чадваруудаа сайжруулаад өмнөх жилүүдийн тестүүд дээр ажиллах юм.'),
    (26.0, 31.6, 'За мэдээж хичээлдээ орохоос өмнө түвшин тогтоох шалгалт өгсөн байх шаардлагатай.'),
    (31.6, 41.75, '12-р сарын 26, 27-нд амралтын өдрөөр 2-оос 6 цагийн хооронд хүрэлцэн ирээд энэхүү шалгалтаа өгч болно.'),
    (41.75, 45.4, 'За тэгээд энэ жил хэдүүлээ будаа болгоод өгье.'),
]
SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-af', 'pan=mono|c0=c0', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
t = time.time(); m = WhisperModel('large-v3', device='cpu', compute_type='int8'); out = []
for i, (a, b, text) in enumerate(LINES):
    for prompt in (text,):   # the unprompted pass is edit/pass1.json
        segs, _ = m.transcribe(x[int(a * SR):int(b * SR)], language='mn', word_timestamps=True, beam_size=5, initial_prompt=prompt, vad_filter=False)
        words = [{'w': w.word.strip(), 't0': round(w.start + a, 2), 't1': round(w.end + a, 2), 'p': round(w.probability, 2)} for s in segs for w in s.words]
        heard = ' '.join(w['w'] for w in words); sim = difflib.SequenceMatcher(None, heard.lower(), text.lower()).ratio()
        tag = 'prompted' if prompt else 'bare'
        print(f'--- {i + 1} [{a}-{b}] {tag} sim {sim:.2f}\n  ' + ' '.join(f"{w['w']}@{w['t0']:.2f}-{w['t1']:.2f}" for w in words), flush=True)
    out.append({'id': i + 1, 'take': [a, b], 'text': text, 'heard': heard, 'sim': round(sim, 3), 'words': words})
json.dump(out, open(os.path.join(ROOT, 'edit', 'align.json'), 'w'), ensure_ascii=False, indent=1)
print('took %.0f s' % (time.time() - t))
