# HML winter-break poster

A 15 s animated poster (9:16, 1080x1920, 30 fps), made like the olympiad posters:
- **Сурагчдын өвлийн амралтад зориулсан ЭРЧИМЖҮҮЛСЭН СУРГАЛТ ЗАРЛАГДЛАА!**
- Monday, Wednesday and Friday, 13:00–14:30 and 14:30–16:00.
- HML's phones and Instagram.

Batu asked for a New Year, holiday feel, plus a students' winter-break feel to stand apart from other centres' New Year posters.

**Status:** Batu picked look A, **Classroom window**. It is animated (`src/window.js`) and scored (`audio/score.py`).

## Finals (`renders/`)

| File | What |
|---|---|
| `hml-winter-poster.mp4` | The poster with its music at a normal level (-16 LUFS) |
| `hml-winter-poster_vo.mp4` | The same with the music at -25 LUFS, to leave room for a voice-over |
| `hml-winter-music.wav`, `hml-winter-music_vo.wav` | The music alone (24-bit), for mixing a voice-over |
| `hml-winter-poster.png` | The last frame as a still poster |

## The look: a classroom window at dusk
Kids' cut-paper snowflakes and a paper chain are taped to a frosted window, with the city lights and the snow outside.
- The holiday is in the light, the snow and the far-off fireworks.
- The winter break is in things school children make.
- It avoids the usual New Year kit (red and gold baubles, fir trees, Santa) that other centres use.

## The animation (`src/window.js`)
Cues are on a waltz grid: 120 BPM in 3/4, so a beat is 0.5 s and a bar is 1.5 s.

| Time | What happens |
|---|---|
| 0–1.3 s | The paper chain is hung link by link and the frost creeps in. The little snowflakes unfold. The kicker strip is stuck on, then the title, one cut-out letter at a time |
| 1.5 s | ЗАРЛАГДЛАА! is slapped on and the glass shivers |
| 3.0 / 3.5 / 4.0 s | One big snowflake per day unfolds, one per beat, and the day lands in its middle |
| 4.5 / 5.0 s | The two time tags are dropped on and taped |
| 6.0–8.5 s | The HML badge appears and the tree blooms on it. Then the name, Бүртгүүлэх, each phone number and @hml_english |
| 9 s on | The title does a little wave. Far-off fireworks go up over the city. The phones pulse at 10.5 s and the day flakes twinkle at 12–13 s. It holds to 15 s |

Throughout, it snows outside, the city lights twinkle, a few windows switch on and off, and the chain sways. The last frame is the board's look A.

## The music (`audio/score.py`)
A small winter waltz in G major on CC0 samples: harp, glockenspiel, vibraphone, marimba, pizzicato strings, sleigh bells, tubular bells, hand chimes, timpani, woodblock and triangle. Every cue is written to the picture:
- the title letters are a glockenspiel run;
- the stamp lands on the full chord;
- each day is a harp arpeggio plus a bell;
- the phone numbers climb a little tune;
- the fireworks are soft distant drums with glockenspiel glitter;
- it comes home on G at 13.5 s and rings out.

There are two levels. Each uses one linear gain, with no compression or loudnorm:
- normal: -16 LUFS, peaks under -1.5 dBFS (the limiter never acts);
- voice-over: -25 LUFS.

## Rebuild (from this folder; `LIB=~/lemo-opuscar`)
1. Cues: `node $LIB/core/render/events.mjs <abs path> --q 'view=window' --size 1080x1920 --out <abs path>/edit/events.json`
2. Music: `$LIB/.venv/bin/python audio/score.py`
3. Picture: `node $LIB/core/render/video.mjs <abs path> --fps 30 --workers 4 --q 'view=window' --size 1080x1920 --out <abs path>/out/video.mp4` (about 80 s)
4. Mux: `sh tools/mux.sh`

Other views:
- One still: `node $LIB/core/render/still.mjs <abs path> 3.3 --size 1080x1920 --q 'view=window'`.
- The three looks: `--q 'view=poster&look=a|b|c'`.
- The board: `--q view=board --size 1980x1530`, from `stills/src/<k>_0.jpg`.

## Looks (`src/looks.js`, board `stills/board_0.jpg`)
- **A · Classroom window** (chosen).
- **B · Knitted:** the whole poster is a winter jumper; the title is knitted in, and the details are felt patches.
- **C · Ice rink:** fireworks over the city, the days on the rink boards, the times and the HML tree painted under the ice.

## For Batu to check
- **Mongolian (Claude's spelling):**
  - "өвлийн" (the brief had "өвөлийн").
  - "амралтад" (the brief had "амралтанд").
  - Both are the standard written forms; change them back if he prefers.
- **Additions:**
  - "Бүртгүүлэх" (register) was added before the phones.
  - The times are written 24-hour (13:00–16:00) so nobody reads them as night.
- **Not on the poster:** a subject, ages or levels, the start date, a price.
  - The 2026-27 school winter break runs 28 Dec 2026 – 17 Jan 2027 (ikon.mn, 7 Dec 2026).
  - Ulaanbaatar has a self-study week on 21–25 Dec.
