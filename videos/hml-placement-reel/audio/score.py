"""The music and the final audio for the placement-test Reel, look C "Road signs": an original road-trip groove in G major for
clean electric guitar, electric bass, cajón and shaker, with glockenspiel, xylophone, marimba and harp on the signs, on real CC0
samples only (no synthesised sound, no noise whooshes), written to the picture. The edit drives it: edit/events.json (window.EV
of src/edit.js).

  the groove  G, D, Em, C (one chord a bar, round and round): bass on 1 and 3 with a pickup, the guitar's light offbeat chops,
              a soft cajón (bass on 1, slap on 3), eighth-note shaker. Every chest sign comes in on a downbeat: the tempo map
              (BEATS below) puts a section's first beat on its sign, so the bars stretch a little with her (110-122 BPM).
  the signs   each sign that drives in gets a guitar strum on its downbeat and a tambourine as it rocks on its post.
              The gantry: a strum as it drops; two glockenspiel notes stepping up on KANGAROO and HIPPO (the arrows).
              УДАХГҮЙ!: claps and a glockenspiel. The flip to "?": a quick xylophone run up; "хэр бэлэн бэ?" hangs on a
              vibraphone sus chord; "яаж мэдэх вэ?" a woodblock tick.
              0₮ ҮНЭГҮЙ: a bright glockenspiel arpeggio and a triangle; "+ зөвлөгөө": two marimba notes. The exit arrow: a
              glockenspiel lift. The three days: xylophone G, B, D, one per lane; 14:00 and 18:00: claves and vibraphone.
              The route: marimba steps up, one per stop. The phones: two glockenspiel notes.
  the end     the road wipes up on a harp glissando, then G major, full (guitar strum, bass, glockenspiel, triangle) and a
              little bass-and-guitar button.
Under her voice the music sits at one constant level about 21 dB under her speech (no ducking, nothing pumps); after her last
word it lifts by 10 dB for the end card, where there is no voice.

Her voice: the take's own audio track, decoded and left exactly as it is (no resampling, no gain, no EQ, no compression, no limiter).
If the sum would ever go over full scale, the music alone dips for a few milliseconds there (a smooth gain on the music; reported).
Only the music is resampled, from the sampler's 48 kHz to the take's 44.1 kHz.
Writes audio/out/music.wav and audio/out/final.wav. Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from scipy.ndimage import minimum_filter1d
from core.audio import sampler as S
from core.audio.sfx import SR

S.seed(26)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']; EV = E['ev']
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-map', '0:a', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
at = lambda k, i=None: [e['t'] for e in EV if e['k'] == k and (i is None or e.get('i') == i)]
W = {e['w']: e['t'] for e in EV if e['k'] == 'w'}

# ---------------------------------------------------------------- the tempo map: each section's first beat on its sign
# (section start, beats in it): the hook, the question, the test, the prep class, the days, the route, the phones, then the end
SEC = [at('dia')[0], at('flip')[0]] + at('sign') + [at('end')[0]]
NB = [12, 10, 20, 12, 20, 12, 7]
BEATS, SECOF = [], []
for k, (a, b) in enumerate(zip(SEC, SEC[1:])):
    if k < len(NB):
        for j in range(NB[k]): BEATS.append(a + (b - a) * j / NB[k]); SECOF.append((k, j))
# the wipe (between the phones and the end card) sits inside the last bar of the phones; the end card: its own 4 beats
for j in range(6): BEATS.append(SEC[-1] + 0.5 * j); SECOF.append((len(NB), j))
def beat_len(i): return (BEATS[i + 1] if i + 1 < len(BEATS) else BEATS[i] + 0.5) - BEATS[i]

ev = []
def n(t, inst, p, d, v, pan=0.0):
    if 0 <= t < DUR: ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan))
def chord(t, inst, ps, d, v, pan=0.0, gap=0.0):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v, pan + 0.08 * (i - len(ps) / 2))

#        bass root, fifth     guitar chop (offbeats)       strum (on a sign)                           glockenspiel colour
CH = {'G':  (('G1', 'D2'), ['B3', 'D4', 'G4'], ['G2', 'D3', 'G3', 'B3', 'D4', 'G4'], ['D6', 'B6']),
      'D':  (('D2', 'A1'), ['A3', 'D4', 'F#4'], ['D3', 'A3', 'D4', 'F#4', 'A4'], ['A5', 'F#6']),
      'Em': (('E2', 'B1'), ['G3', 'B3', 'E4'], ['E2', 'B2', 'E3', 'G3', 'B3', 'E4'], ['B5', 'G6']),
      'C':  (('C2', 'G1'), ['G3', 'C4', 'E4'], ['C3', 'G3', 'C4', 'E4', 'G4'], ['E6', 'G6'])}
PROG = ['G', 'D', 'Em', 'C']
QUES = ['Em', 'C', 'D']                                                     # the question section leans on D (it asks)

# ---------------------------------------------------------------- the groove, beat by beat
bar_count = 0
for i, t in enumerate(BEATS):
    sec, j = SECOF[i]; L = beat_len(i)
    if sec == len(NB): break                                                # the end card is written out below
    k = j % 4
    if k == 0 and j > 0: bar_count += 1
    if j == 0 and i > 0: bar_count += 1
    ch = QUES[min(j // 4, 2)] if sec == 1 else PROG[bar_count % 4]
    (r, f5), chop, strum, gl = CH[ch]
    soft = 0.8 if sec in (1,) else 1.0                                      # the question is a touch lighter
    if k == 0: n(t, 'electric_bass', r, L * 0.9, 0.5 * soft); n(t, 'cajon', 'bass', None, 0.26 * soft, 0.0)
    if k == 2: n(t, 'electric_bass', f5, L * 0.9, 0.42 * soft); n(t, 'cajon', 'slap', None, 0.16 * soft, 0.05)
    if k == 3: n(t + L * 0.5, 'electric_bass', r, L * 0.4, 0.34 * soft)    # the pickup into the next bar
    # the guitar's chops on the offbeats ("and" of every beat), lighter on the "and" of 1 and 3
    chord(t + L * 0.5, 'electric_guitar', chop, L * 0.22, (0.2 if k in (1, 3) else 0.13) * soft, 0.25, gap=0.006)
    # shaker eighths
    n(t, 'shaker', 'down', None, 0.08 * soft, -0.35); n(t + L * 0.5, 'shaker', 'up', None, 0.06 * soft, -0.35)

def strum(t, ch, v=0.3, d=1.4):
    for q, p in enumerate(CH[ch][2]): n(t + 0.014 * q, 'electric_guitar', p, d, v * (0.8 + 0.04 * q), 0.15)
def chord_at(t):
    i = max(0, np.searchsorted(BEATS, t + 1e-3) - 1); sec, j = SECOF[i]
    if sec == 1: return QUES[min(j // 4, 2)]
    b = 0
    for q in range(i + 1):
        s2, j2 = SECOF[q]
        if q > 0 and (j2 % 4 == 0): b += 1
    return PROG[b % 4]

# ---------------------------------------------------------------- the hits, from the edit
for e in EV:
    t, k = e['t'], e['k']
    if k == 'drop': n(0.0, 'cajon', 'slap', None, 0.2, 0.0)
    elif k == 'dia': strum(t, 'G', 0.32); n(t, 'tambourine', None, None, 0.12, 0.3)
    elif k == 'udah':
        n(t, 'claps', 'group', None, 0.16, 0.0); n(t, 'glockenspiel', 'G6', 1.0, 0.18, 0.3); n(t + 0.08, 'glockenspiel', 'D7', 1.0, 0.14, 0.35)
    elif k == 'kw':                                                         # the arrows: two notes stepping up
        a, b = (['B5', 'D6'], ['D6', 'G6'])[e['i']]
        n(t, 'glockenspiel', a, 0.8, 0.17, 0.3); n(t + 0.1, 'glockenspiel', b, 1.0, 0.18, 0.35)
    elif k == 'flip':                                                       # the signs flip over: a quick run up
        for q, p in enumerate(['E5', 'G5', 'B5', 'E6']): n(t + 0.05 * q, 'xylophone', p, 0.3, 0.12 + 0.02 * q, 0.2)
        n(t, 'tambourine', None, None, 0.1, 0.3)
    elif k == 'ask':                                                        # "хэр бэлэн бэ?": a sus chord left hanging
        chord(t, 'vibraphone', ['D4', 'G4', 'A4', 'E5'], 2.2, 0.22, 0.1, gap=0.015); n(t + 0.05, 'glockenspiel', 'A6', 1.6, 0.13, 0.35)
    elif k == 'swap': n(t, 'woodblock', 'b', None, 0.12, 0.25)
    elif k == 'sign':                                                       # a sign drives in: strum on its downbeat, it rocks
        strum(t + 0.02, chord_at(t + 0.02), 0.3); n(t + 0.42, 'tambourine', None, None, 0.1, 0.3)
    elif k == 'free':                                                       # 0₮ ҮНЭГҮЙ: a bright arpeggio
        for q, p in enumerate(['G5', 'B5', 'D6', 'G6']): n(t + 0.06 * q, 'glockenspiel', p, 1.0, 0.15 + 0.01 * q, 0.3)
        n(t + 0.2, 'triangle', 'open', None, 0.08, 0.4)
    elif k == 'adv': n(t, 'marimba', 'D5', 0.4, 0.2, -0.2); n(t + 0.16, 'marimba', 'G5', 0.6, 0.22, -0.25)
    elif k == 'exit':
        for q, p in enumerate(['D6', 'G6', 'B6']): n(t + 0.07 * q, 'glockenspiel', p, 0.9, 0.14, 0.3)
    elif k == 'date': n(t, 'xylophone', ['G5', 'B5', 'D6'][e['i']], 0.5, 0.2, 0.2); n(t, 'electric_guitar', ['G4', 'B4', 'D5'][e['i']], 0.5, 0.14, 0.15)
    elif k == 'hour': n(t, 'claves', None, None, 0.14, 0.1); n(t, 'vibraphone', ['B4', 'D5'][e['i']], 1.2, 0.24, 0.1)
    elif k == 'step': n(t, 'marimba', ['G4', 'B4', 'D5'][e['i']], 0.6, 0.24, -0.2); n(t + 0.02, 'glockenspiel', ['G6', 'B6', 'D7'][e['i']], 0.8, 0.1, 0.3)
    elif k == 'phone': n(t, 'glockenspiel', ['D6', 'G6'][e['i']], 1.0, 0.15, 0.3)

# the road wipes up: a harp glissando up the G major scale, landing on the end card
x0, x1 = at('wipe')[0], at('end')[0]
sc = ['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5']
for j, p in enumerate(sc): n(x0 + (x1 - x0 - 0.02) * j / (len(sc) - 1), 'harp', p, 0.9, 0.16 + 0.012 * j, -0.3 + 0.04 * j)
# the end card: G major, full
e0 = x1
n(e0, 'electric_bass', 'G1', 1.6, 0.55); n(e0, 'cajon', 'bass', None, 0.3); strum(e0, 'G', 0.36, 2.4)
chord(e0, 'vibraphone', ['G3', 'B3', 'D4', 'A4'], 2.4, 0.22, 0.1, gap=0.01)
n(e0, 'glockenspiel', 'G6', 2.0, 0.2, 0.3); n(e0 + 0.06, 'glockenspiel', 'D7', 2.0, 0.16, 0.35); n(e0 + 0.12, 'triangle', 'open', None, 0.09, 0.4)
n(at('endsign')[0], 'tambourine', None, None, 0.12, 0.3); n(at('endph')[0], 'glockenspiel', 'B6', 1.4, 0.14, 0.3)
for q in range(1, 4):                                                       # the groove carries on, softly, under the card
    t = e0 + 0.5 * q * 2
    n(t, 'shaker', 'down', None, 0.06, -0.35); n(t - 0.5, 'shaker', 'up', None, 0.05, -0.35)
bt = e0 + 2.0                                                               # the button
n(bt, 'electric_bass', 'G1', 0.8, 0.5); n(bt + 0.25, 'electric_bass', 'G2', 0.6, 0.4)
chord(bt, 'electric_guitar', ['G3', 'B3', 'D4', 'G4'], 0.25, 0.22, 0.2, gap=0.008); chord(bt + 0.25, 'electric_guitar', ['G3', 'B3', 'D4', 'G4'], 0.6, 0.24, 0.2, gap=0.008)
n(bt + 0.25, 'cajon', 'slap', None, 0.2); n(bt + 0.27, 'glockenspiel', 'G7', 1.4, 0.1, 0.3)

# ---------------------------------------------------------------- mix
L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.3, 0.12)[:L].astype(np.float64)
fi, fo = int(0.01 * SR), int(0.4 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

N = int(round(DUR * 44100))
voice = np.vstack([voice, np.zeros((max(0, N - len(voice)), 2))])[:N]  # the take ends at 48.4 s: silence under the end card
music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
VEND = W['last'] + 0.1                                                  # the end of her last word
env = np.sqrt(np.convolve(voice[:, 0] ** 2, np.ones(2205) / 2205, 'same')); speech = env > np.percentile(env[:int(VEND * 44100)], 60)
speech[int(VEND * 44100):] = False
under = music44[:int(VEND * 44100)]
music44 *= rms(voice[speech, 0]) / rms(under[:, 0]) * 10 ** (-21 / 20)       # one constant level, ~21 dB under her speech
lift = np.ones(N); a, b = int(VEND * 44100), int((VEND + 0.35) * 44100)
lift[a:b] = np.linspace(1, 10 ** (10 / 20), b - a); lift[b:] = 10 ** (10 / 20)   # +10 dB for the end card (no voice there)
music44 *= lift[:, None]
LIM = 0.999
s = voice + music44
need = np.ones_like(s)
over = np.abs(s) > LIM
need[over] = np.clip((LIM - np.abs(voice[over])) / np.maximum(np.abs(music44[over]), 1e-9), 0, 1)
need1 = need.min(axis=1)
R = int(0.010 * 44100); w = np.hanning(2 * R + 1); w /= w.sum()
g = np.convolve(np.pad(minimum_filter1d(need1, 2 * R + 1), R, mode='edge'), w, 'valid'); g = np.minimum(g, need1)
dipped = g < 0.999
music44 *= g[:, None]
final = voice + music44
vp, peak = 20 * np.log10(np.abs(voice).max()), 20 * np.log10(np.abs(final).max())
assert np.abs(final).max() <= LIM + 1e-9, f'the sum peaks at {peak:.2f} dBFS'
os.makedirs(OUT, exist_ok=True)
sf.write(os.path.join(OUT, 'music.wav'), music44.astype(np.float32), 44100, subtype='FLOAT')
sf.write(os.path.join(OUT, 'final.wav'), final.astype(np.float32), 44100, subtype='FLOAT')
tempo = [60 / beat_len(i) for i in range(len(BEATS) - 1) if SECOF[i][0] < len(NB)]
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.2f} dBFS, as recorded) | sum peak {peak:+.2f} dBFS | '
      f'music {20 * np.log10(rms(music44[:a, 0]) / rms(voice[speech, 0])):.1f} dB under her speech, end card peak '
      f'{20 * np.log10(np.abs(music44[a:]).max()):+.1f} dBFS | music dipped on {dipped.sum() / 44.1:.0f} ms | tempo {min(tempo):.0f}-{max(tempo):.0f} BPM | instruments:',
      ', '.join(sorted({e["inst"] for e in ev})))
