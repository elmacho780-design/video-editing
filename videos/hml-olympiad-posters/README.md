# HML olympiad posters (Hippo, KGL, SilverZone)

Three separate animated posters (9:16, 1080x1920, about 12-15 s each): registration for the olympiad has opened, and HML's olympiad-prep class is enrolling.

**Status:** Batu picked look B, **Gold medal**. All three are animated (`src/medal.js`) and scored (`audio/score.py`).
- Finals: `renders/hml-<o>-poster.mp4` (15 s, 30 fps, music at -25 LUFS to leave room for Batu's voice-over).
- Also in `renders/`: the music alone (`hml-<o>-music.wav`) for mixing the voice-over, and the last frame as a still poster (`hml-<o>-poster.png`).
- `renders/` is not in git: the files show the olympiad logos.

## Rebuild (from this folder; `LIB=~/lemo-opuscar`)
1. Put the three logos back in `assets/ext/` (`hippo.png`, `kgl.jpg`, `silverzone.jpg`).
2. Cues for the music: `node $LIB/core/render/events.mjs <abs path> --q 'view=medal&o=hippo' --size 1080x1920 --out <abs path>/edit/events_hippo.json` (and `kgl`, `silverzone`).
3. Music: `$LIB/.venv/bin/python audio/score.py`.
4. Picture: `node $LIB/core/render/video.mjs <abs path> --fps 30 --q 'view=medal&o=hippo' --size 1080x1920 --out <abs path>/out/video_hippo.mp4` (each olympiad).
5. Mux: `sh tools/mux.sh`.

## The animation (`src/medal.js`, cues on a 120 BPM grid)
| Time | What happens |
|---|---|
| 0–0.5 s | The medal falls in on its ribbon, lands with a bell, swings, and a confetti burst goes off |
| 1.0 s | БҮРТГЭЛ ЭХЭЛЛЭЭ! punches in |
| 1.5–2.5 s | The olympiad line, the pill and the extra line appear |
| 3 s on | The stages rise as podium steps; the final step is gold, with sparkles |
| 7 s | The HML plate rises and the tree blooms |
| 7.5 s | ЭЛСЭЛТ АВЧ БАЙНА lands |
| 8–9.5 s | The class times, the phone numbers and @hml_english |
| 10 s | The sign-off |
| 10–15 s | Holds for the voice-over |

**Music:** a light "award" cue on CC0 samples (harp, tubular bells, timpani, horn, pizzicato strings, marimba, glockenspiel, xylophone, triangle), one key per poster (Hippo D, KGL F, SilverZone E-flat). It resolves at 13 s and rings out. It is one linear gain to -25 LUFS, with no limiter.

## Looks (`src/looks.js`)
- **A · Boarding pass:** the olympiad as a trip, with a dot map (Natural Earth land, `data/map.json`) and the flight from Ulaanbaatar to the final. The dates are on the ticket, and HML is the check-in stub.
- **B · Gold medal:** a medal on the olympiad's ribbon, with the stages as podium steps.
- **C · Bold type:** a Swiss-style type poster in the olympiad's colours.

## Running it
- Render one poster: `node core/render/still.mjs <project> 0 --size 1080x1920 --q 'view=poster&look=a&o=hippo'` (from the library folder).
- Render the board: `--q view=board --size 1980x3900`. The stills show the olympiad logos, so they are gitignored as well (re-render them).
- The olympiad logos Batu sent sit in `assets/ext/` (gitignored: third-party art). Put them back there to render.

## Facts used (checked 9 Dec 2026) and what Batu should confirm
- **Hippo** ([hippo.mn](https://www.hippo.mn/), [hippo-thecontest.org](https://hippo-thecontest.org/hippo-rounds/)):
  - The 15th edition. Registration in Mongolia runs 2026.11.15 – 2027.02.01.
  - The first 2 rounds are in Mongolia, on paper, at set venues.
  - Later rounds: regional final July 2027 in Indonesia, play-off August 2027 in England, world final October 2027 in Italy.
  - **Confirm:** the dates of rounds 1–2 in Mongolia (the poster says "2027 хавар").
- **KGL Contest** ([assuacademy.com](https://www.assuacademy.com/), the Mongolian organiser; [kglcontest.org](https://www.kglcontest.org/)):
  - Ages 9–17, levels Pre-A1 to B2. Prize up to $500, plus a medal and certificate.
  - Global Finals: 30 Sep – 2 Oct 2027.
  - **Confirm:** the Mongolian 2027 stage dates. The poster uses the 2026 pattern: stage 1 in February and stage 2 in March, both in Ulaanbaatar.
  - **Confirm:** the registration deadline and the Global Finals city (neither published yet).
- **SilverZone** ([silverzone.org](https://www.silverzone.org/)):
  - iOEL is the International Olympiad of English Language, for classes 1–12.
  - Level 3 for schools outside India is held in Dubai (2026-27 session).
  - **No Mongolian dates or organiser found.** The poster says "Огноо удахгүй" (dates soon). Batu to give the Mongolian dates, how to register, and the awards.
- **Logos:** check that HML may show the olympiad logos if it is not an official partner.
- **HML class times** are from the olympiad-prep Reel: weekdays 17:00 and 18:30, weekends 13:00 and 14:30.

## Mongolian for Batu to check (Claude's wording)
- БҮРТГЭЛ ЭХЭЛЛЭЭ! · Олон улсын англи хэлний олимпиад
- ОЛИМПИАДЫН ТАСАЛБАР · ЧЕК-ИН · Оролцогч / Таны хүүхэд · Удаа / 15 дахь · Түвшин · Төрөл
- Олимпиадын бэлтгэл анги · ЭЛСЭЛТ АВЧ БАЙНА · Ажлын өдөр · Амралтын өдөр
- 1–2-р шат · Бүсийн шигшээ · Плей-офф · Дэлхийн финал · Олон улсын шат · Монголд, цаасаар · Гадаадад
- $500 хүртэл шагнал · медаль · сертификат · Медаль · цом · олон улсын сертификат · Огноо удахгүй
- 9–17 насны хүүхдэд · 1–12-р ангийн сурагчдад
