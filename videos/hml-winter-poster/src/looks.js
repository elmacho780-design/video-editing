// Three looks for the winter-break poster (the final frame of each; the chosen one is then animated). None uses the usual
// New Year poster kit (red and gold baubles, fir trees, Santa): the holiday is in the light and the snow, the winter break in
// things school children do.
//  a · Classroom window: kids' cut-paper snowflakes taped to a frosted window at dusk, a paper chain, the city lights outside.
//  b · Knitted: the whole poster is a winter jumper; the title is knitted in, the details are felt patches sewn on.
//  c · Ice rink: fireworks over the city, the days on the rink boards, the times and the HML tree painted under the ice.
import { W } from './data.js';
import { NAVY, ORANGE, AMBER, CREAM, INK, CX, rng, tw, fitSize, tree, GRAIN, snowflake } from './parts.js';

// cut-out letters: one span per letter, each a little turned and lifted, like paper letters taped on
function cutLetters(text, size, color, seed, { weight = 900, family = 'Montserrat', jitter = 1, shadow = true } = {}) {
  const r = rng(seed);
  return [...text].map((ch) => ch === ' ' ? '<span style="display:inline-block;width:.3em"></span>'
    : `<span style="display:inline-block;transform:translate(0,${((r() - 0.5) * 8 * jitter).toFixed(1)}px) rotate(${((r() - 0.5) * 7 * jitter).toFixed(1)}deg);${shadow ? 'filter:drop-shadow(0 3px 0 rgba(0,0,0,.12)) drop-shadow(0 10px 10px rgba(0,0,0,.35));' : ''}">${ch}</span>`)
    .join('').replace(/^/, `<span style="font:${weight} ${size}px/1 ${family};color:${color};white-space:nowrap;letter-spacing:.01em">`) + '</span>';
}
const center = (html, y, extra = '') => `<div class="abs" style="left:${CX}px;top:${y}px;transform:translateX(-50%);white-space:nowrap;${extra}">${html}</div>`;

// ================================================================ A · Classroom window
export function lookA() {
  const r = rng(11);
  let h = `<div class="abs" style="inset:0;background:linear-gradient(180deg,#0a1836 0%,#132f66 38%,#21488c 62%,#355e9e 74%,#7a6a7a 82%,#c27a4a 86%,#1a2547 88%,#0d1631 100%)"></div>`;
  // the city outside: a skyline, lit windows and out-of-focus lights
  let city = '';
  for (let x = -20; x < 1100;) {
    const w = 40 + r() * 90, hh = 60 + r() * (r() < 0.15 ? 300 : 150), y = 1690 - hh;
    city += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${(hh + 300).toFixed(0)}" fill="#0c1430"/>`;
    for (let wy = y + 12; wy < 1690; wy += 18) for (let wx = x + 8; wx < x + w - 8; wx += 14) if (r() < 0.35) city += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="6" height="8" fill="${r() < 0.7 ? '#ffcf7a' : '#fff4d6'}" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`;
    x += w + 4;
  }
  let bokeh = '';
  for (let i = 0; i < 70; i++) bokeh += `<circle cx="${(r() * 1080).toFixed(0)}" cy="${(1380 + r() * 420).toFixed(0)}" r="${(8 + r() * 26).toFixed(0)}" fill="${['#ffb02e', '#f2581f', '#ffe2a8', '#9fd0ff'][Math.floor(r() * 4)]}" opacity="${(0.18 + r() * 0.35).toFixed(2)}"/>`;
  let snow = '';
  for (let i = 0; i < 160; i++) snow += `<circle cx="${(r() * 1080).toFixed(0)}" cy="${(r() * 1920).toFixed(0)}" r="${(1.5 + r() * 4).toFixed(1)}" fill="#fff" opacity="${(0.25 + r() * 0.5).toFixed(2)}"/>`;
  h += `<svg class="abs" style="left:0;top:0" width="1080" height="1920"><defs><filter id="bk"><feGaussianBlur stdDeviation="6"/></filter><filter id="cb"><feGaussianBlur stdDeviation="2.2"/></filter><filter id="sb"><feGaussianBlur stdDeviation="1.2"/></filter></defs>
    <g filter="url(#cb)">${city}</g><g filter="url(#bk)">${bokeh}</g><g filter="url(#sb)">${snow}</g></svg>`;
  // frost creeping in from the edges of the glass
  h += `<svg class="abs" style="left:0;top:0" width="1080" height="1920"><defs><filter id="fr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .014" numOctaves="5" seed="3"/><feColorMatrix values="0 0 0 0 .93  0 0 0 0 .96  0 0 0 0 1  0 0 0 2.6 -1.15"/></filter>
    <radialGradient id="fm" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="fmk"><rect width="1080" height="1920" fill="url(#fm)"/></mask></defs>
    <rect width="1080" height="1920" filter="url(#fr)" mask="url(#fmk)"/></svg>`;
  // the window frame: painted wood, a transom low down, the sill
  const wood = 'linear-gradient(90deg,#dfe5ec,#f4f6f8 45%,#cfd7e0)';
  h += `<div class="abs" style="left:0;top:0;width:1080px;height:34px;background:${wood};box-shadow:0 6px 14px rgba(0,0,0,.35)"></div>
    <div class="abs" style="left:0;top:0;width:30px;height:1920px;background:${wood};box-shadow:6px 0 14px rgba(0,0,0,.35)"></div>
    <div class="abs" style="right:0;top:0;width:30px;height:1920px;background:${wood};box-shadow:-6px 0 14px rgba(0,0,0,.35)"></div>
    <div class="abs" style="left:0;top:1590px;width:1080px;height:30px;background:${wood};box-shadow:0 6px 14px rgba(0,0,0,.35)"></div>
    <div class="abs" style="left:0;top:1830px;width:1080px;height:90px;background:linear-gradient(180deg,#f1f3f6,#c9d1da);box-shadow:0 -6px 16px rgba(0,0,0,.35)"></div>`;
  // the paper chain across the top
  let chain = '';
  const cols = [ORANGE, AMBER, CREAM, '#3f6fc4'];
  for (let i = 0; i <= 30; i++) {
    const u = i / 30, x = 20 + 1040 * u, y = 120 + 90 * 4 * u * (1 - u), ang = Math.atan2(90 * 4 * (1 - 2 * u), 1040) * 180 / Math.PI;
    chain += i % 2 === 0
      ? `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="22" ry="13" fill="none" stroke="${cols[(i / 2) % 4]}" stroke-width="9" transform="rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`
      : `<rect x="${(x - 6).toFixed(1)}" y="${(y - 17).toFixed(1)}" width="12" height="34" rx="6" fill="${cols[((i - 1) / 2 + 2) % 4]}" transform="rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  h += `<svg class="abs" style="left:0;top:0;filter:drop-shadow(0 8px 8px rgba(0,0,0,.35))" width="1080" height="400">${chain}</svg>`;
  // little snowflakes taped around the edges
  [[120, 300, 60, 3], [960, 330, 52, 4], [80, 1180, 48, 5], [985, 1240, 58, 6], [150, 1700, 70, 7], [930, 1720, 64, 8], [540, 1760, 46, 9]].forEach(([x, y, R, s]) => {
    h += `<div class="abs" style="left:${x - R * 1.1}px;top:${y - R * 1.1}px;transform:rotate(${s * 23}deg);filter:drop-shadow(0 6px 6px rgba(0,0,0,.35))">${snowflake(R, s * 7)}</div>`;
  });
  // the title: a paper strip, cut-out letters, the stamp
  const ks = fitSize(W.kicker, 800, 'Manrope', 36, 720);
  h += center(`<div style="background:${CREAM};background-image:${GRAIN};padding:14px 34px 16px;font:800 ${ks}px Manrope;color:${NAVY};clip-path:polygon(0 8%,3% 0,30% 6%,60% 0,97% 5%,100% 0,99% 92%,70% 100%,40% 94%,8% 100%,1% 93%);transform:rotate(-1.5deg);filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))">${W.kicker}</div>`, 248);
  const t1 = fitSize(W.title[0], 900, 'Montserrat', 100, 830), t2 = fitSize(W.title[1], 900, 'Montserrat', 160, 760);
  h += center(cutLetters(W.title[0], t1, CREAM, 3), 340);
  h += center(cutLetters(W.title[1], t2, AMBER, 5), 336 + t1 + 18);
  const sy = 336 + t1 + 18 + t2 + 30;
  h += `<div class="abs" style="left:540px;top:${sy - 24}px;transform:rotate(-6deg);filter:drop-shadow(0 8px 8px rgba(0,0,0,.4))">
    <div style="background:${ORANGE};background-image:${GRAIN};color:#fff;font:900 40px Montserrat;letter-spacing:1px;padding:16px 30px 18px;clip-path:polygon(0 0,100% 6%,96% 100%,3% 94%)">${W.stamp}</div></div>`;
  // the days: one big snowflake each, the day in the middle
  const dy = sy + 230;
  W.days.forEach((d, i) => {
    const x = 210 + i * 290, R = 132;
    h += `<div class="abs" style="left:${x - R * 1.1}px;top:${dy - R * 1.1}px;transform:rotate(${[-8, 5, -3][i]}deg);filter:drop-shadow(0 8px 8px rgba(0,0,0,.4))">${snowflake(R, 31 + i * 13)}</div>
      <div class="abs" style="left:${x - 74}px;top:${dy - 74}px;width:148px;height:148px;border-radius:74px;background:${NAVY};border:4px solid ${CREAM};display:flex;align-items:center;justify-content:center;font:900 ${fitSize(d, 900, 'Montserrat', 34, 124)}px Montserrat;color:#fff;box-shadow:0 6px 10px rgba(0,0,0,.3)">${d}</div>`;
  });
  // the times: two amber paper tags
  const ty = dy + 176;
  W.slots.forEach((s, i) => {
    h += `<div class="abs" style="left:${88 + i * 430}px;top:${ty}px;width:390px;height:92px;transform:rotate(${[-2, 1.5][i]}deg);filter:drop-shadow(0 8px 8px rgba(0,0,0,.35))">
      <div style="width:100%;height:100%;background:${AMBER};background-image:${GRAIN};border-radius:12px;display:flex;align-items:center;justify-content:center;font:900 44px Montserrat;color:${INK}">${s}</div>
      <div style="position:absolute;left:170px;top:-14px;width:50px;height:26px;background:rgba(255,250,232,.6);transform:rotate(-4deg)"></div></div>`;
  });
  // HML: the tree on a paper badge, the phones, the Instagram
  const hy = ty + 150;
  h += `<div class="abs" style="left:66px;top:${hy}px;width:200px;height:200px;border-radius:100px;background:${CREAM};background-image:${GRAIN};box-shadow:0 8px 14px rgba(0,0,0,.4)"></div>`
    + tree(84, hy + 36, 164)
    + `<div class="abs" style="left:300px;top:${hy + 6}px;font:900 40px Montserrat;color:#fff">${W.name}</div>
    <div class="abs" style="left:300px;top:${hy + 62}px;font:800 28px Manrope;color:#d6e2f5">${W.call}:</div>
    <div class="abs" style="left:300px;top:${hy + 98}px;font:900 50px Montserrat;color:${AMBER};white-space:nowrap">${W.phones.join(' · ')}</div>
    <div class="abs" style="left:300px;top:${hy + 160}px;font:800 32px Manrope;color:#fff">${W.ig}</div>`;
  return h;
}

// ================================================================ B · Knitted
// The jumper is drawn stitch by stitch on a canvas (8 px stitches, 135 x 240); its title is knitted in the pixel font,
// motif bands (snowflakes, zigzags, pencils, books) knitted around it; the details are felt patches sewn on top.
const S8 = 8, KC = 135, KR = 240;
const MOTIF = {
  flake: ['....#....', '.#..#..#.', '..#.#.#..', '...###...', '#########', '...###...', '..#.#.#..', '.#..#..#.', '....#....'],
  pencil: ['.ccooooooooaa..', 'cnnoooooooooaaa', '.ccooooooooaa..'],
  book: ['ccccc.ccccc', 'cnnnc.cnnnc', 'ccccc.ccccc', 'cnnnc.cnnnc', 'cccccacccccc'.slice(0, 11)],
  star: ['..a..', '.aaa.', 'aaaaa', '.aaa.', '..a..'],
};
const YARN = { n: '#1b3672', N: '#12285a', c: '#f6efdf', a: AMBER, o: ORANGE, b: '#6f9be0', d: '#0e1f47' };
export function knitChart({ rows = KR } = {}) {
  const g = [...Array(KR)].map(() => Array(KC).fill('n'));
  const put = (m, c0, r0, map = (ch) => ch) => m.forEach((line, r) => [...line].forEach((ch, c) => { if (ch !== '.' && g[r0 + r] && c0 + c >= 0 && c0 + c < KC) g[r0 + r][c0 + c] = map(ch); }));
  const band = (r0, r1, col) => { for (let r = r0; r <= r1; r++) for (let c = 0; c < KC; c++) g[r][c] = col; };
  // top: a cream rule, a row of snowflakes, an amber dotted rule
  band(4, 5, 'c'); for (let c = 0; c < KC; c += 2) g[8][c] = 'a';
  for (let i = 0; i < 12; i++) put(MOTIF.flake, 3 + i * 11, 11, () => (i % 2 ? 'a' : 'c'));
  for (let c = 1; c < KC; c += 2) g[22][c] = 'a'; band(25, 26, 'c');
  // the title, knitted in the pixel font (computed by the caller, see knitText)
  // the zigzag band under the title
  for (let r = 0; r < 8; r++) for (let c = 0; c < KC; c++) { const z = Math.abs(((c + r) % 14) - 7); if (z === 7 - r || z === r - 1) g[70 + r][c] = r < 4 ? 'o' : 'a'; }
  band(67, 67, 'c'); band(79, 79, 'c');
  // a band of school things: pencils, books, stars
  // (the ABC letters are knitted in by lookB with knitText; stars between them)
  for (let i = 0; i < 4; i++) put(MOTIF.star, 26 + i * 32, 132);
  band(128, 128, 'c'); band(139, 139, 'c');
  // ribbing at the hem
  for (let r = 196; r < KR; r++) for (let c = 0; c < KC; c++) g[r][c] = c % 4 < 2 ? 'n' : 'N';
  band(194, 195, 'c');
  return g;
}
export function knitText(g, text, r0, col, { sx = 1, sy = 1, cx = Math.round(CX / S8) } = {}) {
  const cv = document.createElement('canvas'), w = text.length * 8, ctx = cv.getContext('2d');
  cv.width = w; cv.height = 8; ctx.font = '8px "Press Start 2P"'; ctx.textBaseline = 'top'; ctx.fillStyle = '#fff'; ctx.fillText(text, 0, 0);
  const px = ctx.getImageData(0, 0, w, 8).data, W2 = (w - 1) * sx, c0 = Math.round(cx - W2 / 2);
  for (let y = 0; y < 8; y++) for (let x = 0; x < w - 1; x++) if (px[(y * w + x) * 4 + 3] > 110)
    for (let a = 0; a < sy; a++) for (let b = 0; b < sx; b++) { const rr = r0 + y * sy + a, cc = c0 + x * sx + b; if (g[rr] && cc >= 0 && cc < KC) g[rr][cc] = col; }
  return { c0, c1: c0 + W2, r1: r0 + 8 * sy };
}
const SPR = {};
function sprite(col) {
  if (SPR[col]) return SPR[col];
  const c = document.createElement('canvas'), s = 4; c.width = S8 * s; c.height = (S8 + 2) * s;
  const x = c.getContext('2d'); x.scale(s, s);
  const base = YARN[col], legs = [[2.35, -0.52], [5.65, 0.52]];
  for (const [lx, rot] of legs) {
    x.save(); x.translate(lx, 4.6); x.rotate(rot);
    const gr = x.createLinearGradient(0, -4.6, 0, 4.6); gr.addColorStop(0, shade(base, 1.18)); gr.addColorStop(0.55, base); gr.addColorStop(1, shade(base, 0.72));
    x.fillStyle = gr; x.beginPath(); x.ellipse(0, 0, 2.05, 4.6, 0, 0, Math.PI * 2); x.fill();
    x.strokeStyle = shade(base, 0.6); x.lineWidth = 0.25; x.stroke(); x.restore();
  }
  return (SPR[col] = c);
}
function shade(hex, k) { const v = [1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))); return `rgb(${v.join(',')})`; }
export function drawKnit(canvas, g, upto = KR) {
  const ctx = canvas.getContext('2d'), r = rng(5);
  ctx.fillStyle = '#081232'; ctx.fillRect(0, 0, 1080, 1920);
  for (let row = 0; row < Math.min(KR, upto); row++) for (let c = 0; c < KC; c++) {
    ctx.globalAlpha = 0.86 + r() * 0.14;
    ctx.drawImage(sprite(g[row][c]), c * S8, row * S8 - 1, S8, S8 + 2);
  }
  ctx.globalAlpha = 1;
}
const felt = (bg, extra = '') => `background:${bg};background-image:${GRAIN};box-shadow:0 2px 0 rgba(0,0,0,.25),0 10px 16px rgba(0,0,0,.45);${extra}`;
const stitchBorder = (col, inset = 10, r = 18) => `<div style="position:absolute;inset:${inset}px;border:3px dashed ${col};border-radius:${r}px;opacity:.85"></div>`;
export function lookB() {
  const g = knitChart();
  const t1 = knitText(g, W.title[0], 39, 'a');
  const t2 = knitText(g, W.title[1], 49, 'c', { sx: 2, sy: 2 });
  for (let i = 0; i < 5; i++) knitText(g, 'ABC', 131, i % 2 ? 'a' : 'c', { cx: 10 + i * 32 });
  window.__knit = g;
  let h = `<canvas id="knit" width="1080" height="1920" class="abs" style="left:0;top:0"></canvas>`;
  // the kicker: a woven label sewn on
  const ks = fitSize(W.kicker, 800, 'Manrope', 34, 700);
  h += center(`<div style="position:relative;padding:14px 34px 16px;font:800 ${ks}px Manrope;color:${NAVY};${felt(CREAM)}border-radius:6px">${stitchBorder(ORANGE, 5, 4)}${W.kicker}</div>`, 222);
  // the stamp: an embroidered round patch
  h += `<div class="abs" style="left:600px;top:540px;width:330px;height:130px;border-radius:65px;z-index:2;${felt(ORANGE)}transform:rotate(-7deg);display:flex;align-items:center;justify-content:center;font:900 36px Montserrat;color:#fff">${stitchBorder('#fff', 10, 56)}${W.stamp}</div>`;
  // the schedule: a cream felt panel, the days, two orange felt pills
  const py = 690;
  h += `<div class="abs" style="left:70px;top:${py}px;width:860px;height:300px;border-radius:26px;${felt(CREAM)}transform:rotate(-0.6deg)">${stitchBorder(NAVY, 12, 18)}
    <div style="position:absolute;left:0;right:0;top:46px;text-align:center;font:900 ${fitSize(W.days.join(' · '), 900, 'Montserrat', 58, 760)}px Montserrat;color:${NAVY}">${W.days.join(' · ')}</div>
    ${W.slots.map((s, i) => `<div style="position:absolute;left:${44 + i * 396}px;top:158px;width:376px;height:90px;border-radius:46px;${felt(i ? AMBER : ORANGE)}display:flex;align-items:center;justify-content:center;font:900 44px Montserrat;color:${i ? INK : '#fff'}">${stitchBorder(i ? INK : '#fff', 6, 40)}${s}</div>`).join('')}</div>`;
  // HML: a felt patch with the tree, a woven label for the phones, the Instagram
  const hy = 1150;
  h += `<div class="abs" style="left:70px;top:${hy}px;width:250px;height:250px;border-radius:125px;${felt(CREAM)}">${stitchBorder(ORANGE, 10, 115)}</div>` + tree(100, hy + 48, 190)
    + `<div class="abs" style="left:350px;top:${hy + 10}px;width:580px;height:236px;border-radius:14px;${felt(NAVY)}">${stitchBorder(AMBER, 9, 10)}
      <div style="position:absolute;left:34px;top:24px;font:900 40px Montserrat;color:#fff">${W.name}</div>
      <div style="position:absolute;left:34px;top:80px;font:800 26px Manrope;color:#cfd9ee">${W.call}:</div>
      <div style="position:absolute;left:34px;top:114px;font:900 ${fitSize(W.phones.join(' · '), 900, 'Montserrat', 48, 510)}px Montserrat;color:${AMBER};white-space:nowrap">${W.phones.join(' · ')}</div>
      <div style="position:absolute;left:34px;top:176px;font:800 30px Manrope;color:#fff">${W.ig}</div></div>`;
  return h;
}

// ================================================================ C · Ice rink
export function lookC() {
  const r = rng(21);
  let h = `<div class="abs" style="inset:0;background:linear-gradient(180deg,#060f2a 0%,#0e2457 30%,#1a3a7c 40%,#2a4f93 42%)"></div>`;
  // stars and fireworks
  let sky = '';
  for (let i = 0; i < 90; i++) sky += `<circle cx="${(r() * 1080).toFixed(0)}" cy="${(r() * 700).toFixed(0)}" r="${(0.8 + r() * 1.8).toFixed(1)}" fill="#fff" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`;
  const burst = (x, y, R, col, n = 22, a = 1) => {
    let s = '';
    for (let k = 0; k < n; k++) {
      const th = (k / n) * Math.PI * 2 + r() * 0.1, rr = R * (0.85 + r() * 0.15);
      s += `<path d="M${(x + Math.cos(th) * R * 0.25).toFixed(1)} ${(y + Math.sin(th) * R * 0.25).toFixed(1)} L${(x + Math.cos(th) * rr).toFixed(1)} ${(y + Math.sin(th) * rr + R * 0.06).toFixed(1)}" stroke="${col}" stroke-width="${(3 + r() * 2).toFixed(1)}" stroke-linecap="round" opacity="${(0.55 * a).toFixed(2)}"/>`
        + `<circle cx="${(x + Math.cos(th) * rr * 1.06).toFixed(1)}" cy="${(y + Math.sin(th) * rr * 1.06 + R * 0.08).toFixed(1)}" r="${(3 + r() * 3).toFixed(1)}" fill="${col}" opacity="${a}"/>`;
    }
    return s;
  };
  sky += burst(140, 120, 105, AMBER) + burst(930, 115, 100, '#ffd9a0', 20) + burst(880, 640, 105, ORANGE, 18, 0.8) + burst(140, 650, 90, '#9fd0ff', 16, 0.8) + burst(540, 70, 60, ORANGE, 16, 0.7);
  h += `<svg class="abs" style="left:0;top:0" width="1080" height="900"><defs><filter id="gl"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#gl)">${sky}</g></svg>`;
  // the city on the horizon
  let city = '';
  for (let x = -10; x < 1100;) {
    const w = 30 + r() * 70, hh = 30 + r() * (r() < 0.12 ? 150 : 70), y = 790 - hh;
    city += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${(hh + 40).toFixed(0)}" fill="#0a1636"/>`;
    for (let wy = y + 8; wy < 785; wy += 13) for (let wx = x + 6; wx < x + w - 6; wx += 11) if (r() < 0.3) city += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="5" height="6" fill="#ffcf7a" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`;
    x += w + 3;
  }
  h += `<svg class="abs" style="left:0;top:0" width="1080" height="900">${city}</svg>`;
  // the ice: pale, glossy, with the lights reflected and skate marks
  const iy = 900;
  h += `<div class="abs" style="left:0;top:${iy}px;width:1080px;height:${1920 - iy}px;background:linear-gradient(180deg,#a9c9ea 0%,#dbeaf7 22%,#eef5fb 55%,#d7e6f4 100%)"></div>`;
  let ice = '';
  for (let i = 0; i <= 26; i++) { const x = 20 + 40 * i; ice += `<rect x="${x - 4}" y="${iy + 4}" width="8" height="${60 + r() * 50}" fill="${[AMBER, ORANGE, '#fff4d6'][i % 3]}" opacity=".35"/>`; }
  const mark = () => { const x0 = r() * 1080, y0 = iy + 60 + r() * 980, x1 = x0 + (r() - 0.5) * 900, y1 = y0 + (r() - 0.5) * 260; return `<path d="M${x0.toFixed(0)} ${y0.toFixed(0)} Q${((x0 + x1) / 2 + (r() - 0.5) * 400).toFixed(0)} ${((y0 + y1) / 2 + (r() - 0.5) * 300).toFixed(0)} ${x1.toFixed(0)} ${y1.toFixed(0)}" fill="none" stroke="#fff" stroke-width="${(1.5 + r() * 3).toFixed(1)}" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`; };
  for (let i = 0; i < 38; i++) ice += mark();
  h += `<svg class="abs" style="left:0;top:0" width="1080" height="1920"><defs><filter id="rb"><feGaussianBlur stdDeviation="4 14"/></filter></defs><g filter="url(#rb)">${ice.split('<path')[0]}</g>${'<path' + ice.split('<path').slice(1).join('<path')}</svg>`;
  // a skater's trail: two blade lines, looping round the centre circle and off the bottom
  const trail = 'M-40 1700 C200 1560 120 1350 300 1330 C520 1300 860 1420 820 1560 C780 1700 420 1760 560 1980';
  h += `<svg class="abs" style="left:0;top:0" width="1080" height="1920"><g fill="none" stroke-linecap="round">
    <path d="${trail}" stroke="#9cbbe0" stroke-width="12" opacity=".35" transform="translate(0 6)"/>
    <path d="${trail}" stroke="#fff" stroke-width="5"/><path d="${trail}" stroke="#fff" stroke-width="4" transform="translate(14 8)"/></g></svg>`;
  // markings under the ice: two blue lines, the centre circle with the HML tree (frosted over)
  const cy = 1236;
  h += `<svg class="abs" style="left:0;top:0;opacity:.88" width="1080" height="1920">
    <rect x="0" y="1090" width="1080" height="16" fill="#2f63c9" opacity=".7"/><rect x="0" y="1600" width="1080" height="16" fill="#2f63c9" opacity=".7"/>
    <rect x="0" y="${cy - 5}" width="1080" height="10" fill="${ORANGE}" opacity=".55"/>
    <ellipse cx="${CX}" cy="${cy}" rx="270" ry="108" fill="#eef5fb" stroke="${ORANGE}" stroke-width="10"/></svg>`;
  h += tree(CX - 92, cy - 88, 184, 'opacity:.95');
  h += `<div class="abs" style="left:0;top:${iy}px;width:1080px;height:${1920 - iy}px;background-image:${GRAIN};opacity:.35;mix-blend-mode:screen"></div>`;
  // the string lights and the rink boards with the days
  let bulbs = '';
  for (let i = 0; i <= 26; i++) { const u = i / 26, x = 20 + 1040 * u, y = 668 + 52 * 4 * u * (1 - u); bulbs += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${[AMBER, ORANGE, '#fff4d6'][i % 3]}"/>`; }
  h += `<svg class="abs" style="left:0;top:0" width="1080" height="1000"><defs><filter id="bg2"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <path d="M20 668 Q540 876 1060 668" fill="none" stroke="#0a1636" stroke-width="3"/><g filter="url(#bg2)">${bulbs}</g></svg>`;
  h += `<div class="abs" style="left:0;top:${iy - 112}px;width:1080px;height:112px;background:linear-gradient(180deg,#ffffff,#e3ebf3);box-shadow:0 10px 18px rgba(0,0,0,.25)"></div>
    <div class="abs" style="left:0;top:${iy - 122}px;width:1080px;height:14px;background:${ORANGE}"></div>`;
  W.days.forEach((d, i) => {
    h += `<div class="abs" style="left:${70 + i * 290}px;top:${iy - 98}px;width:270px;height:84px;background:${[NAVY, ORANGE, NAVY][i]};border-radius:8px;display:flex;align-items:center;justify-content:center;font:900 ${fitSize(d.toUpperCase(), 900, 'Montserrat', 46, 240)}px Montserrat;color:#fff;letter-spacing:1px">${d.toUpperCase()}</div>`;
  });
  // the times, painted under the ice
  W.slots.forEach((s, i) => {
    h += `<div class="abs" style="left:${88 + i * 430}px;top:948px;width:390px;height:96px;border-radius:48px;background:${i ? AMBER : NAVY};display:flex;align-items:center;justify-content:center;font:900 46px Montserrat;color:${i ? INK : '#fff'};opacity:.92;box-shadow:inset 0 0 0 4px rgba(255,255,255,.35)">${s}</div>`;
  });
  // HML and the phones on the ice
  h += center(`<span style="font:900 40px Montserrat;color:${NAVY}">${W.name}</span>`, 1364)
    + center(`<span style="font:800 28px Manrope;color:#355a93">${W.call}: </span><span style="font:900 50px Montserrat;color:${ORANGE}">${W.phones.join(' · ')}</span>`, 1416)
    + center(`<span style="font:800 32px Manrope;color:${NAVY}">${W.ig}</span>`, 1490);
  // the title in the sky
  const ks = fitSize(W.kicker, 800, 'Manrope', 36, 820), t1 = fitSize(W.title[0], 900, 'Montserrat', 100, 830), t2 = fitSize(W.title[1], 900, 'Montserrat', 170, 800);
  h += center(`<span style="font:800 ${ks}px Manrope;color:#dce8fb">${W.kicker}</span>`, 238);
  h += center(`<span style="font:900 ${t1}px/1 Montserrat;background:linear-gradient(180deg,#ffffff 0%,#d7ecff 50%,#8fc3f5 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))">${W.title[0]}</span>`, 300);
  h += center(`<span style="font:900 ${t2}px/1 Montserrat;color:${AMBER};filter:drop-shadow(0 8px 12px rgba(0,0,0,.5))">${W.title[1]}</span>`, 300 + t1 + 12);
  h += center(`<div style="background:${ORANGE};color:#fff;font:900 36px Montserrat;letter-spacing:2px;padding:12px 40px 14px;clip-path:polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%);transform:rotate(-2deg)">${W.stamp}</div>`, 300 + t1 + 12 + t2 + 20);
  return h;
}

export const LOOKS = {
  a: { name: 'A · Classroom window', fn: lookA, about: 'Kids\' cut-paper snowflakes taped to a frosted classroom window at dusk, a paper chain across the top, the city lights outside. The days sit in three big snowflakes, the times on amber paper tags. Animation: the snowflakes unfold as they are stuck on, the letters are taped up one by one, snow falls outside.' },
  b: { name: 'B · Knitted', fn: lookB, after: (st) => drawKnit(st.querySelector('#knit'), window.__knit), about: 'The whole poster is a winter jumper: the title is knitted in (pixel letters, stitch by stitch), with bands of snowflakes, zigzags and a school band (ABC and stars); the details are felt patches sewn on. Animation: the jumper knits itself row by row, the patches are stitched on.' },
  c: { name: 'C · Ice rink', fn: lookC, about: 'New Year fireworks over the city, the days on the rink boards under string lights, the times and the HML tree painted under the ice, skate marks all over. Animation: fireworks burst, the lights come on bulb by bulb, a skater\'s line carves across the ice to reveal each part.' },
};
