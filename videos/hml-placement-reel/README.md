# HML placement-test Reel (Kangaroo and Hippo)

**Final:** `renders/hml-placement-reel.mp4` (about 153 MB; not in git, rebuild it as shown below).

- 9:16 1080x1920, 51.2 s: the whole take (48.4 s, nothing cut out) plus the end card, 30 fps
- H.264 CRF 12, BT.709
- AAC 320k at 44.1 kHz

The take: one 48.4 s selfie take in the office by day. Batu's script: Kangaroo and Hippo, the international English olympiads, are coming. How ready is your child to take part, and how do you know? HML is running placement tests, completely free, and the advice is free too. If you wish, your child can study in the olympiad prep class. The tests run on 26, 27 and 28 December, 14:00-18:00. Come at that time, take the test and get your advice. For more information, call the numbers below.

## What was decided

- **Look C, "Road signs"**, chosen from three looks (A tape measure, B eye chart, C road signs; `stills/board_0.jpg`): the way to the olympiad, in motorway signs in HML navy with white borders and bolts, amber warning diamonds and plates.
- **The take is kept as filmed.** It came straight from the iPhone (Apple's encoder; the last two takes went through CapCut and were mirrored). No writing in the shot says it is mirrored.
- **Layout** (1080x1920; her face is at about x 200-880, y 360-1080):
  - The gantry sign is at y 236-414, over the ceiling and the top of her hair, hung from the ceiling on two steel hangers.
  - The chest signs are at y 1110-1530, over the microphone hand.
  - Key text stays out of the top 220 px, the bottom 380 px and the right 140 px.
- **The edit** (`src/edit.js`, times from `src/words.js`):
  - **The gantry** drops in on the first frame and swings to rest: АНГЛИ ХЭЛНИЙ ОЛОН УЛСЫН ОЛИМПИАД, with ↑ KANGAROO and HIPPO ↗. Each name flashes white as she says it. It stays up to the end card.
  - **The chest signs drive past**, one per thing she says. Each slides in from the right with a horizontal motion blur, overshoots and rocks on its post; the one before it leaves to the left.
    1. **0.1 s:** an amber warning diamond "!" and a navy sign. УДАХГҮЙ! stamps on as she says it, over "зохион байгуулагдана". With the gantry, this is the hook in the first second.
    2. **6.5 s, "Таны хүүхэд":** the diamond and the sign flip over: "?" and an amber plate, "Таны хүүхэд ХЭР БЭЛЭН БЭ?" (flashing on "хэр"). On "яаж" the plate turns to "Яаж МЭДЭХ ВЭ?".
    3. **11.4 s, "За тэгвэл":** the HML ACADEMY sign, "Түвшин тогтоох шалгалт". A white "0₮ ҮНЭГҮЙ" panel stamps on at "үнэ төлбөргүй"; "+ Зөвлөгөө ч үнэгүй" slides in at "зөвлөгөө".
    4. **22.0 s, "Тэгээд хүсвэл":** an exit sign, "Олимпиадын бэлтгэл анги", its bent arrow popping on at "олимпиадын".
    5. **28.4 s, "За тэгэхээр":** lane signs, 12/26, 12/27 and 12/28, each lane lighting as she says its day. A time plate rises with "14:00" lit on "хоёроос" and "-18:00" lit on "зургаагийн".
    6. **38.4 s, "Та бүхэн":** a route sign under "12/26-28 · 14:00-18:00". Three stops light in turn and the amber route line runs between them: Ирэх ("хүрэлцэн ирээд"), Шалгалт өгөх ("шалгалтаа өгөөд"), Зөвлөгөө авах ("зөвлөгөөгөө аваарай").
    7. **44.4 s, "За илүү их мэдээлэл":** an amber plate rises from below ("доорх"): "Утсаар холбогдоорой", 9930 4451 and 8888 3351, each number flashing on "утасны" and "дугаараар".
  - **The end card** (47.9 s, after her last word): the road wipes up over the frame, its amber lane line running. The HML road sign drops in on its posts: the HML tree, HML ACADEMY, the address (ХУД, Махатма Ганди гудамж, Глобал Таун, С блок), an arrow and @hml_english. The amber plate with both phones rises under it.
- **Timing:** her words come from a forced alignment of Batu's script to the take's audio (`tools/align.py`, torchaudio's MMS_FA, `edit/words.json`). Whisper (`tools/pass1.py` and `tools/pass2.py`, `edit/pass*_mn.json`) names the words, but its starts run up to about 0.5 s early around her pauses on this take. It also misheard the dates.
- **Music** (`audio/score.py`): an original road-trip groove in G major, on real CC0 samples, with no synthesised sound and no noise whooshes.
  - **The instruments:** clean electric guitar, electric bass, cajón and shaker, with glockenspiel, xylophone, marimba, vibraphone and harp on the signs, plus claps, claves, tambourine, woodblock and a triangle.
  - **The grid:** G, D, Em and C, one chord a bar. The bass plays on 1 and 3 with a pickup, the guitar plays light offbeat chops, the cajón plays bass on 1 and slap on 3, and the shaker plays eighths. Every chest sign comes in on a downbeat: the tempo map puts each section's first beat on its sign, so the bars stretch a little with her (106-122 BPM).
  - **The hits:**
    - a guitar strum as each sign drives in, and a tambourine as it rocks
    - two glockenspiel notes stepping up on KANGAROO and on HIPPO; claps on УДАХГҮЙ!
    - a quick xylophone run up as the signs flip, a hanging vibraphone sus chord on "хэр бэлэн бэ?", and a woodblock tick on "яаж"
    - a bright glockenspiel arpeggio on 0₮ ҮНЭГҮЙ, and two marimba notes on "+ зөвлөгөө"
    - xylophone G, B and D on the three days; claves and vibraphone on 14:00 and 18:00
    - marimba steps up the route; glockenspiel on the phones
    - a harp glissando as the road wipes up, then G major on the end card and a small bass-and-guitar button
  - **Level:** one constant level, 21 dB under her speech, with no ducking. After her last word it lifts 10 dB for the end card, where there is no voice.

## Quality (unchanged from the original)

- **The picture:**
  - `tools/overlay.mjs` renders only the graphics, losslessly with alpha (FFV1).
  - `tools/composite.sh` lays them in one encode over the camera file, decoded once as filmed. Every frame of the take is the camera's own.
  - `tools/fidelity.py` measures the result:
    - PSNR on the pixels the graphics leave untouched: mean 49.0 dB, min 46.9 dB, no frames under 45 dB
    - frame order: 0 misplaced, 0 frozen
    - audio sync: 0.0 ms
    - 1537 frames at 30 fps
  - Both streams go into the composite on one exact time base (1/30 s). The first encode used `setpts=N/30/TB`, and one frame of the graphics (6.8 s, mid-flip) landed a frame late; fidelity caught it (24.5 dB on that frame).
- **The sound:**
  - Her voice is the take's own track, decoded and left exactly as it is: no resampling, gain, EQ, compression or limiter.
  - The file's loudness is her recording's own: -20.1 LUFS, true peak -2.1 dBFS. This take is quieter than the last ones (about -16).
  - The sum never reaches full scale, so the music never had to dip.

## For Batu to check

- **The flip.** The take is kept as filmed. If it reads mirrored to you, it can be flipped back in the encode.
- **The loudness.** The file is as loud as her recording, -20.1 LUFS, about 4 dB quieter than the last Reels. It can be raised by up to 2 dB with one linear gain and nothing else. More than that needs a light limiter on the voice.
- **The dates:** 12/26, 12/27, 12/28, 14:00-18:00, from Batu's message (Whisper heard "24, 24, 29").
- **Claude's Mongolian on the signs:**
  - "УДАХГҮЙ! зохион байгуулагдана"
  - "Таны хүүхэд ХЭР БЭЛЭН БЭ?" and "Яаж МЭДЭХ ВЭ?"
  - "Түвшин тогтоох шалгалт", "0₮ ҮНЭГҮЙ", "+ Зөвлөгөө ч үнэгүй"
  - "Олимпиадын бэлтгэл анги"
  - "Ирэх, Шалгалт өгөх, Зөвлөгөө авах"
  - "Утсаар холбогдоорой"
- **The address** on the end card is the one Batu gave for the Hippo caption: ХУД, Махатма Ганди гудамж, Глобал Таун, С блок.

## Rebuild (from the project folder; `src/take.mov` is not in git)

```sh
# word times (once; needs torch + torchaudio on CPU): <python> tools/align.py  -> edit/words.json, copied into src/words.js
node $LIB/core/render/events.mjs "$PWD" --q 'view=edit' --size 1080x1920 --out "$PWD/edit/events.json"
$LIB/.venv/bin/python audio/score.py
node tools/overlay.mjs "$PWD" --fps 30 --workers 6 --q 'view=edit'
sh tools/composite.sh
$LIB/.venv/bin/python tools/fidelity.py
# check stills: ffmpeg -ss <n/30> -i src/take.mov -frames:v 1 frames/cam_<n>.jpg, then
# node $LIB/core/render/still.mjs "$PWD" <t> --size 1080x1920 --q 'view=edit&bg=1' --out stills/edit
```

The style frames: `node $LIB/core/render/still.mjs "$PWD" 0 1 2 3 4 --size 1080x1920 --q 'view=frames&look=a' --out stills/src --prefix a_` (and `b`, `c`), then `--q 'view=board' --size 2940x3520` for `stills/board_0.jpg`.
