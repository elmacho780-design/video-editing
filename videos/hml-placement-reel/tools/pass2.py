"""Second pass over the take: faster-whisper large-v3 (mn) with Batu's own transcript as the prompt, word timestamps, no VAD
(so word times are not shifted by the voice-activity cut). Writes edit/pass2_mn.json (source seconds).
Run from the project folder: $LIB/.venv/bin/python tools/pass2.py"""
import os, json, subprocess, time
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 16000
PROMPT = ('За, удахгүй англи хэлний олон улсын Kangaroo, Hippo олимпиадууд зохион байгуулагдах гэж байна. Таны хүүхэд хэр бэлэн байгаа бол, '
          'эдгээрт оролцоход яаж мэдэх вэ? За тэгвэл манай сургалтын төв дээр түвшин тогтоох бүх шалгалтууд явагдаж байна. Ямар ч үнэ төлбөргүй, '
          'болон зөвлөгөө нь үнэгүй байгаа. Хүсвэл манай олимпиадын бэлтгэл ангид суралцуулж болно хүүхдээ. За тэгэхээр 12 сарын 26, 27, 28-нд '
          '2-оос орой 6-гийн хооронд шалгалтууд явагдаж байна. За та бүхэн энэ цагт тааруулаад хүрэлцэн ирээд шалгалтаа өгөөд зөвлөгөөгөө аваарай. '
          'За илүү их мэдээлэл авахыг хүсвэл доорх утасны дугаараар холбогдоорой.')
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-af', 'pan=mono|c0=c0', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
t = time.time(); m = WhisperModel('large-v3', device='cpu', compute_type='int8')
segs, _ = m.transcribe(x, language='mn', word_timestamps=True, beam_size=5, vad_filter=False, initial_prompt=PROMPT, condition_on_previous_text=False)
words = [{'w': w.word.strip(), 't0': round(w.start, 2), 't1': round(w.end, 2), 'p': round(w.probability, 2)} for s in segs for w in s.words]
json.dump(words, open(os.path.join(ROOT, 'edit', 'pass2_mn.json'), 'w'), ensure_ascii=False, indent=1)
print(' '.join(f"{w['w']}@{w['t0']:.2f}-{w['t1']:.2f}" for w in words)); print('took %.0f s' % (time.time() - t))
