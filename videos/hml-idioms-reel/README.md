# HML food idioms Reel

**Status:** three looks on Batu's take, waiting for Batu to choose (`stills/board_0.jpg`).

The take: one 54.0 s selfie take in the office by day (1080x1920 HEVC, 30 fps, 1619 frames, AAC 44.1 kHz dual-mono, -19.8 LUFS; no cuts).
It came through CapCut/Dreamina (Lavf, `te_is_reencode`) and is in `src/take.mov` (not in git; Batu's Drive link).
Batu's script: eight English food idioms, each the food word, its Mongolian, the idiom, its meaning:

| Food | Idiom | Meaning (Batu's words) | She says it at |
|---|---|---|---|
| cheese · бяслаг | big cheese | нөлөө бүхий чухал хүн | 0.2 s |
| egg · өндөг | bad egg | муу санаатай таагүй хүн | 5.7 s |
| candy · чихэр | eye candy | харахад үнэхээр сэтгэл татам царайлаг хүн эсвэл гоё зүйл | 11.4 s |
| cookie · жигнэмэг | smart cookie | ухаалаг сэргэлэн хүн | 20.4 s |
| nuts · самар | go nuts | удирдлагаа алдах эсвэл догдлох баярлах | 25.4 s |
| butter · цөцгийн тос | butterfingers | юмаа алдаж унагаад байдаг салан баавгай | 32.8 s |
| butter · цөцгийн тос | bread and butter (she says "butter and bread") | амьжиргааны гол эх үүсвэр, үндсэн орлого гэсэн үг | 40.1 s |
| ice | break the ice | the quiz: "Ямар утгатай үгс вэ? Доорх комментод үлдээгээрэй" | 48.3 s |

## So far

- **The take reads mirrored** (the front camera): the same teacher as the Beginner vs IELTS take, through the same app, with the watch
  and the microphone in the other hand. The style frames show it flipped back (an exact swap of pixels in the one encode). No writing in
  the shot proves it either way.
- **Her words, timed:** `tools/align.py` (forced alignment, torchaudio MMS_FA) of Batu's script to the take's audio, `edit/words.json`.
  Whisper (`tools/pass1.py`, `edit/pass1_mn.json`) names the words but runs about 0.5-0.7 s early on this take. `edit/onsets.txt` is the
  voice envelope (`tools/onsets.py`); it agrees with the alignment.
- **The foods** (`src/food.js`): eight foods drawn in SVG, each as it is and as its idiom (the cheese with a crown, a cracked angry
  egg, a sweet that is an eye, a biscuit in glasses and a mortarboard, a peanut with spiral eyes, a buttery hand dropping a mug, toast
  with butter and a stack of ₮ coins, a cracked ice cube). `?view=sheet` shows them all.
- **Three looks** (`src/looks.js`, `?view=frames&look=a|b|c`, beats 0-5), on the board `stills/board_0.jpg` (`?view=board`):
  - **A · Food stickers:** the food is a die-cut sticker beside her that turns into its idiom; the idiom is a navy sticker label over her
    head; a sticker sheet on her chest fills up.
  - **B · Supermarket:** a white shelf label for the food, an orange promo tag for the idiom and its meaning, a till receipt that prints one
    idiom per line; the receipt total is the end card.
  - **C · Fridge magnets:** the idiom in magnetic letters on a fridge door, the food a fridge magnet, the meaning on a sticky note; a
    shopping list ticks them off.

## For Batu to check

- **"Butter and bread":** she says "butter and bread"; the idiom is "bread and butter". The frames show "bread and butter".
- **"Butterfingers"** is one word in English; the frames write it so.
- **"салан баавгай"** is written as in Batu's transcript; Whisper heard "салам баугаа".
- **"мөс"** for ice is on screen; she does not say it.
- **The flip** (see above).
- All Mongolian on the frames (the meanings lightly shortened, "хэлц үгс", "Комментод бичээрэй!", "Хариултаа комментод үлдээгээрэй!", "Ямар утгатай вэ?", "НИЙТ 8 хэлц үг").

## Rebuild the frames

```
LIB=~/lemo-opuscar; P=$PWD   # this folder
# frames/f_<n>.jpg: ffmpeg -i src/take.mov -vf "select=eq(n\,<n>),hflip" -frames:v 1 -q:v 2 frames/f_<n>.jpg  (n = 117 510 912 1140 1596 1618)
cd $LIB && for L in a b c; do node core/render/still.mjs $P 0 1 2 3 4 5 --size 1080x1920 --q "view=frames&look=$L" --out $P/stills/src --prefix ${L}_; done
node core/render/still.mjs $P 0 --size 2940x3290 --q 'view=board' --out $P/stills --prefix board_
```
