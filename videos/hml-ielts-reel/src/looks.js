// Three candidate looks for the "Beginner vs IELTS" Reel, shown on five beats of the real take (style frames for Batu to choose from).
// The take is flipped back (it was filmed mirrored, like the Hippo take), which puts her on the right half and leaves the left
// half (the windows) free. Layout shared by all three looks:
//   title strip  y 236-326 (BEGINNER vs IELTS, there from the first frame)
//   hero         y 340-690 (the pair she is saying now: the beginner word struck out, the IELTS word big, its Mongolian meaning)
//   list         x 44-520, y 730-1510 (every pair she has said, building up beside her; her face is at x 600-920)
// Safe zones: nothing key in the top 220 px, the bottom 380 px (y > 1540) or the right 140 px (x > 940), nothing on her face.
// All Mongolian here is Claude's wording or Claude's reading of the take, for Batu to check.

export const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec', INK = '#0d1c40';
export const PAIRS = [
  ['good', 'excellent', 'онц сайн'],
  ['bad', 'awful', 'аймшигтай'],
  ['interesting', 'fascinating', 'сэтгэл татам'],
  ['beautiful', 'stunning', 'гайхалтай гоё'],
  ['small', 'tiny', 'өчүүхэн'],
  ['big', 'massive', 'асар том'],
  ['smart', 'brilliant', 'гарамгай'],
];
export const QUIZ = ['angry', 'annoying'];
export const T = {
  ask: ['*Angry* болон *annoying*', 'дээр юу гэж хэлэх вэ?'],
  cta: 'Комментод үлдээгээрэй!', ig: '@hml_english',
};
// beats: 0 the hook (good -> excellent, 0.9 s), 1 beautiful -> stunning (7.9 s), 2 smart -> brilliant (14.8 s),
// 3 the quiz (angry, annoying, 17.5 s), 4 the comment call (20.3 s)
export const BEATS = [
  { img: 'frames/f_00027.jpg', hero: 0, list: 0 },
  { img: 'frames/f_00237.jpg', hero: 3, list: 3 },
  { img: 'frames/f_00444.jpg', hero: 6, list: 6 },
  { img: 'frames/f_00525.jpg', hero: 'quiz', list: 7 },
  { img: 'frames/f_00609.jpg', hero: 'cta', list: 7, quiz: true },
];
export const LIST = { x: 44, y: 730, w: 476, row: 86 };

const kw = (s, c) => s.replace(/\*([^*]+)\*/g, `<b style="color:${c}">$1</b>`);
const tree = (x, y, w, extra = '') => `<img src="assets/hml-tree.png" class="abs" style="left:${x}px;top:${y}px;width:${w}px;${extra}">`;
const GRAIN = `url('data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .25  0 0 0 .35 0"/></filter><rect width="260" height="260" filter="url(#n)"/></svg>')}')`;
// a marker strike through a word (sits inside a position:relative word box)
const strike = (c = ORANGE, sw = 6, top = 46, rot = -3) => `<svg style="position:absolute;left:-6%;width:112%;top:${top}%;height:24%;overflow:visible;transform:rotate(${rot}deg)" viewBox="0 0 100 20" preserveAspectRatio="none" fill="none">
  <path d="M1 13C22 8 40 14 60 9S88 6 99 8" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
const sparkle = (x, y, s, c = '#ffe3a1', rot = 0) => `<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg)" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z" fill="${c}"/></svg>`;
// a hand-drawn arrow, drawn in a w x h box from its left-top towards its right-bottom
const arrow = (x, y, w, h, c = ORANGE, sw = 7, rot = 0) => `<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);overflow:visible" width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 8C40 2 78 18 86 78" vector-effect="non-scaling-stroke"/><path d="M66 64L86 84L97 58" vector-effect="non-scaling-stroke"/></svg>`;
const bubble = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="vertical-align:-0.16em"><path d="M14 14h72a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8H44L24 92V74H14a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z" fill="${c}"/><circle cx="32" cy="45" r="7" fill="${NAVY}"/><circle cx="50" cy="45" r="7" fill="${NAVY}"/><circle cx="68" cy="45" r="7" fill="${NAVY}"/></svg>`;
const ARW = `<svg width="40" height="30" viewBox="0 0 40 30" fill="none" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16C14 13 22 14 33 15M24 6L34 15L24 24"/></svg>`;
const GOLD = 'linear-gradient(180deg,#fff3cf 0%,#ffd98a 30%,#f5a93a 58%,#d9862a 72%,#ffe2a0 100%)';

// ================================================================ A · Glow-up: a pencil scrap of paper vs a navy card in gold foil
const A = {
  name: 'A · Glow-up',
  about: 'The beginner word in pencil on a scrap of notebook paper, struck out in orange; the IELTS word in gold foil on a navy card. Calm, premium, typographic.',
  css: `
  .scrap { position:absolute; filter:drop-shadow(0 8px 10px rgba(0,0,0,.4)); }
  .scrap > div { background:#f3efe6; background-image:${GRAIN}, repeating-linear-gradient(180deg, transparent 0 27px, rgba(80,120,190,.3) 27px 29px); color:#6b717d;
    font:600 60px Caveat; line-height:1; padding:12px 26px 16px; white-space:nowrap; clip-path:polygon(0 6%,6% 0,22% 5%,41% 0,63% 4%,82% 0,100% 5%,98% 50%,100% 96%,78% 100%,55% 95%,33% 100%,12% 96%,0 100%,2% 52%); }
  .scrap .w { position:relative; display:inline-block; }
  .gold { position:absolute; background:${NAVY}; border-radius:18px; box-shadow:0 0 0 4px #e8ab45, 0 0 0 8px ${NAVY}, 0 0 0 10px rgba(255,214,140,.55), 0 20px 34px rgba(0,0,0,.55); }
  .gold::before { content:''; position:absolute; inset:0; border-radius:18px; background:radial-gradient(120% 90% at 20% 0%, rgba(255,255,255,.12), transparent 60%); }
  .gt { font:400 120px 'DM Serif Display'; line-height:1.02; background:${GOLD}; -webkit-background-clip:text; background-clip:text; color:transparent; white-space:nowrap; filter:drop-shadow(0 3px 0 rgba(0,0,0,.35)); }
  .gl { font:700 34px Manrope; color:${CREAM}; white-space:nowrap; letter-spacing:.3px; }
  .seal { position:absolute; background:${GOLD}; color:${NAVY}; font:900 24px Montserrat; letter-spacing:2px; padding:8px 16px 9px; border-radius:30px; box-shadow:0 6px 10px rgba(0,0,0,.35); }
  .vs { width:76px; height:76px; border-radius:50%; background:${ORANGE}; color:${CREAM}; font:italic 900 34px Montserrat; display:flex; align-items:center; justify-content:center; box-shadow:0 8px 14px rgba(0,0,0,.4); flex:none; }
  .row { position:absolute; left:${LIST.x}px; width:${LIST.w}px; height:74px; display:flex; align-items:center; }`,
  scrap: (word, size, struck, extra = '') => `<div class="scrap" style="${extra}"><div style="font-size:${size}px"><span class="w">${word}${struck ? strike(ORANGE, Math.max(4, size / 9)) : ''}</span></div></div>`,
  title() {
    return `<div class="abs" style="left:490px;top:240px;transform:translateX(-50%);width:max-content;display:flex;align-items:center;gap:20px">
      ${A.scrap('beginner', 64, false, 'position:relative;transform:rotate(-3deg)')}
      <div class="vs">vs</div>
      <div class="gold" style="position:relative;padding:4px 30px 10px"><div class="gt" style="font-size:72px">IELTS</div></div></div>`;
  },
  hero(p) {
    const [b, w, m] = PAIRS[p];
    return A.scrap(b, 76, true, 'left:80px;top:356px;transform:rotate(-4deg)')
      + arrow(390, 360, 120, 96, ORANGE, 7, -8)
      + `<div class="gold" style="left:70px;top:476px;width:860px;height:206px;display:flex;flex-direction:column;align-items:center;justify-content:center">
          <div class="gt" data-fit="780">${w[0].toUpperCase() + w.slice(1)}</div><div class="gl" style="margin-top:4px">${m}</div></div>`
      + `<div class="seal" style="left:806px;top:452px;transform:rotate(6deg)">IELTS</div>`
      + sparkle(60, 640, 54, '#ffe3a1', 0) + sparkle(890, 610, 34, '#ffd27a', 20);
  },
  quiz() {
    let h = `<div class="abs" style="left:490px;top:346px;transform:translateX(-50%);text-align:center;font:800 44px Manrope;line-height:1.22;color:${CREAM};white-space:nowrap;text-shadow:0 3px 12px rgba(0,0,0,.8)">${T.ask.map((s) => kw(s, AMBER)).join('<br>')}</div>`;
    QUIZ.forEach((q, i) => {
      const y = 482 + i * 112;
      h += A.scrap(q, 62, false, `left:${i ? 70 : 120}px;top:${y}px;transform:rotate(${i ? 2 : -3}deg)`)
        + `<div class="gold" style="left:520px;top:${y + 4}px;width:300px;height:88px;display:flex;align-items:center;justify-content:center"><div class="gt" style="font-size:78px;letter-spacing:10px">???</div></div>`
        + arrow(i ? 370 : 360, y + 14, 120, 50, ORANGE, 6, -24);
    });
    return h;
  },
  cta() {
    return `<div class="gold" style="left:70px;top:392px;width:860px;height:250px">
        ${tree(40, 40, 170)}
        <div class="abs" style="left:236px;top:44px;font:900 50px Montserrat;color:${CREAM};white-space:nowrap" data-fit="590">${bubble(AMBER, 54)} Комментод</div>
        <div class="abs" style="left:236px;top:108px;font:900 50px Montserrat;color:${CREAM};white-space:nowrap" data-fit="590">үлдээгээрэй!</div>
        <div class="abs gt" style="left:236px;top:168px;font-size:56px">${T.ig}</div></div>`
      + sparkle(890, 360, 44, '#ffe3a1', 10) + sparkle(56, 610, 40, '#ffd27a', 0);
  },
  row(p, k) {
    const [b, w] = PAIRS[p], y = LIST.y + k * LIST.row;
    return `<div class="row" style="top:${y}px">
      <div style="width:184px;display:flex;justify-content:center">${A.scrap(b, 40, true, `position:relative;transform:rotate(${k % 2 ? 2 : -2}deg)`).replace('padding:12px 26px 16px', '')}</div>
      <div style="width:40px;height:30px;position:relative">${ARW}</div>
      <div class="gold" style="position:relative;padding:2px 18px 6px;border-radius:12px"><div class="gt" style="font-size:48px" data-fit="210">${w}</div></div></div>`;
  },
  qrow(q, k) {
    const y = LIST.y + k * LIST.row;
    return `<div class="row" style="top:${y}px">
      <div style="width:184px;display:flex;justify-content:center">${A.scrap(q, 40, false, `position:relative;transform:rotate(${k % 2 ? 2 : -2}deg)`)}</div>
      <div style="width:40px;height:30px;position:relative">${ARW}</div>
      <div class="gold" style="position:relative;padding:2px 22px 6px;border-radius:12px"><div class="gt" style="font-size:48px;letter-spacing:4px">???</div></div></div>`;
  },
};

// ================================================================ B · Rare cards: a grey "common" card traded up for a holographic "rare" one
const HOLO = `linear-gradient(118deg, transparent 18%, rgba(255,176,46,.55) 32%, rgba(242,88,31,.45) 40%, rgba(255,120,190,.38) 48%, rgba(110,210,255,.45) 56%, rgba(160,255,200,.32) 63%, transparent 76%),
  repeating-linear-gradient(58deg, rgba(255,255,255,.09) 0 5px, transparent 5px 13px)`;
const STARS = `radial-gradient(circle at 20% 30%, rgba(255,240,200,.9) 0 1.6px, transparent 2.4px), radial-gradient(circle at 70% 60%, rgba(255,240,200,.8) 0 1.4px, transparent 2.2px), radial-gradient(circle at 45% 85%, rgba(255,240,200,.7) 0 1.2px, transparent 2px)`;
const B = {
  name: 'B · Rare cards',
  about: 'Collectible cards: the beginner word is a grey COMMON card, the IELTS word a holographic RARE card. The list is a binder she fills; the quiz words are face-down cards for the comments.',
  css: `
  .cc { position:absolute; background:#d8dade; background-image:${GRAIN}; border-radius:18px; box-shadow:inset 0 0 0 4px #c3c7cf, inset 0 0 0 7px #eceef1, 0 16px 26px rgba(0,0,0,.5); color:#5d6472; overflow:hidden; }
  .cc .hd { position:absolute; left:0; right:0; top:14px; text-align:center; font:800 20px Montserrat; letter-spacing:5px; color:#8c929e; }
  .cc .w { position:relative; display:inline-block; font:800 56px Manrope; white-space:nowrap; }
  .rc { position:absolute; border-radius:22px; padding:7px; background:linear-gradient(135deg,#ffe2a0,#e39a32 30%,#fff1c9 50%,#d07a22 72%,#ffd98a); box-shadow:0 22px 36px rgba(0,0,0,.6); }
  .rc > .in { position:relative; width:100%; height:100%; border-radius:16px; overflow:hidden; background:radial-gradient(120% 100% at 30% 10%, #284a96 0%, ${NAVY} 45%, ${INK} 100%); }
  .rc .holo { position:absolute; inset:0; background:${HOLO}; mix-blend-mode:screen; }
  .rc .st { position:absolute; inset:0; background:${STARS}; background-size:90px 90px, 130px 130px, 70px 70px; opacity:.8; }
  .rc .w { font:400 116px 'DM Serif Display'; color:#fff7e4; white-space:nowrap; line-height:1; text-shadow:0 0 22px rgba(255,190,80,.55), 0 4px 0 rgba(0,0,0,.35); }
  .badge { position:absolute; font:900 22px Montserrat; letter-spacing:2px; color:${NAVY}; background:linear-gradient(180deg,#ffe2a0,${AMBER}); padding:7px 14px 8px; border-radius:10px; white-space:nowrap; }
  .rib { position:absolute; left:0; right:0; bottom:0; height:58px; background:rgba(8,16,40,.72); color:${AMBER}; font:700 32px Manrope; display:flex; align-items:center; justify-content:center; white-space:nowrap; }
  .back { position:absolute; border-radius:22px; padding:7px; background:linear-gradient(135deg,#ffe2a0,#e39a32 30%,#fff1c9 50%,#d07a22 72%,#ffd98a); box-shadow:0 22px 36px rgba(0,0,0,.6); }
  .back > .in { position:relative; width:100%; height:100%; border-radius:16px; overflow:hidden; background:${NAVY};
    background-image:repeating-linear-gradient(45deg, rgba(255,176,46,.16) 0 3px, transparent 3px 22px), repeating-linear-gradient(-45deg, rgba(255,176,46,.16) 0 3px, transparent 3px 22px); }
  .slot { position:absolute; border-radius:16px; border:4px dashed rgba(251,246,236,.45); }`,
  common(x, y, w, h, word, size, rot, struck = true) {
    return `<div class="cc" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)"><div class="hd">COMMON</div>
      <div style="position:absolute;inset:44px 0 30px;display:flex;align-items:center;justify-content:center"><span class="w" style="font-size:${size}px" data-fit="${w - 50}">${word}${struck ? strike(ORANGE, 6) : ''}</span></div>
      <div style="position:absolute;left:0;right:0;bottom:14px;text-align:center;font:900 20px Montserrat;color:#9aa0ab;letter-spacing:6px">●</div></div>`;
  },
  rare(x, y, w, h, word, size, gloss, rot, badge = '★★★ IELTS') {
    return `<div class="rc" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)"><div class="in"><div class="st"></div><div class="holo"></div>
      ${badge ? `<div class="badge" style="left:16px;top:14px">${badge}</div>` : ''}
      <div style="position:absolute;left:0;right:0;top:${gloss ? 30 : 18}px;bottom:${gloss ? 58 : 0}px;display:flex;align-items:center;justify-content:center"><div class="w" style="font-size:${size}px" data-fit="${w - 70}">${word}</div></div>
      ${gloss ? `<div class="rib">${gloss}</div>` : ''}</div></div>`;
  },
  back(x, y, w, h, label, rot) {
    return `<div class="back" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)"><div class="in">
      ${tree(w / 2 - 95, h / 2 - 90, 190, 'opacity:.28')}
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 130px Montserrat;color:${AMBER};text-shadow:0 6px 0 rgba(0,0,0,.35)">?</div>
      <div style="position:absolute;left:16px;top:14px;background:${CREAM};color:${NAVY};font:800 34px Manrope;padding:4px 16px 6px;border-radius:10px;transform:rotate(-3deg)">${label}</div></div></div>`;
  },
  title() {
    return `<div class="abs" style="left:490px;top:244px;transform:translateX(-50%);width:max-content;display:flex;align-items:center;gap:22px">
      <div class="cc" style="position:relative;padding:12px 26px 14px;border-radius:14px;transform:rotate(-3deg)"><div style="font:900 50px Montserrat;color:#6a717f;letter-spacing:1px">BEGINNER</div></div>
      <div style="font:italic 900 40px Montserrat;color:${CREAM};text-shadow:0 3px 10px rgba(0,0,0,.7)">vs</div>
      <div class="rc" style="position:relative;padding:5px;border-radius:16px;transform:rotate(3deg)"><div class="in" style="padding:8px 26px 10px;border-radius:12px"><div class="holo"></div><div style="position:relative;font:900 50px Montserrat;color:#fff7e4;letter-spacing:2px;text-shadow:0 0 14px rgba(255,190,80,.6)">IELTS ★</div></div></div></div>`;
  },
  hero(p) {
    const [b, w, m] = PAIRS[p];
    return B.common(56, 394, 290, 216, b, 54, -8)
      + B.rare(340, 360, 584, 320, w, 116, m, 3)
      + `<div class="abs" style="left:296px;top:604px;width:70px;height:70px;border-radius:50%;background:${ORANGE};color:${CREAM};font:900 40px Montserrat;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 14px rgba(0,0,0,.45)">→</div>`;
  },
  quiz() {
    return `<div class="abs" style="left:490px;top:340px;transform:translateX(-50%);text-align:center;font:800 42px Manrope;line-height:1.2;color:${CREAM};white-space:nowrap;text-shadow:0 3px 12px rgba(0,0,0,.85)">${T.ask.map((s) => kw(s, AMBER)).join('<br>')}</div>`
      + B.back(80, 466, 390, 220, 'angry', -4) + B.back(510, 462, 400, 220, 'annoying', 3);
  },
  cta() {
    return `<div class="rc" style="left:70px;top:378px;width:860px;height:280px;transform:rotate(-1.5deg)"><div class="in"><div class="st"></div><div class="holo"></div>
      ${tree(34, 50, 180)}
      <div class="abs" style="left:240px;top:46px;font:900 50px Montserrat;color:#fff7e4;white-space:nowrap">${bubble(AMBER, 54)} Комментод</div>
      <div class="abs" style="left:240px;top:110px;font:900 50px Montserrat;color:#fff7e4;white-space:nowrap">үлдээгээрэй!</div>
      <div class="abs" style="left:240px;top:178px;font:400 56px 'DM Serif Display';color:${AMBER}">${T.ig}</div></div></div>`;
  },
  cell(k) { return [LIST.x + (k % 2) * 248, LIST.y + Math.floor(k / 2) * 156]; },
  row(p, k) {
    const [b, w] = PAIRS[p], [x, y] = B.cell(k);
    return `<div class="rc" style="left:${x}px;top:${y}px;width:228px;height:140px;padding:5px;border-radius:16px;box-shadow:0 12px 20px rgba(0,0,0,.55)"><div class="in" style="border-radius:12px"><div class="st"></div><div class="holo"></div>
      <div style="position:absolute;left:10px;top:8px;font:700 22px Manrope;color:#5d6472;background:#d8dade;padding:1px 9px 3px;border-radius:7px"><span style="position:relative;display:inline-block">${b}${strike(ORANGE, 3)}</span></div>
      <div style="position:absolute;right:12px;top:10px;font:900 16px Montserrat;color:${AMBER};letter-spacing:1px">★★★</div>
      <div style="position:absolute;left:0;right:0;top:40px;bottom:6px;display:flex;align-items:center;justify-content:center"><div class="w" style="font-size:50px" data-fit="200">${w}</div></div></div></div>`;
  },
  qrow(q, k) {
    const [x, y] = B.cell(k);
    return `<div class="back" style="left:${x}px;top:${y}px;width:228px;height:140px;padding:5px;border-radius:16px;box-shadow:0 12px 20px rgba(0,0,0,.55)"><div class="in" style="border-radius:12px">
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 70px Montserrat;color:${AMBER}">?</div>
      <div style="position:absolute;left:10px;top:8px;background:${CREAM};color:${NAVY};font:800 24px Manrope;padding:2px 10px 4px;border-radius:8px">${q}</div></div></div>`;
  },
  empty(k) { const [x, y] = B.cell(k); return `<div class="slot" style="left:${x}px;top:${y}px;width:220px;height:132px"></div>`; },
};

// ================================================================ C · Word tree: HML's tree grows a flower for every word (cut paper, the logo's orange-to-amber)
const PETAL = 'M0 0C-34 -14 -44 -70 0 -92C44 -70 34 -14 0 0Z';
const flower = (cx, cy, r, open = 1, centre = NAVY, id = 'f') => {
  // r = petal length in px; five petals cut from orange-to-amber paper, a second smaller ring, a navy centre
  const s = r / 92;
  let p = `<svg class="abs" style="left:${cx - r * 1.2}px;top:${cy - r * 1.2}px;overflow:visible;filter:drop-shadow(0 5px 5px rgba(0,0,0,.4))" width="${r * 2.4}" height="${r * 2.4}" viewBox="${-r * 1.2} ${-r * 1.2} ${r * 2.4} ${r * 2.4}">
    <defs><linearGradient id="${id}g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${ORANGE}"/><stop offset="1" stop-color="${AMBER}"/></linearGradient>
    <linearGradient id="${id}h" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffcf6b"/><stop offset="1" stop-color="#fff0c4"/></linearGradient></defs>`;
  for (let i = 0; i < 6; i++) p += `<path d="${PETAL}" fill="url(#${id}g)" transform="rotate(${i * 60 - 8}) scale(${s * open},${s})"/>`;
  for (let i = 0; i < 6; i++) p += `<path d="${PETAL}" fill="url(#${id}h)" transform="rotate(${i * 60 + 22}) scale(${s * 0.5 * open},${s * 0.5})"/>`;
  return p + `<circle r="${r * 0.2}" fill="${centre}"/><circle r="${r * 0.07}" fill="${AMBER}"/></svg>`;
};
const bud = (cx, cy, r, id = 'b') => `<svg class="abs" style="left:${cx - r}px;top:${cy - r * 1.4}px;overflow:visible;filter:drop-shadow(0 4px 4px rgba(0,0,0,.4))" width="${r * 2}" height="${r * 2.4}" viewBox="-50 -70 100 120">
  <defs><linearGradient id="${id}g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${ORANGE}"/><stop offset="1" stop-color="${AMBER}"/></linearGradient></defs>
  <path d="M0 40C-30 30 -34 -20 0 -66C34 -20 30 30 0 40Z" fill="url(#${id}g)"/><path d="M0 40C-14 20 -14 -20 0 -50" stroke="#ffe2a0" stroke-width="4" fill="none"/><path d="M-24 34C-10 50 10 50 24 34" stroke="${ORANGE}" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
const leaf = (x, y, s, rot, id) => `<svg class="abs" style="left:${x - 40 * s}px;top:${y - 20 * s}px;overflow:visible;transform:rotate(${rot}deg);transform-origin:${40 * s}px ${20 * s}px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))" width="${80 * s}" height="${40 * s}" viewBox="0 0 80 40">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${ORANGE}"/><stop offset="1" stop-color="${AMBER}"/></linearGradient></defs>
  <path d="M2 20C20 0 56 0 78 20C56 40 20 40 2 20Z" fill="url(#${id})"/><path d="M6 20H70" stroke="#ffe2a0" stroke-width="2.5"/></svg>`;
const C = {
  name: 'C · Word tree',
  about: 'HML\'s brain-tree, in cut paper and the logo\'s orange-to-amber: every IELTS word opens as a flower and the stem grows a little taller beside her. The quiz words are buds still to open.',
  css: `
  .tag { position:absolute; background:${CREAM}; background-image:${GRAIN}; color:${NAVY}; border-radius:6px; box-shadow:0 3px 0 #e2d6bb, 0 12px 20px rgba(0,0,0,.45); }
  .ban { position:absolute; background:${CREAM}; background-image:${GRAIN}; color:${NAVY}; filter:drop-shadow(0 14px 18px rgba(0,0,0,.5));
    clip-path:polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%); }
  .sw { font:400 110px 'DM Serif Display'; color:${NAVY}; white-space:nowrap; line-height:1; }
  .old { position:relative; display:inline-block; font:700 30px Manrope; color:#767c88; white-space:nowrap; }`,
  title() {
    return `<div class="ban" style="left:70px;top:240px;width:860px;height:86px"></div>
      <div class="abs" style="left:490px;top:240px;height:86px;transform:translateX(-50%);width:max-content;display:flex;align-items:center;gap:18px;white-space:nowrap">
        <div style="width:40px;height:56px;position:relative">${bud(20, 40, 18, 'tb')}</div>
        <div style="font:900 50px Montserrat;color:#7c828e;letter-spacing:1px">BEGINNER</div>
        <div style="font:italic 900 36px Montserrat;color:${ORANGE}">vs</div>
        <div style="font:900 50px Montserrat;color:${NAVY};letter-spacing:1px">IELTS</div>
        <div style="width:56px;height:56px;position:relative">${flower(28, 28, 26, 1, NAVY, 'tf')}</div></div>`;
  },
  hero(p) {
    const [b, w, m] = PAIRS[p];
    return leaf(150, 650, 1.5, 120, 'hl1') + leaf(260, 640, 1.2, 50, 'hl2')
      + flower(200, 520, 125, 1, NAVY, 'hf')
      + `<div class="tag" style="left:360px;top:368px;padding:6px 18px 8px;transform:rotate(-3deg)"><span class="old" style="font-size:44px">${b}${strike(ORANGE, 6)}</span></div>`
      + `<div class="ban" style="left:340px;top:448px;width:590px;height:200px"></div>
         <div class="abs" style="left:340px;top:448px;width:590px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center">
           <div class="sw" data-fit="500">${w}</div><div style="font:700 34px Manrope;color:${ORANGE};margin-top:4px;white-space:nowrap">${m}</div></div>`;
  },
  quiz() {
    return `<div class="abs" style="left:490px;top:342px;transform:translateX(-50%);text-align:center;font:800 42px Manrope;line-height:1.2;color:${CREAM};white-space:nowrap;text-shadow:0 3px 12px rgba(0,0,0,.85)">${T.ask.map((s) => kw(s, AMBER)).join('<br>')}</div>`
      + [0, 1].map((i) => {
        const x = i ? 520 : 90, y = 470;
        return bud(x + 70, y + 120, 62, 'qb' + i)
          + `<div class="tag" style="left:${x + 150}px;top:${y + 34}px;padding:8px 22px 10px;transform:rotate(${i ? 3 : -3}deg)"><div style="font:400 60px 'DM Serif Display';color:${NAVY};white-space:nowrap">${QUIZ[i]}</div>
             <div style="font:900 44px Montserrat;color:${ORANGE};text-align:center;letter-spacing:6px">→ ???</div></div>`;
      }).join('');
  },
  cta() {
    return `<div class="ban" style="left:70px;top:380px;width:860px;height:270px"></div>
      ${tree(120, 410, 200)}
      <div class="abs" style="left:350px;top:414px;font:900 50px Montserrat;color:${NAVY};white-space:nowrap">${bubble(ORANGE, 54)} Комментод</div>
      <div class="abs" style="left:350px;top:478px;font:900 50px Montserrat;color:${NAVY};white-space:nowrap">үлдээгээрэй!</div>
      <div class="abs" style="left:350px;top:546px;font:400 60px 'DM Serif Display';color:${ORANGE}">${T.ig}</div>`;
  },
  // the list grows upwards: the first pair is at the bottom, each new one opens above it, like a stem growing
  ny: (k) => 1462 - k * LIST.row,
  stem(n) {
    if (!n) return '';
    const top = C.ny(n - 1) - 30;
    let h = `<svg class="abs" style="left:0;top:0;overflow:visible;filter:drop-shadow(0 4px 4px rgba(0,0,0,.4))" width="200" height="1920">
      <defs><linearGradient id="stg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${ORANGE}"/><stop offset="1" stop-color="${AMBER}"/></linearGradient></defs>
      <path d="M92 1530C${70} ${1400} ${112} ${1200} ${88} ${top}" stroke="url(#stg)" stroke-width="14" fill="none" stroke-linecap="round"/></svg>`;
    for (let k = 0; k < n; k++) h += leaf(k % 2 ? 128 : 56, C.ny(k) + 30, 0.8, k % 2 ? 30 : 150, 'sl' + k);
    return h;
  },
  row(p, k) {
    const [b, w] = PAIRS[p], y = C.ny(k);
    return flower(92, y, 34, 1, NAVY, 'rf' + k)
      + `<div class="tag" style="left:150px;top:${y - 38}px;width:360px;height:76px;display:flex;align-items:center;gap:14px;padding:0 16px;box-sizing:border-box">
          <span class="old" style="font-size:28px">${b}${strike(ORANGE, 4)}</span><span style="font:400 46px 'DM Serif Display';color:${NAVY};white-space:nowrap" data-fit="${320 - b.length * 15}">${w}</span></div>`;
  },
  qrow(q, k) {
    const y = C.ny(k);
    return bud(92, y + 8, 26, 'qr' + k)
      + `<div class="tag" style="left:150px;top:${y - 38}px;width:360px;height:76px;display:flex;align-items:center;gap:14px;padding:0 16px;box-sizing:border-box">
          <span style="font:400 44px 'DM Serif Display';color:${NAVY}">${q}</span><span style="font:900 36px Montserrat;color:${ORANGE};letter-spacing:4px">→ ???</span></div>`;
  },
};

export const LOOKS = { a: A, b: B, c: C };
