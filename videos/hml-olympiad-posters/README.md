# HML olympiad posters (Hippo, KGL, SilverZone)

Three separate animated posters (9:16, 1080x1920, about 12-15 s each): registration for the olympiad has opened, and HML's olympiad-prep class is enrolling.

**Status:** look board sent (`stills/board_0.jpg`), waiting for Batu to pick a look. Nothing is animated yet.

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
