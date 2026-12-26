"""Her words, timed: forced alignment (torchaudio's MMS_FA, wav2vec2 CTC) of what she says to the take's own audio.
Whisper (edit/pass1_mn.json, edit/pass2_mn.json) names the words, but on this take its word starts run up to about 0.5 s early
around her pauses, so the edit uses these times. The script below is Batu's transcript as she says it (numbers in words:
"арван хоёрдугаар сарын хорин зургаа ..."), romanised letter by letter for the aligner. Writes edit/words.json (every word,
source seconds) and prints them. Needs torch + torchaudio (CPU); it is run once, its output is committed.
Run: <python with torchaudio> tools/align.py"""
import os, json, subprocess, numpy as np, torch, torchaudio
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAID = ('за удахгүй англи хэлний олон улсын кенгүрү хипо олимпиадууд зохион байгуулагдах гэж байна '
        'таны хүүхэд хэр бэлэн байгаа бол эдгээрт оролцоход яаж мэдэх вэ '
        'за тэгвэл манай сургалтын төв дээр түвшин тогтоох бүх шалгалтууд явагдаж байна ямар ч үнэ төлбөргүй болон зөвлөгөө нь үнэгүй байгаа '
        'тэгээд хүсвэл манай олимпиадын бэлтгэл ангид суралцуулж болно хүүхдээ '
        'за тэгэхээр арван хоёрдугаар сарын хорин зургаа хорин долоо хорин найманд хоёроос орой зургаагийн хооронд шалгалтууд явагдаж байна '
        'та бүхэн энэ цагт тааруулаад хүрэлцэн ирээд шалгалтаа өгөөд зөвлөгөөгөө аваарай '
        'за илүү их мэдээлэл авахыг хүсвэл доорх утасны дугаараар холбогдоорой')
R = dict(а='a', б='b', в='v', г='g', д='d', е='ye', ё='yo', ж='j', з='z', и='i', й='i', к='k', л='l', м='m', н='n', о='o', ө='o', п='p',
         р='r', с='s', т='t', у='u', ү='u', ф='f', х='h', ц='ts', ч='ch', ш='sh', щ='sh', ъ='', ы='i', ь='i', э='e', ю='yu', я='ya')
words = SAID.split()
roman = [''.join(R[c] for c in w) for w in words]
SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-af', 'pan=mono|c0=c0', '-ar', str(SR), '-f', 'f32le', '-'],
                                 capture_output=True, check=True).stdout, np.float32).copy()
B = torchaudio.pipelines.MMS_FA
model = B.get_model(with_star=False).eval(); tok = B.get_tokenizer(); aligner = B.get_aligner()
with torch.inference_mode():
    em, _ = model(torch.from_numpy(x)[None])
    spans = aligner(em[0], tok(roman))
ratio = len(x) / SR / em.shape[1]
out = []
for w, r, sp in zip(words, roman, spans):
    t0, t1 = sp[0].start * ratio, sp[-1].end * ratio
    sc = float(np.mean([s.score for s in sp]))
    out.append({'w': w, 't0': round(t0, 3), 't1': round(t1, 3), 'score': round(sc, 2)})
json.dump(out, open(os.path.join(ROOT, 'edit', 'words.json'), 'w'), ensure_ascii=False, indent=1)
for i, o in enumerate(out): print(f"{i:3d} {o['t0']:6.2f}-{o['t1']:6.2f}  {o['score']:.2f}  {o['w']}")
