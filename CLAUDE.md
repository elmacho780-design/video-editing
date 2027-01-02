# Read this first: HML Academy video studio

You are working with **Batu (Battumur.D)** of **HML Academy** (Higher Mind Learning), an English learning centre in Ulaanbaatar.
This repo is where Batu and Claude make short videos for HML: Instagram Reels and ads, made in code (animation and edits).

> **This is not an OpenStoryline task.** The top level of this repo (`README.md`, `agent_fastapi.py`, `config.toml`, `web/`, `src/` …) is the
> FireRed-OpenStoryline app, installed early on and no longer used. The branch name `claude/openstoryline-install-use-mj0u13` is historical.
> **All the real work lives in `videos/`.** Do not install, configure or run OpenStoryline unless Batu asks for it.

> **Every project below is finished.** Do not continue, re-render or "improve" any of them unless Batu explicitly asks. Wait for his brief for the next video.

## 1. Who HML is

Read **`videos/_handoff/HML_ACADEMY_CONTEXT.md`** (Batu's own brief: classes, olympiads, books, brand, house rules). The essentials:

- **Audience for ads:** Mongolian parents. Fully Mongolian, a strong hook in the first second, simple, straight to the point.
- **Brand:**
  - Navy plus the logo's orange-to-amber, and a brain growing into a flowering tree. The logo is in `videos/hml-felt/assets/hml-logo.png`, and the tree emblem cut out is in `videos/hml-olympiad-reel/assets/hml-tree.png`.
  - Phone numbers: 9930 4451 and 8888 3351.
  - Instagram: `@hml_english`.
- **Mascot:** a beagle in a navy blazer. **Do not build the mascot in 3D or paste the PNG into animations**: both were rejected ("looks absolutely terrifying" / "copy pasted"). Use it only if Batu asks, and ask him how.
- **House rules:**
  - British English and no em dashes.
  - Mongolian text Claude writes is flagged for Batu to check.
  - Mongolian subtitles sit high or mid-frame, clear of the Reels UI. Nothing important goes in the bottom ~20% or the right-hand button column.

## 1b. The HML Daily English series (30 days)

Batu's 30-day plan for the Daily English page (animated lessons and quizzes, filmed trust and sales videos) is in **`videos/_handoff/DAILY_ENGLISH_SERIES.md`**: the day-by-day topics, how each video is made, and the series style-sheet items adopted from his spreadsheet. They add to these rules; where they disagree, this file wins.

## 2. How Batu likes to work (learned the hard way)

1. **Quality bar is high.** "High quality", "wow". Research references on the web first, then make style frames. Never ship a first pass.
2. **Gates, in order:** story or storyboard → art-style frames → approval → animation or edit. **Don't start animating before he approves the style.**
3. **Show, don't describe:** render stills of the real thing (style frames, a storyboard sheet with frames), not text plans.
4. **Don't look like a copy:** when he sends reference videos, borrow the grammar (timing, rhythm), never the look. Change colours, materials, type, transitions and layout enough that nobody says "they copied that edit".
5. **Music matters a lot:** original, written to the picture, hits on the cuts.
6. **Audio must sound like the original recording:** no voice EQ, compression or re-levelling.
7. **Small fixes, fast:** reposition things off faces (eyes!), keep the opening shots he filmed, re-render quickly.

## 3. What's been made (all finished; `git log` has the detail)

| Folder | What | Look and technique |
|---|---|---|
| `videos/sorry-zaya/` | 10 s personal 3D film ("I'm sorry Zaya") | three.js |
| `videos/hml-style-samples/` | First art-style tests for "Words in boxes" (flat words, toy 3D, pop-up) | three.js / SVG, rejected in favour of felt |
| `videos/hml-felt/` | **"Words in boxes"** animated Reel (24 s): memorised words in drawers vs words in context. Animated on Batu's RTX 5060 PC; final `renders/film.mp4` | Needle-felt + paper in three.js (`src/felt.js` shell-fur wool shader), stop-motion character moves, `src/film.js` timeline, original orchestral score `audio/score.py` |
| `videos/reference-edits/` | Frame-by-frame study of 3 reference Reels (captions, cards, transitions, timings) | `REFERENCE.md`, `tools/strip.py` |
| `videos/hml-olympiad-reel/` | **Olympiad talking-head edit** (basketball hook → teacher on camera, captions, cards, comic shout, 3+1 offer, end card). Final: `renders/hml-olympiad-reel.mp4`; "ending first" cut (no hook, no banner, opens on the shout): `renders/hml-olympiad-reel-ending-first.mp4` | "HML notebook" look: paper, stickers, washi tape, stamps, sticker captions; HTML/CSS rendered per frame; Whisper word-timed captions |
| `videos/hml-online-reel/` | **Online course ad** (presenter on camera: coffee-price hook, why online, olympiad or level, schedule Tue/Thu/Sat 17:00, 3+1 offer, contact, end card). Final: `renders/hml-online-reel.mp4` | Look A "HML notebook, coffee edition" (chosen from 3 looks, `stills/board_0.jpg`): kraft cups, coffee rings, 3+1 as a café loyalty card, the steam-to-tree wipe; full-screen pages cover his walk-ins; original café score (nylon guitar, upright piano). See its `README.md` |
| `videos/hml-holiday-reel/` | **Holiday-class ad** (11/2-11/8, daily 15:00; one seated take). Final: `renders/hml-holiday-reel.mp4` | "Level Up" video-game look (chosen from 5 looks, `stills/board_0.jpg`): HUD, RPG dialogue captions, quest, level map, LEVEL UP, boss, CONTINUE?; Press Start 2P; cuts snapped to a 150 BPM grid; original chip-synth game score (`audio/chip.py`) with real drums. See its `README.md` |
| `videos/hml-weekend-reel/` | **Weekend ABC and level-up classes ad** (one take, two set-ups; classes from 11/14-15, 11:30 and 13:00). Final: `renders/hml-weekend-reel.mp4` | Look A "ABC blocks" (chosen from 3, `stills/board_0.jpg`): wooden toy blocks and planks, a block wall over the camera change; toy-box score. **The lossless graphics-layer pipeline** (see section 6) |
| `videos/hml-phrases-reel/` | **Linking words** (seven phrases, English then Mongolian, one take). Final: `renders/hml-phrases-reel.mp4` | Look C "ABC blocks" (chosen from 3, `stills/board_0.jpg`) in Batu's reference format: a numbered list that builds up above her head; soft piano score; voice untouched (no resampling or gain), lossless graphics-layer pipeline |
| `videos/hml-tierlist-reel/` | **Tier-list promo** (ways to learn English outside class, ranked S/A/B/C; then the Saturday and Sunday kids' classes). Final: `renders/hml-tierlist-reel.mp4` (120 MB, not in git: rebuild per its README) | Look A "ABC blocks" in Batu's reference format: the landscape take as an uncut top window, a tier board below, Batu's images on the cards (kept out of git); block walls hide two cuts that were already in the camera file; soft piano score |
| `videos/hml-phrases2-reel/` | **Linking words 2** (seven more phrases, English then Mongolian, one take). Final: `renders/hml-phrases2-reel.mp4` | The first one's ABC look and list, spaced out per Batu ("boxes were touching"): one plank per phrase with its Mongolian inside, ~30 px gaps, one column, two pages (1-4, then 5-7; page one slides off left); soft piano score; voice untouched, lossless graphics-layer pipeline |
| `videos/hml-tap-reel/` | **December enrolment ad, "the tap"** (one selfie take: "how do you fix this tap? I know nothing about that, but English and olympiads, come to us"; 12-р сарын шинэ элсэлт, phones). Final: `renders/hml-tap-reel.mp4` | Look A "Fix-it kit" (chosen from 3, `stills/board_0.jpg`): blueprint cards, kraft work tags on strings, rubber stamps (МЭДЭХГҮЙ, ЭХЭЛЛЭЭ), amber hazard tape; the hook card's words light up as she says them; take flipped back in the one encode (it was mirrored); pizzicato "workshop" score; lossless graphics-layer pipeline |
| `videos/hml-olymprep-reel/` | **Olympiad-prep classes ad** (one 64.5 s selfie take: "fluent English doesn't mean olympiad success"; Kangaroo and Hippo coming, registration open; what we teach; weekday classes 17:00 and 18:30, weekend 13:00 and 14:30; phones). Final: `renders/hml-olymprep-reel.mp4` | Look A "Answer sheet" (chosen from 3, `stills/board_0.jpg`): answer-sheet cards, pencil-shaded bubbles, red-pen rings and ticks, a stamp, an HML seal, phone numbers on pencils; the hook is a test question for parents answered on "гэсэн үг биш"; the take's own five cuts hidden under full-frame sheets that settle into the next card; "exam room" score (pizzicato, marimba, a woodblock clock under each question, harp on each page); lossless graphics-layer pipeline |
| `videos/hml-olympiad-posters/` | **Olympiad posters** (three separate 15 s animated posters: Hippo, KGL (Kangaroo), SilverZone; registration is open, HML's prep class is enrolling; dates researched, unconfirmed ones flagged in its README). Finals: `renders/hml-<o>-poster.mp4`, plus the music alone and a still PNG (not in git: they show the olympiad logos; rebuild per its README) | Look B "Gold medal" (chosen from 3: boarding pass, gold medal, bold type): the olympiad's logo on a gold medal on its own ribbon colours, the stages as podium steps, an HML plate; pure animation (HTML per frame, `src/medal.js`); a light "award" score (harp, bells, timpani, pizzicato, glockenspiel) kept at -25 LUFS for Batu's voice-over |
| `videos/hml-intonation-reel/` | **Intonation lesson** (one 23 s selfie take: "You should have told me earlier" said five ways, the stress on a different word each time, then her Mongolian line that stress changes meaning). Final: `renders/hml-intonation-reel.mp4` | Look A "Pitch line" (chosen from 3, `stills/board_0.jpg`): one navy card above her head; words light as she says them, an amber pitch line drawn under her voice jumps on the stressed word, the Mongolian meaning under it; a recap of all five with key-word pills, her line as chest captions, `@hml_english` at the end; the score reads along with the line (marimba per word, a rising glockenspiel peak per stress); 720p take upscaled once in the lossless graphics-layer pipeline |
| `videos/hml-winter-poster/` | **Winter-break intensive class poster** (15 s animated poster: Сурагчдын өвлийн амралтад зориулсан ЭРЧИМЖҮҮЛСЭН СУРГАЛТ ЗАРЛАГДЛАА!; Mon/Wed/Fri 13:00-14:30 and 14:30-16:00; phones). Finals: `renders/hml-winter-poster.mp4` (music -16 LUFS) and `_vo.mp4` (music -25 LUFS for a voice-over), the music WAVs, a still PNG | Look A "Classroom window" (chosen from 3: classroom window, knitted, ice rink; `stills/board_0.jpg`): kids' cut-paper snowflakes (`src/parts.js` `snowflake()`, they unfold) and a paper chain taped to a frosted window at dusk, snow, city lights, far-off fireworks; cut-out letters stuck on one by one; pure animation (`src/window.js`); original winter-waltz score in G (harp, glockenspiel, vibraphone, pizzicato, sleigh bells) |
| `videos/hml-hippo-reel/` | **Hippo-prep Reel** (one 45.4 s selfie take in three set-ups joined by her own whip pans: Hippo on 13 March, the 3+1 prep class enrolling, Hippo's official books, the placement test 12/26-27 14:00-18:00, "будаа болгоод өгье"; phones). Final: `renders/hml-hippo-reel.mp4` (140 MB, not in git: rebuild per its README) | Look C "Scoreboard" (chosen from 3, `stills/board_0.jpg`): an LED dot-matrix board above her head whose letters light as she says them (`src/edit.js`), carried off by each whip pan; column wipes, a strobe on "будаа", a full-screen LED end card. The take was mirrored and is flipped back; camera moves on the table shot (push-ins, punch-ins on the dates, a crash zoom) by `tools/camera.py` on the YUV planes; "match day" brass-band score with a ballpark organ, bars landing on the whip pans; lossless graphics-layer pipeline |
| `videos/hml-ielts-reel/` | **Beginner vs IELTS** (one 21.3 s selfie take: seven pairs, a beginner word then its IELTS word, good/excellent to smart/brilliant; then a quiz, "angry болон annoying дээр юу гэж хэлэх вэ?", answered in the comments). Final: `renders/hml-ielts-reel.mp4` (66 MB, not in git: rebuild per its README) | Look A "Glow-up" (chosen from 3: glow-up, rare cards, word tree; `stills/board_0.jpg`): the beginner word in pencil on a notebook scrap, struck out in orange; the IELTS word in gold foil on a navy card with its Mongolian meaning; each pair files into a list beside her; the quiz words keep "???" cards; the comment card grows into the end card. Take flipped back (mirrored); word times from the voice envelope (`tools/onsets.py`, Whisper ran 0.5 s early); light F-major score (pizzicato, vibraphone, harp runs and glockenspiel on each IELTS word) in bars that land on her beginner words; lossless graphics-layer pipeline |
| `videos/hml-placement-reel/` | **Kangaroo and Hippo placement-test Reel** (one 48.4 s selfie take: the olympiads are coming, how ready is your child?, free placement tests and free advice, the prep class, 12/26-28 14:00-18:00, come and test, phones). Final: `renders/hml-placement-reel.mp4` (153 MB, not in git: rebuild per its README) | Look C "Road signs" (chosen from 3: tape measure, eye chart, road signs; `stills/board_0.jpg`): a motorway gantry over her head (KANGAROO, HIPPO light as she says them), chest signs that drive past with motion blur and rock on their posts (warning diamond that flips to "?", 0₮ ҮНЭГҮЙ, an exit to the prep class, lane signs for the three days, a route sign), the road wipes up into the HML end card with the address; take kept as filmed (straight from the iPhone); word times by forced alignment (`tools/align.py`, MMS_FA: Whisper ran early and misheard the dates); road-trip score in G (electric guitar, bass, cajón, shaker, bells on the signs); lossless graphics-layer pipeline |
| `videos/hml-idioms-reel/` | **Food idioms Reel** (one 54 s selfie take: eight English food idioms, each the food word, its Mongolian, the idiom and its meaning: big cheese, bad egg, eye candy, smart cookie, go nuts, butterfingers, bread and butter, then the quiz "break the ice", answered in the comments). Final: `renders/hml-idioms-reel.mp4` (162 MB, not in git: rebuild per its README) | Look A "Food stickers" (chosen from 3: food stickers, supermarket, fridge magnets; `stills/board_0.jpg`): eight foods drawn in SVG (`src/food.js`), each as it is and as its idiom (the cheese gets a crown, the egg cracks and frowns, the sweet becomes an eye); the food word stamps on a navy sticker label, shrinks up as the idiom stamps on, the meaning writes in word by word as she says it; the sticker flips into the idiom and flies down into a sticker sheet that counts 1/8 ... 8/8; a speech-bubble comment call; a navy sticker-page end card. Take flipped back (mirrored); word times by forced alignment (`tools/align.py`); bouncy kitchen score in C (pizzicato, ukulele, marimba, glockenspiel) whose harmony follows her words (C food, Am Mongolian, F idiom, G meaning); lossless graphics-layer pipeline |
| `videos/hml-homophones-reel/` | **Homophones Reel** (one 16.5 s selfie take, eight pairs one word a second: weak/week, meat/meet, sale/sail, flower/flour, break/brake, mail/male, blue/blew, hear/here; little talking, so the picture teaches). Final: `renders/hml-homophones-reel.mp4` (54 MB, not in git: rebuild per its README) | Look A "Neon sign" (chosen from 3: neon sign, pop-up book, letter lock; `stills/board_0.jpg`): a neon sign on smoked navy glass above her head; each word's tube fills with light as she says it, its twin waits in dark glass; the differing letters amber and underlined; the IPA and Mongolian meanings; 16 pictures drawn in SVG (`src/icons.js`) as one neon line that re-bends from word to twin; the room goes dark into a neon wall of all eight pairs to save. Take flipped back (mirrored); word times from the voice envelope (`tools/onsets.py`); late-night groove in C (vibraphone, electric bass, muted guitar) with one bar per pair and the same note for both words; lossless graphics-layer pipeline |
| `videos/hml-cooking-reel/` | **Cooking verbs Reel** (one 50.3 s selfie take, twelve sentences "I am chopping the onion ... I am tasting the sauce", in the format of a reference Reel Batu sent: a real clip of each action above her head, the verb filled in as she says it, the translation under it). Final: `renders/hml-cooking-reel.mp4` (147 MB, not in git: rebuild per its README) | Look C "Order up" (chosen from 3: recipe card, chalkboard, order up; board not in git): a steel kitchen pass with a window cut out of the graphics layer, **12 real stock clips** (Mixkit, Coverr, Pexels, Pixabay; free licences, sources in `edit/clips.json`, files kept out of git, `tools/fetch_stock.py`) laid into it by ffmpeg in the one encode (`tools/composite.py`), a shutter hiding each clip change; the sentence on an order ticket, the verb stamped on, a countdown and the Mongolian on the kitchen display; a roller door and a bill of all twelve verbs at the end. Mashing is a stand-in (avocado: no free potato-mashing clip exists). Take flipped back (mirrored); busy-kitchen groove in D minor on a beat grid locked to her verbs (three stamps pushed half a beat), an order bell on each stamp; lossless graphics-layer pipeline |

**Reusable parts worth stealing:**
- **`hml-olympiad-reel/src/ui.js` + `theme.css`:** sticker captions, notebook cards, the bloom-wipe transition from the HML tree, split-flap numbers, confetti, comic shout, end card.
- **`hml-olympiad-reel/src/edit.js`:** the cut list → output-time mapping, captions timed to Whisper word timestamps, footage punch-ins, cue export (`window.EV`).
- **`hml-olympiad-reel/audio/`:** `voice.py` (untouched voice + cuts), `score.py` (music and SFX from the cue list, ducked), `final.py` + `master.sh` (one gain to -14 LUFS, a gentle limiter, mux).
- **`hml-felt/src/felt.js`:** the needle-felt material. **`hml-felt/src/film.js`:** a whole 3D film on one music timeline (stop-motion posing, sub-frame motion blur). **`hml-felt/audio/score.py`:** an orchestral score timed to shots.
- **`reference-edits/tools/strip.py`:** frame-by-frame strips of any video.

## 4. Set up a new machine (do this first on a fresh PC)

Batu uses **Windows 11**. Run `videos/_handoff/setup-windows.ps1` in PowerShell (it explains each step and is safe to re-run), or follow the steps by hand:

1. **System tools:** Git for Windows, Node.js LTS (20+), Python 3.12, ffmpeg (`winget install Git.Git OpenJS.NodeJS.LTS Python.Python.3.12 Gyan.FFmpeg`). A work laptop may block winget or admin installs: ask Batu, or use portable or per-user installers.
2. **Claude Code plugins:**
   - `claude plugin marketplace add lemomo-ai/lemo-opuscar` then `claude plugin install lemo-opuscar@lemolab`. This is the film library: styles, renderer, sampler, TTS, mux.
   - `claude plugin marketplace add heygen-com/hyperframes` then `claude plugin install hyperframes@hyperframes`. This is HTML-to-video editing, ~450 blocks, captions and media tools.
3. **Skills:** `npx skills add LottieFiles/motion-design-skill` and `npx skills add cloudai-x/threejs-skills` (13 three.js skills).
4. **The Lemo-Opuscar library:** clone it to `~/lemo-opuscar` (the setup script does this) and install its tiers from Git Bash or WSL in that folder:
   - core: `sh plugin/skills/lemo-opuscar/scripts/setup.sh deps`
   - plucked strings: `… deps music`
   - TTS and Whisper (captions, word timing): `… deps voice`
   - CC0 orchestral samples: `sh tools/fetch.sh instruments vsco2ce` and `sh tools/fetch.sh instruments vcsl`
5. **Check the GPU:** render one still from any style or project with `node core/render/still.mjs <project> 0 --size 1080x1920`. If the output says `WebGL runs on software rendering`, set `LEMO_ANGLE=d3d11` (native Windows) or `vulkan` / `gl` (WSL) and retry. The library's own docs recommend WSL2 on Windows.

All render tools run **from the library folder** with the project's absolute path. See `$LIB/core/README.md` and `$LIB/TECHNIQUE.md`.

## 5. Styles available for the next video

Batu wants to try more looks (paper-cut, hand-painted and others). The Lemo-Opuscar library ships **~60 styles**, each with a `STYLE.md` style prompt and a demo. Start a new style the library's way: read `$LIB/AGENTS.md`, then the style's `STYLE.md`, then write the treatment.

| Batu's words | Library styles (`$LIB/styles/<slug>/`) |
|---|---|
| **Paper-cut** | `papercut-red` (red paper-cut), `paper-lantern` (paper-cut lightbox), `paper-popup` (pop-up book), `shadow-puppet` |
| **Hand-painted** | `watercolor` (watercolour brush), `impasto` (palette-knife oil), `ink-wash` (Chinese ink), `urban-sketch` (pen and wash), `crayon-book` (crayon picture book) |
| Printmaking | `risograph`, `woodcut`, `engraving`, `silkscreen-poster`, `ukiyoe`, `halftone-dossier`, `stained-glass` |
| Cartoon or 2D | `midcentury-toon`, `rubber-hose`, `cel-anime-80s`, `scifi-toon`, `one-line`, `whiteboard`, `pictogram-motion` |
| 3D or toy | `brick-toy`, `tilt-shift`, `lowpoly-island`, `white-model`, `glass-product`, `hd-2d`; also our own needle-felt (`videos/hml-felt`) |
| Explainers and type | `swiss-motion`, `iso-infographic`, `dataviz`, `game-show`, `art-deco`, `spy-titles`, `caption-news` |

**Which skill to load:**
- **New animated film in a style:** the `lemo-opuscar` skill (it walks through style → treatment → production → delivery).
- **Editing Batu's own footage** (captions, cards, cuts like the olympiad Reel): the `hyperframes` skill (plus `hyperframes:media-use` for music and SFX), or reuse `videos/hml-olympiad-reel/` as the template.
- **Custom 3D materials or shaders:** the `threejs-*` skills.
- **Motion feel** (easing, timing, stagger): the `motion-design` skill.

## 6. Hard-won technical notes

- **Footage quality (Batu's top complaint: "quality worsens after editing, glitches"):** never send footage through the browser.
  - Render only the graphics, losslessly with alpha, and composite them over the original camera file in ffmpeg in ONE encode: x264 CRF 12, BT.709 matrix for the graphics, BT.709 tags.
  - Avoid jump cuts and punch-ins; cover any unavoidable cut with a full-screen graphic.
  - Check with PSNR against the source. Template: `videos/hml-weekend-reel/tools/` (`overlay.mjs`, `composite.sh`, `fidelity.py`).
  - In the composite, put both streams on one exact time base (`settb=1/30,setpts=N` on the take and on the overlay). With `setpts=N/30/TB` the overlay's millisecond timestamps can round so that a frame of the graphics lands a frame late (found on `hml-placement-reel`).
- **Phone audio:** iPhone footage is dual-mono. Never fold to mono with `-ac 1` (it sums L+R, +3 dB, and clips). Use `pan=mono|c0=c0`.
- **Loudness:** Instagram wants -14 LUFS. Use one linear gain plus a look-ahead limiter. Avoid ffmpeg `loudnorm` in dynamic mode on voice.
- **Captions:** align words with faster-whisper `large-v3` (`language='mn'`), passing the transcript as `initial_prompt` per sentence chunk. Compare against what is actually said and flag any differences to Batu.
- **Headless renders:**
  - The still tool times out at 30 s per screenshot. For heavy three.js stills, render inside `init()` and swap the canvas for an `<img>`.
  - An animated `render(t)` can be `async`. Await image decodes so every frame is complete.
- **Safe zones (1080×1920):**
  - keep the top ~220 px, the bottom ~380 px and the right ~140 px clear of key text
  - keep graphics off the face, especially the eyes
- **Fonts and Mongolian:** Unbounded and Pixelify Sans have no Ү ү Ө ө (the browser substitutes a serif). Use Montserrat, Manrope, Caveat or Press Start 2P for any text with those letters, or give Unbounded a Montserrat fallback.
- **Commit to `claude/openstoryline-install-use-mj0u13`.** Large raw footage stays out of git (`src/*.mov`, `src/*.mp4` are ignored per project). Never commit third-party reference videos or art.
