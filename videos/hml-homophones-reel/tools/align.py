"""Her words, timed: forced alignment (torchaudio's MMS_FA, wav2vec2 CTC) of what she says to the take's own audio.
Whisper (edit/pass1_mn.json) names the words; the aligner places them. The script below is Batu's transcript as she says it
(the English words spelt as she says them in Cyrillic: "чийз", "батэр энд брэд"), romanised letter by letter for the aligner. Writes edit/words.json (every word,
source seconds) and prints them. Needs torch + torchaudio (CPU); it is run once, its output is committed.
Run: <python with torchaudio> tools/align.py"""
import os, json, subprocess, numpy as np, torch, torchaudio
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAID = ('чийз бяслаг биг чийз нөлөө бүхий чухал хүн '
        'эг өндөг бэд эг муу санаатай таагүй хүн '
        'кэнди чихэр ай кэнди харахад үнэхээр сэтгэл татам царайлаг хүн эсвэл гоё зүйл '
        'күки жигнэмэг смарт күки ухаалаг сэргэлэн хүн '
        'натс самар гоу натс удирдлагаа алдах эсвэл догдлох баярлах '
        'батэр цөцгийн тос батэр фингэрс юмаа алдаж унагаад байдаг салан баавгай '
        'батэр цөцгийн тос батэр энд брэд амьжиргааны гол эх үүсвэр үндсэн орлого гэсэн үг '
        'айс брэйк зэ айс ямар утгатай үгс вэ доорх комментод үлдээгээрэй')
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
