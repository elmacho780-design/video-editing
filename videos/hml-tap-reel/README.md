# HML December enrolment Reel ("the tap")

The teacher fiddles with a kitchen tap, then turns to camera. "People ask me how to fix this tap. I know nothing about that. But if you want to know how to raise your child's English level, or how to prepare for international olympiads, come to us. We've started new enrolment for December in all our English classes. For more information, call the numbers below. Good luck."

It is one 28.3 s selfie take, edited with our usual process: a board of three looks on the real frames (`stills/board_0.jpg`), then the edit in the look Batu chose.

**Final:** `renders/hml-tap-reel.mp4`:
- 9:16 1080x1920, 28.3 s (the whole take, uncut), 30 fps
- H.264 CRF 12, BT.709
- AAC 320k at 44.1 kHz
- -14.8 LUFS, the same as the original

## What was decided

- **Look A, "Fix-it kit"**, chosen from three looks (A Fix-it kit, B Search bar, C ABC blocks). It plays on her tap and screwdriver with blueprint cards, kraft work tags on strings, rubber stamps and amber hazard tape, in HML navy, orange and amber.
- **The take is flipped back.** It is a selfie, so the "Shapes" poster read backwards. The flip is a lossless pixel reorder done in the one encode (`tools/composite.sh`). There are no cuts in the take, so nothing needs covering.
- **The beats:**
  - **The hook, on the first frame:** the blueprint card carries her question, with a drawn tap that drips:
    - "ХҮМҮҮС НАДААС АСУУДАГ:"
    - "Энэ крантыг яаж янзалдаг вэ?"

    Each word lights up amber as she says it, so the card is the caption for the opening.
  - **"мэдэхгүй":** a МЭДЭХГҮЙ stamp slams onto the card.
  - **"харин":** the card is pulled away and hazard tape sweeps across the top.
  - **Two work tags:** they drop in on strings from the tape as she says them, "Англи хэлний түвшин ахиулах" and "Олон улсын олимпиадад бэлдэх". Each gets its tick as she finishes it.
  - **"манай дээр":** the HML card drops in, with the tree emblem, "HML Academy" and "Higher Mind Learning · @hml_english".
  - **"12-р сарын":** it flips over into a work order, "АЖЛЫН ЗАХИАЛГА № 12 · 12-р сарын шинэ элсэлт · англи хэлний бүх ангиуд". An ЭХЭЛЛЭЭ stamp lands on "эхэллээ".
  - **"утасны дугаараар":** 9930 4451 and 8888 3351 drop in on tags under the work order and stay to the end.
- **Layout:** everything sits in the band above her head (y 230 to 610). Her head never rises above about y 620 once she is at the camera.
- **Captions:** from 5.7 s, every word is captioned in short chunks over her top (y 1190), with key words in amber. All of it is clear of the bottom 380 px and the right 140 px.
- **Timing:** from Whisper word timings and the take's own pauses (`tools/pass1.py`, `tools/align.py`, `edit/align.json`). The cues are in `T` and the captions in `CAPS` in `src/edit.js`.
- **Music** (`audio/score.py`): an original "workshop" tune on real CC0 samples (pizzicato strings, ukulele, woodblock), with no synthesised sound and no noise whooshes.
  - **The hook:** a sneaky pizzicato walk in D minor with a woodblock tick-tock.
  - **The stamp:** a concert bass drum, the tune stopping dead, and a bassoon sighing down three notes.
  - **"харин":** a xylophone run up into a bright F major with ukulele.
  - **The other cues:** marimba as each tag drops, glockenspiel on each tick and on the HML card, a harp run on the flip, and a softer drum and strum on the second stamp.
  - **The end:** it resolves on "За, амжилт хүсье".
  - **Level:** one constant level, 21 dB under her speech, with no ducking.

## Quality (unchanged from the original)

- **The picture:**
  - `tools/overlay.mjs` renders only the graphics, losslessly with alpha.
  - `tools/composite.sh` flips the camera file back and lays the graphics over it in one encode.
  - `tools/fidelity.py`: untouched pixels average 48.8 dB PSNR against the flipped original (minimum 46.5). All 848 frames are in place, with none frozen, and the audio is in sync to the sample.
- **The sound:** her voice is the take's own track, decoded and left exactly as it is.
  - No resampling, gain, EQ, compression or limiter.
  - The original already peaks just over full scale, and that is kept as recorded.
  - With the music taken back out, the final file's voice matches the original track to 42.8 dB (only the AAC 320k encode), with a level change of 0.01 dB.

## For Batu to check

- **All the Mongolian on screen.** It is Claude's reading of the transcript.
- **"крантыг":** Batu confirmed the word is "крант" (with a t). His transcript has "karantiig", and he writes ы as "ii" (as in "sariin" for сарын), so it reads as "крантыг". The first cut said "кранийг" and was fixed.
- **"та бүхэн":** she says it ("гэвэл та бүхэн манай дээр…") but the transcript does not have it. It is captioned.
- **"элсэлт авч эхэллээ":** Whisper hears something closer to "элсэлтээ авч эхэллээ".
- **"мэдээлэл авахыг хүсвэл":** she says it quickly, and Whisper barely hears "хүсвэл". The caption follows the transcript.
- **Claude's own words on the cards:**
  - "ЗУРАГ 1 · КРАНТ" (figure 1: tap)
  - "МАНАЙ ДЭЭР ИРЭЭРЭЙ" (her words, shortened)
  - "АЖЛЫН ЗАХИАЛГА № 12" (work order no. 12)
  - "англи хэлний бүх ангиуд"

## Rebuild (from the project folder; `src/take.mov` is not in git)

```sh
node $LIB/core/render/events.mjs "$PWD" --q 'view=edit' --size 1080x1920 --out "$PWD/edit/events.json"
$LIB/.venv/bin/python audio/score.py
node tools/overlay.mjs "$PWD" --fps 30 --workers 4 --q 'view=edit'
sh tools/composite.sh
$LIB/.venv/bin/python tools/fidelity.py
```
