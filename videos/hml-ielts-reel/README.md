# HML "Beginner vs IELTS" Reel

**Final:** `renders/hml-ielts-reel.mp4` (about 66 MB; not in git, rebuild it as shown below).

- 9:16 1080x1920, 23.9 s: the whole take (21.3 s, nothing cut out) plus a 2.6 s end card, 30 fps
- H.264 CRF 12, BT.709
- AAC 320k at 44.1 kHz

The take: one selfie take in the office at night. She says seven pairs, a beginner word and then its IELTS word: good / excellent, bad / awful, interesting / fascinating, beautiful / stunning, small / tiny, big / massive, smart / brilliant. Then she asks "Angry болон annoying дээр юу гэж хэлэх вэ?" and asks viewers to answer in the comments.

## What was decided

- **Look A, "Glow-up"**, chosen from three looks (A glow-up, B rare cards, C word tree; `stills/board_0.jpg`):
  - The beginner word is in pencil (Caveat) on a scrap of lined notebook paper, struck out in orange.
  - The IELTS word is in gold foil (DM Serif Display) on a navy card with a gold edge, with its Mongolian meaning under it.
- **The take was filmed mirrored** (the front camera), like the Hippo take from the same phone. It is flipped back in the one encode, an exact swap of pixels.
  - This puts her on the right and leaves the left half (the windows) for the list.
  - No writing in the shot proves the flip. The hand with the watch and the microphone suggests it.
- **Layout** (1080x1920):
  - The title, "beginner vs IELTS", is at y 236-326 from the first frame.
  - The pair she is saying now is at y 340-690.
  - The list builds at x 44-520, y 730-1500, beside her. Her face is at x 600-920, y 720-1220.
  - Key text stays out of the top 220 px, the bottom 380 px and the right 140 px.
- **Each pair** (`src/edit.js`, times in `P`):
  1. The scrap with the beginner word pops up as she says it. On the first frame it is already up, with the title: that is the hook.
  2. As she starts the IELTS word, the orange marker strikes the beginner word out and an arrow draws.
  3. The navy card flips up with the IELTS word. A light sweeps across the gold, the IELTS seal stamps on, two sparkles turn, and the Mongolian meaning rises in.
  4. Before her next word, the scrap and the card fly down into their row in the list.

  Every pair then stays on screen to the end, so each one is up for at least 2 s (the series style sheet).
- **The quiz:**
  - Her question builds word by word as she says it, with "Angry" and "annoying" in amber.
  - The "angry" and "annoying" scraps pop up with gold "???" cards, whose question marks bob one after another.
  - Both then file into the list as rows 8 and 9, with their "???".
- **The call:**
  - On "Комментоо" a navy-gold card rises with the HML tree and a comment bubble.
  - "үлдээгээрэй!" and @hml_english follow.
  - After the take ends, the card grows over the whole frame into the end card: the HML tree, HML ACADEMY, @hml_english and both phone numbers, inside a gold frame line.
- **Timing:** her word onsets come from the voice envelope (`tools/onsets.py`, `edit/onsets.txt`). Whisper (`tools/pass1.py`, `edit/pass1_*.json`) names the words but puts them about 0.5 s early on this take.
- **Music** (`audio/score.py`): an original light tune in F major, on real CC0 samples, with no synthesised sound and no noise whooshes.
  - **The instruments:** pizzicato strings, vibraphone, harp, glockenspiel, marimba, xylophone, a woodblock and a triangle.
  - **The grid:** one bar per pair, its downbeat on the beginner word (a woodblock "pencil" tick, a pizzicato bass, a vibraphone chord). The chords are F, Dm7, B-flat maj7, C, Am7, Dm7 and B-flat; the tempo breathes with her (96-122 BPM).
  - **The hits:**
    - On each IELTS word, a harp run that lands on the word, two glockenspiel notes (the chord's 9th on top) and a triangle for the sparkles.
    - Two marimba notes step down as each pair files into the list.
    - In the quiz, three rising xylophone notes for each "???" card, and a woodblock clock on "юу гэж хэлэх вэ?", left hanging on a high glockenspiel note.
    - The tune comes home to F on "Комментоо".
    - A harp glissando as the card grows over the frame, then F major on the end card and a soft pizzicato button.
  - **Level:** one constant level, 21 dB under her speech, with no ducking. After her last word it lifts 10 dB for the end card, where there is no voice.

## Quality (unchanged from the original)

- **The picture:**
  - `tools/overlay.mjs` renders only the graphics, losslessly with alpha (FFV1).
  - `tools/composite.sh` lays them in one encode over the camera file, decoded once and flipped back. Every frame of the take is the camera's own.
  - `tools/fidelity.py` measures the result:
    - PSNR on the pixels the graphics leave untouched: mean 49.2 dB, min 47.8 dB, no frames under 45 dB
    - frame order: 0 misplaced, 0 frozen
    - audio sync: 0.0 ms
    - 717 frames at 30 fps
- **The sound:**
  - Her voice is the take's own track, decoded and left exactly as it is: no resampling, gain, EQ, compression or limiter.
  - The file's loudness is her recording's own: -16.2 LUFS (the take alone is -15.9).
  - Her recording touches full scale on five words (0.69, 2.08, 5.60, 8.25 and 12.29 s). There, the music alone dips for a few milliseconds so the sum stays under full scale: 55 ms in all, at most 6 dB, under her loudest syllables.
  - The true peak reads +0.1 dBFS after the AAC encode. Her voice alone, encoded the same way, reads -0.1 dBFS.

## For Batu to check

- **The flip.** The take is shown flipped back, as with the Hippo take. Nothing in the shot (no writing) proves it either way.
- **Her closing words.**
  - Whisper hears "Комэнтээ түлтэгэрээ" (19.9-20.7 s). The card reads **"Комментоо үлдээгээрэй!"**.
  - The question follows Batu's message: "Angry болон annoying дээр юу гэж хэлэх вэ?".
- **The Mongolian meanings** under the IELTS words are Claude's wording:
  - excellent: онц сайн
  - awful: аймшигтай
  - fascinating: сэтгэл татам
  - stunning: гайхалтай гоё
  - tiny: өчүүхэн
  - massive: асар том
  - brilliant: гарамгай
- **The quiz answers** are not shown: angry and annoying stay as "???" for the comments.

## Rebuild (from the project folder; `src/take.mov` is not in git)

```sh
node $LIB/core/render/events.mjs "$PWD" --q 'view=edit' --size 1080x1920 --out "$PWD/edit/events.json"
$LIB/.venv/bin/python audio/score.py
node tools/overlay.mjs "$PWD" --fps 30 --workers 5 --q 'view=edit'
sh tools/composite.sh
$LIB/.venv/bin/python tools/fidelity.py
# check stills: ffmpeg -i src/take.mov -vf "select=eq(n\,<n>),hflip" -frames:v 1 frames/cam_<n>.jpg, then
# node $LIB/core/render/still.mjs "$PWD" <t> --size 1080x1920 --q 'view=edit&bg=1' --out stills/edit
```

The style frames: `node $LIB/core/render/still.mjs "$PWD" 0 1 2 3 4 --size 1080x1920 --q 'look=a' --out stills/src --prefix a_` (and `b`, `c`), then `--q 'view=board' --size 2940x3520` for `stills/board_0.jpg`.
