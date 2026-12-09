"""The music for the gold-medal olympiad posters: one short, bright "award" cue per poster, original, on real CC0 samples only
(no synthesised sound, no noise whooshes), written to each poster's cues (edit/events_<o>.json, exported from src/medal.js).
Batu adds his own voice-over, so the music is light and kept low: no melody in the voice's range carries the piece (the tune is
on glockenspiel and marimba above it), and the whole cue sits at about -25 LUFS.

  0.0-0.5  a harp glissando up as the medal falls; it lands on a tubular bell, a timpani note and the tonic chord
  1.0      БҮРТГЭЛ ЭХЭЛЛЭЭ!: a soft horn chord, a timpani note, a glockenspiel "ta-da"; then a light pizzicato pulse (120 BPM)
  1.5-2.5  marimba notes on the olympiad line and the pill; a xylophone run on the extra line; a triangle on the glint
  steps    each podium step is a marimba run climbing the scale (IV, ii, V...); the final step lands on the tonic with a
           harp glissando, a tubular bell and a glockenspiel
  7.0 on   the HML plate: a harp arpeggio as the tree blooms, a soft drum on ЭЛСЭЛТ АВЧ БАЙНА, a marimba run on the times,
           glockenspiel notes on each phone number and @hml_english, a harp glissando on the sign-off; a cadence at 13.0 that rings out
Each poster is in its own key (Hippo D major, KGL F major, SilverZone E-flat major).
Writes audio/out/music_<o>.wav (48 kHz). Run: $LIB/.venv/bin/python audio/score.py [hippo kgl silverzone]"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf
from core.audio import sampler as S
from core.audio.sfx import SR

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
KEY = {'hippo': 62, 'kgl': 65, 'silverzone': 63}                       # D4, F4, Eb4
TARGET = -25.0                                                          # LUFS, integrated: room for Batu's voice-over
MAJ = [0, 2, 4, 5, 7, 9, 11]
CH = {'I': 0, 'ii': 1, 'iii': 2, 'IV': 3, 'V': 4, 'vi': 5}

def score(o):
    S.seed(7)
    E = json.load(open(os.path.join(ROOT, 'edit', f'events_{o}.json'))); DUR = E['dur']
    cue = {}
    for e in E['ev']: cue.setdefault(e['type'] + (str(e['i']) if 'i' in e else ''), e['t'])
    steps = sorted([e['t'] for e in E['ev'] if e['type'] in ('step', 'final')])
    k = KEY[o]
    def deg(d, octv=0): return k + 12 * octv + MAJ[d % 7] + 12 * (d // 7)
    def triad(ch, octv=0): r = CH[ch]; return [deg(r, octv), deg(r + 2, octv), deg(r + 4, octv)]
    def bass(ch):
        m = k - 24 + MAJ[CH[ch]]
        return m - 12 if m > 47 else m
    ev = []
    def n(t, inst, p, d, v, pan=0.0, **kw): ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan, **kw))

    # the chord at each moment
    pre = {1: ['IV'], 2: ['IV', 'V'], 3: ['IV', 'ii', 'V']}[len(steps) - 1] if len(steps) > 1 else []
    changes = [(0.0, 'I')] + [(t, c) for t, c in zip(steps[:-1], pre)]
    if len(steps) == 2: changes.append((steps[1] - 0.5, 'V'))
    changes += [(steps[-1], 'I'), (7.0, 'IV'), (8.0, 'I'), (9.0, 'vi'), (10.0, 'IV'), (11.0, 'ii'), (12.0, 'V'), (13.0, 'I')]
    changes.sort()
    chord_at = lambda t: [c for tt, c in changes if tt <= t + 1e-6][-1]

    # 0 · the fall: a harp glissando up, landing on the medal
    land = cue['land']
    g = [deg(d, -1) for d in range(0, 15)]
    for i, p in enumerate(g):
        u = i / (len(g) - 1); n(land - 0.48 + 0.46 * u ** 1.6, 'harp', p, 1.0, 0.16 + 0.12 * u, -0.3 + 0.5 * u)
    n(land, 'tubular_bells', deg(0), 4.0, 0.42, 0.1, release=2.5)
    n(land, 'timpani', bass('I'), 1.6, 0.42, 0.0)
    for i, p in enumerate(triad('I', 0) + [deg(0, 1)]): n(land + 0.02 * i, 'harp', p, 1.6, 0.26, -0.1 + 0.07 * i)
    n(land + 0.04, 'glockenspiel', deg(4, 1), 1.4, 0.24, 0.25)

    # 1 · the headline
    h = cue['head']
    for p in [deg(0, -1), deg(2, -1), deg(4, -1)]: n(h, 'horn_stac', p, 0.6, 0.34, -0.15)
    n(h, 'timpani', bass('I'), 1.2, 0.4, 0.0)
    n(h, 'glockenspiel', deg(4, 1), 0.8, 0.3, 0.25); n(h + 0.125, 'glockenspiel', deg(0, 2), 1.4, 0.32, 0.25)
    n(cue['sub'], 'marimba', deg(2, 1), 0.8, 0.26, 0.2)
    n(cue['pill'], 'marimba', deg(4, 1), 0.8, 0.28, 0.2); n(cue['pill'] + 0.02, 'glockenspiel', deg(2, 2), 1.0, 0.16, 0.3)
    if 'extra' in cue:
        for i, d in enumerate([0, 2, 4, 7]): n(cue['extra'] + 0.06 * i, 'xylophone', deg(d, 1), 0.4, 0.2, 0.2)
    n(cue['glint'] + 0.3, 'triangle', 'open', None, 0.14, 0.35)

    # the pulse: a light pizzicato bed on a 120 BPM grid from the headline to the end
    B = 0.5; t = h
    while t < DUR - 0.6:
        ch = chord_at(t); b = int(round((t - h) / B))
        if t < 13.0 or abs(t - 13.0) < 1e-6:
            if b % 2 == 0: n(t, 'contrabass_pizz', bass(ch), 0.45, 0.44 if b % 4 == 0 else 0.34, -0.05)
            for i, p in enumerate(triad(ch, 0)): n(t + 0.25 + 0.006 * i, 'violins_pizz', p, 0.2, 0.15 - 0.01 * i, 0.15)
        t += B

    # the podium steps: a marimba run climbing to each, the final on the tonic
    for i, ts in enumerate(steps):
        last = i == len(steps) - 1
        top = 7 if last else 2 + i
        for j, d in enumerate([top - 2, top - 1, top]):
            n(ts - 0.12 + 0.06 * j, 'marimba', deg(d, 1 if not last else 1), 0.6, 0.22 + 0.04 * j, 0.15)
        n(ts, 'contrabass_pizz', bass(chord_at(ts)), 0.6, 0.5, 0.0)
        if last:
            n(ts, 'timpani', bass('I'), 1.6, 0.46, 0.0)
            n(ts, 'tubular_bells', deg(0), 3.0, 0.32, 0.1, release=2.0)
            n(ts + 0.02, 'glockenspiel', deg(0, 2), 1.4, 0.28, 0.25); n(ts + 0.2, 'glockenspiel', deg(4, 2) if deg(4, 2) <= 108 else deg(4, 1), 1.4, 0.22, 0.3)
            for j, d in enumerate(range(7, 15)): n(ts + 0.18 + 0.035 * j, 'harp', deg(d, 0), 1.2, 0.14 + 0.012 * j, -0.2 + 0.05 * j)

    # 2 · HML
    hm = cue['hml']
    for j, p in enumerate(triad('IV', 0) + [deg(3, 1), deg(5, 1)]): n(hm - 0.1 + 0.07 * j, 'harp', p, 1.6, 0.22, -0.2 + 0.08 * j)
    for p in [deg(0, -1), deg(3, -1), deg(5, -1)]: n(hm, 'horn', p, 1.9, 0.16, -0.1, attack=0.25)
    c = cue['call']
    n(c, 'bass_drum', None, None, 0.36, 0.0); n(c, 'contrabass_pizz', bass(chord_at(c)), 0.6, 0.55, 0.0)
    for p in [deg(0, -1), deg(2, -1), deg(4, -1)]: n(c, 'horn_stac', p, 0.5, 0.28, -0.15)
    for j, d in enumerate([0, 1, 2, 4, 7]): n(cue['times'] - 0.05 + 0.05 * j, 'marimba', deg(d, 1), 0.5, 0.2 + 0.015 * j, 0.2)
    n(cue['ph1'], 'glockenspiel', deg(2, 1), 1.0, 0.24, 0.25)
    n(cue['ph2'], 'glockenspiel', deg(4, 1), 1.0, 0.24, 0.25)
    n(cue['ig'], 'glockenspiel', deg(0, 2), 1.2, 0.22, 0.25)
    for j, d in enumerate(range(4, 14)): n(cue['sign'] - 0.25 + 0.03 * j, 'harp', deg(d, 0), 1.0, 0.12 + 0.01 * j, -0.2 + 0.04 * j)
    n(cue['glint2'] + 0.3, 'triangle', 'open', None, 0.12, 0.35)
    for p in [deg(3, -1), deg(5, -1), deg(7, -1)]: n(10.0, 'horn', p, 1.9, 0.14, -0.1, attack=0.3)
    for p in [deg(4, -1), deg(6, -1), deg(8, -1)]: n(12.0, 'horn', p, 0.95, 0.15, -0.1, attack=0.2)
    # the cadence at 13.0: the tonic, ringing out
    e = 13.0
    n(e, 'contrabass_pizz', bass('I'), 1.5, 0.5, 0.0); n(e, 'timpani', bass('I'), 1.8, 0.34, 0.0)
    for j, p in enumerate([deg(0, -1), deg(4, -1), deg(0, 0), deg(2, 0), deg(4, 0), deg(0, 1)]): n(e + 0.03 * j, 'harp', p, 2.0, 0.24, -0.15 + 0.06 * j)
    for p in [deg(0, -1), deg(2, -1), deg(4, -1)]: n(e, 'horn', p, 1.8, 0.14, -0.1, attack=0.2, release=0.8)
    for j, d in enumerate([2, 4, 7]): n(e + 0.35 + 0.12 * j, 'glockenspiel', deg(d, 1), 1.4, 0.2, 0.25)

    L = int(round(DUR * SR))
    music = S.render(ev, dur=DUR + 2, master=False)
    music = S.room(music, 0.4, 0.18)[:L].astype(np.float64)
    fo = int(0.5 * SR); music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
    return music, sorted({x['inst'] for x in ev})

def lufs(x):
    p = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       input=x.astype(np.float32).tobytes(), capture_output=True)
    txt = p.stderr.decode().split('Summary:')[-1]
    I = float(txt.split('I:')[1].split('LUFS')[0]); tp = float(txt.split('Peak:')[1].split('dBFS')[0])
    return I, tp

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for o in (sys.argv[1:] or list(KEY)):
        m, insts = score(o)
        I, _ = lufs(m)
        m *= 10 ** ((TARGET - I) / 20)                                 # one linear gain to the target; no compression, no limiter
        I2, tp = lufs(m)
        assert tp < -3, f'{o}: true peak {tp:.1f} dBTP'
        sf.write(os.path.join(OUT, f'music_{o}.wav'), m.astype(np.float32), SR, subtype='FLOAT')
        print(f'{o}: {I2:.1f} LUFS, true peak {tp:.1f} dBTP | {", ".join(insts)}')
