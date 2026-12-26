// Three candidate looks for the placement-test Reel (Kangaroo and Hippo are coming: how ready is your child? Free placement tests and
// free advice at HML, 12/26-28, 14:00-18:00), shown on five beats of the real take (style frames for Batu to choose from).
// The take is kept as filmed (straight from the iPhone; no writing in the shot says it is mirrored).
// Layout shared by all three looks (1080x1920; her face is at about x 200-880, y 360-1080):
//   top    y 236-420 (a title over the ceiling and the top of her hair, clear of her forehead and eyes)
//   chest  y 1110-1530 (the beat she is saying now, over the microphone hand)
//   end    the full frame (after the take: HML, both phones, the address, @hml_english)
// Safe zones: nothing key in the top 220 px, the bottom 380 px (y > 1540) or the right 140 px (x > 940), nothing on her face.
// All Mongolian here is Claude's wording or Claude's reading of the take, for Batu to check.

export const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec', INK = '#0d1c40';
export const T = {
  kick: 'Англи хэлний олон улсын', olymp: 'олимпиад удахгүй!',
  ask: ['Таны хүүхэд', 'хэр бэлэн бэ?'],
  test: 'Түвшин тогтоох шалгалт', free: 'ҮНЭГҮЙ', adv: 'Зөвлөгөө ч үнэгүй',
  days: ['12/26', '12/27', '12/28'], hours: '14:00-18:00', come: 'Ирээд шалгалтаа өгөөрэй',
  phones: ['9930 4451', '8888 3351'], addr: ['ХУД, Махатма Ганди гудамж,', 'Глобал Таун, С блок'], ig: '@hml_english',
};
// beats: 0 the hook (Kangaroo, Hippo, 4.5 s), 1 "how ready is your child?" (8.3 s), 2 free test and free advice (20.8 s),
// 3 the dates and hours (34 s), 4 the end card (after the take)
export const BEATS = [
  { img: 'frames/f_00135.jpg' }, { img: 'frames/f_00249.jpg' }, { img: 'frames/f_00624.jpg' }, { img: 'frames/f_01020.jpg' }, { img: 'frames/f_01410.jpg', end: true },
];

const tree = (x, y, w, extra = '') => `<img src="assets/hml-tree.png" class="abs" style="left:${x}px;top:${y}px;width:${w}px;${extra}">`;
const GRAIN = (o = .35) => `url('data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .25  0 0 0 ${o} 0"/></filter><rect width="260" height="260" filter="url(#n)"/></svg>`)}')`;
// a felt-tip ring drawn round something, in a w x h box
const ring = (x, y, w, h, c = ORANGE, sw = 7, rot = -4) => `<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);overflow:visible" width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
  <path d="M58 6C30 3 4 18 5 50S36 97 60 95S97 72 95 44S70 4 40 9" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
const tick = (s, c = ORANGE, sw = 12) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-0.12em"><path d="M14 54L40 80L88 20"/></svg>`;

// ================================================================ A · Tape measure: an amber tape pulled out of a navy HML case
// the tape: amber steel with cm ticks along the top edge, numbers every 10, a red-orange number every 50
function tapeSVG(w, h, from = 0, step = 9) {
  let s = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block"><defs><linearGradient id="tg${w}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffd067"/><stop offset=".18" stop-color="#ffbd3d"/><stop offset=".82" stop-color="#f6a724"/><stop offset="1" stop-color="#d98a16"/></linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#tg${w})"/>`;
  for (let i = 0, x = 4; x < w; i++, x += step) {
    const n = from + i, big = n % 10 === 0, mid = n % 5 === 0;
    s += `<rect x="${x}" y="0" width="${big ? 3 : 2}" height="${big ? h * .34 : mid ? h * .24 : h * .14}" fill="${INK}"/>`;
    if (big && x + 30 < w) s += `<text x="${x + 6}" y="${h * .62}" font-family="Montserrat" font-weight="800" font-size="${h * .26}" fill="${n % 50 === 0 ? ORANGE : INK}">${n / 10 % 10}</text>`;
    s += `<rect x="${x}" y="${h - h * .1}" width="1.5" height="${h * .1}" fill="${INK}" opacity=".7"/>`;
  }
  return s + `<rect width="${w}" height="${h * .05}" fill="#fff" opacity=".35"/><rect y="${h * .95}" width="${w}" height="${h * .05}" fill="#000" opacity=".15"/></svg>`;
}
// the navy case the tape comes out of, with the HML tree on a cream disc
const tcase = (x, y, s) => `<div class="abs" style="left:${x + s * .05}px;top:${y + s * .06}px;width:${s}px;height:${s}px;border-radius:${s * .3}px ${s * .3}px ${s * .1}px ${s * .3}px;background:#071230;filter:blur(1px)"></div>
  <div class="abs" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:${s * .3}px ${s * .3}px ${s * .1}px ${s * .3}px;background:radial-gradient(90% 90% at 30% 25%,#2a4683,${NAVY} 55%,#0a1838);box-shadow:inset 0 0 0 ${s * .06}px #e2501a, inset 0 0 0 ${s * .075}px #9c3210, inset ${s * .02}px ${s * .03}px ${s * .03}px rgba(255,255,255,.25), 0 ${s * .08}px ${s * .12}px rgba(0,0,0,.5)">
  <div class="abs" style="left:${s * .17}px;top:${s * .17}px;width:${s * .66}px;height:${s * .66}px;border-radius:50%;background:radial-gradient(70% 70% at 35% 30%,#fff,${CREAM} 60%,#e7dcc4);box-shadow:inset 0 0 0 ${s * .022}px ${AMBER}, 0 0 0 ${s * .03}px #0a1838, 0 ${s * .02}px ${s * .03}px ${s * .03}px rgba(0,0,0,.3)"></div>
  ${tree(s * .23, s * .2, s * .54)}
  <div class="abs" style="left:${s * .3}px;top:${-s * .07}px;width:${s * .4}px;height:${s * .12}px;border-radius:${s * .04}px;background:${ORANGE};box-shadow:0 2px 3px rgba(0,0,0,.4)"></div>
  <div class="abs" style="right:${-s * .02}px;top:${s * .55}px;width:${s * .06}px;height:${s * .32}px;border-radius:3px;background:#0a1838"></div></div>`;
// the metal hook at the free end of the tape
const thook = (x, y, h) => `<div class="abs" style="left:${x}px;top:${y - h * .12}px;width:${h * .16}px;height:${h * 1.24}px;border-radius:3px;background:linear-gradient(90deg,#9aa3ad,#e8ecef 40%,#7c858f);box-shadow:2px 3px 4px rgba(0,0,0,.45)"></div>`;
// a felt-tip mark written on the tape
// a round sticker on the tape (the question mark, the three days)
const sticker = (x, y, d, html, size, rot = 0) => `<div class="abs" style="left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;background:radial-gradient(70% 70% at 35% 30%,#fff,${CREAM});box-shadow:inset 0 0 0 5px ${ORANGE}, 0 6px 8px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;transform:rotate(${rot}deg);font:900 ${size}px Montserrat;color:${NAVY};line-height:1">${html}</div>`;
const tmark = (x, y, h, label, c = INK) => `<div class="abs" style="left:${x}px;top:${y}px;width:4px;height:${h}px;background:${c};opacity:.85;transform:rotate(2deg)"></div>`
  + (label ? `<div class="abs mk" style="left:${x - 60}px;top:${y + h * .28}px;width:120px;text-align:center;color:${c}">${label}</div>` : '');

const A = {
  name: 'A · Tape measure',
  about: 'Placing her child is measuring: an amber tape measure pulls out of a navy HML case across her chest, and the beat is written on it in felt tip, with a cream card under it. The title is a strip of tape over her head.',
  css: `
  .mk { font:600 58px Caveat; line-height:1; white-space:nowrap; }
  .pc { position:absolute; background:${CREAM}; background-image:${GRAIN()}; border-radius:12px; box-shadow:0 14px 26px rgba(0,0,0,.45); color:${NAVY}; }
  .pc .h { font:900 76px/1.02 Montserrat; letter-spacing:-1px; white-space:nowrap; }
  .pc .s { font:800 44px/1.1 Manrope; white-space:nowrap; }
  .stampA { position:absolute; border:7px solid ${ORANGE}; color:${ORANGE}; font:900 70px Montserrat; letter-spacing:3px; padding:4px 22px 8px; border-radius:14px; transform:rotate(-8deg); mix-blend-mode:multiply; opacity:.92;
    -webkit-mask:${GRAIN(1)}; }`,
  top() {
    return `<div class="abs" style="left:66px;top:252px;width:860px;height:118px;transform:rotate(-2deg);filter:drop-shadow(0 10px 12px rgba(0,0,0,.45))">${tapeSVG(860, 118, 120, 12)}
      <div class="abs" style="left:0;top:22px;width:860px;text-align:center;font:900 74px Montserrat;color:${NAVY};letter-spacing:1px;text-shadow:0 2px 0 rgba(255,255,255,.35)"><span style="background:#ffbd3d;padding:0 18px;border-radius:8px">KANGAROO · HIPPO</span></div></div>`;
  },
  chest(i) {
    const out = [600, 720, 930, 930][i];               // how far the tape is pulled out
    let h = `<div class="abs" style="left:196px;top:1150px;width:${out - 196}px;height:96px;overflow:hidden;filter:drop-shadow(0 8px 8px rgba(0,0,0,.4))">${tapeSVG(760, 96, 0)}</div>`
      + thook(out - 6, 1150, 96) + tcase(26, 1098, 196);
    if (i === 0) {
      h += `<div class="pc" style="left:70px;top:1300px;width:860px;height:224px;transform:rotate(-1deg)">
        <div class="s" style="position:absolute;left:44px;top:34px">${T.kick}</div>
        <div class="h" data-fit="780" style="position:absolute;left:44px;top:100px;font-size:80px">${T.olymp.replace('удахгүй!', `<span style="color:${ORANGE}">удахгүй!</span>`)}</div></div>`;
    } else if (i === 1) {
      h += sticker(600, 1128, 140, `<span style="color:${ORANGE};font-size:100px">?</span>`, 100, -6)
        + `<div class="pc" style="left:70px;top:1296px;width:860px;height:230px;transform:rotate(-1deg)">
        <div class="h" style="position:absolute;left:44px;top:26px;font-size:80px">${T.ask[0]}</div>
        <div class="h" style="position:absolute;left:44px;top:118px;font-size:80px;color:${ORANGE}">${T.ask[1]}</div></div>`;
    } else if (i === 2) {
      h += sticker(760, 1132, 132, tick(70, ORANGE, 16), 60, 4)
        + `<div class="pc" style="left:70px;top:1290px;width:860px;height:238px;transform:rotate(-1deg)">
        <div class="h" data-fit="780" style="position:absolute;left:44px;top:28px;font-size:64px">${T.test}</div>
        <div class="stampA" style="left:44px;top:112px;font-size:60px">${T.free}</div>
        <div class="s" style="position:absolute;left:400px;top:132px;font-size:40px;color:${NAVY}">${tick(40, ORANGE)} ${T.adv}</div></div>`;
    } else {
      T.days.forEach((d, k) => { h += sticker(286 + k * 216, 1122, 156, `<div style="text-align:center"><div style="font:800 22px Manrope;color:${ORANGE};letter-spacing:2px">12 САР</div><div style="font:900 64px Montserrat">${d.slice(3)}</div></div>`, 60, [-6, 3, -2][k]); });
      h += `<div class="pc" style="left:70px;top:1296px;width:860px;height:230px;transform:rotate(-1deg)">
        <div class="h" style="position:absolute;left:44px;top:24px;font-size:96px">${T.hours}</div>
        <div class="s" style="position:absolute;left:46px;top:140px;font-size:46px;color:${ORANGE}">${T.come}</div></div>`;
    }
    return h;
  },
  end() {
    return `<div class="layer" style="background:${NAVY};background-image:${GRAIN(.25)}"></div>
      <div class="abs" style="left:-40px;top:250px;width:1160px;height:120px;transform:rotate(-4deg);filter:drop-shadow(0 10px 12px rgba(0,0,0,.5))">${tapeSVG(1160, 120, 0, 12)}</div>
      ${tcase(390, 470, 300)}
      <div class="abs" style="left:0;top:820px;width:1080px;text-align:center;font:900 92px Montserrat;color:${CREAM};letter-spacing:2px">HML ACADEMY</div>
      <div class="abs" style="left:0;top:930px;width:1080px;text-align:center;font:600 64px Caveat;color:${AMBER}">${T.test} · ${T.free.toLowerCase()}</div>
      ${T.phones.map((p, k) => `<div class="abs" style="left:${130 + k * 20}px;top:${1060 + k * 150}px;width:780px;height:120px;transform:rotate(${k ? 2 : -2}deg);filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))">${tapeSVG(780, 120, 40 + k * 70, 12)}
        <div class="abs" style="left:0;top:16px;width:780px;text-align:center;font:900 80px Montserrat;color:${NAVY}"><span style="background:#ffbd3d;padding:0 16px;border-radius:8px">${p}</span></div></div>`).join('')}
      <div class="abs" style="left:0;top:1380px;width:1080px;text-align:center;font:700 38px/1.3 Manrope;color:#d9e0ee">${T.addr.join('<br>')}</div>
      <div class="abs" style="left:0;top:1494px;width:1080px;text-align:center;font:800 42px Manrope;color:${AMBER}">${T.ig}</div>`;
  },
};

// ================================================================ B · Eye chart: a check-up, but for English
const FR = ['6/60', '6/36', '6/24', '6/18', '6/12', '6/9', '6/6'];
const chartRow = (txt, size, n, gap = .32) => `<div style="display:flex;align-items:center;justify-content:center;height:${size * 1.2}px;position:relative">
  <span style="position:absolute;left:24px;font:700 22px Manrope;color:#9aa3b2">${n}</span><span style="position:absolute;right:24px;font:700 20px Manrope;color:#9aa3b2">${FR[n - 1]}</span>
  <span style="font:800 ${size}px Manrope;letter-spacing:${size * gap}px;margin-right:${-size * gap}px;color:${INK};white-space:nowrap">${txt}</span></div>`;
const B = {
  name: 'B · Eye chart',
  about: 'A check-up, but for English: an eye chart on a lightbox, its rows shrinking line by line (KANGAROO, HIPPO, then her words), an orange pointer, a clinic sign over her head, an appointment card for the dates.',
  css: `
  .lb { position:absolute; background:linear-gradient(180deg,#ffffff,#f3f6fa); border-radius:16px; box-shadow:0 0 0 10px #c9cfd8, 0 0 0 13px #8c95a3, 0 0 60px rgba(220,235,255,.55), 0 22px 34px rgba(0,0,0,.5); overflow:hidden; }
  .lb::after { content:''; position:absolute; inset:0; background:radial-gradient(80% 60% at 50% 30%, rgba(255,255,255,.6), transparent 70%); pointer-events:none; }
  .rl { margin:10px 70px; height:5px; background:${ORANGE}; border-radius:3px; }
  .rl.g { background:#2f9a5a; }
  .ap { position:absolute; background:#fff; border-radius:14px; box-shadow:0 18px 30px rgba(0,0,0,.5); overflow:hidden; color:${INK}; }
  .ap .hd { background:${NAVY}; color:#fff; font:900 40px Montserrat; letter-spacing:4px; padding:18px 30px; }
  .box { display:inline-flex; flex-direction:column; align-items:center; justify-content:center; width:224px; height:132px; border:4px solid ${NAVY}; border-radius:12px; position:relative; }
  .box b { font:900 64px Montserrat; color:${NAVY}; }
  .box i { font-style:normal; font:700 24px Manrope; color:#6c7486; letter-spacing:2px; }
  .seal { position:absolute; width:220px; height:220px; border-radius:50%; border:8px solid ${ORANGE}; color:${ORANGE}; display:flex; align-items:center; justify-content:center; font:900 38px Montserrat; transform:rotate(-12deg); box-shadow:inset 0 0 0 6px #fff, inset 0 0 0 9px ${ORANGE}; background:rgba(255,255,255,.75); }`,
  top() {
    return `<div class="lb" style="left:80px;top:250px;width:840px;height:112px;border-radius:14px">
      <div class="abs" style="left:0;top:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:22px">
        <span style="width:22px;height:22px;border-radius:50%;background:${ORANGE};box-shadow:0 0 14px ${ORANGE}"></span>
        <span style="font:900 44px Montserrat;color:${NAVY};letter-spacing:1px;white-space:nowrap">${T.test.toUpperCase()}</span></div></div>`;
  },
  pointer: (x, y, rot, w = 420) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:16px;border-radius:8px;transform:rotate(${rot}deg);transform-origin:left center;background:linear-gradient(90deg,#8a5a2b,#c48b4f 50%,#8a5a2b);box-shadow:0 8px 10px rgba(0,0,0,.4)">
    <div class="abs" style="right:-30px;top:-3px;width:44px;height:22px;border-radius:0 12px 12px 0;background:${ORANGE}"></div></div>`,
  chest(i) {
    if (i === 0) return `<div class="lb" style="left:70px;top:1110px;width:860px;height:420px;padding-top:16px;box-sizing:border-box">
      ${chartRow('KANGAROO', 100, 1, .12)}${chartRow('HIPPO', 80, 2, .3)}<div class="rl"></div>${chartRow(T.kick.toUpperCase(), 36, 3, .1)}${chartRow(T.olymp.toUpperCase(), 36, 4, .12)}</div>`;
    if (i === 1) return `<div class="lb" style="left:70px;top:1110px;width:860px;height:420px;padding-top:30px;box-sizing:border-box">
      ${chartRow(T.ask[0].toUpperCase(), 82, 1, .12)}${chartRow(T.ask[1].toUpperCase(), 82, 2, .08)}<div class="rl"></div>${chartRow('ОЛИМПИАДАД ОРОЛЦОХОД', 36, 3, .12)}</div>`
      + B.pointer(-110, 1280, -3, 230);
    if (i === 2) return `<div class="ap" style="left:70px;top:1110px;width:860px;height:420px">
      <div class="hd">ҮЗЛЭГИЙН КАРТ</div>
      <div class="abs" style="left:34px;top:112px;font:900 56px/1.1 Montserrat;color:${NAVY};width:560px">${T.test}</div>
      <div class="abs" style="left:36px;top:268px;font:800 44px Manrope;color:${INK}">${tick(44)} ${T.free.charAt(0) + T.free.slice(1).toLowerCase()} шалгалт</div>
      <div class="abs" style="left:36px;top:334px;font:800 44px Manrope;color:${INK}">${tick(44)} ${T.adv}</div>
      <div class="seal" style="left:618px;top:120px">${T.free}</div></div>`;
    if (i === 3) return `<div class="ap" style="left:70px;top:1110px;width:860px;height:420px">
      <div class="hd">ШАЛГАЛТЫН ЦАГ</div>
      <div class="abs" style="left:34px;top:110px;display:flex;gap:30px">${T.days.map((d) => `<div class="box"><i>12 САР</i><b>${d.slice(3)}</b>${ring(10, 0, 204, 132, ORANGE, 6)}</div>`).join('')}</div>
      <div class="abs" style="left:0;top:280px;width:860px;text-align:center;font:900 92px Montserrat;color:${NAVY}">${T.hours}</div></div>`;
    return '';
  },
  end() {
    return `<div class="layer" style="background:#dfe4ea;background-image:${GRAIN(.18)}"></div>
      <div class="lb" style="left:70px;top:240px;width:860px;height:1290px;padding-top:70px;box-sizing:border-box">
        ${tree(0, 0, 270, 'position:relative;display:block;margin:0 auto 20px;left:auto;top:auto')}
        ${chartRow('HML', 190, 1, .25)}${chartRow('ACADEMY', 80, 2, .24)}<div class="rl" style="margin:24px 70px"></div>
        ${chartRow(T.phones[0], 92, 3, .05)}${chartRow(T.phones[1], 92, 4, .05)}<div class="rl g" style="margin:24px 70px"></div>
        ${chartRow(T.addr[0], 40, 5, .02)}${chartRow(T.addr[1], 40, 6, .02)}${chartRow(`<span style="color:${ORANGE}">${T.ig}</span>`, 44, 7, .04)}</div>`;
  },
};

// ================================================================ C · Road signs: motorway signs in HML navy, amber warning diamonds
const arrowUp = (s, rot = 0, c = '#fff') => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="transform:rotate(${rot}deg);vertical-align:-0.1em"><path d="M50 6L88 46H63V94H37V46H12Z" fill="${c}"/></svg>`;
const diamond = (x, y, s, sym, size) => `<div class="abs" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;filter:drop-shadow(0 12px 14px rgba(0,0,0,.45))">
  <div class="abs" style="inset:0;transform:rotate(45deg) scale(.707);border-radius:${s * .08}px;background:${AMBER};box-shadow:inset 0 0 0 ${s * .035}px #1a1a1a, inset 0 0 0 ${s * .055}px ${AMBER}"></div>
  <div class="abs" style="inset:0;display:flex;align-items:center;justify-content:center;font:900 ${size}px Montserrat;color:#1a1a1a">${sym}</div></div>`;
const C = {
  name: 'C · Road signs',
  about: 'The way to the olympiad: a motorway gantry over her head points to KANGAROO and HIPPO, amber warning diamonds ask the question, lane signs hold the three days, and the end card is HML on a road sign.',
  css: `
  .sg { position:absolute; background:${NAVY}; border-radius:22px; box-shadow:inset 0 0 0 7px #fff, inset 0 0 0 12px ${NAVY}, 0 18px 28px rgba(0,0,0,.5); color:#fff; }
  .sg::before { content:''; position:absolute; inset:0; border-radius:22px; background:linear-gradient(180deg, rgba(255,255,255,.08), transparent 40%, rgba(0,0,0,.12)); }
  .sg::after { content:''; position:absolute; inset:20px; pointer-events:none;
    background:radial-gradient(circle at 7px 7px,#eef1f4 2px,#8a929c 5px,#4b525b 7px,transparent 8px) left top/14px 14px no-repeat, radial-gradient(circle at 7px 7px,#eef1f4 2px,#8a929c 5px,#4b525b 7px,transparent 8px) right top/14px 14px no-repeat,
      radial-gradient(circle at 7px 7px,#eef1f4 2px,#8a929c 5px,#4b525b 7px,transparent 8px) left bottom/14px 14px no-repeat, radial-gradient(circle at 7px 7px,#eef1f4 2px,#8a929c 5px,#4b525b 7px,transparent 8px) right bottom/14px 14px no-repeat; }
  .plt { position:absolute; background:${AMBER}; color:#1a1a1a; border-radius:14px; box-shadow:inset 0 0 0 6px #1a1a1a, inset 0 0 0 10px ${AMBER}, 0 14px 22px rgba(0,0,0,.45); }
  .sgt { font:800 66px/1.05 Manrope; white-space:nowrap; }
  .bolt { position:absolute; width:14px; height:14px; border-radius:50%; background:radial-gradient(circle at 35% 35%,#f4f6f8,#8a929c 60%,#4b525b); box-shadow:0 1px 2px rgba(0,0,0,.5); }`,
  top() {
    return `<div class="sg" style="left:70px;top:236px;width:860px;height:178px">
      <div class="abs" style="left:0;top:22px;width:100%;text-align:center;font:800 30px Manrope;color:${AMBER};letter-spacing:2px">${T.kick.toUpperCase()} ОЛИМПИАД</div>
      <div class="abs" style="left:0;top:72px;width:100%;display:flex;justify-content:center;gap:60px">
        <span class="sgt">${arrowUp(60)} KANGAROO</span><span class="sgt">HIPPO ${arrowUp(60, 45)}</span></div></div>`;
  },
  chest(i) {
    if (i === 0) return diamond(60, 1150, 300, '!', 150)
      + `<div class="sg" style="left:390px;top:1170px;width:540px;height:300px">
        <div class="abs" style="left:40px;top:44px;font:800 44px/1.2 Manrope">Олон улсын<br>олимпиад</div>
        <div class="abs" style="left:40px;top:170px;font:900 76px Montserrat;color:${AMBER}">УДАХГҮЙ!</div></div>`;
    if (i === 1) return diamond(60, 1150, 300, '?', 170)
      + `<div class="plt" style="left:390px;top:1170px;width:540px;height:300px">
        <div class="abs" style="left:40px;top:58px;font:800 56px/1.15 Manrope">${T.ask[0]}</div><div class="abs" data-fit="460" style="left:40px;top:138px;font:900 64px Montserrat;white-space:nowrap">${T.ask[1].toUpperCase()}</div></div>`;
    if (i === 2) return `<div class="sg" style="left:70px;top:1120px;width:860px;height:400px">
      <div class="abs" style="left:46px;top:50px;font:800 62px/1.12 Manrope;width:520px">${T.test}</div>
      <div class="abs" style="left:46px;top:262px;font:800 50px Manrope;color:${AMBER}">+ ${T.adv}</div>
      <div class="abs" style="left:570px;top:52px;width:250px;height:214px;border-radius:16px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:inset 0 0 0 7px ${ORANGE}">
        <div style="font:900 74px Montserrat;color:${NAVY};line-height:1">0₮</div><div style="font:900 40px Montserrat;color:${ORANGE};margin-top:8px">${T.free}</div></div></div>`;
    if (i === 3) return `<div class="sg" style="left:70px;top:1110px;width:860px;height:300px">
      ${T.days.map((d, k) => `<div class="abs" style="left:${40 + k * 270}px;top:34px;width:240px;text-align:center">${arrowUp(110, 180)}<div style="font:900 62px Montserrat;margin-top:8px">${d}</div></div>`).join('')}
      <div class="abs" style="left:300px;top:30px;width:4px;height:240px;background:#fff;opacity:.5"></div><div class="abs" style="left:570px;top:30px;width:4px;height:240px;background:#fff;opacity:.5"></div></div>
      <div class="abs" style="left:200px;top:1412px;width:600px;height:118px;background:#fff;border-radius:12px;box-shadow:inset 0 0 0 6px #1a1a1a, 0 12px 18px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;font:900 84px Montserrat;color:#1a1a1a">${T.hours}</div>`;
    return '';
  },
  end() {
    return `<div class="layer" style="background:linear-gradient(180deg,#3a3f47,#24282e);background-image:${GRAIN(.5)}, linear-gradient(180deg,#3a3f47,#24282e)"></div>
      <div class="abs" style="left:520px;top:0;width:26px;height:1920px;background:repeating-linear-gradient(180deg,${AMBER} 0 120px,transparent 120px 220px);opacity:.9"></div>
      <div class="abs" style="left:250px;top:1040px;width:30px;height:900px;background:linear-gradient(90deg,#8c939c,#c9ced4,#7b828b)"></div><div class="abs" style="left:780px;top:1040px;width:30px;height:900px;background:linear-gradient(90deg,#8c939c,#c9ced4,#7b828b)"></div>
      <div class="sg" style="left:70px;top:250px;width:920px;height:820px">
        ${tree(330, 50, 260)}
        <div class="abs" style="left:0;top:330px;width:100%;text-align:center;font:900 96px Montserrat;letter-spacing:2px">HML ACADEMY</div>
        <div class="abs" style="left:0;top:450px;width:100%;text-align:center;font:700 40px/1.3 Manrope;color:#d7def0">${T.addr.join('<br>')}</div>
        <div class="abs" style="left:0;top:600px;width:100%;display:flex;justify-content:center">${arrowUp(120, 0, AMBER)}</div>
        <div class="abs" style="left:0;top:740px;width:100%;text-align:center;font:800 40px Manrope;color:${AMBER}">${T.ig}</div></div>
      <div class="plt" style="left:150px;top:1110px;width:740px;height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center">
        ${T.phones.map((p) => `<div style="font:900 84px/1.15 Montserrat">${p}</div>`).join('')}</div>`;
  },
};

export const LOOKS = { a: A, b: B, c: C };
