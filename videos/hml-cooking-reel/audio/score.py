"""The music and the final audio for the cooking verbs Reel, look C "Order up": an original busy-kitchen groove in D minor for
electric bass, muted electric guitar, cajón, hi-hat and shaker, with a vibraphone, on real CC0 samples only (no synthesised
sound, no noise whooshes), written to the picture. The edit drives it: edit/events.json (window.EV of src/edit.js), which holds
the beat grid in sixteenths and every cue.

  the grid      each sentence is 8 beats from stamp to stamp (10 for the two longest), so the groove breathes with her, about
                115-127 BPM; three stamps land half a beat early (a push), and the chord arrives with them.
  a sentence    bar 1, the answer: the full groove (a sixteenth-note bass line, muted guitar chanks on 2 and 4, cajón, hi-hat).
                Bar 2, her question and pause: the band drops out under "I am"; a woodblock ticks each beat of the countdown and
                the hi-hat runs soft sixteenths (the ticket printer), a cajón fill and the bass's step lead into the stamp.
                The chords: Dm9 | G13 then Bbmaj9 | A7sus4 A7, so every question leans into the answer.
  the stamp     on each verb: a cajón thump, soft claps, and the order bell (a triangle and a high glockenspiel ding), with a
                vibraphone note of a tune across the twelve verbs.
  the shutter   a shaker roll as it drops and a soft cajón knock as it closes, on the grid.
  the end       the roller door lands on Dm9 (cajón, low tom, a soft cymbal); the bill unrolls to printer ticks, a glockenspiel
                note rising with each row; "Хадгалаад аваарай!" is stamped over A7 with the bell; the last chord, Dm(add9).
Under her voice the music sits at one constant level about 17 dB under her speech (no ducking, nothing pumps); after her last
word it lifts by 10 dB for the end card, where there is no voice.

Her voice: the take's own audio track, decoded and left exactly as it is (no resampling, no gain, no EQ, no compression, no limiter).
Wherever the sum would go over full scale, the music alone dips for a few milliseconds (a smooth gain on the music; reported).
Only the music is resampled, from the sampler's 48 kHz to the take's 44.1 kHz.
Writes audio/out/music.wav and audio/out/final.wav. Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from scipy.ndimage import minimum_filter1d
from core.audio import sampler as S
from core.audio.sfx import SR

S.seed(47)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']; EV = E['ev']
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-map', '0:a', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
at = lambda k, i=None: [e['t'] for e in EV if e['k'] == k and (i is None or e.get('i') == i)]
one = lambda k, i=None: at(k, i)[0]

# ---------------------------------------------------------------- the grid: beat → seconds (the edit's own sixteenths)
G = sorted((e['b'], e['t']) for e in EV if e['k'] == 'g')
GB, GT = np.array([g[0] for g in G]), np.array([g[1] for g in G])
tb = lambda b: float(np.interp(b, GB, GT))
SEG = sorted([e for e in EV if e['k'] == 'seg'], key=lambda e: e['i'])
STAMP = [one('stamp', k) for k in range(12)]
DOOR, SAVE, BUTTON = one('door'), one('save'), one('button')
DB = [e for e in EV if e['k'] == 'door'][0]['b']

NOTE = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
def up(p, s):
    n = NOTE[p[:-1]] + 12 * int(p[-1]) + s; names = list(NOTE)
    return f'{names[n % 12]}{n // 12}'
#      bass root, voicing (rootless, for the vibraphone and the guitar)
CH = {'Dm9': ('D2', ['F3', 'A3', 'C4', 'E4']), 'G13': ('G1', ['F3', 'B3', 'E4']), 'Bbmaj9': ('A#1', ['A3', 'C4', 'D4', 'F4']),
      'A7sus4': ('A1', ['G3', 'D4', 'E4']), 'A7': ('A1', ['G3', 'C#4', 'E4']), 'A7b9': ('A1', ['G3', 'A#3', 'C#4', 'E4'])}
MEL = ['A4', 'D5', 'E5', 'F5', 'A4', 'D5', 'C5', 'A5', 'E5', 'F5', 'A5', 'D6']   # a vibraphone note on every verb

ev = []
def n(t, inst, p, d, v, pan=0.0):
    if 0 <= t < DUR + 1: ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan))
def chord(t, inst, ps, d, v, pan=0.0, gap=0.0):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v, pan + 0.08 * (i - len(ps) / 2))
def hit(t, inst, var, v, pan=0.0): n(t, inst, var, None, v, pan)

def bar1(b0, ch, nxt, t_first):
    """the answer bar: the full groove from beat b0 (its first hit at t_first, the stamp, which may be a push early)"""
    r, vo = CH[ch]; s = lambda i: tb(b0 + i / 4)
    bass = [(0, 'R', 3, 0.52), (3, 'O', 1, 0.34), (6, 'R', 2, 0.42), (8, 'F', 2, 0.44), (10, 'O', 1, 0.3), (11, 'R', 1, 0.34), (14, 'A', 1, 0.3)]
    for i, deg, d, v in bass:
        p = {'R': r, 'O': up(r, 12), 'F': up(r, 7), 'A': up(CH[nxt][0], -1)}[deg]
        t = t_first if i == 0 else s(i)
        n(t, 'electric_bass', p, (s(i + d) - s(i)) * 0.9, v)
    chord(t_first, 'vibraphone', vo, s(16) - t_first, 0.1, 0.1, gap=0.01)
    for i, v in ((4, 0.15), (7, 0.07), (12, 0.15), (15, 0.07)): chord(s(i), 'electric_guitar', vo, 0.1, v, 0.25, gap=0.005)
    hit(t_first, 'cajon', 'bass', 0.22); hit(s(10), 'cajon', 'bass', 0.12)
    hit(s(4), 'cajon', 'slap', 0.1, 0.05); hit(s(12), 'cajon', 'slap', 0.1, 0.05); hit(s(14), 'cajon', 'tone', 0.045)
    for i in range(16):
        hit(s(i), 'hihat', 'closed', 0.05 if i % 2 == 0 else 0.022, -0.3)
        hit(s(i), 'shaker', 'down' if i % 2 == 0 else 'up', 0.03, 0.35)

def bar2(b0, nb, ch, t_am, t_next, nxt, push):
    """her question and the pause: nb beats from b0, the band out under "I am", the countdown, the lead into the next stamp"""
    r, vo = CH[ch]; s = lambda i: tb(b0 + i / 4)
    n(s(0), 'electric_bass', r, (s(6) - s(0)) * 0.9, 0.42)
    chord(s(0), 'electric_guitar', vo, 0.16, 0.13, 0.25, gap=0.006)
    chord(s(0), 'vibraphone', vo, t_next - s(0), 0.09, 0.1, gap=0.012)
    hit(s(0), 'cajon', 'bass', 0.14)
    for i in range(nb * 4):
        t = s(i)
        if t >= t_next - 0.02: break
        if i % 4 == 0 and t >= t_am - 0.05 and i > 0:                  # the countdown: tick, tock
            hit(t, 'woodblock', 'a' if (i // 4) % 2 else 'b', 0.08 + 0.01 * (i // 4), -0.15)
        if t >= t_am - 0.05:                                            # the ticket printer
            hit(t, 'hihat', 'closed', 0.026 + 0.02 * (t - t_am) / max(0.3, t_next - t_am), -0.3)
    # the lead into the stamp: the bass steps up a semitone, a short cajón fill
    tl = t_next - (s(1) - s(0))
    n(tl, 'electric_bass', up(CH[nxt][0], -1), (s(1) - s(0)) * 0.8, 0.38)
    for j, v in enumerate((0.035, 0.05, 0.065, 0.085)):
        hit(t_next - (4 - j) * (s(1) - s(0)), 'cajon', 'slap' if j % 2 else 'tone', v, 0.05)

# ---------------------------------------------------------------- the intro: the shutter rises, her first question
hit(0.0, 'shaker', 'roll', 0.06, 0.2); hit(0.02, 'cajon', 'tone', 0.1)
t_am0 = one('am', 0)
chord(tb(-4), 'vibraphone', CH['A7sus4'][1], STAMP[0] - tb(-4), 0.07, 0.1, gap=0.015)
chord(tb(-4), 'electric_guitar', CH['A7sus4'][1], 0.16, 0.1, 0.25, gap=0.006)
for i in range(-16, 0):
    t = tb(i / 4)
    if t < t_am0 - 0.05: continue
    if i % 4 == 0: hit(t, 'woodblock', 'a' if (i // 4) % 2 else 'b', 0.09, -0.15)
    hit(t, 'hihat', 'closed', 0.03, -0.3)
n(tb(-0.5), 'electric_bass', 'C#2', (tb(0) - tb(-0.5)) * 0.8, 0.38)
for j, v in enumerate((0.035, 0.05, 0.065, 0.085)): hit(tb(-1 + j / 4), 'cajon', 'slap' if j % 2 else 'tone', v, 0.05)

# ---------------------------------------------------------------- the sentences
for seg in SEG[:12]:
    k, b0, L = seg['i'], seg['b'], seg['len']
    c1, c2 = ('Dm9', 'G13') if k % 2 == 0 else ('Bbmaj9', 'A7')
    if k == 11:                                                         # the last: Bbmaj9, A7(b9), and the door on Dm9
        r, vo = CH['Bbmaj9']; tf = STAMP[11]
        n(tf, 'electric_bass', r, tb(b0 + 2) - tf, 0.5); chord(tf, 'vibraphone', vo, tb(b0 + 2) - tf, 0.1, 0.1, gap=0.01)
        hit(tf, 'cajon', 'bass', 0.22)
        for i in range(8):
            t = tb(b0 + i / 2); hit(t, 'hihat', 'closed', 0.045, -0.3); hit(t, 'shaker', 'down' if i % 2 == 0 else 'up', 0.03, 0.35)
            if i in (2, 6): chord(t, 'electric_guitar', vo if i < 4 else CH['A7b9'][1], 0.1, 0.14, 0.25, gap=0.005); hit(t, 'cajon', 'slap', 0.1, 0.05)
        t2 = tb(b0 + 2); n(t2, 'electric_bass', 'A1', tb(b0 + 3.5) - t2, 0.46)
        chord(t2, 'vibraphone', CH['A7b9'][1], DOOR - t2, 0.1, 0.1, gap=0.012)
        n(tb(b0 + 3.5), 'electric_bass', 'C#2', (tb(b0 + 4) - tb(b0 + 3.5)) * 0.8, 0.4)
        continue
    nxt = 'Bbmaj9' if k % 2 == 0 else 'Dm9'
    bar1(b0, c1, c2, STAMP[k])
    nb = L - 4
    t_next = STAMP[k + 1]
    if L == 10:                                                         # the long pause: G13 then A7(b9) as a turnaround
        bar2(b0 + 4, 4, c2, one('am', k + 1), tb(b0 + 8), 'A7b9', False)
        r, vo = CH['A7b9']; t8 = tb(b0 + 8)
        n(t8, 'electric_bass', r, (t_next - t8) * 0.6, 0.4); chord(t8, 'electric_guitar', vo, 0.14, 0.12, 0.25, gap=0.006)
        for i in range(8):
            t = tb(b0 + 8 + i / 4)
            if t >= t_next - 0.02: break
            if i % 4 == 0: hit(t, 'woodblock', 'a' if i % 8 else 'b', 0.11, -0.15)
            hit(t, 'hihat', 'closed', 0.045, -0.3)
        n(t_next - (tb(1) - tb(0.75)) * 2, 'electric_bass', up(CH[nxt][0], -1), (tb(1) - tb(0.75)) * 1.6, 0.38)
    else:
        bar2(b0 + 4, nb, c2, one('am', k + 1), t_next, nxt, seg['push'] > 0 or SEG[k + 1]['push'] > 0)

# ---------------------------------------------------------------- the stamps: the order bell and the tune
for k, t in enumerate(STAMP):
    hit(t, 'cajon', 'bass', 0.2); hit(t, 'claps', 'group', 0.05, 0.1)
    hit(t + 0.005, 'triangle', 'open', 0.07, 0.35)
    n(t + 0.004, 'glockenspiel', 'A6', 1.1, 0.14, 0.3); n(t + 0.004, 'glockenspiel', 'E7', 0.9, 0.06, 0.35)
    n(t, 'vibraphone', MEL[k], 1.4, 0.36, 0.15)

# ---------------------------------------------------------------- the shutters
for k in range(1, 13):
    d = at('sdown', k)
    if not d: continue
    hit(d[0], 'shaker', 'roll', 0.055, 0.2)
    c = at('sclose', k)
    if c: hit(c[0], 'cajon', 'tone', 0.11); hit(c[0] + 0.1, 'shaker', 'roll', 0.035, 0.2)

# ---------------------------------------------------------------- the end
EB = tb(DB + 1) - tb(DB)
hit(one('door0'), 'shaker', 'roll', 0.09, 0.0)
hit(DOOR, 'cajon', 'bass', 0.3); hit(DOOR, 'toms', 'low_mallet', 0.22); hit(DOOR + 0.01, 'sus_cymbal', 'hit', 0.06, 0.2)
n(DOOR, 'electric_bass', 'D2', EB * 3.6, 0.55); chord(DOOR, 'vibraphone', CH['Dm9'][1], EB * 4, 0.16, 0.1, gap=0.012)
chord(DOOR, 'electric_guitar', ['D3', 'A3', 'C4', 'F4', 'E4'], EB * 0.5, 0.14, 0.25, gap=0.012)
n(DOOR, 'vibraphone', 'A5', 1.6, 0.3, 0.15)
for i in range(1, 8 * 4):                                              # the groove, lighter, under the bill
    t = tb(DB + i / 4)
    if t >= BUTTON - 0.01: break
    hit(t, 'shaker', 'down' if i % 2 == 0 else 'up', 0.03, 0.35)
    if i % 2 == 0: hit(t, 'hihat', 'closed', 0.035, -0.3)
    if i % 8 == 4: chord(t, 'electric_guitar', CH['Dm9' if i < 16 else 'Bbmaj9'][1], 0.1, 0.12, 0.25, gap=0.005); hit(t, 'cajon', 'slap', 0.08, 0.05)
for i, t in enumerate(at('row')):                                      # the bill's rows: a printer tick and a note rising
    hit(t, 'claves', None, 0.05, -0.2)
    n(t, 'glockenspiel', ['D5', 'E5', 'F5', 'A5', 'C6', 'D6', 'E6', 'F6', 'A6', 'C7', 'D7', 'E7'][i], 0.6, 0.07 + 0.004 * i, -0.25 + 0.05 * i)
t4 = tb(DB + 4)
n(t4, 'electric_bass', 'A#1', EB * 1.8, 0.48); chord(t4, 'vibraphone', CH['Bbmaj9'][1], EB * 2, 0.13, 0.1, gap=0.012); hit(t4, 'cajon', 'bass', 0.18)
t6 = SAVE                                                              # "Хадгалаад аваарай!" stamped, on A7
n(t6, 'electric_bass', 'A1', EB * 1.8, 0.5); chord(t6, 'vibraphone', CH['A7b9'][1], EB * 2, 0.14, 0.1, gap=0.012)
hit(t6, 'cajon', 'bass', 0.24); hit(t6, 'claps', 'group', 0.07, 0.1); hit(t6 + 0.005, 'triangle', 'open', 0.09, 0.35)
n(t6, 'glockenspiel', 'A6', 1.2, 0.17, 0.3); n(t6 + 0.08, 'glockenspiel', 'C#7', 1.0, 0.1, 0.35); n(t6 + 0.16, 'glockenspiel', 'E7', 1.0, 0.08, 0.4)
n(tb(DB + 7.5), 'electric_bass', 'C#2', EB * 0.4, 0.4)
bt = BUTTON                                                            # the last chord
n(bt, 'electric_bass', 'D2', EB * 2.2, 0.55); n(bt, 'electric_bass', 'D1', EB * 2.2, 0.25)
hit(bt, 'cajon', 'bass', 0.26); hit(bt, 'toms', 'low_mallet', 0.12); hit(bt + 0.01, 'sus_cymbal', 'hit', 0.05, 0.2)
chord(bt, 'electric_guitar', ['D3', 'A3', 'E4', 'F4', 'A4'], EB * 2.2, 0.16, 0.25, gap=0.015)
chord(bt, 'vibraphone', ['F3', 'A3', 'C4', 'E4'], EB * 2.4, 0.18, 0.1, gap=0.012)
n(bt, 'vibraphone', 'D6', 1.8, 0.32, 0.15); n(bt + 0.005, 'glockenspiel', 'D7', 1.4, 0.1, 0.3); hit(bt + 0.01, 'triangle', 'open', 0.06, 0.35)

# ---------------------------------------------------------------- mix
L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.3, 0.12)[:L].astype(np.float64)
fi, fo = int(0.01 * SR), int(0.45 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

N = int(round(DUR * 44100))
voice = np.vstack([voice, np.zeros((max(0, N - len(voice)), 2))])[:N]  # the take ends at 50.27 s: silence under the end card
music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
VEND = one('end', 11) + 0.05                                           # the end of her last word
env = np.sqrt(np.convolve(voice[:, 0] ** 2, np.ones(2205) / 2205, 'same')); speech = env > np.percentile(env[:int(VEND * 44100)], 60)
speech[int(VEND * 44100):] = False
under = music44[:int(VEND * 44100)]
music44 *= rms(voice[speech, 0]) / rms(under[:, 0]) * 10 ** (-17 / 20)       # one constant level, ~17 dB under her speech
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
bl = np.diff([tb(b) for b in range(-5, int(DB) + 1)])
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.2f} dBFS, as recorded) | sum peak {peak:+.2f} dBFS | '
      f'music {20 * np.log10(rms(music44[:a, 0]) / rms(voice[speech, 0])):.1f} dB under her speech, end card peak '
      f'{20 * np.log10(np.abs(music44[a:]).max()):+.1f} dBFS | music dipped on {dipped.sum() / 44.1:.0f} ms | '
      f'tempo {60 / bl.max():.0f}-{60 / bl.min():.0f} BPM | instruments:', ', '.join(sorted({e["inst"] for e in ev})))
