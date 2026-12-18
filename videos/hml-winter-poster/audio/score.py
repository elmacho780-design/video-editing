"""The music for the winter-break poster (look A, "Classroom window"): a small winter waltz, original, on real CC0 samples only
(no synthesised sound, no noise whooshes), written to the poster's cues (edit/events.json, exported from src/window.js).
G major, 3/4 at 120 BPM: a beat is 0.5 s, a bar 1.5 s, so every cue in the picture sits on a beat or half-beat.

  bar 1   0.0-1.5   a harp glissando as the paper chain is hung; sleigh bells; a soft vibraphone note per little snowflake;
                    the title letters are a glockenspiel run up the scale (line 1), then marimba up the G chord (line 2)
  bar 2   1.5       ЗАРЛАГДЛАА! lands: timpani, a soft bass drum, the full chord (harp, pizzicato strings, tubular bell,
                    glockenspiel); the waltz starts (bass on 1, pizzicato chords on 2 and 3, light sleigh bells)
  bar 3   3.0-4.5   one day a beat: each snowflake unfolds on a harp arpeggio, each day lands on a glockenspiel note (C E G)
  bar 4   4.5-6.0   the time tags: vibraphone and marimba, a woodblock tick as each tag is taped
  bars 5-6          the HML badge and the tree bloom (harp glissando, hand chimes); the name, Бүртгүүлэх, each phone number and
                    @hml_english are a glockenspiel tune climbing the chord (G B D, then E G B)
  bars 7-9          the title's wave (a vibraphone ripple), far-off fireworks (a soft distant drum, glockenspiel glitter),
                    the phones' pulse, the day flakes twinkling down the D chord (A F# D) with a triangle
  bar 10  13.5      home on G: tubular bell, harp, vibraphone and glockenspiel, ringing out to 15 s
Chords per bar: I I IV V | I vi IV ii V | I.
Writes audio/out/music.wav (normal level, -16 LUFS, peaks limited to -1.5 dBFS) and audio/out/music_vo.wav (-25 LUFS, one plain
gain, for mixing under a voice-over). Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf
from core.audio import sampler as S
from core.audio.sfx import SR, limit

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
K = 67                                     # G4
MAJ = [0, 2, 4, 5, 7, 9, 11]
CH = {'I': 0, 'ii': 1, 'iii': 2, 'IV': 3, 'V': 4, 'vi': 5}
BAR = 1.5
PROG = ['I', 'I', 'IV', 'V', 'I', 'vi', 'IV', 'ii', 'V', 'I']        # one chord per bar

def deg(d, octv=0): return K + 12 * octv + MAJ[d % 7] + 12 * (d // 7)
def triad(ch, octv=0): r = CH[ch]; return [deg(r, octv), deg(r + 2, octv), deg(r + 4, octv)]
def bass(ch):                              # root in the G2-F#3 octave
    m = K - 24 + MAJ[CH[ch]]
    return m if m < 55 + 12 else m - 12

def score():
    S.seed(11)
    E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']
    by = {}
    for e in E['ev']: by.setdefault(e['type'], []).append(e)
    ev = []
    def n(t, inst, p, d, v, pan=0.0, **kw): ev.append(dict(t=round(t, 4), inst=inst, pitch=p, dur=d, vel=v, pan=pan, **kw))
    chord = lambda t: PROG[min(int(t / BAR + 1e-6), len(PROG) - 1)]

    # ---- bar 1: the window is dressed
    for i, d in enumerate([0, 1, 2, 4, 5, 7, 8, 9, 11, 12, 14]):          # the chain: a harp glissando up, left to right
        u = i / 10; n(0.02 + 0.5 * u, 'harp', deg(d, -1), 1.2, 0.13 + 0.07 * u, -0.6 + 1.2 * u)
    n(0.0, 'sleighbells', None, 1.4, 0.16, 0.2)
    for i, e in enumerate(by['flake']):                                    # each little snowflake opens: a soft vibraphone note
        n(e['t'] + 0.1, 'vibraphone', [deg(4, 0), deg(7, 0), deg(2, 0), deg(9, 0), deg(4, 1), deg(0, 1), deg(5, 1)][i], 0.9, 0.12, [-.5, .5, -.6, .6, -.4, .4, 0][i])
    n(by['kicker'][0]['t'] + 0.08, 'harp', deg(4, 0), 1.0, 0.18, -0.1)
    line1 = [e for e in by['letter'] if e['line'] == 1]; line2 = [e for e in by['letter'] if e['line'] == 2]
    for i, e in enumerate(line1):                                         # ЭРЧИМЖҮҮЛСЭН: a glockenspiel run up from G5
        n(e['t'] + 0.06, 'glockenspiel', deg(7 + i, 0), 0.6, 0.12 + 0.008 * i, 0.15)
    for i, e in enumerate(line2):                                         # СУРГАЛТ: marimba up the G chord
        n(e['t'] + 0.06, 'marimba', [deg(0, 0), deg(2, 0), deg(4, 0), deg(0, 1), deg(2, 1), deg(4, 1), deg(0, 2)][i], 0.5, 0.2 + 0.015 * i, -0.1)

    # ---- bar 2: the stamp lands; the waltz starts
    s = by['stamp'][0]['t']
    n(s, 'timpani', bass('I'), 1.6, 0.4, 0.0)
    n(s, 'bass_drum', None, 1.2, 0.22, 0.0)
    n(s, 'contrabass_pizz', bass('I') - 12, 1.0, 0.5, 0.0)
    for j, p in enumerate([deg(0, -1), deg(4, -1), deg(0, 0), deg(2, 0), deg(4, 0), deg(0, 1)]): n(s + 0.015 * j, 'harp', p, 1.6, 0.26, -0.2 + 0.08 * j)
    for p in triad('I', 0): n(s, 'violins_pizz', p, 0.6, 0.4, 0.2)
    n(s, 'tubular_bells', deg(0, 0), 3.0, 0.3, 0.1, release=2.0)
    n(s + 0.02, 'glockenspiel', deg(4, 1), 1.2, 0.22, 0.3)
    n(s + 0.05, 'sus_cymbal', 'hit', 1.5, 0.1, 0.0)

    # the waltz accompaniment, bar 2 (from beat 2) to bar 9: bass on 1, pizzicato chord on 2 and 3, sleigh bells on 2 and 3
    for b in range(1, 9):
        t0, ch = b * BAR, PROG[b]
        if b > 1:
            n(t0, 'contrabass_pizz', bass(ch) - 12, 1.0, 0.42, 0.0)
            n(t0, 'cellos_pizz', bass(ch), 0.8, 0.3, -0.15)
        tri = triad(ch, 0)
        for k in (1, 2):
            for p in tri: n(t0 + 0.5 * k, 'violins_pizz', p, 0.4, 0.22 if k == 1 else 0.19, 0.25)
            n(t0 + 0.5 * k, 'sleighbells', None, 0.35, 0.07, 0.35)
        if b >= 2:                                                      # a soft vibraphone chord under each bar from bar 3
            for p in triad(ch, -1 if CH[ch] >= 3 else 0): n(t0, 'vibraphone', p, 1.4, 0.08, -0.3)

    # ---- bar 3: the days (IV, C major)
    for i, e in enumerate(by['day']):
        t = e['t']                                                     # the flake unfolds: C major, one inversion higher each day
        for j, d in enumerate([[3, 5, 7, 10, 12], [5, 7, 10, 12, 14], [7, 10, 12, 14, 17]][i]):
            n(t + 0.03 + 0.07 * j, 'harp', deg(d, -1), 0.9, 0.14 + 0.02 * j, -0.4 + 0.4 * i)
    for i, e in enumerate(by['disc']):
        n(e['t'], 'glockenspiel', [deg(3, 1), deg(5, 1), deg(7, 1)][i], 1.1, 0.26, -0.3 + 0.3 * i)

    # ---- bar 4: the time tags (V, D major)
    for i, e in enumerate(by['time']):
        t = e['t']
        for j, p in enumerate([deg(4, 0), deg(6, 0), deg(8, 0)] if i == 0 else [deg(6, 0), deg(8, 0), deg(11, 0)]): n(t + 0.03 * j, 'marimba', p, 0.6, 0.2, -0.3 + 0.6 * i)
        n(t + 0.2, 'woodblock', 'a', None, 0.12, -0.3 + 0.6 * i)               # the tape
        n(t, 'vibraphone', deg(8 + 2 * i, 0), 1.2, 0.18, 0.1)

    # ---- bars 5-6: HML
    b = by['badge'][0]['t']; tr = by['tree'][0]['t']
    n(b, 'harp', deg(0, -1), 1.5, 0.25, -0.2)
    for j, d in enumerate(range(0, 15)):                                  # the tree blooms: harp glissando up
        n(tr + 0.02 + 0.035 * j, 'harp', deg(d, 0), 1.0, 0.1 + 0.008 * j, -0.3 + 0.04 * j)
    n(tr + 0.55, 'hand_chimes', deg(0, 1), 2.0, 0.22, 0.2)
    tune = [(by['name'][0]['t'], deg(0, 1)), (by['call'][0]['t'], deg(2, 1)), (by['phone'][0]['t'], deg(5, 1)), (by['phone'][1]['t'], deg(7, 1)), (by['ig'][0]['t'], deg(9, 1))]
    # name G, call B (the I chord), the phones E then G, the Instagram B (the vi chord); the vibraphone an octave below
    for t, p in tune:
        n(t, 'glockenspiel', p, 1.2, 0.24, 0.25)
        n(t, 'vibraphone', p - 12, 1.0, 0.16, -0.1)
    n(by['badge'][0]['t'], 'triangle', 'open', None, 0.1, 0.4)

    # ---- bars 7-9: the hold
    w = by['wave'][0]['t']
    rip = [3, 5, 7, 9, 10, 12, 10, 9, 7, 5]                                # the title's wave: a vibraphone ripple, one note a letter
    for j in range(19):
        n(w + 0.035 * j + 0.05, 'vibraphone', deg(rip[j % len(rip)], 0), 0.6, 0.09 + 0.004 * j, -0.5 + 0.05 * j)
    for i, e in enumerate(by['burst']):                                   # far-off fireworks: a soft distant drum, then glitter
        t = e['t']; ch = chord(t + 0.01); tri = triad(ch, 1) + triad(ch, 2)[:2]
        n(t, 'timpani', bass(ch), 1.0, 0.13, [-.4, .4, 0, -.5, .5, -.2][i % 6])
        for j in range(5):
            n(t + 0.45 + 0.13 * j + 0.03 * (j % 2), 'glockenspiel', tri[(j * 2 + i) % len(tri)], 0.5, 0.08 - 0.008 * j, [-.4, .4, 0, -.5, .5, -.2][i % 6])
    p = by['pulse'][0]['t']
    n(p, 'glockenspiel', deg(8, 1), 1.2, 0.22, 0.25)                      # the phones pulse: ii chord, A
    for j, q in enumerate(triad('ii', 0)): n(p + 0.02 * j, 'harp', q, 1.2, 0.18, -0.2)
    for i, e in enumerate(by['twinkle']):                                 # the day flakes twinkle down the D chord: A F# D
        n(e['t'], 'glockenspiel', [deg(8, 1), deg(6, 1), deg(4, 1)][i], 1.2, 0.24, -0.3 + 0.3 * i)
        n(e['t'], 'triangle', 'open', None, 0.07, 0.35)

    # ---- bar 10: home
    e = by['end'][0]['t']
    n(e, 'contrabass_pizz', bass('I') - 12, 1.5, 0.5, 0.0); n(e, 'cellos_pizz', bass('I'), 1.5, 0.32, -0.15)
    n(e, 'timpani', bass('I'), 1.8, 0.28, 0.0)
    for j, q in enumerate([deg(0, -1), deg(4, -1), deg(0, 0), deg(2, 0), deg(4, 0), deg(0, 1), deg(2, 1), deg(4, 1)]): n(e + 0.03 * j, 'harp', q, 2.0, 0.22, -0.3 + 0.08 * j)
    n(e, 'tubular_bells', deg(0, 0), 3.0, 0.26, 0.1, release=1.5)
    for q in triad('I', -1): n(e, 'vibraphone', q, 1.5, 0.14, -0.2)
    for j, d in enumerate([2, 4, 7]): n(e + 0.35 + 0.17 * j, 'glockenspiel', deg(d, 1), 1.4, 0.2, 0.25)
    n(e + 0.02, 'sleighbells', None, 1.2, 0.1, 0.3)

    L = int(round(DUR * SR))
    music = S.render(ev, dur=DUR + 2, master=False)
    music = S.room(music, 0.45, 0.2)[:L].astype(np.float64)
    fo = int(0.6 * SR); music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
    fi = int(0.004 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]
    return music, sorted({x['inst'] for x in ev})

def lufs(x):
    p = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       input=x.astype(np.float32).tobytes(), capture_output=True)
    txt = p.stderr.decode().split('Summary:')[-1]
    return float(txt.split('I:')[1].split('LUFS')[0]), float(txt.split('Peak:')[1].split('dBFS')[0])

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    m, insts = score()
    I, _ = lufs(m)
    # the version for a voice-over: one linear gain to -25 LUFS, nothing else
    vo = m * 10 ** ((-25.0 - I) / 20)
    I2, tp2 = lufs(vo); assert tp2 < -3, f'voice-over version: true peak {tp2:.1f} dBTP'
    sf.write(os.path.join(OUT, 'music_vo.wav'), vo.astype(np.float32), SR, subtype='FLOAT')
    # the normal version: one linear gain to -16 LUFS and a look-ahead limiter on the few bell peaks above -1.5 dBFS
    g = m * 10 ** ((-16.0 - I) / 20); ceil = 10 ** (-1.5 / 20)
    nm = np.stack([limit(g[:, 0], ceil), limit(g[:, 1], ceil)], 1)
    red = 20 * np.log10(np.maximum(np.abs(nm).max(1), 1e-9) / np.maximum(np.abs(g).max(1), 1e-9))
    I3, tp3 = lufs(nm)
    sf.write(os.path.join(OUT, 'music.wav'), nm.astype(np.float32), SR, subtype='FLOAT')
    print(f'normal: {I3:.1f} LUFS, true peak {tp3:.1f} dBTP, limiter touched {100 * (red < -0.1).mean():.2f}% (max {red.min():.1f} dB)')
    print(f'voice-over: {I2:.1f} LUFS, true peak {tp2:.1f} dBTP')
    print('instruments:', ', '.join(insts))
