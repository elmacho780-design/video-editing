// The Hippo-prep Reel, look C "Scoreboard": the graphics layer of the edit (?view=edit). The page is transparent; tools/overlay.mjs
// renders it losslessly with alpha and tools/composite.sh lays it over the take (flipped back, with the camera moves of
// tools/camera.py) in one encode. ?bg=1 shows frames/cam_<n>.jpg behind it, for check stills only.
//
// An LED scoreboard hangs above her head. Its letters light up as she says them (times from edit/align.json, checked by ear),
// with a white flash as each one comes on. On her two whip pans (13.6 s, 26.3 s) the board is carried off with the pan and the
// next board swings in from the other side. Inside a set-up the board changes with a column wipe. "будаа" strobes the board.
// After her last word the board grows into a full-screen LED wall: the end card.
// Captions: every word she says, in short chunks, key words in amber. While she holds up the Hippo books (16.3-19.5 s) they move
// to the right so the books stay clear. Safe zones: key text stays out of the top 220 px, the bottom 380 px and the right 140 px.
// All Mongolian here is Claude's reading of Batu's transcript, or Claude's own wording, for Batu to check.
import { NAVY, ORANGE, AMBER } from './looks.js';

export const FPS = 30, TAKE = 1362 / FPS, END = 3.6, DUR = TAKE + END;
const CREAM = '#fff3d6', WHITE = '#ffffff';
const BOARD = [60, 244, 880, 470], PAD = 14;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, p) => a + (b - a) * p;
const eIn = (p) => p * p * p, eOut = (p) => 1 - (1 - p) ** 3, eIO = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const eBack = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2;
const kw = (s) => s.replace(/\*([^*]+)\*/g, `<b style="color:${AMBER}">$1</b>`);

// ---------------------------------------------------------------- the beat of the music (audio/score.py uses the same grid)
// bars land on the first frame after each whip pan and on "будаа"; tempo 112.8 -> 113.7 -> 110.9 BPM (a 2-beat pickup at 0)
export const GRID = { anchors: [[0, 0], [1.0638, 2], [13.8333, 26], [26.5, 50], [43.81, 82]], beat: 0.5409 };

// ---------------------------------------------------------------- LED lines
// L(pieces, y, pitch, colour, opts): pieces are [text, t0, t1]; their characters light evenly from t0 to t1.
// opts: cx (centre, canvas px) or left; off (time it goes dark); pulse [times of a white flash]; blink [t0, t1, hz, from, to];
// dimTill (lit at a third until then: the row numbers); cols [[t, colour]] (colour changes).
function L(pieces, y, p, col, o = {}) {
  let text = '', on = [];
  for (const [s, t0, t1] of pieces) {
    const n = s.replace(/ /g, '').length; let k = 0;
    for (const ch of s) { if (ch !== ' ') k++; on.push(n > 1 ? lerp(t0, t1, (k - 1) / (n - 1)) : t0); text += ch; }
  }
  return { text, on, y, p, col, pieces, ...o };
}
// the boards, in order. t0: when the board takes over; wipe: a column wipe from the previous board (s), else a whip swap
const BOARDS = [
  { t0: -1, lines: [
    L([['HIPPO ОЛИМПИАД', 1.84, 2.70]], 26, 7, CREAM),
    L([['3/13', -1, -1]], 104, 20, AMBER, { pulse: [1.04] }),                         // lit from the first frame: the hook
    L([['3-Р', 0.0, 0.6], [' САРЫН', 0.82, 1.0], [' 13', 1.04, 1.3]], 300, 7, ORANGE),
  ] },
  { t0: 5.16, wipe: 0.3, lines: [
    L([['БЭЛТГЭЛ АНГИ', 5.2, 5.4]], 22, 7, CREAM, { pulse: [11.34] }),
    L([['3', 5.54, 5.54], ['+', 5.80, 5.80], ['1', 6.46, 6.46]], 100, 22, AMBER, { pulse: [12.14] }),
    L([['3 САРААР', 7.16, 7.7], [' БҮРТГҮҮЛЭЭД', 7.94, 8.4]], 312, 5, CREAM, { off: 8.52 }),
    L([['+1', 8.52, 8.62], [' САР', 9.14, 9.3], [' ҮНЭГҮЙ', 9.50, 9.95]], 300, 7, ORANGE, { blink: [10.0, 10.9, 4, 7, 13] }),
  ] },
  { t0: 13.8333, lines: [                                                              // the office (after whip pan 1)
    L([['HIPPO-ГИЙН НОМ', 15.49, 16.4]], 18, 6, ORANGE, { pulse: [16.87] }),
    L([['01', 13.84, 13.84], [' ҮГСИЙН САН', 18.81, 19.6]], 84, 6, CREAM, { left: 66, dimTill: 18.81, cols: [[18.81, AMBER], [20.01, CREAM]], pulse: [22.03] }),
    L([['02', 13.84, 13.84], [' ДҮРЭМ', 20.01, 20.3]], 146, 6, CREAM, { left: 66, dimTill: 20.01, cols: [[20.01, AMBER], [20.75, CREAM]], pulse: [22.08] }),
    L([['03', 13.84, 13.84], [' УНШИХ', 20.75, 21.0]], 208, 6, CREAM, { left: 66, dimTill: 20.75, cols: [[20.75, AMBER], [21.19, CREAM]], pulse: [22.13] }),
    L([['04', 13.84, 13.84], [' БИЧИХ', 21.19, 21.4]], 270, 6, CREAM, { left: 66, dimTill: 21.19, cols: [[21.19, AMBER], [22.73, CREAM]], pulse: [22.18] }),
    L([['+ ӨМНӨХ', 22.73, 23.2], [' ТЕСТҮҮД', 24.05, 24.6]], 344, 6, ORANGE, { left: 66 }),
  ] },
  { t0: 26.5, lines: [                                                                 // the table (after whip pan 2)
    L([['ХИЧЭЭЛЭЭС ӨМНӨ', 27.14, 28.3]], 14, 5, CREAM),
    L([['ТҮВШИН', 28.98, 29.2], [' ТОГТООХ', 29.28, 29.7]], 66, 7, CREAM),
    L([['ШАЛГАЛТ', 29.86, 30.4]], 130, 7, CREAM, { pulse: [39.58] }),
    L([['12/', 31.86, 32.6], ['26', 33.38, 33.46], ['-27', 33.82, 33.96]], 204, 11, AMBER, { pulse: [38.2] }),
    L([['БЯМБА,', 34.76, 35.05], [' НЯМ', 35.2, 35.45]], 302, 5, CREAM),
    L([['14:00', 35.72, 36.1], ['-18:00', 36.40, 36.9]], 360, 8, ORANGE),
  ] },
  { t0: 41.5, wipe: 0.3, lines: [
    L([['ЭНЭ ЖИЛ', 42.61, 43.0]], 22, 14, ORANGE, { off: 43.81 }),
    L([['БУДАА', 43.81, 43.81]], 22, 14, ORANGE),
    L([['БОЛГОЁ!', 44.55, 44.55]], 150, 11, AMBER),
    L([['9930 4451', 41.62, 41.75]], 290, 6, CREAM, { pulse: [44.55] }),
    L([['8888 3351', 41.70, 41.83]], 356, 6, CREAM, { pulse: [44.6] }),
  ] },
];
// the end card: a full-screen LED wall (canvas px = screen px - 14); centred on x 490 so the right-hand buttons stay clear
const E0 = 45.97;                                                                      // the music's downbeat after "будаа" + 1 bar
const ENDLINES = [
  L([['HIPPO ОЛИМПИАДЫН', E0, E0 + 0.25]], 336, 6, CREAM, { cx: 476 }),
  L([['БЭЛТГЭЛ АНГИ', E0 + 0.1, E0 + 0.35]], 402, 8, CREAM, { cx: 476 }),
  L([['3', E0 + 0.38, E0 + 0.38], ['+', E0 + 0.48, E0 + 0.48], ['1', E0 + 0.58, E0 + 0.58]], 512, 28, AMBER, { cx: 476, pulse: [48.13] }),
  L([['ЭЛСЭЛТ ЭХЭЛЛЭЭ!', E0 + 0.7, E0 + 1.0]], 766, 6, ORANGE, { cx: 476 }),
  L([['9930 4451', E0 + 1.08, E0 + 1.28]], 886, 11, CREAM, { cx: 476, pulse: [48.13] }),
  L([['8888 3351', E0 + 1.2, E0 + 1.4]], 1002, 11, CREAM, { cx: 476, pulse: [48.18] }),
  L([['@hml_english', E0 + 1.5, E0 + 1.75]], 1136, 7, AMBER, { cx: 476 }),
];
const EXPAND = [45.40, 45.80];                                                         // the board grows into the wall
const FLASHES = [[43.81, 0.75, AMBER], [44.55, 0.55, ORANGE], [E0, 0.45, AMBER]];   // the whole board strobes

// ---------------------------------------------------------------- captions: [time, text, side?] (a chunk shows until the next)
const CAPS = [
  [0.0, '3-р сарын *13*-нд'], [1.84, '*Хиппо олимпиад*'], [2.74, 'болох гэж байна'], [3.48, null],
  [3.5, 'За, үүнтэй холбогдуулаад'], [5.0, 'манайхаас *3 нэмэх 1*'], [6.64, 'буюу *3 сараар* бүртгүүлээд'],
  [8.52, '*1 сар үнэгүй* явах'], [10.36, 'олимпиадын бэлтгэл ангидаа'], [12.14, '*элсэлт авч эхэллээ*'], [13.10, 'Хэдүүлээ'], [13.84, null],
  [14.62, 'сургалтан дээрээ'], [15.49, '*Хиппогийн* гаргасан'], [16.25, '*Хиппогийн*<br>гаргасан', 1], [16.87, '*албан ёсны*<br>номнуудаасаа', 1],
  [18.81, '*үгсийн сан*,<br>*дүрэм*', 1], [20.75, '*унших*, *бичих* чадваруудаа'], [22.03, 'сайжруулаад'],
  [22.73, '*өмнөх жилүүдийн тестүүд* дээр'], [25.07, 'ажиллах юм'], [26.0, null],
  [27.14, 'хичээлдээ орохоос өмнө'], [28.98, '*түвшин тогтоох шалгалт*'], [30.62, 'өгсөн байх шаардлагатай'], [31.6, null],
  [31.86, '*12-р сарын 26, 27*-нд'], [34.76, 'амралтын өдрөөр'], [35.72, '*2-оос 6 цагийн* хооронд'], [37.86, 'хүрэлцэн ирээд'],
  [38.58, 'энэхүү *шалгалтаа*'], [40.20, 'өгч болно'], [41.2, null],
  [41.75, 'За тэгээд энэ жил'], [43.07, 'хэдүүлээ'], [43.81, '*будаа болгоод өгье!*'], [45.40, null],
];

// ---------------------------------------------------------------- the board's movement: whip pans and the "будаа" shake
const WHIPS = [{ out: [13.56, 13.80], swap: 13.8333, inn: [13.8333, 14.16], dir: -1 },   // the scene moves left in pan 1
  { out: [26.22, 26.46], swap: 26.5, inn: [26.5, 26.84], dir: 1 }];                       // and right in pan 2
function boardDX(t) {
  for (const w of WHIPS) {
    if (t >= w.out[0] && t < w.swap) return w.dir * 1180 * eIn(clamp((t - w.out[0]) / (w.out[1] - w.out[0])));
    if (t >= w.inn[0] && t < w.inn[1]) return -w.dir * 1180 * (1 - eBack(clamp((t - w.inn[0]) / (w.inn[1] - w.inn[0]))));
  }
  return 0;
}
function shake(t) {
  let x = 0, y = 0;
  for (const [a, amp] of [[43.81, 9], [44.55, 6]]) if (t >= a && t < a + 0.4) {
    const u = (t - a) / 0.4, k = amp * (1 - u) ** 2; x += k * Math.sin(t * 97); y += k * Math.cos(t * 71);
  }
  return [x, y];
}
function boardRect(t) {
  const p = eIO(clamp((t - EXPAND[0]) / (EXPAND[1] - EXPAND[0])));
  return BOARD.map((v, i) => lerp(v, [0, 0, 1080, 1920][i], p)).concat([lerp(14, 0, p)]);
}

// ---------------------------------------------------------------- drawing the LEDs
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
const glyphs = new Map(), sprites = new Map();
function glyph(text) {
  let g = glyphs.get(text); if (g) return g;
  const c = document.createElement('canvas'); c.width = text.length * 8 + 8; c.height = 10;
  const x = c.getContext('2d'); x.font = '8px "Press Start 2P"'; x.textBaseline = 'top'; x.fillStyle = '#fff'; x.fillText(text, 0, 1);
  const d = x.getImageData(0, 0, c.width, 10).data, b = [...Array(text.length + 1)].map((_, i) => x.measureText(text.slice(0, i)).width), pts = [];
  for (let yy = 0; yy < 10; yy++) for (let xx = 0; xx < c.width; xx++) if (d[(yy * c.width + xx) * 4 + 3] > 110) {
    let ci = 0; while (ci < text.length - 1 && xx >= b[ci + 1]) ci++;
    pts.push([xx, yy, ci]);
  }
  g = { w: Math.ceil(b[text.length]), pts }; glyphs.set(text, g); return g;
}
function sprite(col, p) {
  const k = col + p; let s = sprites.get(k); if (s) return s;
  const n = Math.ceil(p) + 2, r = p * 0.42, c = n / 2; s = document.createElement('canvas'); s.width = s.height = n;
  const x = s.getContext('2d'), g = x.createRadialGradient(c - r * 0.3, c - r * 0.3, 0, c, c, r);
  g.addColorStop(0, mix(col, WHITE, 0.55)); g.addColorStop(0.5, col); g.addColorStop(1, mix(col, '#000000', 0.3));
  x.fillStyle = g; x.beginPath(); x.arc(c, c, r, 0, 7); x.fill(); sprites.set(k, s); return s;
}
let unlitPat, flashPats = {};
function dotPattern(g, col, r) {
  const c = document.createElement('canvas'); c.width = c.height = 7; const x = c.getContext('2d');
  x.fillStyle = col; x.beginPath(); x.arc(4, 4, r, 0, 7); x.fill(); return g.createPattern(c, 'repeat');
}
function charState(l, i, t) {
  const on = l.on[i]; if (t < on || (l.off != null && t >= l.off)) return null;
  let a = 1, f = Math.exp(-(t - on) / 0.09);
  if (l.dimTill != null) { if (t < l.dimTill) { a = 0.3; f = 0; } else f = Math.max(f, Math.exp(-(t - l.dimTill) / 0.09)); }
  for (const tp of l.pulse || []) if (t >= tp) f = Math.max(f, 0.8 * Math.exp(-(t - tp) / 0.12));
  if (l.blink) { const [b0, b1, hz, c0 = 0, c1 = 1e9] = l.blink; if (t >= b0 && t < b1 && i >= c0 && i < c1 && Math.floor((t - b0) * hz * 2) % 2 === 0) a *= 0.15; }
  let col = l.col; for (const [tc, cc] of l.cols || []) if (t >= tc) col = cc;
  return [a, f, col];
}
function drawLines(x, lines, t, W, x0 = -1e9, x1 = 1e9) {
  for (const l of lines) {
    const g = glyph(l.text), p = l.p, left = l.left != null ? l.left : Math.round((l.cx != null ? l.cx : W / 2) - (g.w * p) / 2);
    const st = l.text.split('').map((_, i) => charState(l, i, t));
    for (const [xx, yy, ci] of g.pts) {
      const s = st[ci]; if (!s) continue;
      const px = left + xx * p + p / 2, py = l.y + (yy - 1) * p + p / 2; if (px < x0 || px > x1) continue;
      const sp = sprite(s[2], p), h = sp.width / 2;
      x.globalAlpha = s[0]; x.drawImage(sp, px - h, py - h);
      if (s[1] > 0.03) { x.globalAlpha = s[0] * s[1] * 0.85; x.drawImage(sprite(WHITE, p), px - h, py - h); }
    }
  }
  x.globalAlpha = 1;
}
function paint(cv, lit, t) {
  const W = cv.width, H = cv.height, g = cv.getContext('2d'), x = lit.getContext('2d');
  if (lit.width !== W || lit.height !== H) { lit.width = W; lit.height = H; } else x.clearRect(0, 0, W, H);
  if (!unlitPat) unlitPat = dotPattern(g, '#121a28', 2);
  // which board, and a column wipe between two boards of the same set-up
  let k = 0; for (let i = 0; i < BOARDS.length; i++) if (t >= BOARDS[i].t0) k = i;
  const B = BOARDS[k];
  if (t >= EXPAND[0]) {
    // the last board goes dark column by column as the board grows; then the end card
    const bar = W * eIO(clamp((t - EXPAND[0]) / 0.3));
    if (t < EXPAND[0] + 0.3) drawLines(x, B.lines, t, BOARD[2] - 28, bar, 1e9);
    drawLines(x, ENDLINES, t, W);
  } else if (B.wipe && t < B.t0 + B.wipe) {
    const bar = lerp(-14, W + 14, eIO((t - B.t0) / B.wipe));
    drawLines(x, BOARDS[k - 1].lines, t, W, bar, 1e9);
    drawLines(x, B.lines, t, W, -1e9, bar);
    for (let yy = 4; yy < H; yy += 7) for (const [dx, a] of [[0, 1], [-7, 0.55], [-14, 0.25]]) {
      const sp = sprite(AMBER, 7); x.globalAlpha = a; x.drawImage(sp, bar + dx - sp.width / 2, yy - sp.width / 2);
    }
    x.globalAlpha = 1;
  } else drawLines(x, B.lines, t, W);
  for (const [ft, a, col] of FLASHES) if (t >= ft && t < ft + 0.5) {
    x.globalAlpha = a * Math.exp(-(t - ft) / 0.11); x.fillStyle = flashPats[col] || (flashPats[col] = dotPattern(x, col, 2.6)); x.fillRect(0, 0, W, H); x.globalAlpha = 1;
  }
  g.globalCompositeOperation = 'source-over'; g.fillStyle = '#06090f'; g.fillRect(0, 0, W, H); g.fillStyle = unlitPat; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighter'; g.filter = 'blur(6px)'; g.globalAlpha = 0.9; g.drawImage(lit, 0, 0);
  g.filter = 'none'; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(lit, 0, 0);
}

// ---------------------------------------------------------------- the page
let st, el = {}, bgOn = false;
export async function init(q) {
  bgOn = !!q.get('bg');
  document.head.insertAdjacentHTML('beforeend', `<style>
  html, body { background: transparent !important; }
  #board { border-radius: 14px; background: linear-gradient(180deg,#3a4560,#1e263a); box-sizing: border-box; box-shadow: 0 20px 34px rgba(0,0,0,.5); }
  #board canvas { display: block; border-radius: 6px; }
  .bolt { position: absolute; width: 8px; height: 8px; border-radius: 4px; background: #9aa4b8; }
  .plate { position: absolute; height: 46px; padding: 0 16px 0 8px; border-radius: 8px; background: ${NAVY}; display: flex; align-items: center; gap: 8px;
    font: 900 22px Montserrat; color: #fff; box-shadow: 0 6px 10px rgba(0,0,0,.4); white-space: nowrap; }
  #tag { position: absolute; left: 120px; top: 672px; background: ${ORANGE}; color: #fff; font: 900 32px Montserrat; padding: 10px 20px; border-radius: 6px;
    box-shadow: 0 8px 14px rgba(0,0,0,.4); white-space: nowrap; transform-origin: 30% 50%; }
  .capC { position: absolute; left: 500px; top: 1390px; transform-origin: 50% 50%; background: ${NAVY}; color: #fff; font: 800 46px Manrope; padding: 14px 34px 16px;
    border-bottom: 8px solid ${ORANGE}; white-space: nowrap; box-shadow: 0 12px 22px rgba(0,0,0,.4); }
  .capC > span { display: inline-block; transform: skewX(8deg); }
  .capC.side { left: auto; right: 140px; top: 1236px; font-size: 42px; line-height: 1.22; text-align: right; transform-origin: 100% 50%; }
  #endplate { position: absolute; left: 490px; top: 1290px; height: 96px; padding: 0 34px 0 16px; border-radius: 14px; background: ${NAVY}; display: flex; align-items: center;
    gap: 14px; font: 900 44px Montserrat; color: #fff; white-space: nowrap; border: 3px solid #3a4560; box-shadow: 0 10px 24px rgba(0,0,0,.6); transform-origin: 50% 50%; }
  </style>`);
  st = document.getElementById('stage');
  st.innerHTML = (bgOn ? `<img id="bg" style="position:absolute;left:0;top:0;width:1080px;height:1920px">` : '')
    + `<svg width="0" height="0" style="position:absolute"><filter id="mb" x="-40%" y="-5%" width="180%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur id="mbg" stdDeviation="0 0"/></filter></svg>
    <div id="grp" class="abs" style="left:0;top:0;width:1080px;height:1920px">
      <div id="board" class="abs"><canvas id="led"></canvas>
        <div class="bolt" style="left:8px;top:8px"></div><div class="bolt" style="right:8px;top:8px"></div><div class="bolt" style="left:8px;bottom:8px"></div><div class="bolt" style="right:8px;bottom:8px"></div>
        <div class="plate" id="plate" style="right:26px;bottom:-24px"><img src="assets/hml-tree.png" style="width:52px">HML ACADEMY</div></div>
      <div id="tag">ЭЛСЭЛТ ЭХЭЛЛЭЭ!</div>
    </div>
    <div id="cap" class="capC"><span></span></div>
    <div id="endplate"><img src="assets/hml-tree.png" style="width:104px">HML ACADEMY</div>`;
  for (const id of ['bg', 'grp', 'board', 'led', 'plate', 'tag', 'cap', 'endplate', 'mbg']) el[id] = document.getElementById(id);
  el.lit = document.createElement('canvas');
  await Promise.all([...st.querySelectorAll('img')].filter((i) => i.id !== 'bg').map((i) => i.decode().catch(() => {})));
  window.EV = cues();
}
let capKey = null;
export async function frame(t) {
  if (bgOn) { el.bg.src = `frames/cam_${Math.min(1361, Math.round(t * FPS))}.jpg`; await el.bg.decode().catch(() => {}); }
  // board: whip pans, shake, growth into the end card
  const [bx, by, bw, bh, rad] = boardRect(t), dx = boardDX(t), [sx, sy] = shake(t);
  const v = Math.abs(boardDX(t + 0.5 / FPS) - boardDX(t - 0.5 / FPS));
  el.grp.style.transform = `translate(${dx + sx}px,${sy}px)`;
  el.grp.style.filter = v > 3 ? 'url(#mb)' : 'none'; el.mbg.setAttribute('stdDeviation', `${Math.min(80, v * 0.45).toFixed(1)} 0`);
  Object.assign(el.board.style, { left: `${bx}px`, top: `${by}px`, width: `${bw}px`, height: `${bh}px`, padding: `${PAD}px`, borderRadius: `${rad}px` });
  const cw = Math.round(bw - 2 * PAD), ch = Math.round(bh - 2 * PAD);
  if (el.led.width !== cw || el.led.height !== ch) { el.led.width = cw; el.led.height = ch; }
  paint(el.led, el.lit, t);
  el.plate.style.opacity = 1 - clamp((t - EXPAND[0]) / 0.15);
  // the tag: slapped on at "элсэлт" (12.14), carried off by whip pan 1
  const tp = clamp((t - 12.14) / 0.14);
  el.tag.style.display = t >= 12.14 && t < 13.8333 ? 'block' : 'none';
  el.tag.style.transform = `rotate(${lerp(-9, -2, eOut(tp))}deg) scale(${lerp(1.9, 1, eOut(tp))})`; el.tag.style.opacity = clamp(tp * 3);
  // caption
  let c = null; for (const k of CAPS) if (t >= k[0]) c = k;
  if (!c || !c[1] || t >= EXPAND[0]) el.cap.style.display = 'none';
  else {
    if (capKey !== c) { el.cap.firstChild.innerHTML = kw(c[1]); el.cap.className = 'capC' + (c[2] ? ' side' : ''); capKey = c; }
    const p = eOut(clamp((t - c[0]) / 0.1)), ride = (t >= 13.56 && t < 13.8333) || (t >= 26.22 && t < 26.5) ? dx : 0;
    el.cap.style.display = 'block'; el.cap.style.opacity = clamp(p * 2);
    el.cap.style.transform = `translateX(${c[2] ? 0 : -50}%) translateX(${ride}px) skewX(-8deg) scale(${lerp(0.86, 1, p)})`;
  }
  // end plate
  const ep = clamp((t - (E0 + 1.6)) / 0.22);
  el.endplate.style.display = t >= E0 + 1.6 ? 'flex' : 'none';
  el.endplate.style.transform = `translateX(-50%) scale(${lerp(0.6, 1, eBack(ep))})`; el.endplate.style.opacity = clamp(ep * 3);
}

// ---------------------------------------------------------------- cues for the score (window.EV)
function cues() {
  const ev = [];
  const lines = BOARDS.flatMap((b) => b.lines).concat(ENDLINES);
  for (const l of lines) for (const [s, t0, t1] of l.pieces) if (t0 >= 0) ev.push({ t: t0, k: s.trim().length <= 2 && l.p >= 11 ? 'digit' : 'type', t1, n: s.replace(/ /g, '').length, p: l.p, text: s.trim() });
  for (const b of BOARDS) if (b.wipe) ev.push({ t: b.t0, k: 'wipe', t1: b.t0 + b.wipe });
  for (const w of WHIPS) ev.push({ t: w.out[0], k: 'whip', land: w.swap });
  ev.push({ t: 12.14, k: 'slap' }, { t: 43.81, k: 'budaa' }, { t: 44.55, k: 'bolgoyo' }, { t: EXPAND[0], k: 'expand' }, { t: E0, k: 'end' }, { t: 48.13, k: 'button' },
    { t: 10.0, k: 'blink', t1: 10.9 }, { t: E0 + 1.6, k: 'plate' });
  return ev.sort((a, b) => a.t - b.t);
}
