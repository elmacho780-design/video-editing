// The animated poster, look A "Classroom window": ?view=window. 15 s at 30 fps, 1080x1920.
// Kids' cut-paper things are stuck onto a frosted classroom window at dusk while it snows on the city outside. The last frame
// is the board's look A. Cues sit on a waltz grid (120 BPM, 3/4: a beat is 0.5 s, a bar 1.5 s); window.EV exports them.
//  0.0-1.3  the paper chain is hung link by link, the frost creeps in, the little snowflakes unfold, the kicker strip is
//           stuck on, then the title, one cut-out letter at a time
//  1.5      ЗАРЛАГДЛАА! is slapped on, landing on the beat (the glass shivers)
//  3.0-4.0  one big snowflake per day unfolds, one a beat, and the day lands in its middle
//  4.5-5.0  the two time tags are taped on
//  6.0-8.5  the HML badge, the tree blooms, the name, Бүртгүүлэх, each phone number, @hml_english
//  9.0 on   the title does a little wave, far-off fireworks over the city, the phones pulse, the day flakes twinkle; holds
import { W } from './data.js';
import { NAVY, ORANGE, AMBER, CREAM, INK, CX, clamp, ease, back, rng, fitSize, tree, GRAIN, snowflake } from './parts.js';

export const DUR = 15;
export const T = {
  chain: 0.0, frost: 0.0, kicker: 0.15, t1: 0.3, t2: 0.95, step: 0.05, stamp: 1.36,
  days: [3.0, 3.5, 4.0], disc: 0.25, times: [4.5, 5.0],
  badge: 6.0, tree: 6.1, name: 6.5, call: 7.0, ph: [7.5, 8.0], ig: 8.5,
  wave: 9.0, pulse: 10.5, twinkle: [12.0, 12.5, 13.0], end: 13.5,
  // far-off fireworks over the city: [burst time, x, y, colour]
  fw: [[9.0, 250, 1500, AMBER], [9.75, 820, 1490, '#ffe2a8'], [10.5, 560, 1510, ORANGE], [11.25, 170, 1490, '#9fd0ff'], [12.0, 880, 1500, AMBER], [13.5, 430, 1495, '#ffe2a8']],
};
const SMALL = [[120, 300, 60, 3], [960, 330, 52, 4], [80, 1180, 48, 5], [985, 1240, 58, 6], [150, 1700, 70, 7], [930, 1720, 64, 8], [540, 1760, 46, 9]];
const smallAt = (i) => 0.05 + i * 0.09;
const LINKS = 31, linkAt = (i) => i * 0.018;

let st, L = {}, G = {}, city = {}, snow = [], bokeh = [];

// ---------------------------------------------------------------- a tiny keyed scene: nodes are made once, then only changed
const nodes = new Map();
function put(key, parent, style, html) {
  let e = nodes.get(key);
  if (!e) { e = document.createElement('div'); parent.appendChild(e); nodes.set(key, e); e._s = e._h = null; }
  if (e._s !== style) { e.setAttribute('style', style); e._s = style; }
  if (html !== undefined && e._h !== html) { e.innerHTML = html; e._h = html; }
  return e;
}
const layer = (z) => { const d = document.createElement('div'); d.className = 'layer'; d.style.zIndex = z; st.appendChild(d); return d; };
const shadow = (q, base = 8, k = 1) => `drop-shadow(0 ${(base + 26 * q * k).toFixed(1)}px ${(base + 18 * q * k).toFixed(1)}px rgba(0,0,0,${(0.38 - 0.12 * q).toFixed(3)}))`;
// a paper piece being stuck on: it comes down from just above the glass, a little turned and bigger, then presses flat
function stick(t, at, d = 0.32) {
  if (t < at) return null;
  const p = clamp((t - at) / d), e = back(p, 1.5), q = 1 - ease(p);
  return { op: clamp((t - at) / 0.06), sc: 1.16 - 0.16 * e, q, dy: -26 * q };
}

export async function init() {
  st = document.getElementById('stage');
  st.style.background = '#0a1836';
  const r = rng(11);
  // the sky and the city (same seed as the board's look A, so the last frame is that poster)
  L.sky = layer(0);
  L.sky.style.background = 'linear-gradient(180deg,#0a1836 0%,#132f66 38%,#21488c 62%,#355e9e 74%,#7a6a7a 82%,#c27a4a 86%,#1a2547 88%,#0d1631 100%)';
  L.fw = layer(1);
  let c = '', lit = [];
  for (let x = -20; x < 1100;) {
    const w = 40 + r() * 90, hh = 60 + r() * (r() < 0.15 ? 300 : 150), y = 1690 - hh;
    c += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${(hh + 300).toFixed(0)}" fill="#0c1430"/>`;
    for (let wy = y + 12; wy < 1690; wy += 18) for (let wx = x + 8; wx < x + w - 8; wx += 14) if (r() < 0.35) lit.push([wx, wy, r() < 0.7 ? '#ffcf7a' : '#fff4d6', 0.5 + r() * 0.5]);
    x += w + 4;
  }
  for (let i = 0; i < 70; i++) bokeh.push({ x: r() * 1080, y: 1380 + r() * 420, r: 8 + r() * 26, c: ['#ffb02e', '#f2581f', '#ffe2a8', '#9fd0ff'][Math.floor(r() * 4)], o: 0.18 + r() * 0.35 });
  // a few windows in the city switch on and off (someone's home, someone's out)
  const q = rng(23);
  city.flick = [];
  let still = '';
  lit.forEach(([wx, wy, col, o]) => {
    const win = `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="6" height="8" fill="${col}" opacity="${o.toFixed(2)}"/>`;
    if (q() < 0.07) city.flick.push({ win, per: 3 + q() * 5, ph: q(), duty: 0.55 + q() * 0.35 }); else still += win;
  });
  L.city = layer(2);
  L.city.innerHTML = `<svg class="abs" style="left:0;top:0" width="1080" height="1920"><defs><filter id="cb"><feGaussianBlur stdDeviation="2.2"/></filter><filter id="bk"><feGaussianBlur stdDeviation="6"/></filter></defs>
    <g filter="url(#cb)">${c}${still}<g id="flick"></g></g><g id="bokeh" filter="url(#bk)"></g></svg>`;
  G.flick = L.city.querySelector('#flick'); G.bokeh = L.city.querySelector('#bokeh');
  // snow: small far flakes and a few big soft near ones
  const s = rng(41);
  for (let i = 0; i < 170; i++) snow.push({ x: s() * 1080, y: s() * 2000, r: 1.5 + s() * 4, o: 0.25 + s() * 0.5, v: 45 + s() * 70, a: 8 + s() * 22, w: 0.4 + s() * 0.9, ph: s() * 6.3, big: false });
  for (let i = 0; i < 16; i++) snow.push({ x: s() * 1080, y: s() * 2000, r: 7 + s() * 8, o: 0.3 + s() * 0.3, v: 140 + s() * 90, a: 20 + s() * 30, w: 0.3 + s() * 0.6, ph: s() * 6.3, big: true });
  L.snow = layer(3);
  L.snow.innerHTML = `<svg class="abs" style="left:0;top:0" width="1080" height="1920"><defs><filter id="sb"><feGaussianBlur stdDeviation="1.2"/></filter><filter id="sb2"><feGaussianBlur stdDeviation="4"/></filter></defs><g id="s1" filter="url(#sb)" fill="#fff"></g><g id="s2" filter="url(#sb2)" fill="#fff"></g></svg>`;
  G.s1 = L.snow.querySelector('#s1'); G.s2 = L.snow.querySelector('#s2');
  // frost creeping in from the edges of the glass (the noise is thresholded lower and lower, so it grows like crystals)
  L.frost = layer(4);
  L.frost.innerHTML = `<svg class="abs" style="left:0;top:0" width="1080" height="1920"><defs><filter id="fr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .014" numOctaves="5" seed="3"/><feColorMatrix id="frm" values="0 0 0 0 .93  0 0 0 0 .96  0 0 0 0 1  0 0 0 2.6 -1.15"/></filter>
    <radialGradient id="fm" cx=".5" cy=".46" r=".72"><stop id="fs1" offset=".55" stop-color="#000"/><stop id="fs2" offset="1" stop-color="#fff"/></radialGradient><mask id="fmk"><rect width="1080" height="1920" fill="url(#fm)"/></mask></defs>
    <rect width="1080" height="1920" filter="url(#fr)" mask="url(#fmk)"/></svg><div id="glints"></div>`;
  G.frm = L.frost.querySelector('#frm'); G.fs1 = L.frost.querySelector('#fs1'); G.fs2 = L.frost.querySelector('#fs2'); G.glints = L.frost.querySelector('#glints');
  // the window frame
  L.frame = layer(5);
  const wood = 'linear-gradient(90deg,#dfe5ec,#f4f6f8 45%,#cfd7e0)';
  L.frame.innerHTML = `<div class="abs" style="left:0;top:0;width:1080px;height:34px;background:${wood};box-shadow:0 6px 14px rgba(0,0,0,.35)"></div>
    <div class="abs" style="left:0;top:0;width:30px;height:1920px;background:${wood};box-shadow:6px 0 14px rgba(0,0,0,.35)"></div>
    <div class="abs" style="right:0;top:0;width:30px;height:1920px;background:${wood};box-shadow:-6px 0 14px rgba(0,0,0,.35)"></div>
    <div class="abs" style="left:0;top:1590px;width:1080px;height:30px;background:${wood};box-shadow:0 6px 14px rgba(0,0,0,.35)"></div>
    <div class="abs" style="left:0;top:1830px;width:1080px;height:90px;background:linear-gradient(180deg,#f1f3f6,#c9d1da);box-shadow:0 -6px 16px rgba(0,0,0,.35)"></div>`;
  // everything stuck on the glass (it shivers when the stamp is slapped on)
  L.glass = layer(6);
  L.fx = layer(7);
  // layout, as the board's look A
  L.ks = fitSize(W.kicker, 800, 'Manrope', 36, 720);
  L.t1 = fitSize(W.title[0], 900, 'Montserrat', 100, 830); L.t2 = fitSize(W.title[1], 900, 'Montserrat', 160, 760);
  L.sy = 336 + L.t1 + 18 + L.t2 + 30; L.dy = L.sy + 230; L.ty = L.dy + 176; L.hy = L.ty + 150;
  // finished paper pieces don't change: keep their markup
  L.flakeDone = SMALL.map(([, , R, s]) => snowflake(R, s * 7));
  L.dayDone = W.days.map((_, i) => snowflake(132, 31 + i * 13));
  // cues for the score
  const ev = [{ t: 0, type: 'start' }];
  for (let i = 0; i < LINKS; i += 2) ev.push({ t: linkAt(i), type: 'link', i });
  SMALL.forEach((_, i) => ev.push({ t: smallAt(i), type: 'flake', i }));
  ev.push({ t: T.kicker, type: 'kicker' });
  [...W.title[0].replace(/ /g, '')].forEach((_, i) => ev.push({ t: T.t1 + i * T.step, type: 'letter', i, line: 1 }));
  [...W.title[1].replace(/ /g, '')].forEach((_, i) => ev.push({ t: T.t2 + i * T.step, type: 'letter', i, line: 2 }));
  ev.push({ t: T.stamp + 0.14, type: 'stamp' });
  T.days.forEach((t, i) => ev.push({ t, type: 'day', i }, { t: t + T.disc, type: 'disc', i }));
  T.times.forEach((t, i) => ev.push({ t, type: 'time', i }));
  ev.push({ t: T.badge, type: 'badge' }, { t: T.tree, type: 'tree' }, { t: T.name, type: 'name' }, { t: T.call, type: 'call' });
  T.ph.forEach((t, i) => ev.push({ t, type: 'phone', i }));
  ev.push({ t: T.ig, type: 'ig' }, { t: T.wave, type: 'wave' }, { t: T.pulse, type: 'pulse' });
  T.fw.forEach(([t], i) => ev.push({ t: t - 0.6, type: 'rocket', i }, { t, type: 'burst', i }));
  T.twinkle.forEach((t, i) => ev.push({ t, type: 'twinkle', i }));
  ev.push({ t: T.end, type: 'end' });
  window.EV = ev.sort((a, b) => a.t - b.t);
}

// ---------------------------------------------------------------- the moving world outside
function outside(t) {
  // city windows switching
  G.flick.innerHTML = city.flick.filter((f) => ((t / f.per + f.ph) % 1) < f.duty).map((f) => f.win).join('');
  // bokeh breathing
  G.bokeh.innerHTML = bokeh.map((b, i) => `<circle cx="${b.x.toFixed(0)}" cy="${b.y.toFixed(0)}" r="${b.r.toFixed(0)}" fill="${b.c}" opacity="${(b.o * (0.72 + 0.28 * Math.sin(t * (0.8 + (i % 7) * 0.23) + i))).toFixed(3)}"/>`).join('');
  // snow
  let a = '', b = '';
  for (const f of snow) {
    const y = ((f.y + f.v * t) % 2000) - 40, x = ((f.x + f.a * Math.sin(f.w * t + f.ph) + 12 * t) % 1120 + 1120) % 1120 - 20;
    const c = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${f.r.toFixed(1)}" opacity="${f.o.toFixed(2)}"/>`;
    if (f.big) b += c; else a += c;
  }
  G.s1.innerHTML = a; G.s2.innerHTML = b;
  // fireworks far off over the city (behind the buildings)
  let fw = '';
  T.fw.forEach(([tb, x, y, col], k) => {
    const up = t - (tb - 0.6), dt = t - tb;
    if (up < 0 || dt > 1.8) return;
    if (dt < 0) { // the rocket going up
      const p = up / 0.6, yy = 1700 - (1700 - y) * ease(p);
      fw += `<line x1="${x}" y1="${(yy + 50 * (1 - p) + 10).toFixed(1)}" x2="${x}" y2="${yy.toFixed(1)}" stroke="${col}" stroke-width="3" stroke-linecap="round" opacity="${(0.4 + 0.5 * p).toFixed(2)}"/>`;
      return;
    }
    // a bright flash, an outer ring of long trails and an inner ring in cream; the sparks end as glitter that drifts down
    const rr = rng(100 + k), R = 95 + rr() * 20, fade = 1 - clamp((dt - 0.7) / 1.1);
    if (dt < 0.3) fw += `<circle cx="${x}" cy="${y}" r="${(20 + 140 * dt).toFixed(1)}" fill="#fff6dc" opacity="${(0.45 * (1 - dt / 0.3)).toFixed(3)}"/>`;
    [[38, 1, col, 4], [18, 0.55, '#fff6dc', 3]].forEach(([n, f, c2, sw]) => {
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * 2 * Math.PI + rr() * 0.15, sp = R * f * (0.85 + rr() * 0.2), g = 30 * dt * dt;
        const d1 = sp * ease(clamp(dt / 0.8)), d0 = sp * ease(clamp((dt - 0.22) / 0.8));
        const x1 = x + Math.cos(ang) * d1, y1 = y + Math.sin(ang) * d1 + g;
        if (dt < 0.75) fw += `<line x1="${(x + Math.cos(ang) * d0).toFixed(1)}" y1="${(y + Math.sin(ang) * d0 + g * 0.7).toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${c2}" stroke-width="${(sw * (1 - 0.4 * dt)).toFixed(2)}" stroke-linecap="round" opacity="${(0.95 * fade).toFixed(3)}"/>`;
        const tw = 0.5 + 0.5 * Math.sin(dt * 40 + i * 2.1);
        if (dt > 0.45) fw += `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${(sw * 0.7).toFixed(1)}" fill="${c2}" opacity="${(fade * tw * clamp((dt - 0.45) / 0.2)).toFixed(3)}"/>`;
      }
    });
  });
  put('fw', L.fw, 'position:absolute;inset:0;filter:blur(1px) drop-shadow(0 0 10px rgba(255,210,140,.8))', `<svg width="1080" height="1920">${fw}</svg>`);
  // frost: creeps in over the first 1.6 s, then stays; a few crystals glint
  const fp = 0.45 + 0.55 * ease(clamp((t - T.frost) / 1.6));
  const s1 = (0.97 - 0.42 * fp).toFixed(3), off = (-2.1 + 0.95 * fp).toFixed(3);
  if (G.fs1.getAttribute('offset') !== s1) { G.fs1.setAttribute('offset', s1); G.frm.setAttribute('values', `0 0 0 0 .93  0 0 0 0 .96  0 0 0 0 1  0 0 0 2.6 ${off}`); }
  let gl = '';
  const gr = rng(77);
  for (let i = 0; i < 16; i++) {
    const side = Math.floor(gr() * 4), u = gr(), x = side === 0 ? 40 + gr() * 60 : side === 1 ? 980 - gr() * 60 : 60 + u * 960, y = side < 2 ? 120 + u * 1600 : side === 2 ? 50 + gr() * 50 : 1560 - gr() * 50;
    const per = 2.5 + gr() * 3, ph = gr() * per, k = ((t + ph) % per) / 0.6;
    if (t < 1.2 || k > 1) continue;
    const sc = Math.sin(k * Math.PI), s = 10 + gr() * 8;
    gl += `<svg class="abs" style="left:${(x - s).toFixed(0)}px;top:${(y - s).toFixed(0)}px" width="${2 * s}" height="${2 * s}" viewBox="-1 -1 2 2"><path d="M0 -1 Q0.1 -0.1 1 0 Q0.1 0.1 0 1 Q-0.1 0.1 -1 0 Q-0.1 -0.1 0 -1Z" fill="#fff" opacity=".9" transform="scale(${sc.toFixed(2)})"/></svg>`;
  }
  G.glints.innerHTML = gl;
}

// ---------------------------------------------------------------- sparkles: little four-point stars popping from a point
function sparkles(t, at, x, y, n, seed, col = '#fff', spread = 1) {
  const dt = t - at; if (dt < 0 || dt > 1.0) return '';
  const R = rng(seed); let h = '';
  for (let i = 0; i < n; i++) {
    const a = R() * Math.PI * 2, d = (60 + R() * 110) * spread, s = 12 + R() * 14, p = ease(clamp(dt / 0.6)), fade = 1 - clamp((dt - 0.35) / 0.65);
    const px = x + Math.cos(a) * d * p, py = y + Math.sin(a) * d * p, sc = Math.sin(clamp(dt / 0.9) * Math.PI);
    h += `<svg class="abs" style="left:${(px - s).toFixed(1)}px;top:${(py - s).toFixed(1)}px;opacity:${fade.toFixed(2)}" width="${2 * s}" height="${2 * s}" viewBox="-1 -1 2 2"><path d="M0 -1 Q0.12 -0.12 1 0 Q0.12 0.12 0 1 Q-0.12 0.12 -1 0 Q-0.12 -0.12 0 -1Z" fill="${col}" transform="scale(${sc.toFixed(2)})"/></svg>`;
  }
  return h;
}

// ---------------------------------------------------------------- the cut-out title letters, stuck on one by one
function letters(t, text, size, color, seed, t0, g0) {
  const r = rng(seed); let k = 0;
  return `<span style="font:900 ${size}px/1 Montserrat;color:${color};white-space:nowrap;letter-spacing:.01em">` + [...text].map((ch) => {
    if (ch === ' ') return '<span style="display:inline-block;width:.3em"></span>';
    const jy = (r() - 0.5) * 8, jr = (r() - 0.5) * 7, i = k++, at = t0 + i * T.step;
    if (t < at) return `<span style="display:inline-block;opacity:0">${ch}</span>`;
    const p = clamp((t - at) / 0.26), e = back(p, 1.6), q = 1 - ease(p), sgn = i % 2 ? 1 : -1;
    const u = (t - T.wave - 0.035 * (g0 + i)) / 0.34, hop = u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0;
    const y = jy - 34 * q - 18 * hop, rot = jr + 16 * q * sgn + 5 * hop * sgn, sc = 1.32 - 0.32 * e;
    const op = clamp((t - at) / 0.05);
    const st = q > 0 || hop > 0 ? `transform:translate(0,${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)});${op < 1 ? `opacity:${op.toFixed(2)};` : ''}filter:drop-shadow(0 3px 0 rgba(0,0,0,.12)) drop-shadow(0 ${(10 + 24 * q + 10 * hop).toFixed(1)}px ${(10 + 14 * q + 6 * hop).toFixed(1)}px rgba(0,0,0,.35))`
      : `transform:translate(0,${jy.toFixed(1)}px) rotate(${jr.toFixed(1)}deg);filter:drop-shadow(0 3px 0 rgba(0,0,0,.12)) drop-shadow(0 10px 10px rgba(0,0,0,.35))`;
    return `<span style="display:inline-block;${st}">${ch}</span>`;
  }).join('') + '</span>';
}

export async function frame(t) {
  outside(t);
  // the glass shivers when the stamp lands
  const sh = t - (T.stamp + 0.14), shake = sh > 0 && sh < 0.4 ? 5 * Math.exp(-11 * sh) * Math.sin(sh * 70) : 0;
  L.glass.style.transform = shake ? `translate(${shake.toFixed(2)}px,${(shake * 0.4).toFixed(2)}px)` : '';
  const g = L.glass;

  // the paper chain, hung link by link from the left, then swaying a little
  const cols = [ORANGE, AMBER, CREAM, '#3f6fc4'];
  let chain = '';
  const sway = Math.sin(t * 1.1) * 0.035, settle = (s) => s > 0 ? 1 - Math.exp(-6 * s) * Math.cos(s * 14) : 0;
  for (let i = 0; i < LINKS; i++) {
    const at = linkAt(i); if (t < at) continue;
    const u = i / 30, p = clamp((t - at) / 0.3), drop = -50 * (1 - back(p, 2.2));
    const sag = 90 * (1 + sway) * (0.85 + 0.15 * settle(t - 0.55)), x = 20 + 1040 * u, y = 120 + sag * 4 * u * (1 - u) + drop;
    const ang = Math.atan2(sag * 4 * (1 - 2 * u), 1040) * 180 / Math.PI, sc = 0.6 + 0.4 * ease(p);
    const tr = `rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})${sc < 1 ? ` translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc.toFixed(3)}) translate(${(-x).toFixed(1)} ${(-y).toFixed(1)})` : ''}`;
    chain += i % 2 === 0
      ? `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="22" ry="13" fill="none" stroke="${cols[(i / 2) % 4]}" stroke-width="9" transform="${tr}"/>`
      : `<rect x="${(x - 6).toFixed(1)}" y="${(y - 17).toFixed(1)}" width="12" height="34" rx="6" fill="${cols[((i - 1) / 2 + 2) % 4]}" transform="${tr}"/>`;
  }
  put('chain', g, 'position:absolute;left:0;top:0;filter:drop-shadow(0 8px 8px rgba(0,0,0,.35))', `<svg width="1080" height="400">${chain}</svg>`);

  // the little snowflakes round the edges unfold and are taped on
  SMALL.forEach(([x, y, R, s], i) => {
    const at = smallAt(i), o = clamp((t - at) / 0.45);
    const vis = t >= at, sc = 0.7 + 0.3 * back(o, 1.3), rot = s * 23 - 70 * (1 - ease(o));
    put(`sf${i}`, g, `position:absolute;left:${x - R * 1.1}px;top:${y - R * 1.1}px;transform:rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)});filter:${shadow(1 - ease(o), 6, 0.6)};${vis ? '' : 'display:none'}`,
      vis ? (o >= 1 ? L.flakeDone[i] : snowflake(R, s * 7, { open: o })) : '');
  });

  // the kicker strip
  const k = stick(t, T.kicker);
  put('kicker', g, `position:absolute;left:${CX}px;top:248px;transform:translateX(-50%);white-space:nowrap;${k ? '' : 'display:none'}`,
    `<div style="background:${CREAM};background-image:${GRAIN};padding:14px 34px 16px;font:800 ${L.ks}px Manrope;color:${NAVY};clip-path:polygon(0 8%,3% 0,30% 6%,60% 0,97% 5%,100% 0,99% 92%,70% 100%,40% 94%,8% 100%,1% 93%);transform:translateY(${k ? k.dy.toFixed(1) : 0}px) rotate(${(-1.5 + (k ? 5 * k.q : 0)).toFixed(2)}deg) scale(${k ? k.sc.toFixed(3) : 1});opacity:${k ? k.op.toFixed(2) : 0};filter:${shadow(k ? k.q : 0)}">${W.kicker}</div>`);

  // the title
  put('t1', g, `position:absolute;left:${CX}px;top:340px;transform:translateX(-50%);white-space:nowrap`, letters(t, W.title[0], L.t1, CREAM, 3, T.t1, 0));
  put('t2', g, `position:absolute;left:${CX}px;top:${336 + L.t1 + 18}px;transform:translateX(-50%);white-space:nowrap`, letters(t, W.title[1], L.t2, AMBER, 5, T.t2, 12));

  // the stamp: slapped on
  const s = t - T.stamp;
  let stp = 'display:none';
  if (s >= 0) {
    const p = clamp(s / 0.14), land = s - 0.14;
    const sc = p < 1 ? 2.1 - 1.1 * p * p : 1 + 0.06 * Math.exp(-14 * land) * Math.sin(land * 45);
    const q = p < 1 ? 1 - p * p : 0;
    stp = `position:absolute;left:540px;top:${L.sy - 24}px;transform:rotate(${(-6 - 10 * q).toFixed(2)}deg) scale(${sc.toFixed(3)});opacity:${clamp(s / 0.05).toFixed(2)};filter:drop-shadow(0 ${(8 + 40 * q).toFixed(1)}px ${(8 + 26 * q).toFixed(1)}px rgba(0,0,0,${(0.4 - 0.15 * q).toFixed(2)}))`;
  }
  put('stamp', g, stp, `<div style="background:${ORANGE};background-image:${GRAIN};color:#fff;font:900 40px Montserrat;letter-spacing:1px;padding:16px 30px 18px;clip-path:polygon(0 0,100% 6%,96% 100%,3% 94%)">${W.stamp}</div>`);
  put('fxStamp', L.fx, 'position:absolute;inset:0', sparkles(t, T.stamp + 0.14, 760, L.sy + 12, 9, 5, AMBER, 1.2));

  // the days: a big snowflake unfolds for each, then the day lands in it; later each one twinkles
  let fx = '';
  W.days.forEach((d, i) => {
    const x = 210 + i * 290, R = 132, at = T.days[i], o = clamp((t - at) / 0.55);
    const tw = t - T.twinkle[i], wob = tw > 0 && tw < 1.2 ? 7 * Math.exp(-4 * tw) * Math.sin(tw * 16) : 0;
    const rot = [-8, 5, -3][i] - 110 * (1 - ease(o)) + wob, sc = 0.72 + 0.28 * back(o, 1.2);
    put(`df${i}`, g, `position:absolute;left:${x - R * 1.1}px;top:${L.dy - R * 1.1}px;transform:rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)});filter:${shadow(1 - ease(o), 8, 0.8)};${t >= at ? '' : 'display:none'}`,
      t >= at ? (o >= 1 ? L.dayDone[i] : snowflake(R, 31 + i * 13, { open: o })) : '');
    const dp = clamp((t - at - T.disc) / 0.3), dsc = back(dp, 2.0) * (1 + 0.05 * Math.sin(clamp(tw / 0.4) * Math.PI));
    put(`dd${i}`, g, `position:absolute;left:${x - 74}px;top:${L.dy - 74}px;width:148px;height:148px;border-radius:74px;background:${NAVY};border:4px solid ${CREAM};display:flex;align-items:center;justify-content:center;font:900 ${fitSize(d, 900, 'Montserrat', 34, 124)}px Montserrat;color:#fff;box-shadow:0 6px 10px rgba(0,0,0,.3);transform:scale(${dsc.toFixed(3)});${dp > 0 ? '' : 'display:none'}`, d);
    fx += sparkles(t, at + T.disc, x, L.dy, 7, 11 + i, '#fff', 0.9) + sparkles(t, T.twinkle[i], x, L.dy, 6, 31 + i, '#ffe9b0', 1.1);
  });

  // the times: two amber tags, dropped on and taped
  W.slots.forEach((sl, i) => {
    const at = T.times[i], p = clamp((t - at) / 0.38), q = 1 - ease(p), tp = clamp((t - at - 0.2) / 0.12);
    put(`tm${i}`, g, `position:absolute;left:${88 + i * 430}px;top:${L.ty}px;width:390px;height:92px;transform:translateY(${(-70 * (1 - back(p, 1.6))).toFixed(1)}px) rotate(${([-2, 1.5][i] + [-9, 9][i] * q).toFixed(2)}deg) scale(${(1.1 - 0.1 * ease(p)).toFixed(3)});opacity:${clamp((t - at) / 0.06).toFixed(2)};filter:${shadow(q)};${t >= at ? '' : 'display:none'}`,
      `<div style="width:100%;height:100%;background:${AMBER};background-image:${GRAIN};border-radius:12px;display:flex;align-items:center;justify-content:center;font:900 44px Montserrat;color:${INK}">${sl}</div>
      <div style="position:absolute;left:170px;top:-14px;width:50px;height:26px;background:rgba(255,250,232,.6);transform:rotate(-4deg) scale(${(1.4 - 0.4 * tp).toFixed(3)});opacity:${tp.toFixed(2)}"></div>`);
  });

  // HML: the paper badge, the tree blooming on it, the name, the call, each number, the Instagram
  const hy = L.hy, bp = clamp((t - T.badge) / 0.32), tp2 = clamp((t - T.tree) / 0.5);
  put('badge', g, `position:absolute;left:66px;top:${hy}px;width:200px;height:200px;border-radius:100px;background:${CREAM};background-image:${GRAIN};box-shadow:0 8px 14px rgba(0,0,0,.4);transform:scale(${back(bp, 1.8).toFixed(3)});${bp > 0 ? '' : 'display:none'}`, '');
  put('tree', g, `position:absolute;left:84px;top:${hy + 36}px;width:164px;height:125px;transform-origin:50% 90%;transform:scale(${back(tp2, 1.6).toFixed(3)}) rotate(${(-14 * (1 - ease(tp2))).toFixed(2)}deg);opacity:${clamp(tp2 * 3).toFixed(2)};${tp2 > 0 ? '' : 'display:none'}`, tree(0, 0, 164));
  fx += sparkles(t, T.tree + 0.25, 166, hy + 96, 8, 71, AMBER, 0.9);
  const slide = (at, d = 0.35) => { const p = clamp((t - at) / d); return { p, x: 36 * (1 - ease(p)), op: clamp((t - at) / 0.2) }; };
  const nm = slide(T.name), cl = slide(T.call);
  put('name', g, `position:absolute;left:300px;top:${hy + 6}px;font:900 40px Montserrat;color:#fff;transform:translateX(${nm.x.toFixed(1)}px);opacity:${nm.op.toFixed(2)}`, W.name);
  put('call', g, `position:absolute;left:300px;top:${hy + 62}px;font:800 28px Manrope;color:#d6e2f5;transform:translateX(${cl.x.toFixed(1)}px);opacity:${cl.op.toFixed(2)}`, `${W.call}:`);
  const pu = clamp((t - T.pulse) / 0.45), pulse = 1 + 0.06 * Math.sin(pu * Math.PI);
  const num = (i) => { const p = clamp((t - T.ph[i]) / 0.3); return `<span style="display:inline-block;transform:translateY(${(18 * (1 - back(p, 2))).toFixed(1)}px) scale(${(0.6 + 0.4 * back(p, 2)).toFixed(3)});opacity:${clamp((t - T.ph[i]) / 0.08).toFixed(2)}">${W.phones[i]}</span>`; };
  const dot = clamp((t - T.ph[1]) / 0.1);
  put('phones', g, `position:absolute;left:300px;top:${hy + 98}px;font:900 50px Montserrat;color:${AMBER};white-space:nowrap;transform-origin:0 50%;transform:scale(${pulse.toFixed(4)})`,
    `${num(0)}<span style="opacity:${dot.toFixed(2)}"> · </span>${num(1)}`);
  const ig = slide(T.ig);
  put('ig', g, `position:absolute;left:300px;top:${hy + 160}px;font:800 32px Manrope;color:#fff;transform:translateX(${ig.x.toFixed(1)}px);opacity:${ig.op.toFixed(2)}`, W.ig);

  put('fx', L.fx, 'position:absolute;inset:0', fx);
  await Promise.all([...st.querySelectorAll('img')].map((x) => (x.complete ? null : x.decode().catch(() => {}))));
}
