// Three candidate looks for the food idioms Reel (eight English food idioms: cheese → big cheese, egg → bad egg, candy → eye candy,
// cookie → smart cookie, nuts → go nuts, butter → butterfingers, butter → bread and butter, then the quiz: ice → break the ice,
// "what does it mean? Leave it in the comments"), shown on five beats of the real take and the end card (style frames for Batu).
// The take was filmed mirrored (the front camera, like the Beginner vs IELTS take of the same teacher) and is shown flipped back.
// Layout shared by all three looks (1080x1920, flipped; her face is at about x 520-960, y 600-1250):
//   top    y 236-600 (the idiom now: the food word, the idiom, its meaning; over the ceiling and the window, clear of her head)
//   left   x 40-420, y 620-1300 (beside her face, over the window and the table: the food itself, or the list so far)
//   chest  y 1300-1530, x 40-720 (left of the microphone hand)
//   end    the full frame (after the take)
// Safe zones: nothing key in the top 220 px, the bottom 380 px (y > 1540) or the right 140 px (x > 940), nothing on her face.
// All Mongolian here is Batu's wording from his transcript (lightly shortened) or Claude's, for Batu to check.
import { food } from './food.js';

export const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec', INK = '#0d1c40';
// the eight idioms: k = the drawing (pk = the plain food's drawing, if not k's), w = the food word she says, mn = its Mongolian, id = the idiom, m = its meaning (her words)
export const I = [
  { k: 'cheese', w: 'cheese', mn: 'бяслаг', id: 'big cheese', m: 'нөлөө бүхий чухал хүн' },
  { k: 'egg', w: 'egg', mn: 'өндөг', id: 'bad egg', m: 'муу санаатай, таагүй хүн' },
  { k: 'candy', w: 'candy', mn: 'чихэр', id: 'eye candy', m: 'харахад үнэхээр сэтгэл татам, царайлаг хүн эсвэл гоё зүйл' },
  { k: 'cookie', w: 'cookie', mn: 'жигнэмэг', id: 'smart cookie', m: 'ухаалаг, сэргэлэн хүн' },
  { k: 'nuts', w: 'nuts', mn: 'самар', id: 'go nuts', m: 'удирдлагаа алдах эсвэл догдлох, баярлах' },
  { k: 'butter', w: 'butter', mn: 'цөцгийн тос', id: 'butterfingers', m: 'юмаа алдаж унагаад байдаг, салан баавгай' },
  { k: 'bread', pk: 'butter', w: 'butter', mn: 'цөцгийн тос', id: 'bread and butter', m: 'амьжиргааны гол эх үүсвэр, үндсэн орлого' },
  { k: 'ice', w: 'ice', mn: 'мөс', id: 'break the ice', m: '???' },
];
export const T = {
  title: 'FOOD IDIOMS', titleMn: 'хоолны хэлц үгс', ask: 'Ямар утгатай вэ?', comment: 'Хариултаа комментод үлдээгээрэй!',
  phones: ['9930 4451', '8888 3351'], ig: '@hml_english',
};
// beats: 0 big cheese (3.9 s), 1 eye candy (17.0 s), 2 go nuts (30.4 s), 3 butterfingers (38.0 s), 4 the quiz (53.2 s), 5 the end card
export const BEATS = [
  { img: 'frames/f_00117.jpg', i: 0 }, { img: 'frames/f_00510.jpg', i: 2 }, { img: 'frames/f_00912.jpg', i: 4 },
  { img: 'frames/f_01140.jpg', i: 5 }, { img: 'frames/f_01596.jpg', i: 7 }, { img: 'frames/f_01618.jpg', end: true },
];

const tree = (x, y, w, extra = '') => `<img src="assets/hml-tree.png" class="abs" style="left:${x}px;top:${y}px;width:${w}px;${extra}">`;
const GRAIN = (o = .35) => `url('data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .25  0 0 0 ${o} 0"/></filter><rect width="260" height="260" filter="url(#n)"/></svg>`)}')`;
const tick = (s, c = ORANGE, sw = 13) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-0.12em;overflow:visible"><path d="M14 54L40 80L88 20"/></svg>`;
const up = (s) => s.toUpperCase();

// ================================================================ A · Food stickers: die-cut vinyl stickers, the food turns into the idiom
const A = {
  name: 'A · Food stickers',
  about: 'Every food is a die-cut sticker beside her, and on the idiom it turns into it: the cheese gets a crown, the egg cracks and frowns, the sweet becomes an eye, the biscuit puts on glasses and a mortarboard. The idiom is a navy sticker label over her head; a sticker sheet on her chest fills up with each one.',
  css: `
  .lbA { position:absolute; left:60px; top:262px; width:850px; height:318px; border-radius:36px; background:${NAVY}; background-image:${GRAIN(.5)};
    box-shadow:0 0 0 12px #fff, 0 20px 30px 6px rgba(0,0,0,.4); transform:rotate(-1.5deg); color:#fff; }
  .lbA .tab { position:absolute; left:-14px; top:-30px; background:${ORANGE}; color:#fff; font:900 28px Montserrat; letter-spacing:2px; padding:10px 22px 10px;
    border-radius:30px; box-shadow:0 0 0 7px #fff, 0 6px 10px rgba(0,0,0,.35); transform:rotate(-4deg); white-space:nowrap; }
  .lbA .lit { position:absolute; left:46px; top:44px; font:800 42px Manrope; color:${AMBER}; white-space:nowrap; }
  .lbA .lit b { font:900 44px Montserrat; color:#fff; }
  .lbA .idm { position:absolute; left:44px; top:96px; font:900 112px/1 Montserrat; letter-spacing:-2px; white-space:nowrap; text-shadow:0 5px 0 rgba(0,0,0,.25); }
  .lbA .mn { position:absolute; left:46px; top:220px; width:760px; font:800 44px/1.12 Manrope; color:${CREAM}; }
  .shA { position:absolute; left:44px; top:1376px; width:700px; height:140px; border-radius:22px; background:#f4efe6; background-image:${GRAIN(.25)};
    box-shadow:0 14px 22px rgba(0,0,0,.4); transform:rotate(1.2deg); }
  .shA .slot { position:absolute; top:24px; width:72px; height:72px; border-radius:50%; border:3px dashed #c9bfae; }
  .shA .cap { position:absolute; left:0; right:0; bottom:8px; text-align:center; font:800 20px Manrope; color:#9a8f7c; letter-spacing:3px; }
  .bubA { position:absolute; background:${ORANGE}; color:#fff; border-radius:34px; box-shadow:0 0 0 10px #fff, 0 16px 24px rgba(0,0,0,.4); font:900 44px/1.08 Montserrat; padding:22px 30px; }
  `,
  label(it, n) {
    const quiz = it.m === '???';
    return `<div class="lbA"><div class="tab">${quiz ? 'QUIZ · 8/8' : `FOOD IDIOMS · ${n}/8`}</div>
      <div class="lit"><b>${it.w}</b> = ${it.mn}</div>
      <div class="idm" data-fit="770">${up(it.id)}</div>
      ${quiz ? `<div class="mn" style="top:214px;font:900 70px Montserrat;color:${AMBER}">= ???</div>` : `<div class="mn" data-fith="92">${it.m}</div>`}</div>`;
  },
  sheet(n) {
    let s = `<div class="shA">`;
    for (let j = 0; j < 8; j++) {
      const x = 22 + j * 84;
      s += j < n ? `<div class="abs" style="left:${x - 4}px;top:16px;transform:rotate(${[-8, 6, -4, 9, -7, 5, -10, 4][j]}deg);filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))">${food(I[j].k, true, 84, { cut: 9, id: 'm' + j })}</div>`
        : `<div class="slot" style="left:${x}px"></div>`;
    }
    return s + `<div class="cap">FOOD IDIOMS · ${n}/8</div></div>`;
  },
  beat(i, b) {
    const it = I[b.i], n = b.i + 1;
    let h = this.label(it, n);
    h += `<div class="abs" style="left:52px;top:640px;transform:rotate(-7deg);filter:drop-shadow(0 16px 14px rgba(0,0,0,.45))">${food(it.k, true, 360, { cut: 11, id: 'big' })}</div>`;
    if (it.m === '???') h += `<div class="bubA" style="left:54px;top:1072px;width:330px;transform:rotate(3deg)">Комментод<br>бичээрэй!<div class="abs" style="left:60px;bottom:-34px;width:0;height:0;border:24px solid transparent;border-top:28px solid ${ORANGE};border-left:10px solid transparent"></div></div>`;
    return h + this.sheet(n);
  },
  end() {
    let h = `<div class="abs" style="inset:0;background:${NAVY};background-image:${GRAIN(.5)}"></div>`;
    const P = [[70, 250, -10], [300, 236, 8], [560, 250, -6], [800, 280, 10], [60, 1300, 8], [300, 1340, -8], [560, 1320, 6], [800, 1290, -10]];
    P.forEach(([x, y, r], j) => { h += `<div class="abs" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);filter:drop-shadow(0 10px 8px rgba(0,0,0,.4))">${food(I[j].k, true, 200, { cut: 10, id: 'e' + j })}</div>`; });
    h += `<div class="abs" style="left:390px;top:520px;width:300px;height:300px;border-radius:50%;background:${CREAM};box-shadow:0 0 0 12px #fff, 0 18px 26px rgba(0,0,0,.45)"></div>${tree(420, 560, 240)}
      <div class="abs" style="left:0;right:0;top:860px;text-align:center;font:900 92px Montserrat;color:#fff;letter-spacing:1px">HML ACADEMY</div>
      <div class="abs" style="left:150px;top:990px;width:780px;text-align:center;font:800 46px/1.2 Manrope;color:${AMBER}">Break the ice = ?<br><span style="color:#fff">${T.comment}</span></div>
      <div class="abs" style="left:0;right:0;top:1150px;text-align:center;font:900 50px Montserrat;color:#fff">${T.phones.join('  ·  ')}</div>
      <div class="abs" style="left:0;right:0;top:1222px;text-align:center;font:800 40px Manrope;color:${CREAM}">${T.ig}</div>`;
    return h;
  },
};

// ================================================================ B · Supermarket: a shelf label for the food, a promo tag for the idiom, a receipt
const barcode = (w, h, seed = 7) => { let s = '', x = 0, r = seed; while (x < w - 4) { r = (r * 9301 + 49297) % 233280; const bw = 2 + (r % 4) * 1.5; if ((r >> 3) % 3) s += `<rect x="${x}" width="${bw}" height="${h}"/>`; x += bw + 2; } return `<svg width="${w}" height="${h}" style="display:block" fill="${INK}">${s}</svg>`; };
const B = {
  name: 'B · Supermarket',
  about: 'English is on special: each food gets a white shelf label (its picture, the word, the Mongolian, a barcode), and its idiom hangs beside it as an orange promo tag with the meaning. A till receipt clipped beside her prints one idiom per line; the quiz line reads ??? and the receipt total is the end card.',
  css: `
  .railB { position:absolute; left:0; top:236px; width:1080px; height:30px; background:linear-gradient(#d9dee5,#a9b2bf 55%,#7d8796); box-shadow:0 6px 10px rgba(0,0,0,.35); }
  .lbB { position:absolute; left:48px; top:254px; width:400px; height:300px; background:#fff; border-radius:10px; box-shadow:0 14px 22px rgba(0,0,0,.4); overflow:hidden; color:${INK}; }
  .lbB .band { position:absolute; left:0; top:0; right:0; height:50px; background:${NAVY}; color:#fff; font:900 24px Montserrat; letter-spacing:3px; padding:12px 20px; box-sizing:border-box; }
  .lbB .w { position:absolute; left:20px; top:66px; font:900 64px/1 Montserrat; text-transform:uppercase; white-space:nowrap; }
  .lbB .mn { position:absolute; left:20px; top:138px; font:800 36px Manrope; color:#4a5878; white-space:nowrap; }
  .lbB .bc { position:absolute; left:20px; top:206px; }
  .lbB .no { position:absolute; left:20px; top:262px; font:700 18px Manrope; letter-spacing:4px; color:#4a5878; }
  .tgB { position:absolute; left:470px; top:254px; width:462px; height:336px; background:${ORANGE}; background-image:${GRAIN(.35)}; border-radius:14px 14px 14px 14px; box-shadow:0 18px 26px rgba(0,0,0,.45); color:#fff; transform:rotate(2.5deg); transform-origin:50% 0; }
  .tgB .hd { position:absolute; left:22px; top:18px; background:#fff; color:${ORANGE}; font:900 24px Montserrat; letter-spacing:3px; padding:6px 14px; border-radius:8px; }
  .tgB .burst { position:absolute; right:-26px; top:-30px; width:120px; height:120px; }
  .tgB .idm { position:absolute; left:22px; top:70px; width:420px; font:900 68px/1 Montserrat; text-transform:uppercase; }
  .tgB .m { position:absolute; left:22px; bottom:20px; width:418px; background:#fff; color:${INK}; border-radius:10px; padding:12px 16px; box-sizing:border-box; font:800 32px/1.15 Manrope; }
  .rcB { position:absolute; left:58px; width:340px; background:#fdfdfb; background-image:linear-gradient(90deg,rgba(0,0,0,.06),transparent 12%,transparent 88%,rgba(0,0,0,.07)); box-shadow:0 14px 22px rgba(0,0,0,.35); color:#1b1f2a;
    font:700 24px/1.25 Manrope; padding:26px 22px 40px; box-sizing:border-box; transform:rotate(-1.5deg); transform-origin:50% 0; }
  .rcB:after { content:''; position:absolute; left:0; right:0; bottom:-14px; height:16px; background:linear-gradient(-45deg,transparent 8px,#fdfdfb 0) 0 0/16px 16px, linear-gradient(45deg,transparent 8px,#fdfdfb 0) 0 0/16px 16px; }
  .rcB .c { text-align:center; } .rcB .dash { border-top:3px dashed #9aa0aa; margin:12px 0; }
  .rcB .row { display:flex; justify-content:space-between; gap:10px; font:800 25px Manrope; text-transform:uppercase; white-space:nowrap; margin:7px 0; }
  .clipB { position:absolute; width:150px; height:64px; border-radius:12px; background:linear-gradient(#3a4a6b,#14295a); box-shadow:0 8px 12px rgba(0,0,0,.4); }
  `,
  label(it, n) {
    return `<div class="lbB"><div class="band">HML · FRESH</div>
      <div class="abs" style="right:8px;top:62px">${food(it.k, false, 150, { id: 'lb' })}</div>
      <div class="w" data-fit="230">${it.w}</div><div class="mn" data-fit="230">${it.mn}</div>
      <div class="bc">${barcode(200, 46, n * 11)}</div><div class="no">0${n} · ${String(4870000 + n * 137)}</div></div>`;
  },
  tag(it) {
    const quiz = it.m === '???';
    const burst = `<svg class="burst" viewBox="-50 -50 100 100"><path d="${Array.from({ length: 24 }, (_, j) => { const a = j * Math.PI / 12, r = j % 2 ? 38 : 50; return `${j ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('')}Z" fill="${AMBER}" stroke="#fff" stroke-width="4"/>
      <text y="${quiz ? 10 : 7}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${quiz ? 34 : 22}" fill="${INK}">${quiz ? '?' : 'NEW'}</text></svg>`;
    return `<div class="tgB"><div class="hd">${quiz ? 'QUIZ' : 'IDIOM'}</div>${burst}
      <div class="idm" data-fit="420" data-fith="140">${it.id}</div>
      ${quiz ? `<div class="m" style="font:900 56px Montserrat;color:${ORANGE};text-align:center">= ???</div>` : `<div class="m" data-fith="122">${it.m}</div>`}</div>`;
  },
  receipt(n, y = 640, full = false) {
    let r = `<div class="c" style="font:900 30px Montserrat;letter-spacing:2px">HML ACADEMY</div><div class="c" style="font:700 20px Manrope;color:#5b6170">FOOD IDIOMS · 2026.12.29</div><div class="dash"></div>`;
    for (let j = 0; j < n; j++) {
      const q = I[j].m === '???';
      r += `<div class="row" style="${q ? `background:${AMBER};margin:7px -8px;padding:2px 8px;border-radius:4px` : ''}"><span>${j + 1} ${I[j].id}</span><span style="color:${q ? INK : ORANGE}">${q ? '???' : '✓'}</span></div>`;
    }
    if (full) r += `<div class="dash"></div><div class="row" style="font:900 26px Montserrat;text-transform:none"><span>НИЙТ</span><span>8 хэлц үг</span></div>`;
    return `<div class="clipB" style="left:152px;top:${y - 26}px"></div><div class="rcB" style="top:${y}px">${r}</div>`;
  },
  beat(i, b) {
    const it = I[b.i], n = b.i + 1;
    let h = `<div class="railB"></div>` + this.label(it, n) + this.tag(it) + this.receipt(n);
    if (it.m === '???') h += `<div class="abs" style="left:60px;top:1180px;width:640px;background:${NAVY};color:#fff;border-radius:18px;padding:22px 28px;box-sizing:border-box;font:900 44px/1.1 Montserrat;box-shadow:0 14px 22px rgba(0,0,0,.4);transform:rotate(-1deg)">${T.ask}<div style="font:800 34px Manrope;color:${AMBER};margin-top:8px">${T.comment}</div></div>`;
    return h;
  },
  end() {
    let h = `<div class="abs" style="inset:0;background:${NAVY};background-image:${GRAIN(.5)}"></div>`;
    let r = `<div class="c" style="margin:-6px 0 6px">${tree(0, 0, 150, 'position:relative;display:inline-block')}</div><div class="c" style="font:900 52px Montserrat;letter-spacing:2px">HML ACADEMY</div>
      <div class="c" style="font:700 26px Manrope;color:#5b6170">FOOD IDIOMS · 2026.12.29</div><div class="dash"></div>`;
    I.forEach((x, j) => { const q = x.m === '???'; r += `<div class="row" style="font:800 38px Manrope;${q ? `background:${AMBER};margin:8px -10px;padding:3px 10px;border-radius:5px` : ''}"><span>${j + 1} ${x.id}</span><span style="color:${q ? INK : ORANGE}">${q ? '???' : '✓'}</span></div>`; });
    r += `<div class="dash"></div><div class="row" style="font:900 40px Montserrat;text-transform:none"><span>НИЙТ</span><span>8 хэлц үг</span></div>
      <div class="c" style="font:800 32px/1.2 Manrope;margin:16px 0;color:${ORANGE}">${T.comment}</div><div class="dash"></div>
      <div class="c" style="font:900 44px Montserrat">${T.phones[0]}<br>${T.phones[1]}</div><div class="c" style="font:800 30px Manrope;margin-top:6px">${T.ig}</div>
      <div style="display:flex;justify-content:center;margin-top:16px">${barcode(380, 70, 3)}</div>`;
    return h + `<div class="rcB" style="left:150px;top:250px;width:780px;padding:40px 46px 56px;transform:rotate(-1deg)">${r}</div>`;
  },
};

// ================================================================ C · Fridge magnets: the idiom in magnetic letters on a fridge door
const MAG = [ORANGE, AMBER, '#2f6fd6', '#1f9e6e', NAVY];
const dark = { [ORANGE]: '#b73a0d', [AMBER]: '#c97f0c', '#2f6fd6': '#1d4a99', '#1f9e6e': '#11694a', [NAVY]: '#07122e' };
function letters(str, size, seed = 1) {
  let s = '', k = seed;
  for (const ch of str) {
    if (ch === ' ') { s += `<span style="display:inline-block;width:${size * .32}px"></span>`; continue; }
    k = (k * 7 + 3) % 11; const c = MAG[k % MAG.length], r = ((k * 37) % 13) - 6, dy = ((k * 19) % 9) - 4;
    s += `<span class="mg" style="font-size:${size}px;color:${c};-webkit-text-stroke:${size * .05}px ${c};transform:translateY(${dy}px) rotate(${r}deg);filter:drop-shadow(0 2px 0 ${dark[c]}) drop-shadow(0 2px 0 ${dark[c]}) drop-shadow(0 2px 0 ${dark[c]}) drop-shadow(0 8px 6px rgba(0,0,0,.35))">${ch}</span>`;
  }
  return s;
}
const magnet = (x, y, d, c = ORANGE) => `<div class="abs" style="left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;background:radial-gradient(60% 60% at 35% 30%,#fff8,transparent 60%),${c};box-shadow:0 ${d * .12}px ${d * .14}px rgba(0,0,0,.4), inset 0 -${d * .08}px 0 rgba(0,0,0,.2)"></div>`;
const C = {
  name: 'C · Fridge magnets',
  about: 'A fridge door over her head: the idiom is spelt out in chunky magnetic letters, the food is a glossy fridge magnet, and the meaning is on a sticky note under a magnet. A shopping list on the fridge beside her ticks off each idiom; the quiz note just says ???.',
  css: `
  .frC { position:absolute; left:40px; top:236px; width:1000px; height:372px; border-radius:30px; background:linear-gradient(100deg,#ffffff,#eef1f5 45%,#f9fafc 60%,#e3e8ee); box-shadow:0 16px 28px rgba(0,0,0,.4), inset 0 0 0 2px #fff; overflow:visible; }
  .frC .hdl { position:absolute; right:24px; top:40px; width:22px; height:292px; border-radius:11px; background:linear-gradient(90deg,#8d96a3,#f2f4f7 45%,#9aa3ae); box-shadow:-3px 4px 8px rgba(0,0,0,.3); }
  .mg { display:inline-block; font-family:Montserrat; font-weight:900; line-height:1; letter-spacing:2px; margin-right:3px; }
  .ntC { position:absolute; background:#ffe68a; background-image:${GRAIN(.25)}; box-shadow:0 10px 16px rgba(0,0,0,.3); color:${INK}; }
  .lsC { position:absolute; left:52px; top:650px; width:350px; background:#fff; background-image:repeating-linear-gradient(transparent 0 57px,#b9d3ee 57px 59px); background-position:0 44px;
    box-shadow:0 14px 22px rgba(0,0,0,.35); transform:rotate(-2deg); padding:30px 22px 26px 50px; box-sizing:border-box; font:600 46px/58px Caveat; color:${NAVY}; }
  .lsC:before { content:''; position:absolute; left:34px; top:0; bottom:0; width:3px; background:${ORANGE}; opacity:.6; }
  `,
  door(it) {
    const quiz = it.m === '???';
    return `<div class="frC"><div class="hdl"></div>
      <div class="abs" style="left:34px;top:30px;transform:rotate(-6deg);filter:drop-shadow(0 10px 8px rgba(0,0,0,.4))">${food(it.k, true, 210, { id: 'fm' })}</div>
      <div class="abs" data-fit="236" style="left:24px;top:262px;width:236px;text-align:center;white-space:nowrap;font:600 54px/1 Caveat;color:${NAVY};transform:rotate(-3deg)">${it.w} = ${it.mn}</div>
      <div class="abs" data-fit="640" style="left:262px;top:36px;width:680px;white-space:nowrap">${letters(up(it.id), 96, it.id.length)}</div>
      <div class="ntC" style="left:262px;top:170px;width:640px;height:${quiz ? 150 : 172}px;transform:rotate(-1.2deg);padding:24px 30px;box-sizing:border-box">
        ${quiz ? `<div style="font:900 64px Montserrat;color:${ORANGE}">= ???</div>` : `<div data-fith="124" style="font:800 42px/1.15 Manrope">${it.m}</div>`}</div>
      ${magnet(560, 152, 44, quiz ? ORANGE : '#2f6fd6')}</div>`;
  },
  list(n) {
    let s = `<div class="lsC"><div style="font:600 50px Caveat;color:${ORANGE};margin-bottom:0">Хэлц үгс:</div>`;
    for (let j = 0; j < n; j++) s += `<div style="white-space:nowrap">${I[j].m === '???' ? `<span style="color:${ORANGE}">?</span>` : tick(30, ORANGE, 14)} ${I[j].id}</div>`;
    return s + `</div>` + magnet(190, 626, 50, ORANGE);
  },
  beat(i, b) {
    const it = I[b.i], n = b.i + 1;
    let h = this.door(it) + this.list(n);
    if (it.m === '???') h += `<div class="ntC" style="left:70px;top:1300px;width:620px;padding:24px 30px;box-sizing:border-box;transform:rotate(1.5deg);background:#fff">
      <div style="font:900 44px Montserrat;color:${NAVY}">${T.ask}</div><div style="font:600 50px/1.05 Caveat;color:${ORANGE}">${T.comment}</div></div>${magnet(360, 1280, 44, '#1f9e6e')}`;
    return h;
  },
  end() {
    let h = `<div class="abs" style="inset:0;background:linear-gradient(100deg,#ffffff,#eef1f5 45%,#f9fafc 60%,#dfe5ec)"></div>
      <div class="abs" style="right:44px;top:420px;width:26px;height:620px;border-radius:13px;background:linear-gradient(90deg,#8d96a3,#f2f4f7 45%,#9aa3ae);box-shadow:-3px 4px 8px rgba(0,0,0,.3)"></div>`;
    const P = [[50, 250, -8], [250, 300, 6], [60, 1310, 8], [330, 1350, -6], [600, 1320, 10], [740, 270, -10]];
    [0, 1, 3, 4, 6, 2].forEach((j, q) => { const [x, y, r] = P[q]; h += `<div class="abs" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);filter:drop-shadow(0 10px 8px rgba(0,0,0,.35))">${food(I[j].k, true, 190, { id: 'ce' + j })}</div>`; });
    h += `<div class="abs" style="left:470px;top:250px;width:200px;height:200px;border-radius:50%;background:${NAVY};box-shadow:0 14px 18px rgba(0,0,0,.4), inset 0 -10px 0 rgba(0,0,0,.25)"></div>${tree(492, 292, 156)}
      <div class="abs" style="left:0;right:0;top:500px;text-align:center">${letters('HML', 170, 4)}</div>
      <div class="ntC" style="left:150px;top:740px;width:720px;padding:30px 36px;box-sizing:border-box;transform:rotate(-1.5deg);text-align:center">
        <div style="font:900 56px Montserrat">Break the ice = ?</div><div style="font:600 56px/1.05 Caveat;color:${ORANGE};margin-top:6px">${T.comment}</div></div>
      ${magnet(490, 716, 48, '#1f9e6e')}
      <div class="abs" style="left:0;right:0;top:1000px;text-align:center">${letters(T.phones[0], 92, 2)}</div>
      <div class="abs" style="left:0;right:0;top:1120px;text-align:center">${letters(T.phones[1], 92, 5)}</div>
      <div class="abs" style="left:0;right:0;top:1238px;text-align:center;font:800 40px Manrope;color:${NAVY}">${T.ig}</div>`;
    return h;
  },
};

export const LOOKS = { a: A, b: B, c: C };
