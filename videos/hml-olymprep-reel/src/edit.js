// The olympiad-prep Reel (Kangaroo, Hippo), Look A "Answer sheet" (Batu's choice from three looks, stills/board_0.jpg).
// This page draws ONLY the graphics, with a transparent background: tools/overlay.mjs renders it losslessly with alpha and
// tools/composite.sh lays it over the original camera file in one encode. ?view=edit&bg=1 draws the frame underneath, for check
// stills only.
// The take is one 64.5 s selfie with five cuts already in it (14.00, 27.90, 40.07, 44.57, 59.77 s). Nothing is cut out and nothing
// is moved: each of those cuts is hidden under a fresh answer sheet that sweeps up over the whole frame and then settles into the
// card above her head. Cards live in the band above her head (y 236-700; her hair starts at about y 730); captions sit over her
// top (y 1390), clear of the bottom 380 px and the right 140 px.
// All Mongolian is Claude's reading of Batu's transcript (and of what she says), or Claude's own wording, for Batu to check.
import { LOOKS } from './looks.js';
const A = LOOKS.a;

export const DUR = 1936 / 30;                                         // the take: 1936 frames at 30 fps (64.53 s)
const clamp = (x) => Math.max(0, Math.min(1, x));
const easeOut = (u) => 1 - (1 - clamp(u)) ** 3;
const easeIn = (u) => clamp(u) ** 3;
const easeInOut = (u) => { u = clamp(u); return u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const backOut = (u, k = 1.6) => { u = clamp(u); return 1 + (k + 1) * (u - 1) ** 3 + k * (u - 1) ** 2; };
const lerp = (a, b, u) => a + (b - a) * u;
const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', RED = '#e0321c';

// the cuts already in the camera file (the first frame of each new clip), from a frame-difference scan of the take
export const CUT = [420 / 30, 837 / 30, 1202 / 30, 1337 / 30, 1793 / 30];
// cue times (source seconds = output seconds), from the word timings in edit/align.json and the take's own pauses
export const T = {
  hl1: 7.44, hl2: 11.28, penGo: 12.25, fill1: 12.68, ring1: 13.22, ne: 13.30,             // "чөлөөтэй", "амжилттай", "гэсэн үг биш"
  kang: 15.38, hippo: 16.80, stamp: 21.08, sub: 24.63, hl3: 26.55,                         // "Кангару", "Хиппо", "нээчихсэн", "бэлдэх", "шинээр элсэлт"
  rows: [30.82, 32.64, 33.98, 35.66],                                                      // "жишиг", "цагийн", "тест", "тактик"
  optA: 42.17, optB: 44.70, fill2: 45.70, strike: 46.73, ring2: 47.39, seal: 47.83,       // "зүгээр", "өөртөө", "бэлтгэлтэй", "оролцоосой", "хүсвэл", "манайхтай"
  swap: 49.30, s1: 50.54, w1: 51.32, s2: 52.24, h1: 55.54, h2: 56.74,                     // "Манай дээр", "ажлын", "өдөр", "амралтын", "1 цагаас", "2:30-аас"
  // the weekday times (17:00 · 18:30, from Batu; she does not say them) are written in on "ажлын өдөр"
  ph1: 61.45, ph2: 61.79, luck: 63.0,                                                      // "доорх", "утасны", "Амжилт хүсье"
};
// captions: [start, end, text]; *word* = highlighted
export const CAPS = [
  [0.00, 2.42, 'Хүүе, үүнийг *заавал* хэлэх хэрэгтэй'],
  [2.42, 3.60, 'байх гэж бодсон юм.'],
  [3.62, 5.20, 'Аан, гэхдээ *таны хүүхэд*'],
  [5.20, 7.44, 'өдөр тутамдаа *англи хэлийг*'],
  [7.44, 9.20, '*чөлөөтэй* хэрэглэдэг байлаа гээд'],
  [9.20, 10.70, '*олон улсын олимпиадад*'],
  [10.70, 12.68, 'шууд *амжилттай оролцоно*'],
  [12.68, 13.66, 'гэсэн үг *биш* юм.'],
  [14.12, 15.38, 'Удахгүй англи хэлний'],
  [15.38, 17.80, '*Кангару, Хиппо* гэх мэт'],
  [17.80, 19.50, 'олимпиадууд болох гэж байна.'],
  [19.52, 21.08, 'Аан, мөн *бүртгэлүүдээ*'],
  [21.08, 21.72, '*нээчихсэн* байна.'],
  [22.26, 24.63, 'Манайх эдгээр олимпиадуудад'],
  [24.63, 26.55, '*бэлдэх* ангиуддаа'],
  [26.55, 27.67, '*шинээр элсэлт* авч байна.'],
  [28.24, 29.72, 'Бид энэхүү бэлтгэлээрээ'],
  [29.72, 31.70, 'олимпиадын *жишиг даалгаврууд*'],
  [31.70, 32.64, 'дээр ажиллуулаад'],
  [32.64, 33.95, '*цагийн менежмент*,'],
  [33.98, 35.62, '*тест бөглөх стратеги*,'],
  [35.66, 36.72, '*тактик* гэх мэт'],
  [36.72, 38.64, 'бүх шаардлагатай'],
  [38.64, 39.90, 'чадваруудыг *заана*. За'],
  [40.50, 41.61, 'тэгэхээр та хэрэв'],
  [41.61, 43.27, 'хүүхдээ *зүгээр л нэг* олимпиадад'],
  [43.27, 44.40, 'оролцуулахгүйгээр'],
  [44.69, 45.70, '*өөртөө итгэлтэй*,'],
  [45.70, 47.25, '*бэлтгэлтэй* оролцоосой'],
  [47.25, 47.83, 'гэж хүсвэл'],
  [47.83, 49.27, 'манайхтай *холбогдоорой*.'],
  [49.44, 51.78, 'Манай дээр *ажлын өдөр*'],
  [51.78, 53.42, 'болон *амралтын өдрийн*'],
  [53.42, 54.32, 'анги байгаа.'],
  [54.50, 55.54, 'Амралтын өдөр бол'],
  [55.54, 57.46, '*1 цагаас, 2:30-аас*'],
  [57.46, 59.44, 'гэсэн ангийн *сонголт* байгаа.'],
  [59.80, 60.75, 'Хэрэв илүү их мэдээлэл'],
  [60.75, 61.45, 'авахыг хүсвэл'],
  [61.45, 62.55, 'доорх *утасны дугаараар*'],
  [62.55, 62.95, '*холбогдоорой*.'],
  [63.00, 64.53, '*Амжилт хүсье!*'],
];

const css = A.css + `
  .sh { overflow: hidden; }
  .hl { background: linear-gradient(transparent 58%, rgba(255,176,46,.85) 58% 92%, transparent 92%) no-repeat; }
  .seal { position: absolute; width: 168px; height: 168px; border-radius: 50%; background: #fbf7ec; box-sizing: border-box; border: 7px solid ${NAVY};
    box-shadow: inset 0 0 0 5px #fbf7ec, inset 0 0 0 8px ${NAVY}, 0 12px 20px rgba(10,20,50,.45); }
  .seal img { position: absolute; left: 26px; top: 22px; width: 102px; height: 78px; object-fit: contain; }
  .seal div { position: absolute; left: 0; right: 0; top: 100px; text-align: center; font: 900 15px/1.1 Montserrat; color: ${NAVY}; letter-spacing: 1px; }
  .luck { position: absolute; font: 600 70px/1 Caveat; color: ${RED}; white-space: nowrap; }
  .acap { box-shadow: inset 8px 0 0 ${NAVY}, 0 0 0 3px rgba(20,41,90,.18), 0 14px 24px rgba(10,20,50,.5); }`;

// ------------------------------------------------------------------------------------------------ drawing helpers
const reveal = (p) => `clip-path:inset(-30px ${((1 - clamp(p)) * 100).toFixed(2)}% -30px -30px)`;   // written in from the left
const hl = (text, p) => `<span class="hl" style="background-size:${(clamp(p) * 100).toFixed(1)}% 100%">${text}</span>`;
const drawPath = (d, p, c = RED, w = 8, vb = '0 0 100 100', extra = '') => `<svg viewBox="${vb}" preserveAspectRatio="none" style="width:100%;height:100%;overflow:visible" fill="none">
  <path d="${d}" pathLength="1" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="${(1 - clamp(p)).toFixed(4)}" ${extra}/></svg>`;
const RING = 'M150 14C118 2 52 4 22 26 2 42 8 74 46 88c40 14 112 10 138-14 18-17 10-44-26-58-22-8-50-8-66-6';
const box = (x, y, w, h, html, extra = '') => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">${html}</div>`;
// the ring is drawn in the box's own units (scaled from a 200 x 100 template), so the pen stroke keeps one width and draws on evenly
const ringPath = (w, h) => { let k = 0; return RING.replace(/-?\d+(\.\d+)?/g, (n) => (+n * (k++ % 2 ? h / 100 : w / 200)).toFixed(1)); };
const ring = (x, y, w, h, p) => p <= 0 ? '' : box(x, y, w, h, drawPath(ringPath(w, h), p, RED, 7, `0 0 ${w} ${h}`));
const tick = (x, y, s, p) => p <= 0 ? '' : box(x, y, s, s, drawPath('M18 52l22 22 44-48', p, RED, 12), 'transform:rotate(-6deg)');
// a bubble: fill p (0..1) shades it in with pencil, from the middle out
const bub = (x, y, letter, p) => `<div class="bub" style="left:${x}px;top:${y}px">${letter}<div class="abs" style="inset:-5px;border-radius:50%;background:#2f343d;
  background-image:repeating-linear-gradient(-60deg, rgba(255,255,255,.10) 0 3px, transparent 3px 7px);clip-path:circle(${(clamp(p) * 52).toFixed(1)}% at 50% 50%)"></div></div>`;
// "=" that a red pen turns into "≠"
const eq = (p) => `<svg width="50" height="50" viewBox="0 0 100 100" style="display:inline-block;vertical-align:-0.1em;overflow:visible" fill="none" stroke-linecap="round">
  <path d="M14 38h72M14 64h72" stroke="${p > 0 ? RED : NAVY}" stroke-width="15"/>
  <path d="M66 6L34 96" pathLength="1" stroke="${RED}" stroke-width="14" stroke-dasharray="1 1" stroke-dashoffset="${(1 - clamp(p)).toFixed(4)}"/></svg>`;
// a pencil, placed by its tip
const pencil = (tx, ty, r, w = 300, op = 1, text = '') => op <= 0 ? '' : `<div class="pen" style="left:${tx.toFixed(1)}px;top:${(ty - 42).toFixed(1)}px;width:${w}px;
  transform-origin:0 42px;transform:rotate(${r.toFixed(2)}deg);opacity:${op.toFixed(3)}">
  <svg width="86" height="84" viewBox="0 0 86 84"><path d="M0 42L86 0v84z" fill="#efcf9c"/><path d="M0 42l26-12.7v25.4z" fill="#2f343d"/></svg>
  <div class="body">${text}</div><div class="fer"></div><div class="era"></div></div>`;
// a point given in a card's own coordinates, on the stage (the card turns about its centre)
const onStage = (R, lx, ly) => {
  const a = R.r * Math.PI / 180, cx = R.w / 2, cy = R.h / 2, dx = lx - cx, dy = ly - cy;
  return [R.x + cx + dx * Math.cos(a) - dy * Math.sin(a), R.y + cy + dx * Math.sin(a) + dy * Math.cos(a)];
};

// ------------------------------------------------------------------------------------------------ the cards
const R1 = { x: 70, y: 236, w: 810, h: 450, r: -1.2 }, R2 = { x: 70, y: 236, w: 810, h: 420, r: -1 }, R3 = { x: 70, y: 236, w: 810, h: 452, r: -1 },
  R4 = { x: 70, y: 236, w: 810, h: 452, r: -1.2 }, R6 = { x: 70, y: 236, w: 810, h: 268, r: -1 };
const FULL = { x: 0, y: 0, w: 1080, h: 1920, r: 0 };
const WM = `<img src="assets/hml-tree.png" style="position:absolute;left:290px;top:860px;width:500px;opacity:.09">`;   // a faint HML tree, seen only while the sheet covers the frame
const sheet = (R, dx, dy, head, inner) => `<div class="sh" style="left:${R.x.toFixed(1)}px;top:${R.y.toFixed(1)}px;width:${R.w.toFixed(1)}px;height:${R.h.toFixed(1)}px;
  transform:translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) rotate(${R.r.toFixed(3)}deg)">${WM}<div class="hd">${head}</div>${inner}</div>`;

// where a card is: c = the cut it comes in on (it sweeps up over the whole frame, holds over the cut, then settles into R)
function place(t, R, c) {
  if (c == null) return { R, dy: 0 };
  const a = c - 0.30, b = c - 0.04, d = c + 0.12, e = c + 0.56;
  if (t < a) return null;
  if (t < d) { const u = easeInOut((t - a) / (b - a)); return { R: { ...FULL, r: 2.5 * (1 - u) }, dy: 1990 * (1 - u) }; }
  const u = easeInOut((t - d) / (e - d));
  return { R: { x: lerp(0, R.x, u), y: lerp(0, R.y, u), w: lerp(1080, R.w, u), h: lerp(1920, R.h, u), r: lerp(0, R.r, u) }, dy: 0 };
}

// 1 · the hook: a test question for parents, answered as she says "гэсэн үг биш"
function card1(t) {
  const fill = (t - T.fill1) / 0.45, ne = (t - T.ne) / 0.25;
  const inner = `<div class="q abs" style="left:34px;top:92px;width:700px">Англиар ${hl('чөлөөтэй', (t - T.hl1) / 0.4)} ярьдаг ${eq(ne)} олимпиадад ${hl('амжилттай', (t - T.hl2) / 0.4)}?</div>
    ${bub(40, 330, 'A', 0)}<div class="opt" style="left:118px;top:330px">ТИЙМ</div>
    ${bub(330, 330, 'B', fill)}<div class="opt" style="left:408px;top:330px">ҮГҮЙ</div>
    ${ring(306, 304, 250, 112, (t - T.ring1) / 0.4)}`;
  return sheet(R1, 0, 0, 'АСУУЛТ 1<i>· эцэг эхчүүдэд</i>', inner);
}
function pencil1(t) {
  if (t > T.ring1 + 0.5) return '';
  const [bx, by] = onStage(R1, 360, 360), rest = [604, 652, -28];
  let [x, y, r] = rest; y += 4 * Math.sin(t * 2.3); let op = 1;
  const go = easeInOut((t - T.penGo) / (T.fill1 - T.penGo));
  x = lerp(x, bx + 6, go); y = lerp(y, by + 4, go); r = lerp(r, 24, go);
  if (t > T.fill1 && t < T.fill1 + 0.5) { const u = t - T.fill1; x += 11 * Math.sin(u * 2 * Math.PI * 7); y += 7 * Math.sin(u * 2 * Math.PI * 11); }
  const lift = easeInOut((t - (T.fill1 + 0.52)) / 0.4);
  x = lerp(x, 880, lift); y = lerp(y, 560, lift); r = lerp(r, 10, lift); op = 1 - lift;
  return pencil(x, y, r, 300, op);
}
// 2 · Kangaroo and Hippo are coming; registration is open; new enrolment
function card2(t) {
  const inner = `<div class="abs" style="left:34px;top:96px;font:900 92px/1 Montserrat;letter-spacing:-1px;${reveal((t - T.kang) / 0.5)}">KANGAROO</div>
    <div class="abs" style="left:34px;top:206px;font:900 92px/1 Montserrat;letter-spacing:-1px;${reveal((t - T.hippo) / 0.4)}">HIPPO</div>
    <div class="abs" style="left:36px;top:326px;font:800 38px Manrope;color:#5b6780;${reveal((t - T.sub) / 0.6)}">бэлтгэл ангид ${hl('<b style="color:' + ORANGE + '">шинэ элсэлт</b>', (t - T.hl3) / 0.4)}</div>`;
  return inner;
}
function stamp(t, at, html, x, y, rot) {
  const u = (t - at) / 0.22; if (u <= 0) return '';
  const sc = lerp(2.0, 1, easeIn(Math.min(1, u))), op = clamp(u * 3);
  return `<div class="stampA" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg) scale(${sc.toFixed(3)});opacity:${op.toFixed(3)}"><span>${html}</span></div>`;
}
// 3 · what we teach: four skills, written in as she says them, each shaded and ticked
const SKILLS = ['Жишиг даалгавар', 'Цагийн менежмент', 'Тест бөглөх стратеги', 'Тактик'];
function card3(t) {
  let g = '';
  SKILLS.forEach((s, i) => {
    const at = T.rows[i], y = 78 + i * 92;
    g += `<div class="abs" style="left:34px;top:${y}px;height:76px;width:40px;font:900 34px/76px Montserrat;color:#8a93a8">${i + 1}</div>`
      + bub(96, y + 8, '', (t - at - 0.05) / 0.3)
      + `<div class="abs" style="left:178px;top:${y}px;font:800 44px/76px Manrope;white-space:nowrap;${reveal((t - at) / 0.45)}">${s}</div>`
      + tick(112, y - 2, 58, (t - at - 0.4) / 0.25);
  });
  // a stopwatch beside "Цагийн менежмент", its hand sweeping once it is written
  const w = clamp((t - T.rows[1]) / 0.3);
  if (w > 0) {
    const ang = Math.max(0, t - T.rows[1]) * 180;
    g += box(690, 170, 70, 78, `<svg viewBox="0 0 100 110" style="width:100%;height:100%" fill="none" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="50" cy="62" r="38"/><path d="M40 10h20M50 10v14M82 30l7-7"/><path d="M50 62V34" transform="rotate(${ang.toFixed(1)} 50 62)"/></svg>`, `opacity:${w};transform:scale(${(0.6 + 0.4 * backOut(w, 2)).toFixed(3)})`);
  }
  return g;
}
// 4 · a second question: "just take part" or "confident and prepared"
function card4(t, answered) {
  const fill = (t - T.fill2) / 0.5, strike = (t - T.strike) / 0.3;
  return `<div class="q abs" style="left:34px;top:88px;width:720px;font-size:46px">Хүүхдээ олимпиадад яаж оролцуулах вэ?</div>
    ${bub(40, 226, 'A', 0)}<div class="opt" style="left:118px;top:226px;${reveal((t - T.optA) / 0.5)}">зүгээр л нэг оролцох</div>
    ${strike > 0 ? box(108, 250, 420, 12, drawPath('M2 6C120 3 280 9 418 5', strike, RED, 6, '0 0 420 12')) : ''}
    ${answered ? `${bub(40, 330, 'B', fill)}<div class="opt" style="left:118px;top:330px;${reveal((t - T.optB) / 0.5)}">итгэлтэй, бэлтгэлтэй</div>
      ${ring(10, 298, 604, 124, (t - T.ring2) / 0.4)}` : ''}`;
}
function pencil2(t) {
  if (t < T.fill2 - 0.5 || t > T.fill2 + 1.1) return '';
  const [bx, by] = onStage(R4, 70, 360);
  const inn = easeOut((t - (T.fill2 - 0.45)) / 0.4), lift = easeInOut((t - (T.fill2 + 0.6)) / 0.4);
  let x = lerp(560, bx + 6, inn), y = lerp(660, by + 4, inn), r = 24;
  if (t > T.fill2 && t < T.fill2 + 0.55) { const u = t - T.fill2; x += 11 * Math.sin(u * 2 * Math.PI * 7); y += 7 * Math.sin(u * 2 * Math.PI * 11); }
  x = lerp(x, 700, lift); y = lerp(y, 640, lift);
  return pencil(x, y, r, 300, clamp(inn * 3) * (1 - lift));
}
function seal(t, at = T.seal, x = 700, y = 520, r = -12) {
  const u = (t - at) / 0.24; if (u <= 0) return '';
  const sc = lerp(1.9, 1, easeIn(Math.min(1, u)));
  return `<div class="seal" style="left:${x}px;top:${y}px;transform:rotate(${r}deg) scale(${sc.toFixed(3)});opacity:${clamp(u * 3).toFixed(3)}">
    <img src="assets/hml-tree.png"><div>HML<br>ACADEMY</div></div>`;
}
// 5 · the classes: weekdays and weekends, weekend times as she says them
// the times sit in one column (x 466) so the weekday and weekend rows line up
const hhmm = (x, y, text, p) => `<b class="abs" style="left:${x}px;top:${y}px;font:900 40px/76px Montserrat;color:${ORANGE};white-space:nowrap;${reveal(p)}">${text}</b>`;
function card6(t, done) {
  const v = (at, d) => done ? 1 : (t - at) / d;
  return `${bub(34, 84, '', v(T.s1, 0.35))}<div class="abs" style="left:116px;top:76px;font:800 40px/76px Manrope">Ажлын өдөр</div>
    ${hhmm(466, 76, '17:00 · 18:30', v(T.w1, 0.6))}
    ${bub(34, 174, '', v(T.s2, 0.35))}<div class="abs" style="left:116px;top:166px;font:800 40px/76px Manrope;white-space:nowrap">Амралтын өдөр</div>
    ${hhmm(466, 166, '13:00', v(T.h1, 0.4))}${hhmm(592, 166, '· 14:30', v(T.h2, 0.4))}`;
}

function cards(t) {
  let g = '';
  // 1 (from the first frame)
  if (t < CUT[0]) g += card1(t);
  // 2
  let p = place(t, R2, CUT[0]);
  if (p && t < CUT[1]) g += sheet(p.R, 0, p.dy, 'УДАХГҮЙ БОЛНО<i>· англи хэлний олимпиад</i>', card2(t)) + stamp(t, T.stamp, 'БҮРТГЭЛ<br>НЭЭЛТТЭЙ', 530, 416, -9);
  // 3
  p = place(t, R3, CUT[1]);
  if (p && t < CUT[2]) g += sheet(p.R, 0, p.dy, 'БИД ЗААНА<i>· 4 чадвар</i>', card3(t));
  // 4 and 5: the second question, then its answer
  p = place(t, R4, CUT[2]);
  if (p && t < CUT[3]) g += sheet(p.R, 0, p.dy, 'АСУУЛТ 2<i>· эцэг эхчүүдэд</i>', card4(t, false));
  p = place(t, R4, CUT[3]);
  if (p && t < T.swap + 0.45) {
    const out = easeIn((t - (T.swap - 0.08)) / 0.4);
    g += `<div class="layer" style="transform:translate(${(-1150 * out).toFixed(1)}px,${(-60 * out).toFixed(1)}px) rotate(${(-7 * out).toFixed(2)}deg)">`
      + sheet(p.R, 0, p.dy, 'АСУУЛТ 2<i>· эцэг эхчүүдэд</i>', card4(t, true)) + seal(t) + '</div>';
  }
  // 6: the classes slide in from the right as the question slides away
  if (t >= T.swap && t < CUT[4]) {
    const u = (t - T.swap) / 0.5, dx = 1150 * (1 - backOut(u, 1.1));
    g += sheet(R6, dx, 0, 'ХУВААРЬ<i>· олимпиадын бэлтгэл</i>', card6(t, false));
  }
  // 7: the contact card, then the phone numbers on pencils
  p = place(t, R6, CUT[4]);
  if (p) {
    g += sheet(p.R, 0, p.dy, 'ХОЛБОО БАРИХ<i>· @hml_english</i>', card6(t, true));
    [[T.ph1, '9930 4451', 64, 528, -1.5], [T.ph2, '8888 3351', 120, 626, 1]].forEach(([at, num, x, y, r]) => {
      const u = (t - at) / 0.5; if (u <= 0) return;
      const dx = -900 * (1 - backOut(u, 1.3));
      g += `<div class="pen" style="left:${x}px;top:${y}px;width:680px;transform:translateX(${dx.toFixed(1)}px) rotate(${(r - 8 * (1 - easeOut(u))).toFixed(2)}deg)">
        <svg width="86" height="84" viewBox="0 0 86 84"><path d="M0 42L86 0v84z" fill="#efcf9c"/><path d="M0 42l26-12.7v25.4z" fill="#2f343d"/></svg>
        <div class="body">${num}</div><div class="fer"></div><div class="era"></div></div>`;
    });
    g += seal(t, T.luck, 762, 536, 10);                                                    // "Амжилт хүсье": the HML seal signs it off
  }
  return g + (t < CUT[0] ? pencil1(t) : '') + pencil2(t);
}

function caption(t) {
  let k = -1;
  for (let i = 0; i < CAPS.length; i++) if (CAPS[i][0] <= t) k = i;
  if (k < 0) return '';
  const [t0, t1] = CAPS[k], next = CAPS[k + 1];
  if (t > t1 + 0.45 || (next && t >= next[0])) return '';
  const u = (t - t0) / 0.16, sc = t0 === 0 ? 1 : 0.92 + 0.08 * backOut(u, 2.4);
  return `<div class="acap" style="top:1390px;transform:scale(${sc.toFixed(3)});opacity:${(t0 === 0 ? 1 : clamp(u * 2)).toFixed(3)}">${CAPS[k][2].replace(/\*([^*]+)\*/g, '<b>$1</b>')}</div>`;
}

// the cue list for the music (audio/score.py)
export const EV = (() => {
  const ev = [['hl1', T.hl1], ['hl2', T.hl2], ['fill1', T.fill1], ['ring1', T.ring1], ['kang', T.kang], ['hippo', T.hippo], ['stamp', T.stamp], ['sub', T.sub],
    ['optA', T.optA], ['optB', T.optB], ['fill2', T.fill2], ['ring2', T.ring2], ['seal', T.seal], ['swap', T.swap], ['s1', T.s1], ['w1', T.w1], ['s2', T.s2], ['h1', T.h1], ['h2', T.h2],
    ['ph1', T.ph1], ['ph2', T.ph2], ['luck', T.luck]];
  CUT.forEach((c, i) => ev.push([`cut${i + 1}`, c]));
  T.rows.forEach((r, i) => ev.push([`row${i + 1}`, r]));
  return ev.sort((a, b) => a[1] - b[1]).map(([type, t]) => ({ type, t: +t.toFixed(3) }));
})();

let st, BG = false;
export async function init(qs) {
  BG = qs.get('bg') === '1';
  document.head.insertAdjacentHTML('beforeend', `<style>${css}${BG ? '' : 'html,body,#stage{background:transparent!important}'}</style>`);   // the graphics layer has no background
  st = document.getElementById('stage');
  window.EV = EV;
}
export async function frame(t) {
  t = Math.min(t, DUR - 1 / 60);
  let g = A.defs + (BG ? `<img src="frames/${String(Math.min(1936, Math.round(t * 30) + 1)).padStart(5, '0')}.jpg" style="position:absolute;left:0;top:0;width:1080px;height:1920px">` : '');
  g += cards(t) + caption(t);
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
