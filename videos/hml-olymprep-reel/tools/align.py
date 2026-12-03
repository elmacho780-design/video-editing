"""Word timings for the captions and the cues: faster-whisper large-v3 (Mongolian) on each stretch of speech between her pauses
(silencedetect -38 dB), with Batu's transcript line as the initial prompt and no VAD. Writes edit/align.json (source seconds).
The Cyrillic is Claude's reading of Batu's Latin transcript, for Batu to check. Run: $LIB/.venv/bin/python tools/align.py"""
import os, json, subprocess, difflib, time
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LINES = [   # one stretch per clip of the take (it has five cuts in it: 14.00, 27.90, 40.07, 44.57, 59.77 s), split at her pauses
    (0.0, 4.2, 'Хүүе, үүнийг заавал хэлэх хэрэгтэй байх гэж бодсон юм. Аан, гэхдээ'),
    (4.2, 14.0, 'таны хүүхэд өдөр тутамдаа англи хэлийг чөлөөтэй хэрэглэдэг байлаа гээд олон улсын олимпиадад шууд амжилттай оролцоно гэсэн үг биш юм. Удахгүй'),
    (14.0, 22.05, 'англи хэлний Кангару, Хиппо гэх мэт олимпиадууд болох гэж байна. Аан, мөн бүртгэлүүдээ нээчихсэн байна л даа.'),
    (22.05, 27.9, 'Манайх эдгээр олимпиадуудад бэлдэх ангиуддаа шинээр элсэлт авч байна.'),
    (27.9, 40.07, 'Бид энэхүү бэлтгэлээрээ олимпиадын жишиг даалгавруудаас эхлээд цагийн менежмент, тест бөглөх стратеги, тактик гэх мэт бүх шаардлагатай чадваруудыг заана. За тэгэхээр'),
    (40.07, 44.57, 'та хэрэв хүүхдээ зүгээр л нэг олимпиадад оролцуулахгүйгээр'),
    (44.57, 49.3, 'өөртөө итгэлтэй, бэлтгэлтэй оролцоосой гэж хүсвэл манайхтай холбогдоорой.'),
    (49.3, 59.77, 'Манай дээр ажлын болон амралтын өдрийн анги байгаа. Амралтын өдөр бол 1 цагаас, 2:30-аас гэсэн ангийн сонголт байгаа. Хэрэв'),
    (59.77, 64.53, 'илүү их мэдээлэл авахыг хүсвэл доорх утасны дугаараар холбогдоорой. Амжилт хүсье.'),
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
