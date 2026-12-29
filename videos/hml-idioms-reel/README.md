# HML food idioms Reel

**Final:** `renders/hml-idioms-reel.mp4` (not in git; rebuild it as shown below).

- 9:16 1080x1920, 57.1 s: the whole take (54.0 s, nothing cut out) plus the end card, 30 fps
- H.264 CRF 12, BT.709
- AAC 320k at 44.1 kHz

The take: one 54.0 s selfie take in the office by day (HEVC, 1619 frames, AAC 44.1 kHz dual-mono, no cuts). It came through
CapCut/Dreamina (Lavf, `te_is_reencode`); `src/take.mov` is not in git (Batu's Drive link). Batu's script: eight English food
idioms, each the food word, its Mongolian, the idiom and its meaning, then a quiz:

| Food | Idiom | Meaning (her words) | She says it at |
|---|---|---|---|
| cheese · бяслаг | big cheese | нөлөө бүхий чухал хүн | 0.2 s |
| egg · өндөг | bad egg | муу санаатай, таагүй хүн | 5.7 s |
| candy · чихэр | eye candy | харахад үнэхээр сэтгэл татам, царайлаг хүн эсвэл гоё зүйл | 11.4 s |
| cookie · жигнэмэг | smart cookie | ухаалаг, сэргэлэн хүн | 20.4 s |
| nuts · самар | go nuts | удирдлагаа алдах эсвэл догдлох, баярлах | 25.4 s |
| butter · цөцгийн тос | butterfingers | юмаа алдаж унагаад байдаг, салан баавгай | 32.8 s |
| butter · цөцгийн тос | bread and butter (she says "butter and bread") | амьжиргааны гол эх үүсвэр, үндсэн орлого (гэсэн үг) | 40.1 s |
| ice | break the ice | the quiz: "Ямар утгатай үгс вэ? Доорх комментод үлдээгээрэй" | 48.3 s |

## What was decided

- **Look A, "Food stickers"**, chosen from three looks (A food stickers, B supermarket, C fridge magnets; `stills/board_0.jpg`).
- **The take is flipped back.** It reads mirrored (the front camera): it is the same teacher and app as the Beginner vs IELTS take,
  with the watch and the microphone in the other hand. The flip is an exact swap of pixels in the one encode. No writing in the shot
  proves it either way.
- **Layout** (1080x1920, flipped; her face is at about x 520-960, y 600-1250):
  - The label is at y 232-590, over the ceiling and the window, clear of her head.
  - The big sticker is at x 52-412, y 640-1000, beside her face, over the window.
  - The sticker sheet is at y 1376-1516, x 44-712, on her chest, left of the microphone hand.
  - Key text stays out of the top 220 px, the bottom 380 px and the right 140 px.
- **The foods** (`src/food.js`): eight foods drawn in SVG, each as it is and as its idiom: the cheese with a crown, a cracked angry
  egg, a sweet that is an eye, a biscuit in glasses and a mortarboard, a peanut with spiral eyes, a buttery hand dropping a mug,
  toast with butter and a stack of ₮ coins, a cracked ice cube. The die-cut white border is an SVG filter. `?view=sheet` shows them all.
- **The edit** (`src/edit.js`, times from `src/words.js`):
  - **The label** drops in on the first frame: a navy sticker label with an orange tab, FOOD IDIOMS · 1/8. It re-sticks with a
    little pop as she starts each idiom.
    - The food word stamps on big in amber as she says it (CHEESE), its Mongolian under it as she says that (бяслаг).
    - On the idiom, the food word shrinks up into a small line (cheese = бяслаг) and the idiom stamps on (BIG CHEESE).
    - The meaning writes itself in, word by word, as she says each word.
  - **The sticker** slaps on with her food word (the hook in the first second: CHEESE and the cheese sticker by 0.4 s). On the idiom
    it flips over into the idiom, with a burst of sparkles. When she finishes, it flies down in an arc into its slot on the sticker
    sheet, which counts up: FOOD IDIOMS · 1/8 ... 8/8.
  - **The quiz:** the tab turns amber (QUIZ · 8/8); ICE, then BREAK THE ICE; on "ямар утгатай" the label says "= ???" (the three
    question marks pop on and wobble) and the last slot gets an orange "?". On "доорх комментод" a speech bubble pops on,
    "Комментод бичээрэй!", with an arrow bouncing down to the comments.
  - **The end card** (53.8 s, after her last word): a navy sticker page slides up over the frame. The eight idiom stickers pop on
    round the edge, the HML tree on a cream sticker, HML ACADEMY, "Break the ice = ?", "Хариултаа комментод үлдээгээрэй!", both
    phones and @hml_english.
- **Timing:** her words come from a forced alignment of Batu's script to the take's audio (`tools/align.py`, torchaudio's MMS_FA,
  `edit/words.json`). Whisper (`tools/pass1.py`, `edit/pass1_mn.json`) names the words but runs about 0.5-0.7 s early on this take.
  The voice envelope (`tools/onsets.py`, `edit/onsets.txt`) agrees with the alignment.
- **Music** (`audio/score.py`): an original bouncy kitchen tune in C major, on real CC0 samples, with no synthesised sound and no
  noise whooshes.
  - **The instruments:** pizzicato double bass and violin, ukulele, marimba, glockenspiel, xylophone, vibraphone, harp, woodblock,
    claves, shaker, cajón and a triangle.
  - **The harmony follows her words:** one turn per idiom. C on the food word, A minor on its Mongolian, F on the idiom (the lift),
    G under its meaning, home to C on the next food word (a long meaning passes through D minor).
  - **The groove:** the bass plucks the root on 1 and the fifth on 3, with a pickup into each change; the ukulele chops the
    offbeats; a woodblock on 2 and 4; a soft shaker. The tempo map puts each idiom's first beat on her food word (114-121 BPM).
  - **The hits:**
    - a plucked violin "pop" and a woodblock as each sticker slaps on; two marimba notes on the Mongolian
    - a glockenspiel sparkle and a triangle as the sticker flips into the idiom, a soft cajón thump as the label stamps
    - a quick xylophone run down as a sticker flies to the sheet, and a plucked note as it lands, one step higher per slot, so
      the sheet fills up a scale
    - the quiz: the band drops out; a vibraphone D minor 7 hangs with a woodblock clock ticking, three xylophone notes on the
      three "?"; a G7sus and a marimba pop on the bubble, a tick-tock for the arrow
    - a harp glissando as the page slides up, then C major, full, eight plucked notes running up as the stickers pop on, and a
      small button
  - **Level:** one constant level, 21 dB under her speech, with no ducking. After her last word it lifts 10 dB for the end card.

## Quality (unchanged from the original)

- **The picture:**
  - `tools/overlay.mjs` renders only the graphics, losslessly with alpha (FFV1).
  - `tools/composite.sh` lays them in one encode over the camera file, decoded once and flipped back. Every frame of the take is the
    camera's own.
  - Both streams are on one exact time base (1/30 s).
  - `tools/fidelity.py` measures the result:
    - PSNR on the pixels the graphics leave untouched: mean 48.1 dB, min 45.8 dB, no frames under 45 dB
    - frame order: 0 misplaced, 0 frozen
    - audio sync: 0.0 ms
    - 1714 frames at 30 fps
- **The sound:**
  - Her voice is the take's own track, decoded and left exactly as it is: no resampling, gain, EQ, compression or limiter.
  - The file's loudness is her recording's own: -16.8 LUFS (the take: -16.8 LUFS).
  - Her recording itself goes just over full scale on "butter" at 32.78 s (+0.06 dBFS on 7 samples, as filmed). It is kept so; the
    music is silent on those samples and dips for a few milliseconds wherever the sum would go over (75 ms in all). The final's AAC
    peaks at +0.2 dBFS there (the take's own AAC: +0.1).

## For Batu to check

- **"Butter and bread":** she says "butter and bread"; the idiom is "bread and butter", and the screen writes it so.
- **"Butterfingers"** is one word in English; the screen writes it so.
- **"салан баавгай"** is written as in Batu's transcript (Whisper heard "салам баугаа").
- **"мөс"** for ice is on screen; she does not say it.
- **The flip** (see above).
- **Loudness:** -16.8 LUFS, as recorded (Instagram aims at -14). Raising it would need a light limiter: her own peak on "butter" is already at full scale.
- All Mongolian on screen: the meanings (her words, "гэсэн үг" left off), "Комментод бичээрэй!", "Хариултаа комментод үлдээгээрэй!".

## Rebuild

```
LIB=~/lemo-opuscar; P=$PWD   # this folder; needs the library with its core, music and voice tiers and the CC0 samples
# the take: src/take.mov (Batu's Drive link)
cd $LIB && node core/render/events.mjs $P --q 'view=edit' --size 1080x1920 --out $P/edit/events.json && cd $P
$LIB/.venv/bin/python audio/score.py          # audio/out/music.wav, audio/out/final.wav
node tools/overlay.mjs . --workers 6          # out/overlay.mkv (lossless graphics with alpha)
sh tools/composite.sh                         # renders/hml-idioms-reel.mp4
$LIB/.venv/bin/python tools/fidelity.py       # the checks
# check stills: ffmpeg -i src/take.mov -vf "select=eq(n\,<n>),hflip" -frames:v 1 frames/cam_<n>.jpg (5 digits), then
#   cd $LIB && node core/render/still.mjs $P <t> --size 1080x1920 --q 'view=edit&bg=1' --out <dir>
# the style frames and the board: ?view=frames&look=a|b|c (t = 0..5), ?view=board at 2940x3290 (frames/f_<n>.jpg, n = 117 510 912 1140 1596 1618)
```
