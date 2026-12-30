"""The music and the final audio for the homophones Reel, look A "Neon sign": an original late-night groove in C (a ii-V-I loop)
for vibraphone, electric bass and muted electric guitar, with a soft shaker and cajón, glockenspiel on the neon, on real CC0 samples
only (no synthesised sound, no noise whooshes), written to the picture. The edit drives it: edit/events.json (window.EV of src/edit.js).

  the bars    one bar per pair: her first word on beat 1, its twin on beat 3. The tempo map puts every bar's beat 1 and beat 3 on
              the words, so the bars stretch a little with her (about 112-120 BPM). The chords: Dm9 G13 Cmaj9 A7(b9) | Dm9 G13 Em7 A7.
  the groove  the bass plays the root on 1 and the fifth on 3, with a chromatic step into the next bar; the guitar comps short muted
              chords on 2 and 4; the vibraphone holds a soft voicing; a swung shaker and a soft cajón.
  the words   each word lights its tube: a vibraphone note and a glockenspiel sparkle. Both words of a pair get the SAME note, because
              they sound the same (the melody across the eight pairs: F E D C# E F G A). When the letters that differ pulse, two
              soft glockenspiel notes.
  the end     the room goes dark: the band stops on a low Dm9; the wall lights row by row on a glockenspiel arpeggio over G13; the HML
              tree lands on Cmaj9, full; the groove carries on softly under the card and ends on a little button.
Under her voice the music sits at one constant level about 18 dB under her speech (there is little speech, single words; no ducking,
nothing pumps); after her last word it lifts by 10 dB for the end card, where there is no voice.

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

S.seed(31)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']; EV = E['ev']
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-map', '0:a', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
at = lambda k, i=None: [e['t'] for e in EV if e['k'] == k and (i is None or e.get('i') == i)]

# ---------------------------------------------------------------- the tempo map: beat 1 and beat 3 of each bar on her words
HIT = 0.03                                                              # the notes sound a hair before her word (the tube lights 2 frames early)
WA, WB = [t - HIT for t in at('a')], [t - HIT for t in at('b')]
DARK, TREE = at('dark')[0], at('tree')[0]
BEATS, BAR = [], []
for k in range(8):
    nxt = WA[k + 1] if k < 7 else DARK
    for j, t in enumerate([WA[k], (WA[k] + WB[k]) / 2, WB[k], (WB[k] + nxt) / 2]): BEATS.append(t); BAR.append((k, j))
BL = np.diff(BEATS + [DARK])                                            # each beat's length
EB = float(np.mean(BL))                                                 # the average beat, for the end

#      bass root, fifth   vibraphone and guitar voicing (rootless)
CH = {'Dm9': (('D2', 'A1'), ['F3', 'A3', 'C4', 'E4']), 'G13': (('G1', 'D2'), ['F3', 'B3', 'E4']),
      'Cmaj9': (('C2', 'G1'), ['E3', 'G3', 'B3', 'D4']), 'A7b9': (('A1', 'E2'), ['G3', 'A#3', 'C#4', 'E4']),
      'Em7': (('E2', 'B1'), ['G3', 'B3', 'D4']), 'A7': (('A1', 'E2'), ['G3', 'C#4', 'E4'])}
PROG = ['Dm9', 'G13', 'Cmaj9', 'A7b9', 'Dm9', 'G13', 'Em7', 'A7']
MEL = ['F5', 'E5', 'D5', 'C#5', 'E5', 'F5', 'G5', 'A5']                 # one note per pair: both words get it
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
def up(p, s):                                                           # transpose a note name by s semitones
    n = NOTE[p[:-1]] + 12 * int(p[-1]) + s; names = list(NOTE)
    return f'{names[n % 12]}{n // 12}'
def below(p):                                                           # the chromatic step into a root (a semitone below)
    return up(p, -1)

ev = []
def n(t, inst, p, d, v, pan=0.0):
    if 0 <= t < DUR: ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan))
def chord(t, inst, ps, d, v, pan=0.0, gap=0.0):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v, pan + 0.08 * (i - len(ps) / 2))

# ---------------------------------------------------------------- the groove, beat by beat
for i, t in enumerate(BEATS):
    k, j = BAR[i]; L = BL[i]; ch = PROG[k]; (r, f5), vo = CH[ch]
    nxt = PROG[k + 1] if k < 7 else 'Dm9'
    if j == 0:
        n(t, 'electric_bass', r, L * 1.8, 0.5); n(t, 'cajon', 'bass', None, 0.18, 0.0)
        chord(t, 'vibraphone', vo, L * 3.6, 0.12, 0.1, gap=0.012)
    if j == 2: n(t, 'electric_bass', f5, L * 0.9, 0.42); n(t + L * 0.62, 'cajon', 'bass', None, 0.1, 0.0)
    if j == 3: n(t + L * 0.62, 'electric_bass', below(CH[nxt][0][0]), L * 0.35, 0.34)
    if j in (1, 3):                                                     # the guitar's short muted comp, and a soft backbeat
        chord(t, 'electric_guitar', vo, 0.12, 0.13, 0.25, gap=0.006); n(t, 'cajon', 'slap', None, 0.07, 0.05)
    n(t, 'shaker', 'down', None, 0.06, -0.35); n(t + L * 0.62, 'shaker', 'up', None, 0.045, -0.35)   # swung eighths

# ---------------------------------------------------------------- the words: the same note for both words of a pair
for k in range(8):
    m = MEL[k]
    for t in (WA[k], WB[k]):
        n(t, 'vibraphone', m, 1.6, 0.42, 0.15)
        n(t + 0.01, 'glockenspiel', up(m, 12), 0.9, 0.15, 0.3); n(t + 0.08, 'glockenspiel', up(m, 19), 0.8, 0.1, 0.35)
    tp = at('pulse', k)[0]                                              # the letters that differ pulse
    n(tp, 'glockenspiel', up(m, 24), 0.5, 0.07, 0.35); n(tp + 0.09, 'glockenspiel', up(m, 19), 0.6, 0.06, 0.35)

# ---------------------------------------------------------------- the end
d0 = DARK
n(d0, 'electric_bass', 'D2', 2.0, 0.45); chord(d0, 'vibraphone', ['F3', 'A3', 'C4', 'E4'], 2.2, 0.16, 0.0, gap=0.03)
n(at('title')[0], 'vibraphone', 'A5', 1.4, 0.24, 0.15); n(at('title')[0], 'glockenspiel', 'A6', 0.9, 0.1, 0.3)
rows = at('row')
n(rows[0], 'electric_bass', 'G1', 1.2, 0.4); chord(rows[0], 'vibraphone', ['F3', 'B3', 'E4'], 1.4, 0.15, 0.0, gap=0.02)
for i, t in enumerate(rows):                                            # the wall lights row by row: a glockenspiel arpeggio up
    n(t, 'glockenspiel', ['C5', 'E5', 'G5', 'B5', 'D6', 'E6', 'G6', 'B6'][i], 0.9, 0.12 + 0.008 * i, -0.25 + 0.07 * i)
t0 = TREE                                                               # the tree: Cmaj9, full
n(t0, 'electric_bass', 'C2', EB * 2, 0.55); n(t0, 'cajon', 'bass', None, 0.22)
chord(t0, 'vibraphone', ['E3', 'G3', 'B3', 'D4'], EB * 4, 0.2, 0.1, gap=0.012)
chord(t0, 'electric_guitar', ['C3', 'G3', 'B3', 'E4', 'G4'], EB * 3, 0.16, 0.2, gap=0.018)
n(t0, 'vibraphone', 'E5', EB * 4, 0.36, 0.15); n(t0 + 0.01, 'glockenspiel', 'E6', 1.4, 0.15, 0.3); n(t0 + 0.08, 'glockenspiel', 'B6', 1.4, 0.11, 0.35)
n(t0 + 0.12, 'triangle', 'open', None, 0.06, 0.4)
n(at('ig')[0], 'vibraphone', 'G5', 1.2, 0.2, 0.15); n(at('save')[0], 'vibraphone', 'B5', 1.4, 0.18, 0.15)
for b in range(1, 5):                                                   # the groove carries on, softly, under the card
    t = t0 + EB * b
    n(t, 'shaker', 'down', None, 0.05, -0.35); n(t + EB * 0.62, 'shaker', 'up', None, 0.04, -0.35)
    if b in (1, 3): chord(t, 'electric_guitar', ['E3', 'G3', 'B3', 'D4'], 0.12, 0.11, 0.25, gap=0.006); n(t, 'cajon', 'slap', None, 0.06, 0.05)
    if b == 2: n(t, 'electric_bass', 'G1', EB * 0.9, 0.4)
    if b == 3: n(t + EB * 0.62, 'electric_bass', 'B1', EB * 0.35, 0.32)
bt = t0 + EB * 4                                                        # the button
n(bt, 'electric_bass', 'C2', EB * 1.2, 0.5); n(bt, 'cajon', 'bass', None, 0.2)
chord(bt, 'electric_guitar', ['E3', 'G3', 'B3', 'D4'], 0.5, 0.16, 0.25, gap=0.006)
n(bt, 'vibraphone', 'C6', 1.2, 0.26, 0.15); n(bt + 0.01, 'glockenspiel', 'C7', 1.0, 0.1, 0.3)

# ---------------------------------------------------------------- mix
L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.32, 0.14)[:L].astype(np.float64)
fi, fo = int(0.01 * SR), int(0.5 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

N = int(round(DUR * 44100))
voice = np.vstack([voice, np.zeros((max(0, N - len(voice)), 2))])[:N]  # the take ends at 16.5 s: silence under the end card
music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
VEND = at('last')[0] + 0.05                                             # the end of her last word
env = np.sqrt(np.convolve(voice[:, 0] ** 2, np.ones(2205) / 2205, 'same')); speech = env > np.percentile(env[:int(VEND * 44100)], 60)
speech[int(VEND * 44100):] = False
under = music44[:int(VEND * 44100)]
music44 *= rms(voice[speech, 0]) / rms(under[:, 0]) * 10 ** (-18 / 20)       # one constant level, ~18 dB under her speech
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
tempo = [60 / x for x in BL]
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.2f} dBFS, as recorded) | sum peak {peak:+.2f} dBFS | '
      f'music {20 * np.log10(rms(music44[:a, 0]) / rms(voice[speech, 0])):.1f} dB under her speech, end card peak '
      f'{20 * np.log10(np.abs(music44[a:]).max()):+.1f} dBFS | music dipped on {dipped.sum() / 44.1:.0f} ms | tempo {min(tempo):.0f}-{max(tempo):.0f} BPM | instruments:',
      ', '.join(sorted({e["inst"] for e in ev})))
