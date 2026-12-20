# HML Hippo-prep Reel

**Final:** `renders/hml-hippo-reel.mp4`. It is not in git (about 146 MB); rebuild it as shown below.

- 9:16 1080x1920, 49.0 s: the whole take (45.4 s, nothing cut out) plus a 3.6 s end card, 30 fps
- H.264 CRF 12, BT.709
- AAC 320k at 44.1 kHz

The take: one selfie take in three set-ups (classroom, office at night, the table with the Hippo books), joined by her own whip pans. She says the Hippo olympiad is on 13 March; HML's 3+1 olympiad-prep class is enrolling (3 months, plus 1 month free); the class works from Hippo's official books (vocabulary, grammar, reading, writing, past papers); a placement test comes first, on 26-27 December, 14:00-18:00; "будаа болгоод өгье".

## What was decided

- **Look C, "Scoreboard"**, chosen from three looks (A desk calendar, B launch countdown, C scoreboard; `stills/board_0.jpg`). An LED scoreboard in a bolted metal frame hangs above her head, with an HML ACADEMY plate. Its dot-matrix letters (Press Start 2P, drawn dot by dot on a canvas, each dot glowing) light up as she says them, with a white flash as each one comes on.
- **The take was filmed mirrored** (the front camera: the Hippo books read "ƎЯUT…"). It is flipped back in the decode, an exact swap of pixels. The style frames on the board were still mirrored.
- **Her two whip pans** (13.6 s and 26.3 s) are kept. The board is carried off with each pan, in the pan's direction and with motion blur, and the next board swings in from the other side with a little overshoot.
- **Camera moves on the table shot** (Batu: "zooming in n stuff, cool camera movement"; `tools/camera.py`). They are digital, sub-pixel Lanczos on the YUV planes, with real motion blur on the fast moves, up to about 1.5x:
  - a push-in out of the whip pan
  - a slow drift in
  - punch-ins on "26" and "27"
  - a pull back and slide on "2-оос 6 цагийн"
  - a slow push in
  - a crash zoom with a short shake on "будаа"
- **The boards:**
  1. **3/13** is lit from the first frame (the hook); "3-Р САРЫН 13" and "HIPPO ОЛИМПИАД" light as she says them.
  2. A column wipe brings in "БЭЛТГЭЛ АНГИ":
     - **3, +, 1** light on her words.
     - "3 САРААР БҮРТГҮҮЛЭЭД" changes to "+1 САР ҮНЭГҮЙ", which blinks.
     - An orange "ЭЛСЭЛТ ЭХЭЛЛЭЭ!" tag slaps on at "элсэлт".
  3. After whip pan 1, "HIPPO-ГИЙН НОМ" with four numbered rows, dim until she says each one: ҮГСИЙН САН, ДҮРЭМ, УНШИХ, БИЧИХ. The current row is amber. Then "+ ӨМНӨХ ТЕСТҮҮД".
  4. After whip pan 2:
     - "ХИЧЭЭЛЭЭС ӨМНӨ"
     - "ТҮВШИН ТОГТООХ / ШАЛГАЛТ"
     - **12/26-27** (26 and 27 land on her words, with the camera punch-ins)
     - "БЯМБА, НЯМ"
     - **14:00-18:00**
  5. A column wipe brings in the phones and "ЭНЭ ЖИЛ". On "будаа" the board strobes amber and reads **БУДАА**, then **БОЛГОЁ!**
  6. The end card: the board grows into a full-screen LED wall:
     - HIPPO ОЛИМПИАДЫН БЭЛТГЭЛ АНГИ
     - 3+1
     - ЭЛСЭЛТ ЭХЭЛЛЭЭ!
     - 9930 4451, 8888 3351
     - @hml_english
     - an HML ACADEMY plate with the tree
- **Captions:**
  - Every word she says, in short chunks.
  - A navy slanted bar with an orange underline; key words are amber.
  - While she holds up the Hippo books (16.3-19.5 s), the captions move to the right in two lines so the books stay clear.
- **Layout:**
  - The board sits at y 244-714, above her head in all three set-ups. Captions sit at y 1390.
  - Key text stays out of the top 220 px, the bottom 380 px and the right 140 px, and off her face.
- **Timing:** from Whisper word timings, checked by ear (`tools/pass1.py`, `tools/align.py`, `tools/probe.py`, `edit/align.json`). The boards are in `BOARDS` and the captions in `CAPS` in `src/edit.js`.
- **Music** (`audio/score.py`): an original "match day" tune in B-flat, on real CC0 samples, with no synthesised sound and no noise whooshes.
  - **The band:** brass stabs (trumpet, trombone, horn, tuba), a ballpark organ on the off-beats, kick, claps, snare, hi-hat, and marimba and tambourine in the lighter book section.
  - **The grid:** its bars land on the first frame after each whip pan and on "будаа" (112.8 → 113.7 → 110.9 BPM, so the tempo barely moves).
  - **The hits:**
    - a glockenspiel blip as each LED letter lights
    - trumpet stabs on 3, +, 1
    - brass on 26 and 27
    - a xylophone run on each wipe
    - a snare roll that rides each whip pan
    - the whole band on "будаа", F on "болгоё", and B-flat on the end card
  - **Level:** one constant level, 21 dB under her speech, with no ducking. After her last word it lifts 10 dB for the end card, where there is no voice.

## Quality (unchanged from the original)

- **The picture:**
  - `tools/overlay.mjs` renders only the graphics, losslessly with alpha.
  - `tools/composite.sh` lays them in one encode over `tools/camera.py pipe` (the camera file flipped back, plus the moves on the table shot). Every frame up to 26.4 s is the camera's own frame, untouched.
  - `tools/fidelity.py` measures PSNR on the pixels the graphics leave untouched, frame order and audio sync.
- **The sound:** her voice is the take's own track, decoded and left exactly as it is: no resampling, gain, EQ, compression or limiter. The file's loudness is her recording's own, -16.8 LUFS.

## For Batu to check

- **All the Mongolian on screen.** It is Claude's reading of the transcript.
- **The dates.** Whisper hears "24" where the transcript has 26, and "24 долоон" for 27. The board shows 12/26-27, as the transcript says.
- **The times and days:**
  - "2-оос 6 цагийн хооронд" is shown as 14:00-18:00.
  - "амралтын өдрөөр" is shown as БЯМБА, НЯМ (26 and 27 December 2026 are a Saturday and a Sunday).
- **What isn't captioned:**
  - "За мэдээж" (26.0 s): it falls inside the whip pan.
  - A few unclear words after "өгч болно" (41.2-41.6 s).
- **"тестүүд дээр"** follows the transcript; Whisper hears "тестүүдээр".
- **Claude's own words on the board:**
  - "3 САРААР БҮРТГҮҮЛЭЭД"
  - "+1 САР ҮНЭГҮЙ"
  - "HIPPO-ГИЙН НОМ"
  - "+ ӨМНӨХ ТЕСТҮҮД"
  - "ХИЧЭЭЛЭЭС ӨМНӨ"
  - "ЭНЭ ЖИЛ"
  - "БУДАА БОЛГОЁ!"
  - "HIPPO ОЛИМПИАДЫН БЭЛТГЭЛ АНГИ"
- **13 March** is Batu's date for the Hippo olympiad. A web search did not confirm it.
- **Hippo:** the name appears in text only, with no logo. Its books appear only in her own footage.

## Rebuild (from the project folder; `src/take.mov` is not in git)

```sh
node $LIB/core/render/events.mjs "$PWD" --q 'view=edit' --size 1080x1920 --out "$PWD/edit/events.json"
$LIB/.venv/bin/python audio/score.py
node tools/overlay.mjs "$PWD" --fps 30 --workers 5 --q 'view=edit'
sh tools/composite.sh
$LIB/.venv/bin/python tools/fidelity.py
# check stills: $LIB/.venv/bin/python tools/camera.py still <frame> frames/cam_<frame>.jpg, then
# node $LIB/core/render/still.mjs "$PWD" <t> --size 1080x1920 --q 'view=edit&bg=1' --out stills/edit
```
