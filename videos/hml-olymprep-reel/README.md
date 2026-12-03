# HML olympiad-prep Reel (Kangaroo, Hippo)

The teacher talks to camera. Roughly: "I thought I had to say this. Your child using English freely every day doesn't mean they'll do well at an international olympiad. English olympiads like Kangaroo and Hippo are coming soon, and registration is open. We're taking new students for our olympiad-prep classes. We teach everything they need, from model olympiad tasks to time management, test-filling strategy and tactics. If you want your child to take part confident and prepared, not just to take part, get in touch. We have weekday and weekend classes; at the weekend you can choose 1:00 or 2:30. For more information, call the numbers below. Good luck."

It is one 64.5 s selfie take, edited with our usual process: a board of three looks on the real frames (`stills/board_0.jpg`), then the edit in the look Batu chose.

**Final:** `renders/hml-olymprep-reel.mp4`:
- 9:16 1080x1920, 64.5 s (the whole take, nothing cut out), 30 fps
- H.264 CRF 12, BT.709
- AAC 320k at 44.1 kHz

## What was decided

- **Look A, "Answer sheet"**, chosen from three looks (A Answer sheet, B Champion's track, C ABC blocks). It uses an olympiad answer sheet: cream ruled paper with a navy header strip and black timing marks, pencil-shaded bubbles, red-pen rings and ticks, a stopwatch, a rubber stamp, and the phone numbers on pencils. Everything is in HML navy, orange and amber.
- **The take already had five cuts in it** (at 14.00, 27.90, 40.07, 44.57 and 59.77 s). Nothing is cut out or moved. Each cut is hidden under a fresh answer sheet: it sweeps up over the whole frame (a faint HML tree on it), holds over the cut for five frames, then shrinks into the next card above her head. The harp plays a glissando on each one.
- **The beats:**
  - **The hook, on the first frame:** a test question for parents, "АСУУЛТ 1 · Англиар чөлөөтэй ярьдаг = олимпиадад амжилттай?", with the answers A ТИЙМ and B ҮГҮЙ. "чөлөөтэй" and "амжилттай" are highlighted as she says them. On "гэсэн үг биш" a pencil shades ҮГҮЙ, a red pen rings it, and the "=" is struck into "≠".
  - **Cut 1, "Удахгүй":** "УДАХГҮЙ БОЛНО · англи хэлний олимпиад". KANGAROO and HIPPO are written in as she names them. A БҮРТГЭЛ НЭЭЛТТЭЙ stamp lands on "нээчихсэн", and "бэлтгэл ангид шинэ элсэлт" follows on "бэлдэх ангиуддаа шинээр элсэлт".
  - **Cut 2, "Бид":** "БИД ЗААНА · 4 чадвар": Жишиг даалгавар, Цагийн менежмент (with a stopwatch), Тест бөглөх стратеги, Тактик. Each is written in as she says it, its bubble shaded and ticked in red.
  - **Cut 3, "тэгэхээр":** "АСУУЛТ 2 · Хүүхдээ олимпиадад яаж оролцуулах вэ?" with A "зүгээр л нэг оролцох" as she says it.
  - **Cut 4, "өөртөө итгэлтэй":** B "итгэлтэй, бэлтгэлтэй" is written in and shaded. A is struck out, B is ringed, and an HML ACADEMY seal lands on "манайхтай холбогдоорой".
  - **"Манай дээр":** the question slides away and "ХУВААРЬ" slides in:
    - Ажлын өдөр, with 17:00 · 18:30. Batu added these times; she does not say them, so they are written in on "ажлын өдөр".
    - Амралтын өдөр, with 13:00 and 14:30 written as she says "1 цагаас, 2:30-аас".
    - The times sit in one column.
  - **Cut 5, "Хэрэв":** the same card as "ХОЛБОО БАРИХ · @hml_english". 9930 4451 and 8888 3351 roll in on pencils on "доорх утасны дугаараар", and stay to the end. On "Амжилт хүсье" the HML ACADEMY seal stamps beside them.
- **Layout:**
  - The cards sit in the band above her head (y 236 to 710). Her hair starts at about y 730.
  - The captions sit over her top (y 1390), with every word captioned in short chunks and key words highlighted.
  - All of it is clear of the bottom 380 px and the right 140 px.
- **Timing:** from Whisper word timings and the take's own pauses (`tools/pass1.py`, `tools/align.py`, `edit/align.json`). The cues are in `T` and the captions in `CAPS` in `src/edit.js`. The cuts are in `CUT`, found by a frame-difference scan of the take.
- **Music** (`audio/score.py`): an original "exam room" tune on real CC0 samples (pizzicato strings, marimba, woodblock, harp, glockenspiel, xylophone), with no synthesised sound and no noise whooshes.
  - **Each question:** a woodblock clock ticks under it, in E minor.
  - **Each answer:** the tune turns bright, in G major.
  - **The cues:**
    - A harp glissando on every page.
    - Marimba as words are written.
    - Glockenspiel on the ticks and rings.
    - A soft drum on the stamp and on the seal.
  - **The end:** it resolves on "Амжилт хүсье".
  - **Level:** one constant level, 21 dB under her speech, with no ducking. Her take touches full scale twice (12.2 s and 46.7 s), so the bed leaves out the one or two notes that would start right under those syllables. That way the sum never goes over her own peak.

## Quality (unchanged from the original)

- **The picture:**
  - `tools/overlay.mjs` renders only the graphics, losslessly with alpha.
  - `tools/composite.sh` lays them over the original camera file in one encode.
  - `tools/fidelity.py` measures PSNR on the pixels the graphics leave untouched, frame order and audio sync.
  - The frames under the full-sheet covers are not measured, since none of the footage shows there.
- **The sound:** her voice is the take's own track, decoded and left exactly as it is: no resampling, gain, EQ, compression or limiter.

## For Batu to check

- **All the Mongolian on screen.** It is Claude's reading of the transcript.
- **Where she says something a little different from the transcript.** The captions follow what she says, and Whisper heard the same in both passes:
  - "олимпиадын жишиг даалгаврууд дээр ажиллуулаад" (the transcript has "даалгавруудаас эхлээд")
  - "ажлын өдөр болон" (the transcript has "ажлын болон")
- **Places where the captions follow the transcript but Whisper hears it differently:**
  - "нээчихсэн байна" (the transcript's "neetsen bainalee"; Whisper hears "нээчихсэн байна").
  - "амралтын өдрийн анги байгаа": Whisper also hears a "гэсэн" before "анги".
- **The times:**
  - Weekend: "1 цагаас, 2:30-аас" is shown as 13:00 · 14:30.
  - Weekday: Batu's "5:00, 18:30" is shown as 17:00 · 18:30.
- **Claude's own words on the cards:**
  - "АСУУЛТ 1 / 2 · эцэг эхчүүдэд"
  - "Англиар чөлөөтэй ярьдаг ≠ олимпиадад амжилттай"
  - "ТИЙМ / ҮГҮЙ"
  - "УДАХГҮЙ БОЛНО · англи хэлний олимпиад"
  - "БҮРТГЭЛ НЭЭЛТТЭЙ"
  - "бэлтгэл ангид шинэ элсэлт"
  - "БИД ЗААНА · 4 чадвар"
  - "Хүүхдээ олимпиадад яаж оролцуулах вэ?"
  - "зүгээр л нэг оролцох / итгэлтэй, бэлтгэлтэй"
  - "ХУВААРЬ · олимпиадын бэлтгэл"
  - "ХОЛБОО БАРИХ"
- **Kangaroo and Hippo** appear as names in text only, with no logos.

## Rebuild (from the project folder; `src/take.mov` is not in git)

```sh
ffmpeg -i src/take.mov -q:v 2 frames/%05d.jpg          # for check stills only
node $LIB/core/render/events.mjs "$PWD" --q 'view=edit' --size 1080x1920 --out "$PWD/edit/events.json"
$LIB/.venv/bin/python audio/score.py
node tools/overlay.mjs "$PWD" --fps 30 --workers 5 --q 'view=edit'
sh tools/composite.sh
$LIB/.venv/bin/python tools/fidelity.py
```
