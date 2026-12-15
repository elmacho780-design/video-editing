"""The music and the final audio for the intonation Reel (Look A "Pitch line"): original, on real CC0 samples only (no synthesised
sound, no noise whooshes), written to the edit's cues (edit/events.json, exported from src/edit.js). F major, 100 BPM.

  the bed     a light pizzicato pulse (double-bass roots on the beat, violins on the off-beat) and a soft piano chord at each
              change: F for YOU, D minor for SHOULD, B-flat for TOLD, C for ME, G minor then C for EARLIER (the stress lands on the
              C, left hanging) and the resolution to F as the card turns into the recap
  the line    the music reads along with the pitch line: a soft marimba note on every word as its dot appears, all on one
              level, and on the stressed word a quick harp run up that lands on a glockenspiel and vibraphone note; that note
              climbs from one saying to the next (F, A, B-flat, C, E), like her voice going up
  the recap   a harp glissando up into it, a tubular bell and the tonic; a glockenspiel note climbs with each row as it lands
  her line    a vibraphone note as "өргөлтөө" lights, two as "өөр өөр" do; Bb, C, then F again as @hml_english comes up, a harp
              arpeggio and a glockenspiel, and the chord rings out to the end
It sits at one constant level about 21 dB under her speech (no ducking, nothing pumps). No bed note starts just under the
moments her take touches full scale, so the music never pushes the sum over her own peak.
Her voice: the take's own audio track, decoded and left exactly as it is (no resampling, no gain, no EQ, no compression, no limiter).
Writes audio/out/music.wav and audio/out/final.wav. Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR

S.seed(23)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']
EV = E['ev']
def cues(typ): return {e.get('i', 0): e['t'] for e in EV if e['type'] == typ}
SAY, STRESS, ROW, KEY = cues('say'), cues('stress'), cues('row'), cues('key')
WORD = {}
for e in EV:
    if e['type'] == 'word': WORD.setdefault(e['i'], []).append(e['t'])
RECAP, SIGN = cues('recap')[0], cues('sign')[0]
SK = [0, 1, 3, 4, 5]                                                   # the stressed word of each saying (index in the sentence)

# her voice: the take's own track, decoded and left exactly as it is
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mp4'), '-map', '0:a', '-f', 'f32le', '-'],
                     capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
CLIP = sorted(set(np.round(np.where(np.abs(voice).max(axis=1) >= 0.97)[0] / 44100, 2)))

NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def m(name):                                                           # 'Bb4' -> 70
    acc = name[1:].count('b') * -1 + name[1:].count('#'); octv = int(name.lstrip('ABCDEFG#b'))
    return 12 * (octv + 1) + NOTE[name[0]] + acc
ev = []
def n(t, inst, p, d, v, pan=0.0, bed=False):
    if t < 0: return
    if bed and any(c - 0.15 < t < c + 0.02 for c in CLIP): return
    ev.append(dict(t=t, inst=inst, pitch=m(p) if isinstance(p, str) else p, dur=d, vel=v, pan=pan))
def strum(t, inst, ps, d, v, pan=0.0, gap=0.018, bed=False):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v * (1 - 0.05 * i), pan, bed)

B = 60 / 100
CH = {'F': ('F1', 'C2', ['F4', 'A4', 'C5']), 'Dm': ('D2', 'A1', ['D4', 'F4', 'A4']), 'Bb': ('Bb1', 'F2', ['D4', 'F4', 'Bb4']),
      'C': ('C2', 'G1', ['E4', 'G4', 'C5']), 'Gm': ('G1', 'D2', ['D4', 'G4', 'Bb4']), 'Csus': ('C2', 'G1', ['F4', 'G4', 'C5'])}
# the line's level for each saying (the marimba on unstressed words) and where the stress lands (glockenspiel / vibraphone)
LEVEL = [['A4', 'C5'], ['A4', 'D5'], ['Bb4', 'D5'], ['G4', 'C5'], ['G4', 'Bb4']]
PEAK = ['F5', 'A5', 'Bb5', 'C6', 'E6']
CHANGES = [(SAY[0], 'F'), (SAY[1], 'Dm'), (SAY[2], 'Bb'), (SAY[3], 'C'), (SAY[4], 'Gm'), (STRESS[4], 'C'), (16.6, 'Csus'),
           (RECAP, 'F'), (cues('cap')[1], 'Bb'), (21.0, 'C'), (SIGN, 'F')]

# the bed: a pizzicato pulse on a 100 BPM grid, the chord changes snapped to the nearest beat; a soft piano chord on each change
nb = int(np.floor(DUR / B + 1e-6)); snap = sorted((int(round(c / B)), ch) for c, ch in CHANGES)
last = None
for k in range(nb):
    t = k * B; ch = [c for kk, c in snap if kk <= k][-1]; root, fifth, tri = CH[ch]; left = DUR - t
    n(t, 'contrabass_pizz', root if k % 2 == 0 else fifth, min(B * 0.9, left), 0.48 if k % 2 == 0 else 0.36, -0.1, bed=True)
    if t + B / 2 < DUR: strum(t + B / 2, 'violins_pizz', tri, min(B * 0.4, left - B / 2), 0.17, 0.15, gap=0.006, bed=True)
    if ch != last:
        strum(t, 'piano', [p.replace('4', '3').replace('5', '4') for p in tri], min(B * 4, left), 0.16, -0.2, gap=0.012, bed=True)
        last = ch

# the line: a marimba note on each word as its dot appears; the stressed word gets a harp run up to a glockenspiel/vibraphone peak
for k in range(5):
    lv = LEVEL[k]
    for j, t in enumerate(WORD[k]):
        if j == SK[k]: continue
        n(t, 'marimba', lv[j % 2], 0.5, 0.15, -0.25 + 0.1 * j)
    ts, pk = STRESS[k], m(PEAK[k])
    run = [pk - 12, pk - 8 if k != 2 else pk - 7, pk - 5, pk - 3]
    span = min(0.24, ts)
    for i, p in enumerate(run): n(ts - span + span * i / len(run), 'harp', p, 0.6, 0.16 + 0.03 * i, -0.2 + 0.1 * i)
    n(ts, 'glockenspiel', pk + 12, 1.4, 0.26, 0.2)
    n(ts, 'vibraphone', pk, 1.6, 0.22, -0.1)

# the recap: a harp glissando up into it, a bell and the tonic; a glockenspiel note climbing with each row
g = [m(x) for x in ['F3', 'A3', 'C4', 'F4', 'A4', 'C5', 'F5', 'A5', 'C6']]
for i, p in enumerate(g): u = i / (len(g) - 1); n(RECAP - 0.36 + 0.34 * u ** 1.5, 'harp', p, 1.0, 0.13 + 0.1 * u, -0.3 + 0.5 * u)
n(RECAP, 'tubular_bells', 'F4', 3.5, 0.3, 0.1); n(RECAP, 'contrabass_pizz', 'F1', 1.2, 0.5, 0.0)
for i, p in enumerate(['C6', 'F6', 'A6', 'C7', 'F7']): n(ROW[i] + 0.12, 'glockenspiel', p, 1.0, 0.13 + 0.015 * i, 0.25)
# her line: the key words
n(KEY[0], 'vibraphone', 'A5', 1.4, 0.2, 0.1)
n(KEY[1], 'vibraphone', 'G5', 0.9, 0.18, 0.1); n(KEY[1] + 0.5, 'vibraphone', 'Bb5', 1.2, 0.18, -0.1)
# @hml_english: a harp arpeggio, a glockenspiel, and the chord rings out
strum(SIGN, 'harp', ['F3', 'C4', 'F4', 'A4', 'C5', 'F5'], 1.6, 0.22, -0.15, gap=0.05)
n(SIGN + 0.3, 'glockenspiel', 'F6', 1.4, 0.22, 0.25); n(SIGN + 0.3, 'vibraphone', 'C6', 1.4, 0.16, -0.1)

L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.35, 0.16)[:L].astype(np.float64)
fi, fo = int(0.03 * SR), int(0.45 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

N = len(voice); music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
env = np.sqrt(np.convolve(voice[:, 0] ** 2, np.ones(2205) / 2205, 'same')); speech = env > np.percentile(env, 60)
music44 *= rms(voice[speech, 0]) / rms(music44[:, 0]) * 10 ** (-21 / 20)      # one constant level, ~21 dB under her speech
final = voice + music44
vp, peak = 20 * np.log10(np.abs(voice).max()), 20 * np.log10(np.abs(final).max())
assert peak < max(vp + 0.3, -0.01) and peak < 0, f'the sum peaks at {peak:.2f} dBFS at {np.unravel_index(np.abs(final).argmax(), final.shape)[0] / 44100:.3f} s, over her own {vp:.2f}: lower the music there'
os.makedirs(OUT, exist_ok=True)
sf.write(os.path.join(OUT, 'music.wav'), music44.astype(np.float32), 44100, subtype='FLOAT')
sf.write(os.path.join(OUT, 'final.wav'), final.astype(np.float32), 44100, subtype='FLOAT')
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.2f} dBFS, as recorded) | sum peak {peak:+.2f} dBFS | '
      f'music {20 * np.log10(rms(music44[:, 0]) / rms(voice[speech, 0])):.1f} dB under her speech | clip moments {CLIP} | instruments:',
      ', '.join(sorted({e["inst"] for e in ev})))
