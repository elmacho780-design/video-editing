"""The music and the final audio for the "Beginner vs IELTS" Reel, look A "Glow-up": an original light tune in F major for
pizzicato strings, vibraphone, harp and glockenspiel, on real CC0 samples only (no synthesised sound, no noise whooshes), written
to the picture. The edit drives it: edit/events.json (window.EV of src/edit.js).

  the pairs   one bar per pair, its downbeat on the beginner word (a soft woodblock tick, the "pencil", a pizzicato bass note
              and a vibraphone chord): F, Dm7, B-flat maj7, C, Am7, Dm7, B-flat. Light pizzicato on beats 2 and 4.
              On the IELTS word the chord glows up: a harp run that lands on the word, two glockenspiel notes (the chord's 9th
              on top), a triangle for the sparkles. As the pair files into the list, two marimba notes step down into place.
  the quiz    G minor 7 under "angry ... annoying": each "???" card gets three rising xylophone notes (one per bobbing "?");
              on "юу гэж хэлэх вэ?" a C7sus4 with a woodblock clock ticking each beat, left hanging on a high glockenspiel note.
  the call    "Комментоо": the tune comes home to F (harp, glockenspiel); a glockenspiel note on "үлдээгээрэй" and the handle.
  the end     a harp glissando as the card grows over the frame, then F major, full and ringing, a twinkle on the handle and
              the phones, and a soft pizzicato button.
The bars sit on a tempo map anchored to her beginner words (BARS below), so the music breathes with her: 96-122 BPM.
Under her voice the music sits at one constant level about 21 dB under her speech (no ducking, nothing pumps); after her last
word (20.85 s) it lifts by 10 dB for the end card, where there is no voice.

Her voice: the take's own audio track, decoded and left exactly as it is (no resampling, no gain, no EQ, no compression, no limiter).
It touches full scale on five of her words (0.69, 2.08, 5.60, 8.25 and 12.29 s). So that the sum never goes over full scale,
the music alone dips for a few milliseconds wherever it would (a smooth gain on the music, 10 ms either side; reported below).
Only the music is resampled, from the sampler's 48 kHz to the take's 44.1 kHz.
Writes audio/out/music.wav and audio/out/final.wav. Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from scipy.ndimage import minimum_filter1d
from core.audio import sampler as S
from core.audio.sfx import SR

S.seed(21)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']; EV = E['ev']
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-map', '0:a', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
at = lambda k, i=None: [e['t'] for e in EV if e['k'] == k and (i is None or e.get('i') == i)]

# ---------------------------------------------------------------- the tempo map: bar downbeats on her beginner words
BEG = at('beg')                                                        # 7 beginner words
BARS = [(t, 4 * i) for i, t in enumerate(BEG)] + [(at('qkey')[0], 28), (18.22, 32), (at('cta')[0] + 0.06, 35), (at('end')[0], 38)]
LAST = 0.52
def T(b):
    for (t0, b0), (t1, b1) in zip(BARS, BARS[1:]):
        if b <= b1: return t0 + (b - b0) * (t1 - t0) / (b1 - b0)
    return BARS[-1][0] + (b - BARS[-1][1]) * LAST

ev = []
def n(t, inst, p, d, v, pan=0.0):
    if 0 <= t < DUR: ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan))
def chord(t, inst, ps, d, v, pan=0.0, gap=0.0):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v, pan + 0.1 * (i - len(ps) / 2))

#        bass root, fifth   vibraphone chord              harp run up to the word         glockenspiel (glow-up, the 9th on top)
CH = {'F':     (('F1', 'C2'), ['A3', 'C4', 'F4', 'A4'], ['F3', 'A3', 'C4', 'F4', 'A4', 'C5'], ['C6', 'G6']),
      'Dm7':   (('D2', 'A1'), ['F3', 'A3', 'C4', 'F4'], ['D3', 'F3', 'A3', 'C4', 'F4', 'A4'], ['A5', 'E6']),
      'Bbmaj7': (('A#1', 'F2'), ['F3', 'A3', 'D4', 'A4'], ['A#2', 'D3', 'F3', 'A3', 'D4', 'F4'], ['A5', 'C6']),
      'C':     (('C2', 'G1'), ['G3', 'C4', 'E4', 'G4'], ['C3', 'E3', 'G3', 'C4', 'E4', 'G4'], ['G5', 'D6']),
      'Am7':   (('A1', 'E2'), ['G3', 'C4', 'E4', 'A4'], ['A2', 'C3', 'E3', 'G3', 'C4', 'E4'], ['E6', 'B6']),
      'Bb':    (('A#1', 'F2'), ['F3', 'A#3', 'D4', 'F4'], ['A#2', 'D3', 'F3', 'A#3', 'D4', 'F4'], ['F6', 'C7']),
      'Gm7':   (('G1', 'D2'), ['F3', 'A#3', 'D4', 'F4'], ['G2', 'A#2', 'D3', 'F3', 'A#3', 'D4'], ['D6', 'A6']),
      'C7sus': (('C2', 'G1'), ['F3', 'A#3', 'C4', 'G4'], ['C3', 'F3', 'G3', 'A#3', 'C4', 'F4'], ['G6', 'A#6'])}
PROG = ['F', 'Dm7', 'Bbmaj7', 'C', 'Am7', 'Dm7', 'Bb', 'Gm7', 'C7sus', 'F']
def bar_of(b): return min(int(b // 4), 7) if b < 32 else (8 if b < 35 else 9)

# ---------------------------------------------------------------- the groove, beat by beat (bars 0-8; the call and the end below)
for b in range(0, 35):
    t, L = T(b), T(b + 1) - T(b)
    ch = PROG[bar_of(b)]; (r, f5), vib, _, _ = CH[ch]
    k = b % 4 if b < 32 else b - 32
    quiz = b >= 28
    if k == 0:
        n(t, 'contrabass_pizz', r, L * 2, 0.5 if not quiz else 0.42)
        chord(t + 0.01, 'vibraphone', vib, L * 3.6 if b < 32 else L * 2.8, 0.2, 0.15, gap=0.012)
        n(t, 'woodblock', 'c', None, 0.12 if not quiz else 0.08, -0.25)          # the pencil tick
    if k == 2 and b < 32: n(t, 'contrabass_pizz', f5, L * 1.6, 0.38)
    if k in (1, 3) and b < 28: chord(t, 'violins_pizz', vib[1:4], L * 0.5, 0.14, -0.2)
    if 28 <= b < 32 and k in (1, 2, 3): n(t, 'violins_pizz', vib[3], L * 0.5, 0.11, -0.2)
    if b >= 32: n(t, 'woodblock', 'a' if k % 2 == 0 else 'b', None, 0.13, 0.25)  # the clock, thinking

# ---------------------------------------------------------------- the hits, from the edit
for e in EV:
    t, k = e['t'], e['k']
    if k == 'up':                                                      # the glow-up: harp run landing on the word, glockenspiel
        ch = PROG[e['i']]; (r, f5), vib, run, gl = CH[ch]
        for j, p in enumerate(run): n(t - 0.025 * (len(run) - 1 - j), 'harp', p, 1.4, 0.26 + 0.03 * j, -0.3 + 0.1 * j)
        n(t, 'glockenspiel', gl[0], 1.2, 0.2, 0.3); n(t + 0.07, 'glockenspiel', gl[1], 1.4, 0.18, 0.35)
        n(t, 'cellos_pizz', f5.replace('1', '2') if f5.endswith('1') else f5, 0.6, 0.3)
        n(t + 0.2, 'triangle', 'open', None, 0.07, 0.4)
    elif k == 'file':                                                  # the pair files into the list: two steps down
        ch = PROG[e['i']]; vib = CH[ch][1]
        n(t + 0.04, 'marimba', vib[3].replace('4', '5'), 0.4, 0.13, -0.15); n(t + 0.2, 'marimba', vib[2].replace('4', '5'), 0.5, 0.15, -0.25)
    elif k == 'qcard':                                                 # the "???" card: three rising notes, one per "?"
        base = [['D6', 'F6', 'A6'], ['F6', 'A6', 'C7']][e['i']]
        for j, p in enumerate(base): n(t + 0.09 * j, 'xylophone', p, 0.3, 0.14 + 0.02 * j, 0.2)
    elif k == 'qfile':
        n(t + 0.04, 'marimba', 'G5', 0.4, 0.12, -0.15); n(t + 0.2, 'marimba', 'E5', 0.5, 0.14, -0.25)
    elif k == 'qword' and e['text'] == 'вэ?':                          # left hanging on the question
        n(t, 'glockenspiel', 'G6', 1.6, 0.15, 0.3)

# the call: home to F on "Комментоо"
c0 = at('cta')[0] + 0.06
n(c0, 'contrabass_pizz', 'F1', 1.2, 0.5); n(c0, 'cellos_pizz', 'F2', 0.8, 0.32)
chord(c0 + 0.01, 'vibraphone', CH['F'][1], 1.6, 0.22, 0.15, gap=0.012)
for j, p in enumerate(CH['F'][2]): n(c0 - 0.025 * (5 - j), 'harp', p, 1.4, 0.26 + 0.03 * j, -0.3 + 0.1 * j)
n(c0, 'glockenspiel', 'F6', 1.2, 0.18, 0.3)
n(at('cta2')[0], 'glockenspiel', 'A6', 1.2, 0.15, 0.3); n(T(36), 'violins_pizz', 'A4', 0.3, 0.12, -0.2); n(T(37), 'violins_pizz', 'C5', 0.3, 0.12, -0.2)
n(at('ig')[0], 'glockenspiel', 'C7', 1.4, 0.15, 0.35); n(at('ig')[0] + 0.1, 'triangle', 'open', None, 0.06, 0.4)
# the card grows over the frame: a harp glissando up the F major scale
x0, x1 = at('expand')[0], at('end')[0]
sc = ['F4', 'G4', 'A4', 'A#4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'A#5', 'C6', 'D6', 'E6', 'F6']
for j, p in enumerate(sc): n(x0 + (x1 - x0 - 0.02) * j / (len(sc) - 1), 'harp', p, 0.9, 0.16 + 0.012 * j, -0.3 + 0.04 * j)
# the end card: F major, full, ringing
e0 = x1
n(e0, 'contrabass_pizz', 'F1', 2.0, 0.55); n(e0, 'cellos_pizz', 'F2', 1.5, 0.4); n(e0, 'timpani', 'F2', 1.6, 0.22)
chord(e0, 'vibraphone', ['F3', 'A3', 'C4', 'E4', 'A4'], 2.4, 0.24, 0.1, gap=0.01)
chord(e0, 'harp', ['F2', 'C3', 'F3', 'A3', 'C4', 'F4'], 2.4, 0.3, -0.2, gap=0.03)
chord(e0, 'violins_pizz', ['A4', 'C5', 'F5'], 0.5, 0.2, -0.2)
n(e0, 'glockenspiel', 'F6', 2.0, 0.2, 0.3); n(e0 + 0.06, 'glockenspiel', 'C7', 2.0, 0.17, 0.35); n(e0 + 0.12, 'triangle', 'open', None, 0.09, 0.4)
n(at('endig')[0], 'glockenspiel', 'A6', 1.6, 0.14, 0.3); n(at('endph')[0], 'glockenspiel', 'E7', 1.6, 0.12, 0.35)
bt = e0 + 1.62                                                         # the button
n(bt, 'contrabass_pizz', 'F1', 1.0, 0.45); n(bt, 'violins_pizz', 'F4', 0.4, 0.2, -0.2); n(bt, 'violins_pizz', 'F5', 0.4, 0.16, -0.2)
n(bt + 0.02, 'glockenspiel', 'F7', 1.6, 0.1, 0.3)

# ---------------------------------------------------------------- mix
L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.35, 0.16)[:L].astype(np.float64)
fi, fo = int(0.01 * SR), int(0.45 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

N = int(round(DUR * 44100))
voice = np.vstack([voice, np.zeros((max(0, N - len(voice)), 2))])[:N]  # the take ends at 21.3 s: silence under the end card
music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
VEND = 20.85                                                            # her last word ends at 20.74
env = np.sqrt(np.convolve(voice[:, 0] ** 2, np.ones(2205) / 2205, 'same')); speech = env > np.percentile(env[:int(VEND * 44100)], 60)
speech[int(VEND * 44100):] = False
under = music44[:int(VEND * 44100)]
music44 *= rms(voice[speech, 0]) / rms(under[:, 0]) * 10 ** (-21 / 20)       # one constant level, ~21 dB under her speech
lift = np.ones(N); a, b = int(VEND * 44100), int((VEND + 0.35) * 44100)
lift[a:b] = np.linspace(1, 10 ** (10 / 20), b - a); lift[b:] = 10 ** (10 / 20)   # +10 dB for the end card (no voice there)
music44 *= lift[:, None]
# where her voice is at full scale, the music alone dips for a few ms so the sum never goes over full scale
LIM = 0.999                                                            # just under full scale (her own peak is -0.05 dBFS)
s = voice + music44
need = np.ones_like(s)
over = np.abs(s) > LIM
need[over] = np.clip((LIM - np.abs(voice[over])) / np.maximum(np.abs(music44[over]), 1e-9), 0, 1)
need1 = need.min(axis=1)                                               # the gain each sample needs (1 almost everywhere)
R = int(0.010 * 44100); w = np.hanning(2 * R + 1); w /= w.sum()
g = np.convolve(minimum_filter1d(need1, 2 * R + 1), w, 'same')         # widened by 10 ms each side, then smoothed:
g = np.minimum(g, need1)                                               # never above what any sample needs
dipped = g < 0.999
music44 *= g[:, None]
final = voice + music44
vp, peak = 20 * np.log10(np.abs(voice).max()), 20 * np.log10(np.abs(final).max())
assert np.abs(final).max() <= LIM + 1e-9, f'the sum peaks at {peak:.2f} dBFS'
os.makedirs(OUT, exist_ok=True)
sf.write(os.path.join(OUT, 'music.wav'), music44.astype(np.float32), 44100, subtype='FLOAT')
sf.write(os.path.join(OUT, 'final.wav'), final.astype(np.float32), 44100, subtype='FLOAT')
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.2f} dBFS, as recorded) | sum peak {peak:+.2f} dBFS | '
      f'music {20 * np.log10(rms(music44[:a, 0]) / rms(voice[speech, 0])):.1f} dB under her speech, end card peak '
      f'{20 * np.log10(np.abs(music44[a:]).max()):+.1f} dBFS | music dipped on {dipped.sum() / 44.1:.0f} ms in all, at most '
      f'{-20 * np.log10(max(g.min(), 1e-6)):.1f} dB | instruments:', ', '.join(sorted({e["inst"] for e in ev})))
