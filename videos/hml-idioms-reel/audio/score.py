"""The music and the final audio for the food idioms Reel, look A "Food stickers": an original bouncy kitchen tune in C major for
pizzicato strings (double bass and violin), ukulele, marimba and glockenspiel, with a woodblock, claves and shaker, on real CC0
samples only (no synthesised sound, no noise whooshes), written to the picture. The edit drives it: edit/events.json
(window.EV of src/edit.js).

  the idioms  one turn of the tune per idiom, its harmony set by her words: C as she says the food word (the sticker slaps on),
              A minor on its Mongolian, F on the idiom (the lift), G under its meaning, and home to C on the next food word.
              (A long meaning passes through D minor on its way.) Under it: the double bass plucks the root on 1 and the fifth on 3
              with a pickup into each change, the ukulele chops the offbeats, a woodblock "tok" on 2 and 4, a soft shaker.
              The bars sit on a tempo map that puts each idiom's first beat on her food word (114-121 BPM).
  the hits    a sticker slapping on: a plucked violin "pop" and a woodblock; the Mongolian: two marimba notes falling;
              the idiom (the sticker flips, the label stamps): a glockenspiel sparkle running up, a triangle, a soft cajón thump;
              a sticker flying down to the sheet: a quick xylophone run down, then a plucked note as it lands, one step higher
              for each slot (C D E F G A B), so the sheet fills up a scale.
  the quiz    "ice ... break the ice": C, then F with the sparkle; "ямар утгатай үгс вэ?": the band drops out, a vibraphone
              D minor 7 hangs with a woodblock clock ticking each beat and three xylophone notes rising on the three "?";
              "доорх комментод": a G7sus, a marimba pop on the bubble and a tick-tock for the bouncing arrow.
  the end     the page slides up on a harp glissando, then C major, full (ukulele strum, pizzicato, marimba, glockenspiel,
              triangle), the eight stickers popping on in eight plucked notes running up, and a little button.
Under her voice the music sits at one constant level about 21 dB under her speech (no ducking, nothing pumps); after her last
word it lifts by 10 dB for the end card, where there is no voice.

Her voice: the take's own audio track, decoded and left exactly as it is (no resampling, no gain, no EQ, no compression, no limiter).
Her recording itself goes just over full scale on "butter" at 32.78 s (+0.06 dBFS on 7 samples, as filmed); it is kept so. Wherever
the sum would go over full scale, the music alone dips for a few milliseconds (a smooth gain on the music; reported).
Only the music is resampled, from the sampler's 48 kHz to the take's 44.1 kHz.
Writes audio/out/music.wav and audio/out/final.wav. Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from scipy.ndimage import minimum_filter1d
from core.audio import sampler as S
from core.audio.sfx import SR

S.seed(29)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']; EV = E['ev']
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-map', '0:a', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
at = lambda k, i=None: [e['t'] for e in EV if e['k'] == k and (i is None or e.get('i') == i)]
mw = lambda i: [e['t'] for e in EV if e['k'] == 'mw' and e['i'] == i]

# ---------------------------------------------------------------- the tempo map: each idiom's first beat on her food word
SEC = at('word') + [at('endpage')[0]]
NB = [11, 11, 18, 10, 14, 14, 16, 12]
BEATS, SECOF = [], []
for k, (a, b) in enumerate(zip(SEC, SEC[1:])):
    for j in range(NB[k]): BEATS.append(a + (b - a) * j / NB[k]); SECOF.append((k, j))
for j in range(7): BEATS.append(SEC[-1] + 0.51 * j); SECOF.append((len(NB), j))       # the end card, at the quiz's tempo
BEATS = np.array(BEATS)
def beat_len(i): return (BEATS[i + 1] if i + 1 < len(BEATS) else BEATS[i] + 0.51) - BEATS[i]
def snap(t, sec):                                                       # the beat of this section nearest to t
    idx = [i for i, (s, _) in enumerate(SECOF) if s == sec]
    return min(idx, key=lambda i: abs(BEATS[i] - t))

#        bass root, fifth     ukulele chop               marimba (on a change)       glockenspiel sparkle (on the idiom)
CH = {'C':   (('C2', 'G2'), ['C4', 'E4', 'G4', 'C5'], ['C5', 'E5', 'G5'], ['C6', 'E6', 'G6', 'C7']),
      'Am':  (('A1', 'E2'), ['A3', 'C4', 'E4', 'A4'], ['A4', 'C5', 'E5'], ['A5', 'C6', 'E6', 'A6']),
      'F':   (('F1', 'C2'), ['A3', 'C4', 'F4', 'A4'], ['F4', 'A4', 'C5'], ['F6', 'A6', 'C7', 'F7']),
      'G':   (('G1', 'D2'), ['B3', 'D4', 'G4', 'B4'], ['G4', 'B4', 'D5'], ['G6', 'B6', 'D7', 'G7']),
      'Dm':  (('D2', 'A1'), ['A3', 'D4', 'F4', 'A4'], ['D5', 'F5', 'A5'], ['D6', 'F6', 'A6', 'D7']),
      'Dm7': (('D2', 'A1'), ['C4', 'D4', 'F4', 'A4'], ['D5', 'F5', 'C6'], ['D6', 'F6', 'A6', 'C7']),
      'G7s': (('G1', 'D2'), ['C4', 'D4', 'F4', 'G4'], ['G4', 'C5', 'F5'], ['G6', 'C7', 'F7', 'G7'])}

# ---------------------------------------------------------------- the harmony, beat by beat, from her words
HARM = [None] * len(BEATS)
for k in range(len(NB)):
    idx = [i for i, (s, _) in enumerate(SECOF) if s == k]
    marks = []
    if k < 7:
        marks = [(idx[0], 'C'), (snap(at('mn', k)[0], k), 'Am'), (snap(at('idiom', k)[0], k), 'F'), (snap(mw(k)[0], k), 'G')]
        g0 = marks[-1][0]
        if idx[-1] - g0 + 1 > 6: marks += [(g0 + 2, 'Dm'), (idx[-1] - 1, 'G')]      # a long meaning passes through D minor
    else:
        marks = [(idx[0], 'C'), (snap(at('idiom', k)[0], k), 'F'), (snap(at('qmark')[0], k), 'Dm7'), (snap(at('bub')[0], k), 'G7s')]
    marks.sort()
    for i in idx:
        HARM[i] = [c for b, c in marks if b <= i][-1]
for i, (s, _) in enumerate(SECOF):
    if s == len(NB): HARM[i] = 'C'
QUIET = at('qmark')[0] - 0.05                                            # from "ямар утгатай" the band drops out

ev = []
def n(t, inst, p, d, v, pan=0.0):
    if 0 <= t < DUR: ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan))
def chord(t, inst, ps, d, v, pan=0.0, gap=0.0):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v, pan + 0.08 * (i - len(ps) / 2))

# ---------------------------------------------------------------- the groove
for i, t in enumerate(BEATS):
    sec, j = SECOF[i]; L = beat_len(i)
    if sec == len(NB) or t >= QUIET: continue
    ch = HARM[i]; (r, f5), chop, mar, _ = CH[ch]
    changed = i == 0 or HARM[i - 1] != ch
    nxt = HARM[i + 1] if i + 1 < len(HARM) else ch
    k = j % 4
    if k == 0 or changed: n(t, 'contrabass_pizz', r, L * 0.8, 0.55)
    elif k == 2: n(t, 'contrabass_pizz', f5, L * 0.8, 0.45)
    if nxt != ch and i + 1 < len(BEATS): n(t + L * 0.5, 'contrabass_pizz', CH[nxt][0][1], L * 0.4, 0.34)   # the pickup into a change
    chord(t + L * 0.5, 'ukulele', chop, L * 0.25, 0.16 if k in (0, 2) else 0.12, 0.25, gap=0.008)
    if k in (1, 3): n(t, 'woodblock', 'a' if k == 1 else 'b', None, 0.07, -0.2)
    n(t, 'shaker', 'down', None, 0.05, -0.35); n(t + L * 0.5, 'shaker', 'up', None, 0.04, -0.35)
    if changed: chord(t, 'marimba', mar, L * 1.6, 0.13, -0.15, gap=0.05)                       # a little arpeggio on each change

# ---------------------------------------------------------------- the hits, from the edit
SLOT = ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6']
for e in EV:
    t, k = e['t'], e['k']
    if k == 'pop':                                                       # the sticker slaps on: a plucked pop
        n(t, 'violin_pizz', ['G5', 'E5', 'C6', 'A5', 'G5', 'E5', 'F5', 'G5'][e['i']], 0.4, 0.3, 0.15); n(t, 'woodblock', 'c', None, 0.1, 0.1)
    elif k == 'mn':                                                      # the Mongolian: two marimba notes falling
        if e['i'] < 7: n(t, 'marimba', 'E5', 0.4, 0.2, -0.2); n(t + 0.11, 'marimba', 'C5', 0.6, 0.18, -0.2)
    elif k == 'idiom':                                                   # the label stamps: a soft thump under the sparkle
        n(t - 0.04, 'cajon', 'bass', None, 0.22, 0.0)
    elif k == 'flip':                                                    # the sticker turns into the idiom: a sparkle up
        for q, p in enumerate(CH['F'][3]): n(t - 0.1 + 0.045 * q, 'glockenspiel', p, 1.2, 0.13 + 0.015 * q, 0.3)
        n(t + 0.05, 'triangle', 'open', None, 0.07, 0.4)
    elif k == 'fly':                                                     # it flies down to the sheet: a quick run down
        for q, p in enumerate(['G6', 'E6', 'C6', 'G5']): n(t + 0.06 + 0.055 * q, 'xylophone', p, 0.25, 0.1 + 0.01 * q, 0.2 - 0.1 * q)
    elif k == 'land':                                                    # ... and lands in its slot: one step up the scale per slot
        n(t, 'violin_pizz', SLOT[e['i']], 0.4, 0.3, -0.25 + 0.07 * e['i']); n(t, 'claves', None, None, 0.08, -0.1)
    elif k == 'qmark':                                                   # "ямар утгатай": three rising notes, one per "?"
        for q, p in enumerate(['A5', 'C6', 'F6']): n(t + 0.09 * (q + 1) + 0.04, 'xylophone', p, 0.5, 0.16, 0.2)
        chord(t, 'vibraphone', ['D4', 'F4', 'A4', 'C5'], 2.6, 0.2, 0.0, gap=0.02)
    elif k == 'bub':
        chord(t, 'vibraphone', ['G3', 'C4', 'D4', 'F4'], 2.2, 0.2, 0.0, gap=0.02); n(t + 0.05, 'marimba', 'G5', 0.5, 0.24, -0.2)
        n(t + 0.17, 'marimba', 'C6', 0.6, 0.2, -0.25)
    elif k == 'arrow':
        for q in range(3): n(t + 0.31 * q, 'woodblock', 'a' if q % 2 == 0 else 'b', None, 0.09, 0.15)

# the quiz: a woodblock clock ticking each beat while she asks, a bass note under the hanging chords
for i, t in enumerate(BEATS):
    sec, j = SECOF[i]
    if sec == 7 and QUIET <= t < at('wipe')[0]:
        n(t, 'woodblock', 'b' if j % 2 else 'a', None, 0.08, -0.2)
n(at('qmark')[0], 'contrabass_pizz', 'D2', 1.0, 0.45); n(at('bub')[0], 'contrabass_pizz', 'G1', 1.0, 0.45)

# the page slides up: a harp glissando up the C major scale, landing on the end card
x0, x1 = at('wipe')[0], at('endpage')[0]
sc = ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5']
for j, p in enumerate(sc): n(x0 + (x1 - x0 - 0.02) * j / (len(sc) - 1), 'harp', p, 0.9, 0.15 + 0.012 * j, -0.3 + 0.04 * j)
# the end card: C major, full
e0 = x1
n(e0, 'contrabass_pizz', 'C2', 1.2, 0.6); n(e0, 'cajon', 'bass', None, 0.28)
for q, p in enumerate(CH['C'][1]): n(e0 + 0.012 * q, 'ukulele', p, 1.6, 0.26, 0.2)
chord(e0, 'marimba', ['C4', 'G4', 'C5', 'E5'], 2.0, 0.2, -0.15, gap=0.01)
n(e0, 'glockenspiel', 'C7', 2.0, 0.17, 0.3); n(e0 + 0.06, 'glockenspiel', 'G6', 2.0, 0.14, 0.35); n(e0 + 0.1, 'triangle', 'open', None, 0.08, 0.4)
for q, t in enumerate(at('endpop')):                                     # eight stickers pop on: eight plucked notes running up
    n(t, 'violin_pizz', ['C5', 'E5', 'G5', 'C6', 'E6', 'G6', 'C7', 'E7'][q] if q < 7 else 'C7', 0.4, 0.22 + 0.01 * q, -0.3 + 0.08 * q)
n(at('endtree')[0], 'glockenspiel', 'E7', 1.6, 0.14, 0.3)
for q in range(1, 5):                                                    # the groove carries on, softly, under the card
    t = e0 + 0.51 * q
    chord(t + 0.255, 'ukulele', CH['C'][1], 0.12, 0.1, 0.25, gap=0.008)
    n(t, 'shaker', 'down', None, 0.045, -0.35); n(t + 0.255, 'shaker', 'up', None, 0.035, -0.35)
    if q % 2 == 0: n(t, 'woodblock', 'b', None, 0.06, -0.2)
    n(t, 'contrabass_pizz', ['G1', 'C2', 'G1', 'C2'][q - 1], 0.4, 0.4)
bt = e0 + 0.51 * 5                                                       # the button
n(bt, 'contrabass_pizz', 'G1', 0.25, 0.45); n(bt + 0.255, 'contrabass_pizz', 'C2', 0.6, 0.55)
chord(bt + 0.255, 'ukulele', ['C4', 'E4', 'G4', 'C5'], 0.5, 0.22, 0.2, gap=0.008)
n(bt + 0.255, 'cajon', 'slap', None, 0.18); n(bt + 0.27, 'glockenspiel', 'C7', 1.4, 0.12, 0.3); n(bt + 0.255, 'violin_pizz', 'C6', 0.4, 0.26, -0.2)

# ---------------------------------------------------------------- mix
L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.3, 0.12)[:L].astype(np.float64)
fi, fo = int(0.01 * SR), int(0.4 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

N = int(round(DUR * 44100))
voice = np.vstack([voice, np.zeros((max(0, N - len(voice)), 2))])[:N]  # the take ends at 54.0 s: silence under the end card
music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
VEND = at('last')[0] + 0.1                                              # the end of her last word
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
vover = np.abs(voice).max(axis=1) > LIM                                 # her own recording goes over full scale there
assert (np.abs(final).max(axis=1)[~vover] <= LIM + 1e-9).all() and np.allclose(final[vover], voice[vover]), f'the sum peaks at {peak:.2f} dBFS'
os.makedirs(OUT, exist_ok=True)
sf.write(os.path.join(OUT, 'music.wav'), music44.astype(np.float32), 44100, subtype='FLOAT')
sf.write(os.path.join(OUT, 'final.wav'), final.astype(np.float32), 44100, subtype='FLOAT')
tempo = [60 / beat_len(i) for i in range(len(BEATS) - 1) if SECOF[i][0] < len(NB)]
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.2f} dBFS, as recorded) | sum peak {peak:+.2f} dBFS | '
      f'(her recording itself is over full scale on {vover.sum()} samples at {", ".join(sorted({f"{x / 44100:.2f}" for x in np.where(vover)[0]}))} s; the music is silent there) | '
      f'music {20 * np.log10(rms(music44[:a, 0]) / rms(voice[speech, 0])):.1f} dB under her speech, end card peak '
      f'{20 * np.log10(np.abs(music44[a:]).max()):+.1f} dBFS | music dipped on {dipped.sum() / 44.1:.0f} ms | tempo {min(tempo):.0f}-{max(tempo):.0f} BPM | instruments:',
      ', '.join(sorted({e["inst"] for e in ev})))
print('harmony per idiom:', ' | '.join(''.join(f"{c} " for c in [HARM[i] for i, (s, _) in enumerate(SECOF) if s == k]) for k in range(len(NB))))
