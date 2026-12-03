"""The music and the final audio for the olympiad-prep Reel, Look A "Answer sheet": a light "exam room" tune of plucked strings,
marimba and a ticking clock, original, on real CC0 samples only (no synthesised sound, no noise whooshes), written to the picture.

  0.00-13.22  the first question ("Англиар чөлөөтэй = олимпиадад амжилттай?"): a curious pizzicato walk in E minor over a woodblock
              clock, tick-tock; a marimba note as each phrase is highlighted, a pencil-light xylophone note as she shades the bubble
 13.22       "гэсэн үг биш": the answer (a low pizzicato thud and a glockenspiel ding as the red ring goes round ҮГҮЙ); the tune stops
 each cut    a harp glissando up as each fresh sheet sweeps over the frame, landing on the cut (14.00, 27.90, 40.07, 44.57, 59.77)
 14.00-40.07 bright, in G major: marimba as KANGAROO and HIPPO are written, a soft drum and pizzicato thud on the БҮРТГЭЛ НЭЭЛТТЭЙ
             stamp, a rising marimba note on each of the four skills and a glockenspiel tick as each is ticked
 40.07-44.57 the second question: the clock ticks again, in E minor
 44.57-64.53 the answer, bright again: a glockenspiel ding on the ring, a soft drum on the HML seal, a xylophone run as the cards
             swap, glockenspiel on the class times, marimba for each phone number; it resolves on "Амжилт хүсье" and rings out
Each bed keeps a steady 100 BPM from where it starts (the chords change on the beat nearest each cue); the cue hits land on the
exact frames. It sits at one constant level about 21 dB under her speech (no ducking, nothing pumps).

Her voice: the take's own audio track, decoded and left exactly as it is (no resampling, no gain, no EQ, no compression, no limiter).
Only the music is resampled, from the sampler's 48 kHz to the take's 44.1 kHz.
Writes audio/out/music.wav and audio/out/final.wav. Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR

S.seed(31)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']
CUE = {}
for e in E['ev']: CUE.setdefault(e['type'], e['t'])
# her voice: the take's own track, decoded and left exactly as it is
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-map', '0:a', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
# the two moments her take touches full scale (12.2 s and 46.7 s, as recorded): the bed leaves out any note that would start just
# under them, so the music never pushes the sum over her own peak (a missing pizzicato stab under her loudest syllable is not heard)
CLIP = sorted(set(np.round(np.where(np.abs(voice).max(axis=1) >= 0.98)[0] / 44100, 2)))
ev = []
def n(t, inst, p, d, v, pan=0.0, bed=False):
    if bed and any(c - 0.15 < t < c + 0.02 for c in CLIP): return
    ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan))
def strum(t, inst, ps, d, v, pan=0.0, gap=0.018, bed=False):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v * (1 - 0.05 * i), pan, bed)

B = 60 / 100                                                           # one beat
CH = {'Em': ('E1', 'B1', ['E4', 'G4', 'B4']), 'C': ('C2', 'G1', ['E4', 'G4', 'C5']), 'Am': ('A1', 'E2', ['E4', 'A4', 'C5']),
      'B7': ('B1', 'F#2', ['D#4', 'F#4', 'A4']), 'G': ('G1', 'D2', ['D4', 'G4', 'B4']), 'D': ('D2', 'A1', ['D4', 'F#4', 'A4']),
      'Dsus': ('D2', 'A1', ['D4', 'G4', 'A4'])}

def bed(t0, t1, changes, mode):
    """a steady pizzicato bed from t0 to t1 on a 100 BPM grid; `changes` = [(cue time, chord)], each snapped to the nearest beat.
    mode 'tick': the question (a woodblock clock, tick-tock on every beat); 'bright': the answers (marimba, a lighter tick)"""
    nb = int(np.floor((t1 - t0) / B + 1e-6))
    snap = sorted((max(0, int(round((c - t0) / B))), ch) for c, ch in changes)
    for k in range(nb):
        t = t0 + k * B
        ch = [c for kk, c in snap if kk <= k][-1]; root, fifth, tri = CH[ch]
        left = t1 - t                                                  # nothing rings past t1
        n(t, 'contrabass_pizz', root if k % 2 == 0 else fifth, min(B * 0.9, left), 0.5 if k % 2 == 0 else 0.4, -0.1, bed=True)
        if t + B / 2 < t1: strum(t + B / 2, 'violins_pizz', tri, min(B * 0.4, left - B / 2), 0.2, 0.15, gap=0.006, bed=True)
        if mode == 'tick':
            n(t, 'woodblock', 'a' if k % 2 == 0 else 'b', None, 0.15, 0.3, bed=True)
            if k % 4 == 2: n(t + B / 2, 'marimba', tri[0].replace('4', '3'), min(B, left - B / 2), 0.16, -0.2, bed=True)
        else:
            if k % 2 == 1: n(t, 'woodblock', 'a', None, 0.1, 0.3, bed=True)
            if k % 4 == 0:
                for i, p in enumerate(tri): n(t + i * B / 2, 'marimba', p, min(B, left - i * B / 2), 0.2 - 0.02 * i, -0.2, bed=True)

def harp_up(c, root='G'):
    """the page: a harp glissando up the scale, landing on the cut"""
    sc = {'G': ['D4', 'E4', 'G4', 'A4', 'B4', 'D5', 'E5', 'G5', 'A5', 'B5', 'D6'], 'E': ['B3', 'D4', 'E4', 'G4', 'A4', 'B4', 'D5', 'E5', 'G5', 'A5', 'B5']}[root]
    for i, p in enumerate(sc): n(c - 0.30 + i * 0.03, 'harp', p, 0.9, 0.18 + 0.012 * i, -0.2 + 0.04 * i)

# 1 · the first question, in E minor, stopping on "биш"
bed(0.0, CUE['ring1'], [(0.0, 'Em'), (2.42, 'C'), (3.62, 'Am'), (5.20, 'Em'), (CUE['hl1'], 'C'), (9.20, 'Am'), (10.70, 'B7')], 'tick')
n(CUE['hl1'], 'marimba', 'B4', 0.8, 0.24, 0.2); n(CUE['hl2'], 'marimba', 'D#5', 0.8, 0.24, 0.2)
for i in range(4): n(CUE['fill1'] + 0.1 * i, 'xylophone', 'B5' if i % 2 == 0 else 'A5', 0.2, 0.12, 0.25)   # the pencil shading
r1 = CUE['ring1']
n(r1, 'contrabass_pizz', 'E1', 1.0, 0.65, 0.0); n(r1, 'cellos_pizz', 'E2', 0.9, 0.45, -0.1)
n(r1 + 0.02, 'glockenspiel', 'B5', 1.4, 0.26, 0.25); n(r1 + 0.14, 'glockenspiel', 'E6', 1.4, 0.22, 0.25)
# the pages: a harp glissando on every cut
for i in range(1, 6): harp_up(CUE[f'cut{i}'], 'E' if i == 3 else 'G')
# 2 · bright, in G major, through Kangaroo and Hippo and the four skills
c1, c2, c3, c4, c5 = (CUE[f'cut{i}'] for i in range(1, 6))
bed(c1, c3, [(c1, 'G'), (CUE['kang'], 'Em'), (CUE['hippo'], 'C'), (18.0, 'D'), (19.52, 'G'), (CUE['stamp'], 'C'), (22.26, 'G'), (CUE['sub'], 'Em'),
             (26.55, 'D'), (c2, 'G'), (29.72, 'Em'), (CUE['row1'], 'C'), (CUE['row2'], 'D'), (CUE['row3'], 'Em'), (CUE['row4'], 'C'), (36.72, 'Am'),
             (38.64, 'Dsus')], 'bright')
n(CUE['kang'], 'marimba', 'G5', 0.9, 0.3, 0.2); n(CUE['kang'] + 0.15, 'marimba', 'B5', 0.9, 0.24, 0.2)
n(CUE['hippo'], 'marimba', 'E5', 0.9, 0.3, 0.2); n(CUE['hippo'] + 0.15, 'marimba', 'G5', 0.9, 0.24, 0.2)
st = CUE['stamp']
n(st, 'bass_drum', None, None, 0.42, 0.0); n(st, 'contrabass_pizz', 'C2', 0.8, 0.6, 0.0); n(st + 0.05, 'glockenspiel', 'G6', 1.0, 0.16, 0.25)
for i, (r, p) in enumerate(zip([CUE[f'row{k}'] for k in range(1, 5)], ['G5', 'A5', 'B5', 'D6'])):
    n(r, 'marimba', p, 0.9, 0.28, 0.2); n(r + 0.42, 'glockenspiel', ['B5', 'C6', 'D6', 'G6'][i], 1.0, 0.18, 0.25)
# 3 · the second question: the clock again, in E minor
bed(c3, c4, [(c3, 'Em'), (CUE['optA'], 'C'), (43.27, 'B7')], 'tick')
n(CUE['optA'], 'marimba', 'E5', 0.8, 0.22, 0.2)
# 4 · the answer, bright to the end
end = DUR
bed(c4, CUE['luck'], [(c4, 'G'), (CUE['fill2'], 'Em'), (CUE['ring2'], 'C'), (CUE['seal'], 'D'), (CUE['swap'], 'G'), (CUE['s1'], 'C'), (CUE['s2'], 'G'),
                      (54.50, 'Em'), (CUE['h1'], 'C'), (CUE['h2'], 'D'), (58.48, 'G'), (c5, 'C'), (CUE['ph1'], 'D'), (62.55, 'Dsus')], 'bright')
n(CUE['optB'], 'marimba', 'G5', 0.8, 0.24, 0.2)
for i in range(5): n(CUE['fill2'] + 0.1 * i, 'xylophone', 'G5' if i % 2 == 0 else 'A5', 0.2, 0.12, 0.25)
n(CUE['ring2'], 'glockenspiel', 'B5', 1.2, 0.24, 0.25); n(CUE['ring2'] + 0.12, 'glockenspiel', 'E6', 1.2, 0.2, 0.25)
se = CUE['seal']
n(se, 'bass_drum', None, None, 0.36, 0.0); n(se, 'contrabass_pizz', 'D2', 0.8, 0.55, 0.0)
for i, p in enumerate(['D5', 'F#5', 'A5', 'D6']): n(se + 0.05 + 0.05 * i, 'harp', p, 1.0, 0.22, -0.1 + 0.06 * i)
sw = CUE['swap']
for i, p in enumerate(['G5', 'A5', 'B5', 'D6', 'G6']): n(sw - 0.12 + 0.04 * i, 'xylophone', p, 0.5, 0.22 - 0.015 * i, 0.2)
n(CUE['s1'], 'marimba', 'C5', 0.8, 0.24, 0.2); n(CUE['s2'], 'marimba', 'E5', 0.8, 0.24, 0.2)
n(CUE['w1'], 'glockenspiel', 'E6', 1.0, 0.2, 0.25)                                    # the weekday times written in
n(CUE['h1'], 'glockenspiel', 'G5', 1.0, 0.22, 0.25); n(CUE['h2'], 'glockenspiel', 'A5', 1.0, 0.22, 0.25)
n(CUE['ph1'], 'marimba', 'D5', 0.8, 0.28, 0.2); n(CUE['ph2'], 'marimba', 'F#5', 0.8, 0.28, 0.2)
# the end: "Амжилт хүсье" resolves to G and rings out
te = CUE['luck']
n(te, 'contrabass_pizz', 'G1', 1.4, 0.55, 0.0); strum(te, 'harp', ['G3', 'D4', 'G4', 'B4', 'D5', 'G5'], 1.5, 0.3, -0.15, gap=0.03)
strum(te, 'violins_pizz', ['D4', 'G4', 'B4'], 0.8, 0.2, 0.15, gap=0.01)
for i, p in enumerate(['B5', 'D6', 'G6']): n(te + 0.45 + 0.08 * i, 'glockenspiel', p, 1.0, 0.2, 0.25)

L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.35, 0.16)[:L].astype(np.float64)
fi, fo = int(0.05 * SR), int(0.4 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

N = len(voice); music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
env = np.sqrt(np.convolve(voice[:, 0] ** 2, np.ones(2205) / 2205, 'same')); speech = env > np.percentile(env, 60)
music44 *= rms(voice[speech, 0]) / rms(music44[:, 0]) * 10 ** (-21 / 20)      # one constant level, ~21 dB under her speech
final = voice + music44
vp, peak = 20 * np.log10(np.abs(voice).max()), 20 * np.log10(np.abs(final).max())
assert peak < vp + 0.5, f'the sum peaks at {peak:.1f} dBFS at {np.unravel_index(np.abs(final).argmax(), final.shape)[0] / 44100:.3f} s (music there {np.abs(music44).reshape(-1)[np.abs(final).argmax()]:.3f}), over her own {vp:.1f}: lower the music'
os.makedirs(OUT, exist_ok=True)
sf.write(os.path.join(OUT, 'music.wav'), music44.astype(np.float32), 44100, subtype='FLOAT')
sf.write(os.path.join(OUT, 'final.wav'), final.astype(np.float32), 44100, subtype='FLOAT')
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.1f} dBFS, as recorded) | sum peak {peak:+.1f} dBFS | '
      f'music {20 * np.log10(rms(music44[:, 0]) / rms(voice[speech, 0])):.1f} dB under her speech | instruments:', ', '.join(sorted({e["inst"] for e in ev})))
