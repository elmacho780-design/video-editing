"""The music and the final audio for the December-enrolment Reel ("the tap"), Look A "Fix-it kit": a light "workshop" tune of plucked
strings and woodblock, original, on real CC0 samples only (no synthesised sound, no noise whooshes), written to the picture.

  0.00-6.65  the hook (the tap question): a sneaky pizzicato walk in D minor with a woodblock tick-tock, Dm · Bb · Gm · A7, left
             hanging on the question
  6.65       "мэдэхгүй": the stamp lands (a concert bass drum and a low pizzicato thud), the tune stops dead, and a bassoon sighs down
             three notes
  7.45       "харин": a xylophone run up as the hazard tape sweeps in, and the tune turns bright, in F major, with ukulele
  9.09-13.23 a marimba note as each work tag drops in, a glockenspiel ding on each tick
 15.80       the HML card: a glockenspiel arpeggio; 19.20 the flip to the work order: a harp run; 21.80 "эхэллээ": the second stamp,
             a softer drum and a full strum
 24.80-25.14 a marimba note for each phone number; 27.10 "За, амжилт хүсье": it resolves to F and rings out with the picture
The bed keeps a steady 104 BPM (the chords change on the beat nearest each cue); the cue hits land on the exact frames. It sits at
one constant level about 21 dB under her speech (no ducking, nothing pumps).

Her voice: the take's own audio track, decoded and left exactly as it is (no resampling, no gain, no EQ, no compression, no limiter;
it already peaks a little over full scale, as recorded). Only the music is resampled, from the sampler's 48 kHz to the take's 44.1 kHz.
Writes audio/out/music.wav and audio/out/final.wav. Run: $LIB/.venv/bin/python audio/score.py"""
import os, sys, json, subprocess
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR

S.seed(23)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out')
E = json.load(open(os.path.join(ROOT, 'edit', 'events.json'))); DUR = E['dur']
CUE = {}
for e in E['ev']: CUE.setdefault(e['type'], e['t'])
ev = []
def n(t, inst, p, d, v, pan=0.0): ev.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan))
def strum(t, inst, ps, d, v, pan=0.0, gap=0.018):
    for i, p in enumerate(ps): n(t + gap * i, inst, p, d, v * (1 - 0.05 * i), pan)

B = 60 / 104                                                           # one beat
CH = {'Dm': ('D2', 'A1', ['D4', 'F4', 'A4']), 'Bb': ('Bb1', 'F2', ['D4', 'F4', 'Bb4']), 'Gm': ('G1', 'D2', ['D4', 'G4', 'Bb4']),
      'A7': ('A1', 'E2', ['C#4', 'E4', 'G4']), 'F': ('F1', 'C2', ['C4', 'F4', 'A4']), 'Am': ('A1', 'E2', ['C4', 'E4', 'A4']),
      'C': ('C2', 'G1', ['C4', 'E4', 'G4']), 'Gm7': ('G1', 'D2', ['D4', 'F4', 'Bb4']), 'Csus': ('C2', 'G1', ['C4', 'F4', 'G4'])}

def bed(t0, t1, changes, bright):
    """a steady pizzicato bed from t0 to t1 on a 104 BPM grid; `changes` = [(cue time, chord)], each snapped to the nearest beat"""
    nb = int(np.floor((t1 - t0) / B + 1e-6))
    snap = sorted((max(0, int(round((c - t0) / B))), ch) for c, ch in changes)
    for k in range(nb):
        t = t0 + k * B
        ch = [c for kk, c in snap if kk <= k][-1]; root, fifth, tri = CH[ch]
        left = t1 - t                                                  # nothing rings past t1
        n(t, 'contrabass_pizz', root if k % 2 == 0 else fifth, min(B * 0.9, left), 0.5 if k % 2 == 0 else 0.4, -0.1)
        if t + B / 2 < t1: strum(t + B / 2, 'violins_pizz', tri, min(B * 0.4, left - B / 2), 0.22, 0.15, gap=0.006)
        if bright:
            if k % 2 == 1: n(t, 'woodblock', 'a', None, 0.16, 0.3)
            if k % 2 == 0: strum(t, 'ukulele', tri, min(B * 1.8, left), 0.26, -0.2)
        else:
            n(t, 'woodblock', 'a' if k % 2 == 0 else 'b', None, 0.15, 0.3)   # tick-tock
            if k % 4 == 0: n(t, 'bassoon_stac', root.replace('1', '2'), min(B * 0.5, left), 0.22, -0.05)

# the hook: Dm · Bb · Gm · A7, stopping dead on the stamp
bed(0.0, CUE['stamp1'], [(0.0, 'Dm'), (CUE['word'] + 0.2, 'Bb'), (3.66, 'Gm'), (5.06, 'A7')], bright=False)
s1 = CUE['stamp1']
n(s1, 'bass_drum', None, None, 0.55, 0.0); n(s1, 'contrabass_pizz', 'D2', 0.8, 0.7, 0.0); n(s1, 'cellos_pizz', 'D2', 0.8, 0.5, -0.1)
for i, p in enumerate(['A2', 'G#2', 'G2']): n(s1 + 0.22 + 0.17 * i, 'bassoon_stac', p, 0.15, 0.3, -0.1)
n(s1 + 0.22 + 0.51, 'bassoon', 'F#2', 0.22, 0.26, -0.1)
# the turn: a xylophone run up with the tape, then the bright bed in F
tn = CUE['turn']
for i, p in enumerate(['F5', 'G5', 'A5', 'C6', 'F6']): n(tn + 0.045 * i, 'xylophone', p, 0.5, 0.28 - 0.02 * i, 0.2)
bed(tn, CUE['end'], [(tn, 'F'), (CUE['tag1'], 'Am'), (CUE['tick1'], 'Bb'), (CUE['tag2'], 'C'), (CUE['tick2'], 'Dm'), (14.78, 'Bb'),
                     (CUE['hml'], 'F'), (17.06, 'Am'), (18.34, 'Bb'), (CUE['order'], 'C'), (CUE['stamp2'], 'F'), (22.46, 'Dm'),
                     (23.82, 'Bb'), (CUE['ph1'], 'Gm7'), (25.72, 'Csus')], bright=True)
# the cue hits
n(CUE['tag1'], 'marimba', 'C5', 0.8, 0.3, 0.2); n(CUE['tag2'], 'marimba', 'E5', 0.8, 0.3, 0.2)
n(CUE['tick1'], 'glockenspiel', 'A5', 1.0, 0.24, 0.25); n(CUE['tick2'], 'glockenspiel', 'C6', 1.0, 0.24, 0.25)
for i, p in enumerate(['F5', 'A5', 'C6', 'F6']): n(CUE['hml'] + 0.06 * i, 'glockenspiel', p, 1.2, 0.22, 0.2)
for i, p in enumerate(['C4', 'E4', 'G4', 'C5', 'E5', 'G5']): n(CUE['order'] + 0.04 * i, 'harp', p, 1.0, 0.3, -0.15 + 0.06 * i)
s2 = CUE['stamp2']
n(s2, 'bass_drum', None, None, 0.4, 0.0); strum(s2, 'ukulele', ['C4', 'F4', 'A4', 'C5'], 1.2, 0.34, -0.2)
for i, p in enumerate(['F5', 'C6']): n(s2 + 0.08 * i, 'glockenspiel', p, 1.0, 0.2, 0.25)
n(CUE['ph1'], 'marimba', 'C5', 0.8, 0.3, 0.2); n(CUE['ph2'], 'marimba', 'F5', 0.8, 0.3, 0.2)
# the end: "За, амжилт хүсье" resolves to F and rings out
te = CUE['end']
n(te, 'contrabass_pizz', 'F1', 1.2, 0.5, 0.0); strum(te, 'ukulele', ['C4', 'F4', 'A4', 'C5'], 1.4, 0.32, -0.2)
strum(te, 'violins_pizz', ['C4', 'F4', 'A4'], 0.8, 0.2, 0.15, gap=0.01)
for i, p in enumerate(['A5', 'C6', 'F6']): n(te + 0.5 + 0.07 * i, 'glockenspiel', p, 1.0, 0.2, 0.25)

L = int(round(DUR * SR))
music = S.render(ev, dur=DUR + 2, master=False)
music = S.room(music, 0.35, 0.16)[:L].astype(np.float64)
fi, fo = int(0.12 * SR), int(0.5 * SR)
music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[L - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
music44 = soxr.resample(music, SR, 44100, quality='VHQ')               # only the music is resampled

# her voice: the take's own track, decoded and left exactly as it is
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(ROOT, 'src', 'take.mov'), '-map', '0:a', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
N = len(voice); music44 = np.vstack([music44, np.zeros((max(0, N - len(music44)), 2))])[:N]
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
env = np.sqrt(np.convolve(voice[:, 0] ** 2, np.ones(2205) / 2205, 'same')); speech = env > np.percentile(env, 60)
music44 *= rms(voice[speech, 0]) / rms(music44[:, 0]) * 10 ** (-21 / 20)      # one constant level, ~21 dB under her speech
final = voice + music44
vp, peak = 20 * np.log10(np.abs(voice).max()), 20 * np.log10(np.abs(final).max())
assert peak < vp + 0.5, f'the sum peaks at {peak:.1f} dBFS, over her own {vp:.1f}: lower the music'
os.makedirs(OUT, exist_ok=True)
sf.write(os.path.join(OUT, 'music.wav'), music44.astype(np.float32), 44100, subtype='FLOAT')
sf.write(os.path.join(OUT, 'final.wav'), final.astype(np.float32), 44100, subtype='FLOAT')
print(f'final {N / 44100:.2f} s at 44.1 kHz | voice untouched (peak {vp:+.1f} dBFS, as recorded) | sum peak {peak:+.1f} dBFS | '
      f'music {20 * np.log10(rms(music44[:, 0]) / rms(voice[speech, 0])):.1f} dB under her speech | instruments:', ', '.join(sorted({e["inst"] for e in ev})))
