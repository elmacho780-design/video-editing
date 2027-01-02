# Cooking verbs Reel

Batu's brief: one selfie take of twelve sentences, "I am chopping the onion ... I am tasting the sauce", edited in the
format of the Reel he sent (a panel above the speaker with a real clip of the action, a sentence with a blank that fills
as the verb is said, the translation under it). "They want real footage. Find stock footage and use them."

**Final: `renders/hml-cooking-reel.mp4`** (55.6 s, 147 MB, not in git: rebuild below). Batu chose look C "Order up" from
three (`stills/board_0.jpg`, not in git because it holds frames of the stock clips).

## The take

- `src/take.mov` (not in git): HEVC 1080x1920, 30 fps, BT.709, 1508 frames, 50.27 s; AAC 44.1 kHz stereo (dual mono),
  -18.0 LUFS, peak -1.6 dBFS. One take, no cuts.
- **Mirrored**, like her earlier takes (the mic is in the wrong hand), so it is flipped back (`hflip`) in the one encode.
  To confirm with Batu.
- Flipped, her hair starts at about y 765 and her eyes are at y 990: the panel sits above her head, in y 0-770, with
  its content in y 226-760 (clear of the top 220 px).

## Her words

Forced alignment (`tools/align.py` → `edit/words.json`) found the words; the times the edit uses (`src/edit.js`: `I`, `AM`,
`V`, `END`) are from the voice envelope at 20 ms, which puts each "I" about 0.18 s earlier than the alignment did. She says
"I am", pauses 1.2-2 s, then the verb: that pause is the built-in "your turn" moment. The table is the alignment's.

| # | Sentence | "I" | verb | end |
|---|---|---|---|---|
| 1 | I am chopping the onion. | 0.60 | 2.54 | 3.86 |
| 2 | I am peeling the potato. | 5.44 | 7.44 | 8.92 |
| 3 | I am whisking the eggs. | 9.84 | 11.60 | 13.32 |
| 4 | I am stirring the sauce. | 14.58 | 15.96 | 17.38 |
| 5 | I am grating the cheese. | 18.38 | 19.76 | 21.38 |
| 6 | I am slicing the tomato. | 22.42 | 23.64 | 25.27 |
| 7 | I am mashing the potatoes. | 26.45 | 27.64 | 29.21 |
| 8 | I am squeezing the lemon. | 30.03 | 31.65 | 33.29 |
| 9 | I am mixing the ingredients. | 34.25 | 35.55 | 37.57 |
| 10 | I am boiling the water. | 38.55 | 40.53 | 41.91 |
| 11 | I am seasoning the food. | 42.75 | 44.19 | 45.47 |
| 12 | I am tasting the sauce. | 46.69 | 48.15 | 49.75 |

## The stock clips (`edit/clips.json`)

All real footage (no AI clips), free for commercial use with no credit required. The licences forbid passing the raw
files on, so they stay in `stock/` out of git. The three clips the reference Reel used (Mixkit 17142, 43047 and 12158)
are avoided so ours doesn't look copied.

| # | Verb | Clip | Licence |
|---|---|---|---|
| 1 | chopping | [Mixkit 24899](https://mixkit.co/free-stock-video/cutting-up-an-onion-for-a-stew-24899/) "Cutting up an onion for a stew" | Mixkit Stock Video Free License |
| 2 | peeling | [Mixkit 24764](https://mixkit.co/free-stock-video/peeling-potatoes-in-the-kitchen-for-dinner-24764/) "Peeling potatoes in the kitchen for dinner" | Mixkit |
| 3 | whisking | [Mixkit 42906](https://mixkit.co/free-stock-video/beating-the-eggs-for-breakfast-42906/) "Beating the eggs for breakfast" | Mixkit |
| 4 | stirring | [Coverr "Stirring soup"](https://coverr.co/videos/stirring-soup-bbfvdx65fq) | Coverr License |
| 5 | grating | [Mixkit 9396](https://mixkit.co/free-stock-video/grating-cheese-9396/) "Grating cheese" | Mixkit |
| 6 | slicing | [Mixkit 14750](https://mixkit.co/free-stock-video/slicing-a-tomato-over-a-chopping-board-14750/) "Slicing a tomato over a chopping board" | Mixkit |
| 7 | mashing | [Mixkit 2697](https://mixkit.co/free-stock-video/smashing-avocado-in-a-bowl-2697/) "Smashing avocado in a bowl" **(stand-in)** | Mixkit |
| 8 | squeezing | [Coverr "Hand squeezing a lemon"](https://coverr.co/videos/hand-squeezing-a-lemon-bsepxt421z) | Coverr License |
| 9 | mixing | [Mixkit 21529](https://mixkit.co/free-stock-video/mixing-a-fresh-salad-with-oil-21529/) "Mixing a fresh salad with oil" | Mixkit |
| 10 | boiling | [Pixabay 199840](https://pixabay.com/videos/water-boiling-saucepan-bubble-heat-199840/) (water boiling in a saucepan) | Pixabay Content License |
| 11 | seasoning | [Mixkit 47409](https://mixkit.co/free-stock-video/close-up-of-seasoning-bring-sprinkled-on-raw-beef-47409/) (seasoning sprinkled on raw beef) | Mixkit |
| 12 | tasting | [Pexels 6036761](https://www.pexels.com/video/a-chef-tasting-a-soup-6036761/) "A Chef Tasting a Soup" | Pexels License |

**Mashing potatoes:** no free real clip of it exists on Mixkit, Coverr, Pexels or Pixabay (searched "potato masher",
"mashing potatoes", "mash", "mashed potatoes"). The stand-in is a fork mashing avocado. Better: Batu films about 5 s of
real potato mashing on a phone, held landscape. Other real clips looked at, if Batu wants a different shot: onion Mixkit 14482; peeling Mixkit 33110 (close knife);
eggs Coverr "Whisking eggs" (electric whisk); stirring Mixkit 9487 (béchamel), 48052 (peas, wooden spoon); cheese Mixkit
9421; tomato Mixkit 40516 (top view); mashing Pexels 36220742 (peas with a masher); lemon Coverr "Squeezing a lemon into
a bowl"; mixing Mixkit 43020, 2808; boiling Pexels 7261519, Coverr "Boiling water"; seasoning Mixkit 22024 (pepper
grinder), 29930, 46666; tasting Pexels 6602842.

## The three looks (`src/looks.js`, board `src/board.js`)

All three keep the reference's grammar (panel above her head, real clip, "I am ____ the onion.", the blank filled on the
verb, the Mongolian under it, a counter n/12) in HML's own materials.

- **A · Recipe card:** a recipe card on a navy gingham tablecloth; the clip a photo taped on with amber washi tape; a
  kitchen timer during her pause; the verb handwritten in orange (Pangolin) and underlined; each sentence a new card
  slid in; the end card the whole recipe with a photo per verb. Music: a bright kitchen tune (ukulele, pizzicato,
  marimba, glockenspiel).
- **B · Chalkboard:** a navy café chalkboard on a light-oak ledge; the clip a photo pegged to a string; a chalk clock
  during her pause; the verb chalked in orange (Caveat) with chalk dust; a duster wipes the board between sentences; the
  end card a café menu. Music: a café tune (nylon guitar, plucked bass, shaker, vibraphone).
- **C · Order up:** a steel kitchen pass; the clip seen through the pass window under a heat lamp; the sentence on an
  order ticket on the rail (IBM Plex Mono), the verb stamped on in orange; the kitchen display shows "Таны ээлж!" and a
  timer, then the Mongolian; a steel shutter between dishes; the end card the bill, all twelve verbs on one receipt.
  Music: a busy-kitchen groove (electric bass, muted guitar, cajón) with an order bell on every verb.

In the edit the clip window is a plain rectangle: the clips are laid in by ffmpeg under a lossless graphics layer with
a hole in it, in the one encode, so neither her footage nor the stock goes through the browser.

## The edit (`src/edit.js`, look C "Order up")

- **The pass:** a steel sheet over the top 786 px with the window cut out of it (a CSS mask, so the graphics layer is fully
  transparent there and the stock clip shows through); a bezel and a dark frame round the hole, a heat lamp above it whose
  warm light falls on the clip, a kitchen display under it, the order ticket on the rail at the right.
- **A sentence:** the shutter rises on the dish as she starts "I am"; the display reads "Таны ээлж!" with the seconds left,
  and a 14-segment bar drains from the end of her "I am" to her verb; on the verb the verb is stamped on the ticket in orange
  (it comes down from 1.7x in 0.08 s and lands 0.03 s before her verb, the ticket jolts, the lamp flares) and the display
  types the Mongolian in from left to right.
- **Between sentences:** the shutter drops (0.24 s), the clip is changed under it, the old ticket is pulled up off the rail,
  the next slides in along the rail from the right and swings to rest, the shutter rises (0.3 s). The switches are on the
  music's grid, just before her "I", and the clip switch frames (`SF`) are exported for the composite.
- **The end:** the last ticket is pulled off, the window's shutter closes, a steel roller door falls over the whole frame and
  bounces (it lands at 50.30 s, just after the take ends at 50.27 s; the last frame is held under it), the bill unrolls from
  the rail (all twelve verbs with their dictionary Mongolian, TOTAL 12 VERBS, @hml_english) and "Хадгалаад аваарай!" is
  stamped on it.
- **The beat grid:** each sentence is 8 beats from stamp to stamp (10 for the two longest), the stamps on the downbeat or half
  a beat early (three pushes), a monotone cubic through those anchors: about 115-127 BPM, easing to 108 into the door.

## The score (`audio/score.py`)

An original busy-kitchen groove in D minor on CC0 samples: electric bass, muted electric guitar, cajón, hi-hat, shaker,
vibraphone. Bar 1 of each sentence is the answer (the full groove); bar 2 is her question and pause (the band drops out, a
woodblock ticks each beat of the countdown, the hi-hat runs soft sixteenths like the ticket printer, a cajón fill and the
bass's step lead into the stamp). Chords Dm9 | G13 then Bbmaj9 | A7, so every question leans into its answer. Each stamp:
a cajón thump, soft claps and the order bell (triangle and glockenspiel), with a vibraphone note of a tune across the twelve.
Each shutter: a shaker roll and a soft cajón knock. The end: the door lands on Dm9 (cajón, low tom, soft cymbal), the
bill's rows tick like a printer with a rising glockenspiel note each, the save stamp rings over A7, the last chord Dm(add9).
The music sits 17 dB under her speech, +10 dB for the end card. Her voice is untouched.

## Checks (`tools/fidelity.py`)

- Footage: PSNR of her pixels (outside the pass and wherever the graphics are fully transparent) against the camera frame
  flipped back: mean 48.7 dB, min 46.5 dB, none under 45 dB, all 1508 frames measured.
- Frame order: 0 misplaced, 0 frozen frames. Audio sync: +0.0 ms. 1668 frames at 30 fps, 55.6 s.
- Every clip switch falls on a frame where the shutter covers the whole window (checked at each switch).
- Loudness: -18.4 LUFS integrated, peak -1.5 dBFS (her voice as recorded, -18.0 LUFS; not re-levelled).

## To check with Batu (Claude's Mongolian, flagged)

- The twelve translations in `src/looks.js` (`S[].mn`), their highlighted verbs and dictionary forms (`md`), e.g.
  "Би сонгино жижиглэж байна.", "Би бяслаг үрж байна.", "Би соусаа амсаж байна." Whisk and stir are both "хутгах".
- "Би юу хийж байна вэ?", "Таны ээлж!", "(Би ... байна.)", "Хоол хийх 12 үйл үг", "Хадгалаад аваарай!".
- The flip, and the mashing stand-in.

## Rebuild

```sh
python3 tools/fetch_stock.py          # the 12 clips into stock/, and the 48 stills the looks use
for n in 48 105 141 378 984 1507; do  # the six take frames, flipped back
  ffmpeg -v error -y -i src/take.mov -vf "select=eq(n\,$n),hflip" -frames:v 1 -q:v 2 frames/f_$(printf %05d $n).jpg; done
cd $LIB
for L in a b c; do node core/render/still.mjs <project> 0 1 2 3 4 5 --size 1080x1920 --q "view=frames&look=$L" --out <project>/stills/src --prefix ${L}_; done
node core/render/still.mjs <project> 0 --size 2940x3290 --q 'view=board' --out <project>/stills --prefix board_
```

Then the edit (the lossless graphics-layer pipeline):

```sh
cd $LIB && node core/render/events.mjs <project> --q 'view=edit' --size 1080x1920 --out <project>/edit/events.json
node <project>/tools/overlay.mjs <project> --workers 4          # out/overlay.mkv, FFV1 BGRA, 1668 frames (about 3 min)
cd <project>
$LIB/.venv/bin/python audio/score.py                            # audio/out/music.wav, final.wav
python3 tools/composite.py                                      # renders/hml-cooking-reel.mp4, one encode (about 3.5 min)
$LIB/.venv/bin/python tools/fidelity.py                         # PSNR, frame order, sync
```

`tools/align.py` (MMS_FA forced alignment) needs torchaudio.
