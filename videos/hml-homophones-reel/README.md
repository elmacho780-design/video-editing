# HML homophones Reel

**Status:** finished in look A "Neon sign" (Batu chose it from the three on `stills/board_0.jpg`). Final: `renders/hml-homophones-reel.mp4`
(21.2 s, 54 MB, not in git: rebuild below).

The take: one 16.5 s selfie take in the office at night (HEVC 1080x1920, 496 frames at 30 fps, AAC 44.1 kHz dual-mono, -19.1 LUFS, no cuts).
It came through CapCut/Dreamina (Lavf, `te_is_reencode`); `src/take.mov` is not in git (Batu's Drive link). She says eight pairs of
English homophones, one word a second, and nothing else:

| Pair | Words (she says them at) | The sound (British) | Mongolian (Claude's) |
|---|---|---|---|
| 1 | weak 0.13 s · week 1.06 s | /wiːk/ | сул дорой · долоо хоног |
| 2 | meat 2.07 · meet 3.12 | /miːt/ | мах · уулзах |
| 3 | sale 4.20 · sail 5.21 | /seɪl/ | хямдрал · дарвуул |
| 4 | flower 6.44 · flour 7.52 | /ˈflaʊə/ | цэцэг · гурил |
| 5 | break 8.41 · brake 9.31 | /breɪk/ | эвдэх, хагалах · тоормос |
| 6 | mail 10.39 · male 11.43 | /meɪl/ | шуудан · эрэгтэй |
| 7 | blue 12.46 · blew 13.40 | /bluː/ | цэнхэр · үлээсэн |
| 8 | hear 14.34 · here 15.46 | /hɪə/ | сонсох · энд |

- **Timing:** the times are the voice envelope's onsets (`tools/onsets.py`, `edit/onsets.txt`). Whisper (English, large-v3) hears the same 16 words
  in the same order but puts them about 0.3-0.9 s early.
- **The flip:** the take reads mirrored (the front camera): it is the same teacher, office and app as the IELTS and food idioms takes, with the
  microphone in the same hand. It is shown flipped back. Nothing written in the shot proves it either way.

## The three looks (`src/looks.js`, the pictures in `src/icons.js`)

- **The idea shared by all three:** both words of a pair stay on screen together, with the letters that differ picked out, the sound once, and
  a picture and a Mongolian meaning for each word. Then an end card lists all eight pairs, made to be saved.
- **The pictures:** sixteen drawn in SVG, one per word, rendered three ways: as neon tubes, as layered paper-cut and as enamel (`?view=sheet`).
  They are: a nearly empty battery, a calendar with a 7, a drumstick, two people, a price tag with %, a sailing boat, a flower, a flour sack
  with wheat, a cracked plate, a disc brake, an envelope, the male sign, a blue paint drop, a candle just blown out, an ear and a map pin.
- **Fonts:**
  - Tilt Neon (the neon words), Rubik (the book), Roboto Slab (the lock).
  - Manrope for all Mongolian (Comfortaa was tried; its д and г read as g and z).
  - Noto Sans for the IPA.
- **Layout** (1080x1920, flipped; her head is at about x 330-850, its top at y 700):
  - The pair: y 232-690, above her head.
  - The picture: x 40-340, y 720-1020, on the dark window beside her head.
  - Key text stays out of the top 220 px, the bottom 380 px and the right 140 px.

**A · Neon sign.** A neon sign on smoked navy glass above her head.
- The first word lights up as she says it; its twin waits in dark glass tubes and flickers on with her.
- The letters that differ glow amber, with an amber underline.
- Beside her, the picture is one neon line that re-bends into the next word's picture.
- The end card is a neon wall of all eight pairs.
- Music idea: a late-night groove (vibraphone, electric bass, muted electric guitar).

**B · Pop-up book.** A paper-cut pop-up book above her head, one pair to a spread.
- Each picture pops up off its page in front of a layered paper sun; the word drops on letter by letter, with the letters that differ in orange.
- The sound is on an orange index tab; every new pair is a page turn.
- Music idea: a storybook waltz (harp, glockenspiel, pizzicato).

**C · Letter lock.** A brass and navy combination lock above her head.
- For the twin, only the rings that differ roll round, so the change in spelling is the movement; a new pair spins every ring.
- A gold coin beside her flips between the two pictures; a brass plate carries the sound and the meaning.
- At the end the lock opens ("unlock") and a scroll with all eight pairs rolls out.
- Music idea: a clockwork tune (marimba, pizzicato, woodblock clicks).

In all three scores, both words of a pair get the same note, because they sound the same.

## The edit (look A, `src/edit.js`)

- **The sign** (smoked navy glass above her head, on from the first frame): HOMOPHONES, ижил дуудлагатай үгс and the pair number n/8.
  Each word is a glass tube that fills with light left to right as she says it (2 frames early), flickers as it catches, and hums;
  its twin waits in dark glass underneath and lights when she says it. The letters that differ are amber and underlined, and pulse once
  after the twin lights. The meanings light 0.1 s after each word, the sound (IPA) 0.3 s after the first.
- **Between pairs** (0.2 s before her next first word): the tubes flicker off and the glass is rewired to the next pair.
- **The picture** (x 50-330, y 732-1012, on the dark window): one neon line that draws itself on with the first word and re-bends into the
  twin's picture on the second.
- **The end** (16.45 s, after her last word and smile): the sign switches off and the room goes dark; a neon wall lights row by row:
  8 HOMOPHONES, the eight pairs with their pictures, the HML tree, @hml_english, Хадгалаад аваарай! Her take's last frame is held under it.
- `?view=edit&bg=1` shows the edit over flipped frames from `frames/cam_<n>.jpg` for checks.

## The score (`audio/score.py`)

An original late-night groove in C on CC0 samples (vibraphone, electric bass, muted electric guitar, shaker, cajón, glockenspiel,
triangle): one bar per pair, her first word on beat 1 and its twin on beat 3, so the bars stretch with her (98-135 BPM).
Chords Dm9 G13 Cmaj9 A7(b9) | Dm9 G13 Em7 A7. Each word gets a vibraphone note with a glockenspiel sparkle as its tube lights, the SAME
note for both words of a pair (F E D C# E F G A across the eight). At the end the band stops on a low Dm9 as the room goes dark, the wall
lights on a glockenspiel arpeggio over G13, the tree lands on Cmaj9 and the groove carries on softly to a little button.
The music sits at one level, 18 dB under her speech (no ducking), and lifts 10 dB for the end card. Her voice is the take's own track,
untouched; nothing had to dip (the sum peaks at -2.6 dBFS, as her recording does).

## Checks (`tools/fidelity.py`)

- PSNR on the pixels the graphics leave alone: mean 49.2 dB, min 47.5 dB, no frame under 45 dB (494 of 496 measured).
- 0 misplaced or frozen frames; audio sync +0.0 ms; 636 frames at 30 fps.
- Loudness -19.4 LUFS, peak -2.6 dBFS: the take's own level (-19.1 LUFS), since her voice is not re-levelled. Instagram's -14 would
  need a gain on her voice; one gain can be added if Batu wants it louder.

## For Batu to check

- **Which look:** A, B or C.
- **The Mongolian** (all Claude's): the sixteen meanings above, "ижил дуудлагатай үгс" (homophones) and "Хадгалаад аваарай!" (save it).
- **"break":** shown as эвдэх, хагалах (to break). It also means завсарлага (a break, a rest); one meaning keeps it simple.
- **"sail":** shown as дарвуул (a sail, the noun); the verb would be "далбаат онгоцоор явах".
- **"blew":** shown as үлээсэн (the past of blow).
- **The sounds:** in British IPA (/ˈflaʊə/, /hɪə/); American would be /ˈflaʊər/, /hɪr/.
- **The end card:** it has @hml_english but no phone numbers (it is a lesson, not an ad); they can be added.
- **The flip** (see above).
- **Loudness:** kept at the take's own level (-19.4 LUFS); see Checks.

## Rebuild

```
LIB=~/lemo-opuscar; P=$PWD   # this folder
# the take: src/take.mov (Batu's Drive link); the frames: ffmpeg -i src/take.mov -vf "select=eq(n\,<n>),hflip" -frames:v 1 frames/f_<n>.jpg
#   (5 digits; n = 14 34 105 186 300 495)
cd $LIB && for L in a b c; do node core/render/still.mjs $P 0 1 2 3 4 5 --size 1080x1920 --q "view=frames&look=$L" --out $P/stills/src --prefix ${L}_; done
node core/render/still.mjs $P 0 --size 2940x3290 --q 'view=board' --out $P/stills --prefix board_
# the final
node core/render/events.mjs $P --q 'view=edit' --size 1080x1920 --out $P/edit/events.json   # the cues (window.EV)
cd $P && $LIB/.venv/bin/python audio/score.py          # audio/out/final.wav
node tools/overlay.mjs . --workers 4                    # out/overlay.mkv, lossless with alpha (~2.5 min)
sh tools/composite.sh                                   # renders/hml-homophones-reel.mp4, one encode, flipped back
$LIB/.venv/bin/python tools/fidelity.py                 # the checks
```
