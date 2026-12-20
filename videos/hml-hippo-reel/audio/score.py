"""The music and the final audio for the Hippo-prep Reel, look C "Scoreboard": an original "match day" tune in B-flat major for a
stadium band (brass stabs, a ballpark organ on the off-beats, tuba, kick, claps, snare), on real CC0 samples only (no synthesised
sound, no noise whooshes), written to the picture. The LED board drives the hits: edit/events.json (window.EV of src/edit.js).

  0.00        the board is already lit (3/13): a brass chord, crash and kick, then a 2-beat snare pickup into bar 1
  1.06-13.83  the offer, 112.8 BPM: kick, claps, hi-hat, tuba and organ off-beats, B-flat F Gm E-flat; a glockenspiel blip as each
              LED letter lights, trumpet stabs on 3, +, 1, a xylophone run on each column wipe, a glockenspiel on the ҮНЭГҮЙ blink,
              claps and a trombone hit as the ЭЛСЭЛТ ЭХЭЛЛЭЭ! tag slaps on
  whip pans   a snare roll that rides each of her whip pans; the next bar lands on the first frame after it with a crash and a stab
 13.83-26.50  the books, 113.7 BPM: lighter (kick on one, marimba, tambourine), a rising glockenspiel note as each row lights
 26.50-43.81  the placement test, 110.9 BPM: the full groove again; brass stabs on 26 and 27; two bars of snare build into "будаа"
 43.81        "будаа": the whole band (B-flat), 44.55 "болгоё": F, a tom fill, 45.97 the end card: B-flat; one bar, a button at 48.14
The bars are on the same grid as src/edit.js (GRID): they land on both whip pans and on "будаа"; the other cue hits land on their
exact frames. Under her voice the music sits at one constant level about 21 dB under her speech (no ducking, nothing pumps); after
her last word (45.0 s) it lifts by 10 dB for the end card, where there is no voice.

Her voice: the take's own audio track, decoded and left exactly as it is (no resampling, no gain, no EQ, no compression, no limiter).
Only the music is resampled, from the sampler's 48 kHz to the take's 44.1 kHz.
Writes audio/out/music.wav and audio/out/final.wav. Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR

S.seed(13)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']; EV = E['ev']
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-map', '0:a', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)

# ---------------------------------------------------------------- the grid (the same anchors as GRID in src/edit.js)
ANCH = [(0.0, 0), (1.0638, 2), (13.8333, 26), (26.5, 50), (43.81, 82)]; LAST = 0.5409
def T(b):
    """time of beat b (fractional beats allowed)"""
    for (t0, b0), (t1, b1) in zip(ANCH, ANCH[1:]):
        if b <= b1: return t0 + (b - b0) * (t1 - t0) / (b1 - b0)
    return ANCH[-1][0] + (b - ANCH[-1][1]) * LAST
def BL(b):                                                             # the length of beat b
    return T(b + 1) - T(b)

ev = []
def n(t, inst, p, d, v, pan=0.0):
    if 0 <= t < DUR: ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan))
def chord(t, inst, ps, d, v, pan=0.0, gap=0.0):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v, pan + 0.08 * (i - len(ps) / 2))

#           tuba root, fifth     organ off-beat chord        brass stab (trombone + trumpet)
CH = {'Bb': (('A#1', 'F2'), ['D4', 'F4', 'A#4'], ['A#2', 'D3', 'F3'], ['F4', 'A#4', 'D5']),
      'F':  (('F2', 'C3'), ['C4', 'F4', 'A4'], ['A2', 'C3', 'F3'], ['F4', 'A4', 'C5']),
      'Gm': (('G2', 'D2'), ['D4', 'G4', 'A#4'], ['G2', 'D3', 'G3'], ['G4', 'A#4', 'D5']),
      'Eb': (('D#2', 'A#1'), ['D#4', 'G4', 'A#4'], ['G2', 'A#2', 'D#3'], ['G4', 'A#4', 'D#5'])}
LOOP = ['Bb', 'F', 'Gm', 'Eb']
def bar_chord(b):                                                      # bar 1 starts at beat 2
    return LOOP[int((b - 2) // 4) % 4] if b >= 2 else 'Bb'
def stab(t, ch, v, d=0.22, top=None):
    tub, org, tb, tp = CH[ch]
    n(t, 'tuba_stac', tub[0], d, v * 0.9)
    chord(t, 'trombone_stac', tb, d, v * 0.75, -0.15)
    chord(t, 'trumpet_stac', tp if top is None else tp[:-1] + [top], d, v * 0.7, 0.15)

# ---------------------------------------------------------------- the groove, beat by beat
for b in range(2, 90):
    t, L, k = T(b), BL(b), (b - 2) % 4
    ch = bar_chord(b); tub, org, _, _ = CH[ch]
    sec = 'A' if b < 26 else 'B' if b < 50 else 'C' if b < 82 else 'D' if b < 86 else 'E'
    if sec == 'D': continue                                            # "будаа" to the end card: the hits below
    if sec in 'ACE':
        if k in (0, 2): n(t, 'bass_drum', None, None, 0.42 if k == 0 else 0.36)
        if sec == 'C' and k == 3 and (b // 4) % 2: n(t + L / 2, 'bass_drum', None, None, 0.22)
        if k in (1, 3):
            n(t, 'claps', 'group', None, 0.26, 0.05)
            if sec != 'A': n(t, 'snare', 'on', None, 0.16, -0.05)
        for h in range(2): n(t + h * L / 2, 'hihat', 'closed', None, 0.15 if h == 0 else 0.1, 0.3)
        if sec == 'C' and b >= 66:                                     # 16ths on the hi-hat as the dates come in
            for h in (1, 3): n(t + h * L / 4, 'hihat', 'closed', None, 0.07, 0.3)
        n(t, 'tuba_stac', tub[0] if k in (0, 1) else tub[1], L * 0.45, 0.4 if k in (0, 2) else 0.28)
        chord(t + L / 2, 'organ_soft', org, L * 0.28, 0.13, 0.1)       # the ballpark organ on the off-beats
    else:                                                              # B: the books, lighter
        if k == 0: n(t, 'bass_drum', None, None, 0.32)
        if k in (1, 3): n(t, 'tambourine', None, None, 0.13, 0.25)
        n(t + L / 2, 'hihat', 'closed', None, 0.08, 0.3)
        if k in (0, 2): n(t, 'tuba_stac', tub[0] if k == 0 else tub[1], L * 0.5, 0.3)
        arp = org + [org[1].replace('4', '5')]
        for h in range(2): n(t + h * L / 2, 'marimba', arp[(k * 2 + h) % 4], L * 0.6, 0.13, -0.2)
        if k == 0: chord(t, 'organ_soft', org, L * 3.8, 0.05, 0.1)
# the pickup: a 2-beat snare figure into bar 1
for i, v in enumerate([0.16, 0.2, 0.24, 0.3]): n(T(1) + i * BL(1) / 4, 'snare', 'on', None, v, -0.05)
# the build into "будаа" (beats 74-82): snare 8ths then 16ths, rising; toms on the last beat
for b in range(74, 82):
    sub = 2 if b < 78 else 4
    for i in range(sub):
        n(T(b) + i * BL(b) / sub, 'snare', 'on', None, 0.12 + 0.03 * (b - 74) + 0.01 * i, -0.05)
for i, (tm, v) in enumerate([('high', 0.3), ('high', 0.34), ('low', 0.4), ('low', 0.45)]): n(T(81) + i * BL(81) / 4, 'toms', tm, None, v, 0.1 - 0.07 * i)

# ---------------------------------------------------------------- the hits, from the board
PENTA = ['A#5', 'C6', 'D6', 'F6', 'G6', 'A#6', 'C7', 'D7']
LANDS = [e['land'] for e in EV if e['k'] == 'whip']
last = -1
for e in EV:
    t, k = e['t'], e['k']
    if k == 'type':
        if any(abs(t - l) < 0.05 for l in LANDS): continue            # the row numbers come in with the whip landing
        m = e['n']; span = e['t1'] - t
        for i in range(m):
            tt = t + (span * i / (m - 1) if m > 1 else 0)
            if tt - last < 0.055: continue
            last = tt; n(tt, 'glockenspiel', PENTA[i % 6 if m <= 6 else (i * 5 // m)], 0.25, 0.075 if e['p'] < 8 else 0.1, 0.25)
        if e['text'] == '-27': stab(t, 'F', 0.36, top='F5')            # "27"
    elif k == 'digit':
        if e['text'] == '26': stab(t, 'F', 0.32, top='D5'); continue
        hi = {'3': ('A#4', 'D6'), '+': ('D5', 'F6'), '1': ('F5', 'A#6')}[e['text']]
        chord(t, 'trumpet_stac', [hi[0]], 0.25, 0.34, 0.15); n(t, 'glockenspiel', hi[1], 0.8, 0.16, 0.25)
        if e['text'] != '+': n(t, 'bass_drum', None, None, 0.3)
    elif k == 'wipe':
        run = ['A#5', 'C6', 'D6', 'F6', 'G6', 'A#6']
        for i, p in enumerate(run): n(t + (e['t1'] - t) * i / 5, 'xylophone', p, 0.3, 0.12 + 0.015 * i, -0.2 + 0.08 * i)
    elif k == 'blink':
        for i in range(4): n(t + 0.125 + 0.25 * i, 'glockenspiel', 'D6' if i % 2 == 0 else 'F6', 0.3, 0.12, 0.25)
    elif k == 'slap':
        n(t, 'claps', 'group', None, 0.42); n(t, 'bass_drum', None, None, 0.42); chord(t, 'trombone_stac', ['A#2', 'F3'], 0.25, 0.32, -0.15)
    elif k == 'whip':
        land = e['land']; nb = 10
        for i in range(nb):                                            # a snare roll that rides the pan, rising
            n(land - 0.5 + 0.5 * i / nb, 'snare', 'on', None, 0.08 + 0.3 * (i / nb) ** 1.5, -0.1 + 0.2 * i / nb)
        n(land, 'crash', None, None, 0.4, 0.2); n(land, 'bass_drum', None, None, 0.5)
        lb = round([b for t_, b in ANCH if abs(t_ - land) < 0.01][0])
        stab(land, bar_chord(lb), 0.36)

# "будаа" (43.81): the whole band on B-flat
b0 = [e['t'] for e in EV if e['k'] == 'budaa'][0]
for inst, v in (('gran_cassa', 0.55), ('bass_drum', 0.55), ('crash', 0.48)): n(b0, inst, 'hit' if inst == 'gran_cassa' else None, None, v)
n(b0, 'clash', 'crash', None, 0.3, -0.2); n(b0, 'timpani', 'A#2', 1.2, 0.5)
stab(b0, 'Bb', 0.55, d=0.5); chord(b0, 'horn_stac', ['A#3', 'D4', 'F4'], 0.5, 0.36)
for i, p in enumerate(['D6', 'F6', 'A#6']): n(b0 + 0.04 * i, 'glockenspiel', p, 0.8, 0.18, 0.25)
# "болгоё" (44.55): F, and the snare and toms drive into the end card
b1 = [e['t'] for e in EV if e['k'] == 'bolgoyo'][0]
n(b1, 'bass_drum', None, None, 0.5); n(b1, 'crash', None, None, 0.36, -0.2); n(b1, 'claps', 'group', None, 0.36)
stab(b1, 'F', 0.48, d=0.4); chord(b1, 'horn_stac', ['A3', 'C4', 'F4'], 0.4, 0.3); n(b1, 'timpani', 'F2', 1.0, 0.42)
for b in (84, 85):                                                     # beats 84-85: drive
    for i in range(2 if b == 84 else 4):
        n(T(b) + i * BL(b) / (2 if b == 84 else 4), 'toms' if b == 85 else 'snare', ('high' if i < 2 else 'low') if b == 85 else 'on', None, 0.22 + 0.06 * i + (0.08 if b == 85 else 0), 0.1)
n(T(84), 'bass_drum', None, None, 0.36)
ex = [e['t'] for e in EV if e['k'] == 'expand'][0]
for i in range(12): n(ex + 0.045 * i, 'timpani', 'F2', 0.3, 0.1 + 0.025 * i)      # a timpani roll as the board grows
# the end card (45.97): B-flat, then one bar of the groove (above), a ding on the HML plate, and the button
e0 = [e['t'] for e in EV if e['k'] == 'end'][0]
for inst, v in (('gran_cassa', 0.5), ('crash', 0.45), ('bass_drum', 0.5)): n(e0, inst, 'hit' if inst == 'gran_cassa' else None, None, v)
stab(e0, 'Bb', 0.5, d=0.6); chord(e0, 'horn_stac', ['A#3', 'D4', 'F4'], 0.6, 0.32); n(e0, 'timpani', 'A#2', 1.5, 0.45)
pl = [e['t'] for e in EV if e['k'] == 'plate'][0]
n(pl, 'glockenspiel', 'A#6', 1.2, 0.2, 0.25); n(pl + 0.09, 'glockenspiel', 'D7', 1.2, 0.18, 0.25)
bt = [e['t'] for e in EV if e['k'] == 'button'][0]
n(bt, 'bass_drum', None, None, 0.5); n(bt, 'crash', None, None, 0.42); stab(bt, 'Bb', 0.5, d=0.5)
chord(bt, 'organ_soft', ['A#3', 'D4', 'F4', 'A#4'], 0.8, 0.14)
for i, p in enumerate(['F6', 'A#6', 'D7']): n(bt + 0.05 + 0.05 * i, 'glockenspiel', p, 1.0, 0.16, 0.25)

# ---------------------------------------------------------------- mix
L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.4, 0.14)[:L].astype(np.float64)
fi, fo = int(0.02 * SR), int(0.35 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

N = int(round(DUR * 44100))
voice = np.vstack([voice, np.zeros((max(0, N - len(voice)), 2))])[:N]  # the take ends at 45.4 s: silence under the end card
music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
VEND = 45.05                                                            # her last word ends at 45.01
env = np.sqrt(np.convolve(voice[:, 0] ** 2, np.ones(2205) / 2205, 'same')); speech = env > np.percentile(env[:int(VEND * 44100)], 60)
speech[int(VEND * 44100):] = False
under = music44[:int(VEND * 44100)]
music44 *= rms(voice[speech, 0]) / rms(under[:, 0]) * 10 ** (-21 / 20)       # one constant level, ~21 dB under her speech
lift = np.ones(N); a, b = int(VEND * 44100), int((VEND + 0.35) * 44100)
lift[a:b] = np.linspace(1, 10 ** (10 / 20), b - a); lift[b:] = 10 ** (10 / 20)   # +10 dB for the end card (no voice there)
music44 *= lift[:, None]
final = voice + music44
vp, peak = 20 * np.log10(np.abs(voice).max()), 20 * np.log10(np.abs(final).max())
assert peak < vp + 0.5, f'the sum peaks at {peak:.1f} dBFS at {np.unravel_index(np.abs(final).argmax(), final.shape)[0] / 44100:.3f} s, over her own {vp:.1f}: lower the music'
os.makedirs(OUT, exist_ok=True)
sf.write(os.path.join(OUT, 'music.wav'), music44.astype(np.float32), 44100, subtype='FLOAT')
sf.write(os.path.join(OUT, 'final.wav'), final.astype(np.float32), 44100, subtype='FLOAT')
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.1f} dBFS, as recorded) | sum peak {peak:+.1f} dBFS | '
      f'music {20 * np.log10(rms(music44[:a, 0]) / rms(voice[speech, 0])):.1f} dB under her speech, end card peak '
      f'{20 * np.log10(np.abs(music44[a:]).max()):+.1f} dBFS | instruments:', ', '.join(sorted({e["inst"] for e in ev})))
