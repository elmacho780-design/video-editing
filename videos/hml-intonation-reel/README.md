# Intonation Reel ("You should have told me earlier")

One 23 s selfie take: the teacher says the same sentence five times, stressing a different word each time (YOU / SHOULD / TOLD / ME / EARLIER), then says in Mongolian that where you put the stress changes the meaning. Batu's brief: show the sentences with the stressed words highlighted, and under each one, in Mongolian, how the meaning changes.

**Final:** `renders/hml-intonation-reel.mp4` (1080×1920, 30 fps, 23.0 s, H.264 CRF 12, BT.709, AAC 320k, -14.3 LUFS as recorded).

## Look A "Pitch line" (chosen from 3, `stills/board_0.jpg`)

One navy card above her head, up from the first frame, under an orange "1 ӨГҮҮЛБЭР · 5 УТГА" pill. For each saying:
- the words light up as she says them, and an amber pitch line is drawn along under her voice, a dot on each word;
- on the stress the line jumps up over that word, which grows, turns amber and capitalises, and a ring bursts off its dot;
- the Mongolian meaning comes in under a thin rule, its key word in amber. It stays until the next saying is under way, so each one is on screen for 2.2 s or more. While the slot is empty, three amber dots wait for the next one.

Then, as she starts her Mongolian line, the card becomes a recap of all five, each with the key word of its meaning on an orange pill. Her line runs as two one-line captions on her chest (below her chin, above the Reels UI), and each half's key word lights as she says it. The pill flips to the HML tree and `@hml_english` at 21.8 s.

| Saying | Starts | Stress lands | Meaning (flagged for Batu to check) |
|---|---|---|---|
| **YOU** should have told me earlier | 0.00 | 0.15 (pitch up to 333 Hz) | Өөр хүн биш, **ЧИ** л хэлэх ёстой байсан |
| You **SHOULD** have told me earlier | 3.75 | 4.25 (to 400 Hz) | Хэлэх **ЁСТОЙ** байсан, гэтэл хэлээгүй |
| You should have **TOLD** me earlier | 6.95 | 7.70 | Нуух биш, **ХЭЛЭХ** ёстой байсан |
| You should have told **ME** earlier | 10.25 | 11.75 (to 254 Hz) | Өөр хүнд биш, **НАДАД** хэлэх ёстой байсан |
| You should have told me **EARLIER** | 13.75 | 15.70 | Одоо биш, **ЭРТ** хэлэх ёстой байсан |

Her line (17.2-22.65 s), captioned as she says it: "Юм ярьж байхад **өргөлтөө** хаана өгч байгаагаас / шалтгаалаад утга нь **өөр өөр** байж болдог шүү". Batu's message had "uguj"; she says "өгч".

The timings are in `src/edit.js` (`T`). The stresses come from the take's pitch rise and loudness, the word onsets from the loudness envelope and Whisper (`edit/words.json`, `tools/align.py`).

## Music

An original score (`audio/score.py`) on CC0 samples, F major at 100 BPM, kept at one constant level about 21 dB under her speech:
- a light pizzicato pulse and soft piano chords (F, D minor, B-flat, C, G minor to C; it resolves to F as the recap comes in);
- the music reads along with the pitch line: a soft marimba note on each word, and on the stress a harp run up to a glockenspiel and vibraphone note that climbs from one saying to the next;
- the recap has a harp glissando, a tubular bell and a rising glockenspiel per row, plus vibraphone notes on her key words and a harp arpeggio on `@hml_english`.

Her voice is the take's own track, untouched: no resampling, gain, EQ, compression or limiter.

## Checks (`tools/fidelity.py`)

- **Footage:** PSNR against the take (same Lanczos upscale) is 48.9 dB mean and 47.4 dB minimum on the untouched pixels.
- **Frames and sound:** all 690 frames are in place, none frozen; the audio is in sync (0 ms).

## Rebuild

The take is not in git. Put it at `src/take.mp4`, then from this folder:

```sh
node tools/overlay.mjs "$PWD" --q 'view=edit'                       # the graphics layer, lossless with alpha (out/overlay.mkv)
cd $LIB && node core/render/events.mjs "<this folder>" --q 'view=edit' --size 1080x1920 --out "<this folder>/edit/events.json"; cd -
$LIB/.venv/bin/python audio/score.py                                # audio/out/music.wav, audio/out/final.wav
sh tools/composite.sh                                               # renders/hml-intonation-reel.mp4, in one encode
$LIB/.venv/bin/python tools/fidelity.py                             # the checks above
```

For check stills over the footage, extract frames into `frames/all/f_<frame>.jpg` and render with `--q 'view=edit&bg=1'`. Look board: `?view=frames&look=a|b|c` (stills in `stills/src/`), then `?view=board` at 1980×3900.
