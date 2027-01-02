"""Her words, timed: forced alignment (torchaudio's MMS_FA, wav2vec2 CTC) of what she says to the take's own audio.
Whisper (large-v3, English) gives the twelve sentences, in this order, and about where they are; its word times run early, so the
aligner places every word. Writes edit/words.json (every word, source seconds) and prints them. Needs torch + torchaudio (CPU); it is
run once, its output is committed. Run: <python with torchaudio> tools/align.py"""
import os, json, subprocess, numpy as np, torch, torchaudio
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAID = ('i am chopping the onion. i am peeling the potato. i am whisking the eggs. i am stirring the sauce. '
        'i am grating the cheese. i am slicing the tomato. i am mashing the potatoes. i am squeezing the lemon. '
        'i am mixing the ingredients. i am boiling the water. i am seasoning the food. i am tasting the sauce.')
words = SAID.replace('.', '').split()
SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-af', 'pan=mono|c0=c0', '-ar', str(SR), '-f', 'f32le', '-'],
                                 capture_output=True, check=True).stdout, np.float32).copy()
B = torchaudio.pipelines.MMS_FA
model = B.get_model(with_star=False).eval(); tok = B.get_tokenizer(); aligner = B.get_aligner()
with torch.inference_mode():
    em, _ = model(torch.from_numpy(x)[None])
    spans = aligner(em[0], tok(words))
ratio = len(x) / SR / em.shape[1]
out = []
for w, sp in zip(words, spans):
    t0, t1 = sp[0].start * ratio, sp[-1].end * ratio
    out.append({'w': w, 't0': round(t0, 3), 't1': round(t1, 3), 'score': round(float(np.mean([s.score for s in sp])), 2)})
json.dump(out, open(os.path.join(ROOT, 'edit', 'words.json'), 'w'), indent=1)
for i, o in enumerate(out): print(f"{i:3d} {o['t0']:6.2f}-{o['t1']:6.2f}  {o['score']:.2f}  {o['w']}")
