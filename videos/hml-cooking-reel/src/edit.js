// The edit, look C "Order up" (?view=edit; ?bg=1 puts the take's frames behind for checks: frames/cam_<n>.jpg, flipped, and a
// still of each stock clip in the window). The graphics only, on a transparent page: tools/overlay.mjs renders them losslessly and
// tools/composite.py lays them over the take, with the stock clips under the pass window.
//   the pass     a steel kitchen pass above her head, with a hole where the window is: the real clip is seen through it, under a
//                heat lamp. Under the window a kitchen display; at the right an order ticket hangs from the rail.
//   a sentence   the shutter rises on the dish as she starts "I am"; the display reads "Таны ээлж!" and, while she pauses, a
//                countdown drains; on her verb it is stamped on the ticket in orange (the ticket jolts) and the display types the
//                Mongolian.
//   between      a steel shutter drops over the window, the clip is changed under it, the old ticket is pulled off the rail, the
//                next one slides in along it and swings, and the shutter rises on the next dish.
//   the end      after her last word a steel roller door comes down over the whole frame, and the bill unrolls from the rail: all
//                twelve verbs with their Mongolian, TOTAL 12 VERBS, @hml_english, and "Хадгалаад аваарай!" stamped on.
// The music is written on the same beat grid (the beats are in window.EV): every stamp is on a downbeat (three of them half a
// beat early, a push), and the shutters and the door land on the grid.
import { LOOKS, S, T, NAVY, ORANGE, AMBER, CREAM } from './looks.js';
import { fit } from './frames.js';

const C = LOOKS.c, mono = 'IBM Plex Mono';
export const FPS = 30, NSRC = 1508;
// her words (the voice envelope, 20 ms): "I" starts, "I am" ends, the verb starts, the sentence ends
export const I = [0.42, 5.24, 9.70, 14.40, 18.18, 22.24, 26.24, 29.82, 34.06, 38.34, 42.56, 46.52];
export const AM = [0.96, 5.78, 10.18, 14.94, 18.74, 22.82, 26.80, 30.36, 34.54, 38.86, 43.08, 47.04];
export const V = [2.52, 7.44, 11.60, 15.84, 19.78, 23.56, 27.58, 31.58, 35.52, 40.36, 44.04, 48.14];
export const END = [3.90, 9.14, 13.46, 17.46, 21.42, 25.36, 29.34, 33.38, 37.70, 41.96, 45.54, 49.80];
const HIT = 0.03;                                                // the stamp lands a hair before her verb
export const W = { x: 64, y: 312, w: 572, h: 322 };              // the window (the clip), in output pixels

// ------------------------------------------------------------------ the beat grid
// Each sentence is 8 beats from stamp to stamp (10 for the two longest), the stamp on the downbeat or half a beat early (PUSH).
// The beats between are a monotone cubic through those anchors, so the tempo drifts smoothly with her (about 115-127 BPM).
const LEN = [10, 8, 8, 8, 8, 8, 8, 8, 10, 8, 8], PUSH = [0, 0.5, 0.5, 0, 0, 0, 0, 0, 0, 0, 0.5, 0];
export const D = [0]; LEN.forEach((l) => D.push(D[D.length - 1] + l));        // each sentence's downbeat (in beats)
const P = D.map((d, k) => d - PUSH[k]);                                          // each stamp (in beats)
export const E0 = 50.30, EB = 0.53;                               // the door lands (on beat 4 after the last stamp); the end's beat
const ANCH = [[-5, 0], ...P.map((p, k) => [p, V[k] - HIT]), [D[11] + 4, E0], [D[11] + 16, E0 + 12 * EB]];
function pchip(pts) {
  const x = pts.map((p) => p[0]), y = pts.map((p) => p[1]), n = x.length, h = [], dl = [], m = [];
  for (let i = 0; i < n - 1; i++) { h[i] = x[i + 1] - x[i]; dl[i] = (y[i + 1] - y[i]) / h[i]; }
  m[0] = dl[0]; m[n - 1] = dl[n - 2];
  for (let i = 1; i < n - 1; i++) {
    const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
    m[i] = dl[i - 1] * dl[i] <= 0 ? 0 : (w1 + w2) / (w1 / dl[i - 1] + w2 / dl[i]);
  }
  return (b) => {
    if (b <= x[0]) return y[0] + (b - x[0]) * m[0];
    if (b >= x[n - 1]) return y[n - 1] + (b - x[n - 1]) * m[n - 1];
    let i = 0; while (b > x[i + 1]) i++;
    const s = (b - x[i]) / h[i], s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * y[i] + (s3 - 2 * s2 + s) * h[i] * m[i] + (-2 * s3 + 3 * s2) * y[i + 1] + (s3 - s2) * h[i] * m[i + 1];
  };
}
export const TB = pchip(ANCH);                                    // beat → seconds
// the shutter closes on the grid: the half beat nearest to just before her "I", after her last word and well before the verb
export const SW = [0];
for (let k = 1; k < 12; k++) {
  let best = null;
  for (let b = D[k - 1]; b < D[k]; b += 0.5) {
    const t = TB(b);
    if (t - 0.26 < END[k - 1] || t + 0.35 > V[k] - 0.6) continue;
    if (!best || Math.abs(t - (I[k] - 0.12)) < Math.abs(best.t - (I[k] - 0.12))) best = { t, b };
  }
  SW.push(best.t);
}
// the switch frames: clip k is seen from frame SF[k] (under the closed shutter) until SF[k+1]-1; the last until the door is down
export const SF = [...SW.map((t) => Math.round(t * FPS)), Math.round(E0 * FPS)];
const DOOR = 0.36;                                                // the door's fall
const R0 = E0 + EB, R1 = E0 + 5 * EB, SAVE = E0 + 6 * EB, BUTTON = E0 + 8 * EB;   // the bill unrolls R0-R1; the stamp; the last chord
export const DUR = +(E0 + 10 * EB).toFixed(2);

const cl = (x) => Math.max(0, Math.min(1, x));
const eIO = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const eOut = (x) => 1 - (1 - x) ** 3, eIn = (x) => x * x;
const nn = (k) => String(k + 1).padStart(2, '0');
// the shutter over the window: 0 open, 1 closed. It drops in 0.24 s (falling, with a small bounce), holds, and rises in 0.3 s.
function shut(t, s) {
  const d = t - s;
  if (d < -0.24 || d > 0.38) return 0;
  if (d < 0) return eIn(cl((d + 0.24) / 0.24));
  if (d < 0.08) return 1 - 0.05 * Math.sin(Math.PI * d / 0.08);
  return 1 - eIO(cl((d - 0.08) / 0.3));
}
// LED flicker as a line of the display comes on
const FL = [0.2, 0.9, 0.4, 1, 0.7, 1];
const flick = (t, t0) => (t < t0 ? 0 : t - t0 >= 0.12 ? 1 : FL[Math.floor((t - t0) / 0.02)]);

let st, bg;
const $ = (id) => document.getElementById(id);
const hole = (x, y, w, h) => `-webkit-mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000);-webkit-mask-size:100% 100%,${w}px ${h}px;`
  + `-webkit-mask-position:0 0,${x}px ${y}px;-webkit-mask-repeat:no-repeat;-webkit-mask-composite:xor;mask-composite:exclude`;
const ring = `-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude`;
const slats = (a = 18) => `repeating-linear-gradient(180deg,#c6ccd4 0 ${a}px,#9aa3ae ${a}px ${a + 2}px,#737c88 ${a + 2}px ${a + 3}px,#eef1f4 ${a + 3}px ${a + 6}px)`;

function ticket(s, k) {
  const w = 262, hh = 510;
  return `<div id="tk${k}" class="abs" style="left:676px;top:230px;width:${w}px;height:${hh + 22}px;transform-origin:131px 0">
    <div class="cTicket" style="left:0;top:22px;width:${w}px;height:${hh}px;transform:none;${C.zig(w, hh)}"><div style="padding:22px 22px 0">
      <div style="font:700 20px '${mono}';text-align:center;letter-spacing:.08em">HML KITCHEN</div>
      <div style="font:700 36px '${mono}';text-align:center;margin-top:4px">ORDER #${nn(k)}</div>
      <div style="border-top:3px dashed #555;margin:12px 0 14px"></div>
      <div style="font:500 36px '${mono}'">I am</div>
      <div style="position:relative;margin:6px 0 8px;height:70px">
        <div id="bl${k}" class="abs" style="left:0;right:0;top:4px;height:62px;border:3px dashed #9a9a9a;border-radius:6px;box-sizing:border-box"></div>
        <div id="sp${k}" class="abs" style="left:-6px;right:-6px;top:2px;height:66px;box-sizing:border-box;line-height:54px;text-align:center;font:700 46px Oswald;letter-spacing:.02em;color:${ORANGE};border:5px solid ${ORANGE};border-radius:10px;opacity:0;white-space:nowrap">
          <span data-fit="212" style="display:inline-block">${s.v.toUpperCase()}</span></div>
      </div>
      <div data-fit="218" style="font:500 36px '${mono}';white-space:nowrap">${s.n}</div>
      <div style="border-top:3px dashed #555;margin:16px 0 12px"></div>
      <div style="font:500 20px '${mono}';display:flex;justify-content:space-between"><span>QTY 1</span><span>${k + 1}/12</span></div>
    </div></div>
    <div class="abs" style="left:116px;top:0;width:30px;height:40px;border-radius:6px;background:linear-gradient(90deg,#8b94a0,#eef1f4,#8b94a0);box-shadow:0 3px 4px rgba(0,0,0,.35)"></div></div>`;
}

export async function init(q) {
  bg = q.get('bg');
  document.head.insertAdjacentHTML('beforeend', `<style>${C.css}
    body{background:${bg ? '#000' : 'transparent'}} html{background:transparent}
    .mnD{font:800 34px Manrope;white-space:nowrap}</style>`);
  st = $('stage'); st.style.background = 'transparent';
  let h = bg ? '<img id="cam" class="abs" style="left:0;top:0;width:1080px;height:1920px"><img id="clip" class="abs" style="left:64px;top:312px;width:572px;height:322px;object-fit:cover">' : '';
  // the pass: the steel sheet with the window cut out, its shadow on her hair, the rail
  h += `<div id="pass"><div class="cSteel" style="box-shadow:none;${hole(W.x, W.y, W.w, W.h)}"></div>
    <div class="abs" style="left:0;top:786px;width:1080px;height:26px;background:linear-gradient(180deg,rgba(0,0,0,.38),rgba(0,0,0,0))"></div>
    <div class="cRail"></div>`;
  // inside the window: the shutter (it slides down from under the lamp), the lamp's warm light, a soft inner shadow
  h += `<div class="abs" style="left:${W.x}px;top:${W.y}px;width:${W.w}px;height:${W.h}px;overflow:hidden">
      <div id="shut" class="abs" style="left:0;top:0;width:${W.w}px;height:${W.h}px;background:${slats()};box-shadow:0 6px 10px rgba(0,0,0,.45);transform:translateY(-110%)">
        <div class="abs" style="left:0;right:0;bottom:0;height:16px;background:linear-gradient(180deg,#e3e7ec,#7d8692)"></div>
        <div class="abs" style="left:${W.w / 2 - 50}px;bottom:3px;width:100px;height:9px;border-radius:5px;background:#5b636e"></div></div>
      <div id="lampl" class="abs" style="inset:0;background:linear-gradient(180deg,rgba(255,150,40,.34),rgba(255,150,40,0) 45%)"></div>
      <div class="abs" style="inset:0;box-shadow:inset 0 0 22px rgba(0,0,0,.45),inset 0 0 4px rgba(0,0,0,.5)"></div></div>`;
  // the bezel and the dark frame: rings round the hole
  h += `<div class="abs" style="left:0;top:0;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))">
      <div class="cBezel" style="left:${W.x - 22}px;top:${W.y - 22}px;width:${W.w + 44}px;height:${W.h + 44}px;padding:22px;box-sizing:border-box;box-shadow:none;${ring}"></div></div>
    <div class="abs" style="left:${W.x - 6}px;top:${W.y - 6}px;width:${W.w + 12}px;height:${W.h + 12}px;border:6px solid #1a1d22;border-radius:12px;box-sizing:border-box"></div>
    <div class="abs" style="left:${W.x + 40}px;top:${W.y - 30}px;width:${W.w - 80}px;height:22px;border-radius:8px;background:linear-gradient(180deg,#3a3f47,#1c1f24);box-shadow:0 4px 8px rgba(0,0,0,.4)"></div>
    <div id="lamp" class="abs" style="left:${W.x + 56}px;top:${W.y - 12}px;width:${W.w - 112}px;height:6px;border-radius:3px;background:#ffb347;box-shadow:0 0 10px #ff9a2e,0 0 24px #ff7a1a"></div>`;
  // the kitchen display: "Таны ээлж!", the seconds and a draining bar; then the Mongolian
  h += `<div class="cLed" style="left:${W.x - 22}px;top:664px;width:${W.w + 44}px;height:92px"></div>
    <div id="ask" class="abs" style="left:0;top:0;width:1080px;height:800px;opacity:0"><div id="askT" class="abs glowA" style="left:${W.x}px;top:676px;font:800 40px Manrope;white-space:nowrap">${T.turn}</div>
      <div id="sec" class="abs glowA" style="left:${W.x + W.w - 150}px;top:672px;width:150px;text-align:right;font:700 44px '${mono}'">0:02</div>
      <div id="bar" class="abs" style="left:${W.x}px;top:734px;width:${W.w}px;height:10px"></div></div>`;
  S.forEach((s, k) => {
    h += `<div id="mn${k}" class="abs glowA mnD" data-fit="${W.w}" style="left:${W.x}px;width:${W.w}px;top:686px;text-align:center">${s.mn.replace(s.mv, `<span style="color:#fff3d6">${s.mv}</span>`)}</div>`;
  });
  S.forEach((s, k) => { h += ticket(s, k); });
  h += `</div>`;
  // the end: the roller door, the rail on it, the bill
  h += `<div id="door" class="abs" style="left:0;top:0;width:1080px;height:1920px;display:none;background:${slats(44)}">
      <div class="abs" style="left:0;top:0;width:1080px;height:1920px;background:radial-gradient(ellipse at 50% 38%,rgba(255,255,255,.16),rgba(0,0,0,.18) 85%)"></div>
      <div class="abs" style="left:0;bottom:0;width:1080px;height:58px;background:linear-gradient(180deg,#eef1f4,#9aa3ae 45%,#5d6670);box-shadow:0 -2px 0 rgba(0,0,0,.25)"></div>
      <div class="abs" style="left:460px;bottom:14px;width:160px;height:22px;border-radius:11px;background:linear-gradient(180deg,#3a3f47,#1c1f24)"></div>
      <div class="cRail" style="top:216px"></div></div>`;
  const RW = 700, RH = 1296;
  h += `<div id="bill" class="abs" style="left:150px;top:230px;width:${RW}px;height:${RH}px;overflow:hidden;display:none">
    <div class="cTicket" style="left:0;top:0;width:${RW}px;height:${RH}px;transform:none;${C.zig(RW, RH)}"><div style="padding:34px 48px 0">
      <div style="font:700 30px '${mono}';text-align:center;letter-spacing:.1em">HML KITCHEN</div>
      <div style="font:700 50px '${mono}';text-align:center;margin-top:2px">12 COOKING VERBS</div>
      <div style="font:700 28px Manrope;text-align:center;margin-top:2px;color:${NAVY}">${T.endmn}</div>
      <div style="border-top:3px dashed #555;margin:16px 0 10px"></div>`;
  S.forEach((s, k) => {
    h += `<div style="display:flex;align-items:baseline;font:500 34px '${mono}';height:62px"><span style="width:62px;color:#777">${nn(k)}</span>
      <span style="width:270px;font-weight:700;color:${k % 2 ? '#1b1b1b' : ORANGE}">${s.v}</span><span style="font:700 30px Manrope;color:${NAVY}">${s.md}</span></div>`;
  });
  h += `<div style="border-top:3px dashed #555;margin:8px 0 12px"></div>
      <div style="display:flex;justify-content:space-between;font:700 36px '${mono}'"><span>TOTAL</span><span>12 VERBS</span></div>
      <div style="height:50px;margin:16px 60px 0;background:repeating-linear-gradient(90deg,#111 0 3px,transparent 3px 6px,#111 6px 7px,transparent 7px 11px,#111 11px 15px,transparent 15px 17px)"></div>
      <div style="font:700 36px '${mono}';text-align:center;margin-top:12px">${T.ig}</div></div></div>
    <div id="roll" class="abs" style="left:-6px;width:${RW + 12}px;height:28px;border-radius:14px;background:linear-gradient(180deg,#ffffff,#e9e6dc 45%,#b9b5a8);box-shadow:0 6px 10px rgba(0,0,0,.35)"></div></div>
    <div id="save" class="abs" style="left:230px;top:1384px;width:540px;text-align:center;padding:6px 0 10px;font:800 44px Manrope;color:${ORANGE};border:6px solid ${ORANGE};border-radius:14px;opacity:0;display:none">${T.save}</div>`;
  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
  fit(st);
  // the LED bar: 14 segments
  $('bar').innerHTML = [...Array(14)].map((_, i) => `<div class="abs" style="left:${i * (W.w / 14)}px;top:0;width:${W.w / 14 - 6}px;height:10px;border-radius:2px"></div>`).join('');
  cues();
}

// which sentence is up at t (the switch happens under the closed shutter)
const sentence = (t) => { let k = 0; for (let j = 1; j < 12; j++) if (t >= SW[j]) k = j; return k; };

export async function frame(t) {
  const n = Math.min(NSRC - 1, Math.round(t * FPS)), k = sentence(t), s = S[k];
  if (bg) {
    $('cam').src = `frames/cam_${String(n).padStart(5, '0')}.jpg`; $('clip').src = `stock/stills/${String(k).padStart(2, '0')}_1.6.jpg`;
    await Promise.all([$('cam').decode().catch(() => {}), $('clip').decode().catch(() => {})]);
  }
  // the shutter: the one at the start rises from closed; then one per change; the last closes for the door
  let sh = t < 0.38 ? shut(t, 0) : 0;
  for (let j = 1; j < 12; j++) sh = Math.max(sh, shut(t, SW[j]));
  if (t >= E0 - 0.6) sh = Math.max(sh, eIn(cl((t - (E0 - 0.6)) / 0.24)));
  $('shut').style.transform = `translateY(${(-(1 - sh) * 106).toFixed(2)}%)`;
  // the lamp flares a little with each stamp
  const tv = V[k] - HIT, ds = t - tv;
  $('lamp').style.opacity = $('lampl').style.opacity = (0.8 + 0.2 * Math.exp(-Math.max(0, ds) / 0.3) * (ds >= 0)).toFixed(3);
  // the tickets: each one slides in along the rail as the shutter closes, swings, jolts when stamped, and is pulled up off
  // the rail at the next change (the last one before the door)
  for (let j = 0; j < 12; j++) {
    const el = $('tk' + j), a = j ? SW[j] - 0.06 : -1, out = j < 11 ? SW[j + 1] - 0.3 : E0 - 0.75;
    const po = cl((t - out) / 0.28), on = t >= a && po < 1;
    el.style.display = on ? 'block' : 'none';
    if (!on) continue;
    const p = j ? cl((t - a) / 0.34) : 1;
    let x = 440 * (1 - eOut(p)) + 30 * po, y = -780 * eIn(po), r = 1.2 - 10 * eIn(po);
    const da = t - (a + 0.34);
    if (j && da > 0) r += -7 * Math.exp(-da / 0.35) * Math.sin(2 * Math.PI * da / 0.62);
    if (j === 0) r += 4 * Math.exp(-t / 0.4) * Math.cos(2 * Math.PI * t / 0.62);
    const dj = t - (V[j] - HIT);
    if (dj > 0) { r += 2.6 * Math.exp(-dj / 0.22) * Math.sin(2 * Math.PI * dj / 0.32); y += 5 * Math.exp(-dj / 0.08); }
    el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(3)}deg)`;
    // the stamp: it comes down fast and lands at V - HIT
    const tj = V[j] - HIT, sp = $('sp' + j), pre = cl((t - (tj - 0.08)) / 0.08);
    if (t < tj - 0.08) { sp.style.opacity = 0; $('bl' + j).style.opacity = 1; }
    else {
      const sc = t < tj ? 1.7 - 0.7 * eIn(pre) : 1 + 0.06 * Math.exp(-(t - tj) / 0.05);
      sp.style.opacity = (t < tj ? 0.25 + 0.6 * pre : 0.92).toFixed(3);
      sp.style.transform = `scale(${sc.toFixed(3)}) rotate(${(-4 + (j % 3 - 1) * 1.5).toFixed(1)}deg)`;
      $('bl' + j).style.opacity = t < tj ? 1 : 0;
    }
  }
  // the display
  const askOn = flick(t, (k ? SW[k] + 0.18 : 0.15)) * (t < tv ? 1 : 0);
  $('ask').style.opacity = askOn.toFixed(3);
  if (askOn > 0) {
    const left = Math.max(0, tv - t), frac = t < AM[k] ? 1 : cl(left / (tv - AM[k]));
    $('sec').textContent = `0:0${Math.max(1, Math.ceil(left - 0.05))}`;
    $('askT').style.opacity = (0.82 + 0.18 * Math.cos(2 * Math.PI * Math.max(0, t - AM[k]) / 0.5)).toFixed(3);
    const lit = Math.ceil(frac * 14 - 1e-6);
    [...$('bar').children].forEach((b, i) => {
      b.style.background = i < lit ? (frac < 0.3 ? '#ff7a3a' : '#ffc35a') : 'rgba(255,195,90,.12)';
      b.style.boxShadow = i < lit ? '0 0 6px rgba(255,160,40,.8)' : 'none';
    });
  }
  for (let j = 0; j < 12; j++) {
    const el = $('mn' + j), t0 = V[j] + 0.02;
    const on = j === k && t >= t0 && !(j < 11 && t >= SW[j + 1] - 0.12) && !(j === 11 && t >= E0 - 0.75);
    el.style.display = on ? 'block' : 'none';
    if (on) {                                                    // typed in like a ticker, left to right
      const m = cl((t - t0) / 0.32);
      el.style.webkitMaskImage = m >= 1 ? 'none' : `linear-gradient(90deg,#000 ${(m * 100).toFixed(1)}%,transparent ${(m * 100 + 4).toFixed(1)}%)`;
      el.style.opacity = flick(t, t0).toFixed(3);
    }
  }
  // the end: the door falls and bounces; the bill unrolls; the stamp
  const d0 = E0 - DOOR;
  $('door').style.display = t >= d0 ? 'block' : 'none';
  $('pass').style.display = t >= E0 + 0.1 ? 'none' : 'block';
  if (t >= d0) {
    const p = cl((t - d0) / DOOR);
    let y = -(1 - eIn(p)) * 1930;
    if (t > E0) y -= 22 * Math.exp(-(t - E0) / 0.07) * Math.abs(Math.sin(Math.PI * (t - E0) / 0.09));
    $('door').style.transform = `translateY(${y.toFixed(1)}px)`;
  }
  const bill = $('bill');
  bill.style.display = t >= R0 ? 'block' : 'none';
  if (t >= R0) {
    const RH = 1296, u = eIO(cl((t - R0) / (R1 - R0))), hh = Math.max(1, u * RH);
    bill.style.height = `${hh.toFixed(1)}px`;
    $('roll').style.top = `${(hh - 14).toFixed(1)}px`;
    $('roll').style.opacity = (1 - cl((t - R1) / 0.12)).toFixed(3);
    bill.style.transform = `rotate(${(0.6 * Math.sin(2 * Math.PI * (t - R0) / 1.6) * Math.exp(-Math.max(0, t - R1) / 0.5)).toFixed(3)}deg)`;
    bill.style.transformOrigin = '350px 0';
  }
  const sv = $('save');
  sv.style.display = t >= SAVE - 0.08 ? 'block' : 'none';
  if (t >= SAVE - 0.08) {
    const q2 = cl((t - (SAVE - 0.08)) / 0.08);
    sv.style.opacity = (t < SAVE ? 0.25 + 0.6 * q2 : 0.94).toFixed(3);
    sv.style.transform = `scale(${(t < SAVE ? 1.7 - 0.7 * eIn(q2) : 1 + 0.05 * Math.exp(-(t - SAVE) / 0.05)).toFixed(3)}) rotate(-5deg)`;
  }
}

// the cues for the score (window.EV): the grid in sixteenths, each sentence's downbeat, and every event on the picture
function cues() {
  const ev = [{ t: 0, k: 'start' }];
  for (let b = -5; b <= D[11] + 14; b += 0.25) ev.push({ t: +TB(b).toFixed(4), k: 'g', b });
  D.forEach((d, k) => ev.push({ t: +TB(d).toFixed(4), k: 'seg', i: k, len: LEN[k] || 4, push: PUSH[k], b: d }));
  S.forEach((_, k) => {
    if (k) ev.push({ t: SW[k] - 0.24, k: 'sdown', i: k }, { t: SW[k], k: 'sclose', i: k }, { t: SW[k] + 0.08, k: 'sup', i: k },
      { t: SW[k] - 0.3, k: 'tkout', i: k }, { t: SW[k] - 0.06, k: 'tkin', i: k });
    ev.push({ t: I[k], k: 'i', i: k }, { t: AM[k], k: 'am', i: k }, { t: V[k] - HIT, k: 'stamp', i: k, push: PUSH[k], b: P[k] },
      { t: V[k] + 0.02, k: 'mn', i: k }, { t: END[k], k: 'end', i: k });
  });
  ev.push({ t: E0 - 0.75, k: 'tkout', i: 12 }, { t: E0 - 0.6, k: 'sdown', i: 12 }, { t: E0 - DOOR, k: 'door0' }, { t: E0, k: 'door', b: D[11] + 4 },
    { t: R0, k: 'unroll' }, { t: R1, k: 'unrolled' }, { t: SAVE, k: 'save' }, { t: BUTTON, k: 'button' });
  // the bill's rows as the paper reaches them (for the printer ticks)
  const RH = 1296, rowY = (i) => 34 + 40 + 60 + 36 + 30 + i * 62 + 40;
  for (let i = 0; i < 12; i++) {
    const target = rowY(i) / RH; let lo = 0, hi = 1;
    for (let it = 0; it < 30; it++) { const mid = (lo + hi) / 2; if (eIO(mid) < target) lo = mid; else hi = mid; }
    ev.push({ t: +(R0 + lo * (R1 - R0)).toFixed(4), k: 'row', i });
  }
  SF.forEach((f, i) => ev.push({ t: f / FPS, k: 'sf', i, f }));                // the clip switch frames, for tools/composite.py
  window.EV = ev.sort((x, y) => x.t - y.t);
}
