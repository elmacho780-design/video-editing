// The edit: ?view=edit. The December-enrolment Reel ("how do you fix this tap?") in Look A, "Fix-it kit", chosen by Batu from three.
// One uncut 28.3 s selfie take, flipped back in tools/composite.sh (the "Shapes" poster reads the right way); the check frames in
// frames/ are flipped the same way. The graphics live in the free band above her head (y 230-610: her head never rises above
// about y 620) and the captions sit over her top (y 1190), clear of the bottom 380 px and the right 140 px.
//  0.0  the blueprint card is there from the first frame (the hook): "Хүмүүс надаас асуудаг: Энэ крантыг яаж янзалдаг вэ?", each
//       word lighting up as she says it, with a drawn tap that drips
//  6.65 "мэдэхгүй": a rubber stamp, МЭДЭХГҮЙ, slams onto the card
//  7.45 "харин": the card is pulled away and amber hazard tape sweeps across the top
//  9.09 / 11.35 two kraft work tags drop in on their strings (English level, olympiads); each gets its tick as she finishes it
// 15.80 "манай дээр": the HML card drops in
// 19.20 "12-р сарын": it flips over into a work order, "12-р сарын шинэ элсэлт"; 21.80 "эхэллээ": a stamp, ЭХЭЛЛЭЭ
// 24.80 / 25.14 the two phone numbers drop in on tags under the card, and stay to the end
// This page draws ONLY the graphics on a transparent background (tools/overlay.mjs -> tools/composite.sh: one encode over the
// camera file). ?view=edit&bg=1 draws the (flipped) frame underneath, for check stills only.
// All Mongolian is Claude's reading of Batu's transcript and of what Whisper hears, for Batu to check.
export const DUR = 848 / 30;                                          // the take: 848 frames at 30 fps (28.27 s)
const clamp = (x) => Math.max(0, Math.min(1, x));
const easeOut = (u) => 1 - (1 - clamp(u)) ** 3;
const easeIn = (u) => clamp(u) ** 3;
const backOut = (u, k = 1.6) => { u = clamp(u); return 1 + (k + 1) * (u - 1) ** 3 + k * (u - 1) ** 2; };
const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e';

// the cues, in source seconds (speech onsets from tools/align.py and the take's own pauses)
export const T = {
  kick: [2.05, 2.36, 2.70],                 // Хүмүүс надаас асуудаг:
  q: [3.66, 3.84, 4.18, 4.62, 5.06],         // Энэ крантыг яаж янзалдаг вэ?
  stamp1: 6.65,                             // юу ч мэдэхгүй
  turn: 7.45,                               // Аан, харин
  tag1: 9.09, tick1: 10.69,                 // англи хэлний түвшинг яаж ахиулах вэ
  tag2: 11.35, tick2: 13.23,                // олон улсын олимпиадад яаж бэлдэх вэ
  hml: 15.80,                               // манай дээр хүрэлцэн ирээрэй
  order: 19.20,                             // 12-р сарын шинэ элсэлт
  stamp2: 21.80,                            // авч эхэллээ
  ph1: 24.80, ph2: 25.14,                   // утасны дугаараар
  end: 27.10,                               // За, амжилт хүсье
};
// the captions: what she says, in short chunks, from 5.73 s (before that the hook card carries her words). *word* = highlighted.
export const CAPS = [
  [5.73, 7.25, 'Би энэ талаар юу ч *мэдэхгүй*'],
  [7.27, 9.05, 'Аан, харин *хүүхдийнхээ*'],
  [9.09, 10.32, '*англи хэлний түвшинг*'],
  [10.35, 11.30, 'яаж *ахиулах* вэ,'],
  [11.35, 12.66, '*олон улсын олимпиадад*'],
  [12.69, 14.30, 'яаж *бэлдэх* вэ'],
  [14.78, 15.78, 'гэвэл та бүхэн'],
  [15.80, 17.04, '*манай дээр* хүрэлцэн ирээрэй'],
  [17.06, 18.32, 'Манайх англи хэлний'],
  [18.34, 19.18, 'бүх *ангиуддаа*'],
  [19.20, 21.20, '*12-р сарын шинэ элсэлт*'],
  [21.24, 22.40, 'авч *эхэллээ*'],
  [22.46, 23.80, 'Хэрэв илүү их мэдээлэл'],
  [23.82, 24.78, 'авахыг хүсвэл доорх'],
  [24.80, 25.70, '*утасны дугаараар*'],
  [25.72, 26.60, '*холбогдоорой*'],
  [27.10, DUR, 'За, *амжилт хүсье*'],
];

const ICON = {
  tap: (c, w, drip) => `<svg viewBox="0 0 200 230" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible">
    <path d="M40 205h70M75 205v-70"/><path d="M60 135h30"/><path d="M75 135V70a45 45 0 0 1 90 0v28"/><path d="M155 98h20v14h-20z"/>
    <path d="M75 118l-44-14"/><circle cx="27" cy="103" r="7"/>${drip}</svg>`,
  tick: (c = '#fff', w = 16) => `<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="M18 52l22 22 44-48"/></svg>`,
  phone: (c = '#fff', w = 9) => `<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M30 14l14 22-9 9c4 10 11 17 21 21l9-9 22 14-6 14c-30 2-63-31-61-61z"/></svg>`,
};

const css = `
.bp { position: absolute; border-radius: 14px; color: #fff; background-color: #1a3570;
  background-image: linear-gradient(rgba(255,255,255,.13) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.13) 2px, transparent 2px),
    linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
  background-size: 80px 80px, 80px 80px, 20px 20px, 20px 20px; box-shadow: 0 0 0 4px #fff inset, 0 14px 26px rgba(10,20,50,.45); backface-visibility: hidden; }
.bp .t { position: absolute; font: 900 60px/1.06 Montserrat; letter-spacing: -.5px; }
.bp .k { position: absolute; font: 800 28px/1 Manrope; letter-spacing: 3px; color: #b9c6e4; }
.bp .w { display: inline-block; transform-origin: 50% 70%; }
.bp .k .w { margin-right: 12px; }
.bp .lbl { position: absolute; font: 700 22px Manrope; color: rgba(255,255,255,.7); letter-spacing: 2px; }
.hz { position: absolute; height: 34px; background: repeating-linear-gradient(-45deg, ${AMBER} 0 26px, ${NAVY} 26px 52px); box-shadow: 0 6px 12px rgba(10,20,50,.35); }
.tag { position: absolute; padding: 20px 32px 22px 70px; color: ${NAVY}; font: 800 46px/1.12 Manrope; white-space: nowrap; transform-origin: 45px 50%;
  clip-path: polygon(34px 0, 100% 0, 100% 100%, 34px 100%, 0 50%); filter: drop-shadow(0 10px 10px rgba(10,20,50,.35));
  background-image: linear-gradient(90deg, rgba(160,110,40,.12), transparent 40%), linear-gradient(#f6e6c2, #ecd29c); }
.tag::before { content: ''; position: absolute; left: 34px; top: 50%; width: 22px; height: 22px; margin-top: -11px; border-radius: 50%; background: #2b2b2b; box-shadow: 0 0 0 6px #d9b877; }
.tag b { color: ${ORANGE}; font-weight: 900; }
.tag .ck { position: absolute; left: 76px; top: 50%; width: 48px; height: 48px; margin-top: -24px; border-radius: 50%; box-sizing: border-box; }
.str { position: absolute; width: 3px; background: #3a3226; transform-origin: 50% 0; }
.stamp { position: absolute; padding: 10px 30px 14px; border: 9px solid #e23b16; border-radius: 14px; color: #e23b16; font: 900 96px/1 Montserrat; letter-spacing: 4px;
  background: rgba(255,248,232,.94); box-shadow: inset 0 0 0 4px #e23b16, 0 14px 24px rgba(10,20,50,.4); white-space: nowrap; }
.stamp span { filter: url(#ink); }
.acap { position: absolute; left: 0; right: 0; top: 1190px; margin: 0 auto; width: fit-content; max-width: 840px; padding: 16px 34px 20px; border-radius: 12px; text-align: center;
  background: ${NAVY}; color: #fff; font: 800 54px/1.15 Manrope; box-shadow: inset 0 0 0 3px rgba(255,255,255,.55), 0 10px 0 #0a1636, 0 18px 24px rgba(10,20,50,.4);
  outline: 3px dashed rgba(255,255,255,.35); outline-offset: -14px; }
.acap b { color: ${AMBER}; }
`;
const DEFS = `<svg width="0" height="0" style="position:absolute"><filter id="ink"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/>
  <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6"/><feComposite in="SourceGraphic" operator="in"/></filter></svg>`;

// a word that lights up (amber, with a small pop) from time `at`
function word(t, s, at, base) {
  const u = (t - at) / 0.18, on = t >= at;
  const sc = on ? 1 + 0.12 * Math.sin(Math.PI * clamp(u)) : 1;
  return `<span class="w" style="color:${on ? AMBER : base};transform:scale(${sc.toFixed(3)})">${s}</span>`;
}
// the tap's drip: a drop forms at the spout, falls and is gone, every 1.4 s
function drip(t) {
  const p = ((t + 0.6) % 1.4) / 1.4;
  const grow = clamp(p / 0.45), fall = clamp((p - 0.45) / 0.3);
  const y = 132 + 70 * fall * fall, r = 3 + 5 * grow, o = fall >= 1 ? 0 : 1;
  return `<path d="M165 ${(y - r * 1.9).toFixed(1)}c${(-r * 0.75).toFixed(1)} ${(r * 1.25).toFixed(1)} ${(-r).toFixed(1)} ${(r * 1.9).toFixed(1)} ${(-r).toFixed(1)} ${(r * 2.4).toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${(2 * r).toFixed(1)} 0c0 ${(-r * 0.5).toFixed(1)} ${(-r * 0.25).toFixed(1)} ${(-r * 1.15).toFixed(1)} ${(-r).toFixed(1)} ${(-r * 2.4).toFixed(1)}z" fill="#9fd3ff" stroke="none" opacity="${o}"/>`;
}
// a stamp slamming down at `at`: from big and see-through to its place, then a small settle
function stamp(t, at, text, x, y, rot, fs = 96) {
  const u = (t - at) / 0.13;
  if (u <= 0) return '';
  const sc = u < 1 ? 2.1 - 1.1 * easeIn(u) : 1 + 0.03 * Math.sin(Math.PI * clamp((u - 1) / 1.2)) * Math.exp(-(u - 1) / 2);
  return `<div class="stamp" style="left:${x}px;top:${y}px;font-size:${fs}px;transform:rotate(${rot}deg) scale(${sc.toFixed(3)});opacity:${clamp(u * 1.5).toFixed(3)}"><span>${text}</span></div>`;
}
// the shake a stamp gives the card under it
const shake = (t, at) => { const u = t - at; return u < 0 || u > 0.35 ? 0 : 7 * Math.sin(u * 70) * Math.exp(-u * 12); };

// 1 · the hook card (on from the first frame) and its stamp; pulled away to the left at "харин"
function hook(t) {
  if (t > T.turn + 0.6) return '';
  const out = easeIn((t - T.turn) / 0.45), dx = -1250 * out, r = -1.5 - 9 * out, sy = shake(t, T.stamp1);
  const kick = ['ХҮМҮҮС', 'НАДААС', 'АСУУДАГ:'].map((s, i) => word(t, s, T.kick[i], '#b9c6e4')).join('');
  const q = ['Энэ', 'крантыг', 'яаж', 'янзалдаг', 'вэ?'].map((s, i) => word(t, s, T.q[i], '#fff'));
  const card = `<div class="bp" style="left:70px;top:240px;width:820px;height:300px">
      <div class="k" style="left:44px;top:42px">${kick}</div>
      <div class="t" style="left:44px;top:96px;width:600px;font-size:58px;white-space:nowrap">${q[0]} ${q[1]} ${q[2]}<br>${q[3]} ${q[4]}</div>
      <div class="abs" style="left:628px;top:40px;width:160px;height:184px">${ICON.tap('#fff', 7, drip(t))}</div>
      <div class="lbl" style="left:588px;top:252px">ЗУРАГ 1 · КРАНТ</div></div>`;
  const tape = `<div class="hz" style="left:-30px;top:206px;width:400px;transform:rotate(-7deg)"></div>`;
  return `<div class="layer" style="transform:translate(${dx.toFixed(1)}px,${sy.toFixed(1)}px) rotate(${r.toFixed(2)}deg);transform-origin:480px 400px">${card}${tape}`
    + stamp(t, T.stamp1, 'МЭДЭХГҮЙ', 170, 392, -8) + `</div>`;
}
// 2 · the hazard tape across the top (from "харин" to "манай"), and the two work tags hanging from it
const tapeIn = (t) => easeOut((t - T.turn) / 0.4), tapeOut = (t) => easeIn((t - (T.hml - 0.32)) / 0.35);
function tape(t) {
  if (t < T.turn || tapeOut(t) >= 1) return '';
  const x = -20 + 1150 * (1 - tapeIn(t)) + 1150 * tapeOut(t);
  return `<div class="hz" style="left:${x.toFixed(1)}px;top:232px;width:1120px;transform:rotate(-1deg)"></div>`;
}
// a tag hung on a string from y0 at x (its hole), dropping in at `at` and swinging to rest; its tick pops at tickAt; it is lifted
// away (upwards, never across her face) from `outAt`
function tag(t, at, x, y, y0, rot, html, tickAt, outAt, extra = '') {
  const a = t - at;
  if (a <= 0) return '';
  const lift = outAt ? easeIn((t - outAt) / 0.35) : 0;
  if (lift >= 1) return '';
  const drop = backOut(a / 0.32, 1.2), yy = y - 260 * (1 - drop) - 700 * lift;
  const sw = 13 * Math.exp(-a / 0.5) * Math.sin(a * 2 * Math.PI / 0.75) * clamp(a / 0.15);
  const hy = yy + 53;                                                    // the hole, about mid-height
  let ck = '';
  if (tickAt !== undefined) {
    const k = (t - tickAt) / 0.22;
    ck = k <= 0 ? `<div class="ck" style="border:5px solid ${ORANGE};background:rgba(255,255,255,.5)"></div>`
      : `<div class="ck" style="background:${ORANGE};padding:7px;transform:scale(${(0.2 + 0.8 * backOut(k, 2.6)).toFixed(3)})">${ICON.tick('#fff', 16)}</div>`;
  }
  const str = `<div class="str" style="left:${x + 44}px;top:${y0}px;height:${Math.max(0, hy - y0 + 4).toFixed(1)}px;transform:rotate(${(-sw * 0.25).toFixed(2)}deg)"></div>`;
  return str + `<div class="tag" style="left:${x}px;top:${yy.toFixed(1)}px;${extra};transform:rotate(${(rot + sw).toFixed(2)}deg)">${ck}${html}</div>`;
}
function tags(t) {
  const out = T.hml - 0.5;
  return tag(t, T.tag1, 60, 296, 250, -2, 'Англи хэлний <b>түвшин</b> ахиулах', T.tick1, out, 'padding-left:142px')
    + tag(t, T.tag2, 90, 436, 252, 1.5, 'Олон улсын <b>олимпиадад</b> бэлдэх', T.tick2, out + 0.06, 'padding-left:142px');
}
// 3 · the HML card drops in at "манай", flips into the work order at "12-р сарын", gets its stamp at "эхэллээ"; the phones hang under it
function hmlCard(t) {
  const a = t - T.hml;
  if (a <= 0) return '';
  const yy = 240 - 420 * (1 - backOut(a / 0.4, 1.3));
  const f = clamp((t - T.order) / 0.5), ang = 180 * (f < 0.5 ? 2 * f * f : 1 - 2 * (1 - f) ** 2);   // ease in-out
  const sy = shake(t, T.stamp2);
  const front = `<div class="bp" style="left:0;top:0;width:820px;height:240px">
      <div class="abs" style="left:34px;top:30px;width:180px;height:180px;border-radius:50%;background:#fff;box-shadow:0 6px 0 rgba(10,20,50,.25)">
        <img src="assets/hml-tree.png" style="position:absolute;left:22px;top:30px;width:136px"></div>
      <div class="k" style="left:244px;top:44px;color:${AMBER}">МАНАЙ ДЭЭР ИРЭЭРЭЙ</div>
      <div class="t" style="left:244px;top:88px;font-size:68px">HML Academy</div>
      <div class="abs" style="left:246px;top:170px;font:700 30px Manrope;color:#cfe0ff">Higher Mind Learning · @hml_english</div></div>`;
  const back = `<div class="bp" style="left:0;top:0;width:820px;height:240px;transform:rotateX(180deg)">
      <div class="k" style="left:40px;top:36px;color:${AMBER}">АЖЛЫН ЗАХИАЛГА № 12</div>
      <div class="t" style="left:40px;top:80px;font-size:54px;white-space:nowrap">12-р сарын шинэ элсэлт</div>
      <div class="abs" style="left:40px;top:156px;font:700 34px Manrope;color:#cfe0ff">англи хэлний бүх ангиуд</div></div>`;
  return `<div class="abs" style="left:70px;top:${yy.toFixed(1)}px;width:820px;height:240px;perspective:1400px;transform:translateY(${sy.toFixed(1)}px)">
      <div class="abs" style="left:0;top:0;width:820px;height:240px;transform-style:preserve-3d;transform:rotateX(${ang.toFixed(2)}deg)">${front}${back}</div></div>`
    + stamp(t, T.stamp2, 'ЭХЭЛЛЭЭ', 610, 400 + sy, -8, 60);
}
function phones(t) {
  const ph = (n) => `<span style="display:inline-block;width:46px;height:46px;border-radius:50%;background:${ORANGE};padding:9px;box-sizing:border-box;vertical-align:-6px;margin-right:16px">${ICON.phone('#fff', 10)}</span>${n}`;
  return tag(t, T.ph1, 60, 500, 476, -2, ph('9930 4451'), undefined, 0, 'font-size:52px;font-weight:900;padding:12px 30px 14px 80px')
    + tag(t, T.ph2, 490, 504, 476, 1.5, ph('8888 3351'), undefined, 0, 'font-size:52px;font-weight:900;padding:12px 30px 14px 80px');
}
// the captions: a quick pop as each chunk starts; a chunk stays until the next one when the gap is short
function caption(t) {
  const i = CAPS.findIndex(([a, b], k) => t >= a && t < Math.max(b, Math.min(CAPS[k + 1] ? CAPS[k + 1][0] : DUR, b + 0.45)));
  if (i < 0) return '';
  const [a, , s] = CAPS[i], u = (t - a) / 0.16;
  return `<div class="acap" style="transform:scale(${(0.9 + 0.1 * backOut(u, 2)).toFixed(3)});opacity:${clamp(u * 3).toFixed(3)}">${s.replace(/\*([^*]+)\*/g, '<b>$1</b>')}</div>`;
}

export const EV = (() => {
  const ev = [{ t: 0, type: 'clock' }];
  T.kick.forEach((t) => ev.push({ t, type: 'word' })); T.q.forEach((t) => ev.push({ t, type: 'word' }));
  for (const k of ['stamp1', 'turn', 'tag1', 'tick1', 'tag2', 'tick2', 'hml', 'order', 'stamp2', 'ph1', 'ph2', 'end']) ev.push({ t: T[k], type: k });
  return ev.sort((a, b) => a.t - b.t);
})();

let st, BG = false;
export async function init(qs) {
  BG = qs.get('bg') === '1';
  document.head.insertAdjacentHTML('beforeend', `<style>${css}${BG ? '' : 'html,body,#stage{background:transparent!important}'}</style>`);
  st = document.getElementById('stage');
  window.EV = EV;
}
export async function frame(t) {
  t = Math.min(t, DUR - 1 / 60);
  let g = DEFS + (BG ? `<img src="frames/${String(Math.min(848, Math.round(t * 30) + 1)).padStart(5, '0')}.jpg" style="position:absolute;left:0;top:0;width:1080px;height:1920px">` : '');
  g += hook(t) + tape(t) + tags(t) + hmlCard(t) + phones(t) + caption(t);
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
