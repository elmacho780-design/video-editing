// The animated poster, look B "Gold medal": ?view=medal&o=hippo|kgl|silverzone. 15 s at 30 fps, 1080x1920.
// The cues sit on a 120 BPM grid (a beat is 0.5 s) so the score lands on them; window.EV exports them for audio/score.py.
//  0.0-0.5  the medal falls in on its ribbon (already in frame at t=0), lands with a clang and swings; a confetti burst
//  1.0      БҮРТГЭЛ ЭХЭЛЛЭЭ! punches in          1.5 the olympiad line     2.0 the pill (dates)     2.5 the extra line, a glint
//  3.0 on   the stages rise as podium steps, one per beat pair; the final is gold
//  then     the HML plate rises, ЭЛСЭЛТ АВЧ БАЙНА lands, the class times, the two phone numbers, @hml_english, the sign-off
import { OLY, HML } from './data.js';
import { NAVY, ORANGE, AMBER, CREAM, GRAIN, tree } from './parts.js';

export const DUR = 15;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const v = (t, at, d = 0.35) => clamp((t - at) / d);
const outCubic = (p) => 1 - Math.pow(1 - p, 3);
const outBack = (p, s = 1.7) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2);
const inQuad = (p) => p * p;

export function cues(o) {
  const n = o.stages.length, step = n >= 3 ? 1.0 : 1.5;
  const T = { land: 0.5, head: 1.0, sub: 1.5, pill: 2.0, extra: 2.5, glint: 2.5, steps: [] };
  for (let i = 0; i < n; i++) T.steps.push(3.0 + i * step);
  const last = T.steps[n - 1];
  T.hml = Math.max(7.0, Math.ceil((last + 1.0) * 2) / 2);
  T.call = T.hml + 0.5; T.times = T.hml + 1.0; T.ph1 = T.hml + 1.5; T.ph2 = T.hml + 2.0; T.ig = T.hml + 2.5; T.sign = T.hml + 3.0; T.glint2 = T.hml + 3.5;
  return T;
}

let st, O, T;
export async function init(q) {
  O = OLY[q.get('o') || 'hippo']; T = cues(O);
  st = document.getElementById('stage');
  const ev = [{ t: T.land, type: 'land' }, { t: T.head, type: 'head' }, { t: T.sub, type: 'sub' }, { t: T.pill, type: 'pill' }];
  if (O.extra) ev.push({ t: T.extra, type: 'extra' });
  ev.push({ t: T.glint, type: 'glint' });
  T.steps.forEach((t, i) => ev.push({ t, type: i === T.steps.length - 1 ? 'final' : 'step', i }));
  ev.push({ t: T.hml, type: 'hml' }, { t: T.call, type: 'call' }, { t: T.times, type: 'times' }, { t: T.ph1, type: 'ph1' }, { t: T.ph2, type: 'ph2' }, { t: T.ig, type: 'ig' }, { t: T.sign, type: 'sign' }, { t: T.glint2, type: 'glint2' });
  window.EV = ev;
}

function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((x) => Math.round(k >= 0 ? x + (255 - x) * k : x * (1 + k)));
  return '#' + c.map((x) => x.toString(16).padStart(2, '0')).join('');
}
function rnd(seed) { let r = seed; return () => { r = (r * 9301 + 49297) % 233280; return r / 233280; }; }

// Confetti: a burst from the medal when it lands, then a light, steady fall. Positions are pure functions of t.
function confetti(t, C) {
  const cols = [AMBER, '#ffffff', C.main, ORANGE, '#ffd86b'];
  let h = '';
  const R = rnd(5);
  for (let i = 0; i < 70; i++) {
    const a = -Math.PI / 2 + (R() - 0.5) * Math.PI * 1.7, sp = 700 + R() * 900, w = 10 + R() * 12, hh = 5 + R() * 6, cl = cols[Math.floor(R() * cols.length)], spin = (R() - 0.5) * 1400, ph = R() * 6;
    const dt = t - T.land - 0.02;
    if (dt <= 0) continue;
    // velocity with air drag (k), gravity g; closed form
    const k = 2.2, g = 900, vx = Math.cos(a) * sp, vy = Math.sin(a) * sp;
    const e = (1 - Math.exp(-k * dt)) / k;
    const x = 540 + vx * e + Math.sin(dt * 3 + ph) * 18, y = 600 + vy * e + (g / k) * (dt - e);
    if (y > 2000 || x < -50 || x > 1130) continue;
    const op = clamp(1 - (dt - 3.5) / 1.0);
    if (op <= 0) continue;
    h += `<div class="abs" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(0)}px;height:${hh.toFixed(0)}px;background:${cl};opacity:${(0.9 * op).toFixed(2)};border-radius:2px;transform:rotate(${(spin * dt).toFixed(0)}deg) scaleX(${Math.cos(dt * 7 + ph).toFixed(2)})"></div>`;
  }
  // the light steady fall (starts with the burst, loops every 9 s)
  const Q = rnd(17);
  for (let i = 0; i < 26; i++) {
    const x0 = Q() * 1080, sp = 90 + Q() * 80, off = Q() * 9, w = 9 + Q() * 9, hh = 4 + Q() * 5, cl = cols[Math.floor(Q() * cols.length)], ph = Q() * 6;
    if (Math.abs(x0 - 540) < 260) continue;
    const dt = t - T.land; if (dt <= 0) continue;
    const y = ((dt + off) % 9) * (2100 / 9) * (sp / 130) - 120;
    if (y > 1960) continue;
    const fade = clamp(dt / 1.2);
    h += `<div class="abs" style="left:${(x0 + Math.sin(dt * 1.6 + ph) * 30).toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(0)}px;height:${hh.toFixed(0)}px;background:${cl};opacity:${(0.6 * fade).toFixed(2)};border-radius:2px;transform:rotate(${(dt * 160 + ph * 60).toFixed(0)}deg) scaleX(${Math.cos(dt * 4 + ph).toFixed(2)})"></div>`;
  }
  return h;
}

// Sparkles: little four-point stars that pop at (x, y) at time at.
function sparkles(t, at, x, y, n, seed, col = '#fff') {
  const dt = t - at; if (dt < 0 || dt > 1.0) return '';
  const R = rnd(seed); let h = '';
  for (let i = 0; i < n; i++) {
    const a = R() * Math.PI * 2, d = 60 + R() * 120, s = 14 + R() * 18, p = outCubic(clamp(dt / 0.6)), fade = 1 - clamp((dt - 0.35) / 0.65);
    const px = x + Math.cos(a) * d * p, py = y + Math.sin(a) * d * p, sc = Math.sin(clamp(dt / 0.9) * Math.PI);
    h += `<svg class="abs" style="left:${(px - s).toFixed(1)}px;top:${(py - s).toFixed(1)}px;opacity:${fade.toFixed(2)}" width="${2 * s}" height="${2 * s}" viewBox="-1 -1 2 2"><path d="M0 -1 Q0.12 -0.12 1 0 Q0.12 0.12 0 1 Q-0.12 0.12 -1 0 Q-0.12 -0.12 0 -1Z" fill="${col}" transform="scale(${sc.toFixed(2)})"/></svg>`;
  }
  return h;
}

export async function frame(t) {
  const o = O, C = o.c;
  let h = `<div class="layer" style="background:radial-gradient(90% 55% at 50% 30%, ${shade(C.main, 0.15)} 0%, ${C.dark} 55%, ${shade(C.dark, -0.45)} 100%)"></div>`;
  // soft rays, turning slowly; they brighten as the medal lands
  const rayA = 0.035 + 0.035 * clamp((t - 0.3) / 0.6);
  h += `<div class="layer" style="background:repeating-conic-gradient(from ${(t * 3).toFixed(2)}deg at 50% 30%, rgba(255,255,255,${rayA.toFixed(3)}) 0deg 6deg, transparent 6deg 15deg);-webkit-mask-image:radial-gradient(60% 40% at 50% 30%, #000 0%, transparent 100%)"></div>`;
  h += confetti(t, C);

  // ---- the medal on its ribbon: falls in, lands at T.land, swings, then sways gently
  const fall = clamp(t / T.land), dy = -400 * (1 - inQuad(fall));
  const s = t - T.land;
  let ang = 0;
  if (s > 0) ang = 6.5 * Math.exp(-2.6 * s) * Math.sin(s * 7.5) + 0.8 * Math.sin(s * 1.3) * clamp(s / 2);
  const bounce = s > 0 ? -14 * Math.exp(-9 * s) * Math.sin(s * 22) : 0;
  const stripes = C.ribbon.map((c, i, a) => `${c} ${(i / a.length * 100).toFixed(1)}% ${((i + 1) / a.length * 100).toFixed(1)}%`).join(',');
  const strap = (x, rot) => `<div class="abs" style="left:${x}px;top:-520px;width:150px;height:960px;transform-origin:50% 100%;transform:rotate(${rot}deg);background:linear-gradient(90deg, ${stripes});box-shadow:inset 0 0 0 4px rgba(0,0,0,.12)"></div>`;
  const cx = 540, cy = 590, R = 250, ir = R - 66, wide = o.lw > o.lh * 1.2, lw = wide ? 280 : 330, lh = wide ? lw * o.lh / o.lw : lw;
  let m = strap(400, 22) + strap(530, -22);
  m += `<div class="abs" style="left:${cx - R - 8}px;top:${cy - R + 14}px;width:${2 * R + 16}px;height:${2 * R + 16}px;border-radius:50%;background:rgba(0,0,0,.35);filter:blur(14px)"></div>`;
  m += `<div class="abs" style="left:${cx - 46}px;top:${cy - R - 54}px;width:92px;height:80px;border-radius:18px;background:linear-gradient(180deg,#f9e08a,#c8902a);box-shadow:inset 0 -6px 0 rgba(0,0,0,.18)"></div>`;
  m += `<div class="abs" style="left:${cx - R}px;top:${cy - R}px;width:${2 * R}px;height:${2 * R}px;border-radius:50%;background:radial-gradient(circle at 35% 30%, #fff3b8 0%, #f6cc52 28%, #d99a1e 62%, #a8680e 100%)"></div>`;
  m += `<div class="abs" style="left:${cx - R + 14}px;top:${cy - R + 14}px;width:${2 * R - 28}px;height:${2 * R - 28}px;border-radius:50%;background:repeating-conic-gradient(rgba(120,70,0,.28) 0deg 2deg, transparent 2deg 6deg);-webkit-mask-image:radial-gradient(circle, transparent 84%, #000 85%)"></div>`;
  m += `<div class="abs" style="left:${cx - R + 40}px;top:${cy - R + 40}px;width:${2 * R - 80}px;height:${2 * R - 80}px;border-radius:50%;background:radial-gradient(circle at 60% 70%, #e9b23c, #c78a1c);box-shadow:inset 0 8px 14px rgba(255,255,255,.45), inset 0 -10px 16px rgba(90,50,0,.35)"></div>`;
  m += `<div class="abs" style="left:${cx - ir}px;top:${cy - ir}px;width:${2 * ir}px;height:${2 * ir}px;border-radius:50%;background:#fff;overflow:hidden;box-shadow:inset 0 6px 14px rgba(0,0,0,.18)">
    <img src="${o.logo}" style="position:absolute;left:${ir - lw / 2}px;top:${ir - lh / 2}px;width:${lw}px;height:${lh}px"></div>`;
  // the glint: a bright band sweeping across the medal at T.glint and T.glint2, a faint one otherwise
  const g1 = clamp((t - T.glint) / 0.7), g2 = clamp((t - T.glint2) / 0.7);
  const gp = g1 > 0 && g1 < 1 ? g1 : g2 > 0 && g2 < 1 ? g2 : -1;
  if (gp >= 0) m += `<div class="abs" style="left:${cx - R}px;top:${cy - R}px;width:${2 * R}px;height:${2 * R}px;border-radius:50%;overflow:hidden;mix-blend-mode:screen"><div style="position:absolute;left:${(-2 * R + gp * 4 * R).toFixed(0)}px;top:-100px;width:${R}px;height:${2 * R + 200}px;transform:rotate(25deg);background:linear-gradient(90deg, transparent, rgba(255,255,255,.65), transparent)"></div></div>`;
  m += `<div class="abs" style="left:${cx - R}px;top:${cy - R}px;width:${2 * R}px;height:${2 * R}px;border-radius:50%;background:linear-gradient(120deg, transparent 30%, rgba(255,255,255,.22) 42%, transparent 52%);mix-blend-mode:screen"></div>`;
  h += `<div class="layer" style="transform-origin:540px -120px;transform:translateY(${(dy + bounce).toFixed(1)}px) rotate(${ang.toFixed(2)}deg)">${m}</div>`;
  h += sparkles(t, T.land, 540, 360, 9, 3, '#fff8d0');
  h += sparkles(t, T.glint + 0.35, 700, 450, 5, 8, '#fff');

  // ---- headline and lines
  const hp = v(t, T.head, 0.4);
  if (hp > 0) {
    const sc = 1.6 - 0.6 * outBack(hp, 2.2);
    h += `<div class="abs" style="left:0;top:872px;width:1080px;text-align:center;font:900 86px/1 Montserrat;color:${AMBER};opacity:${clamp(hp * 4).toFixed(2)};transform:scale(${sc.toFixed(3)});text-shadow:0 6px 0 ${shade(C.dark, -0.4)}, 0 14px 30px rgba(0,0,0,.4)">БҮРТГЭЛ ЭХЭЛЛЭЭ!</div>`;
  }
  const sp = v(t, T.sub, 0.4);
  if (sp > 0) h += `<div class="abs" style="left:0;top:${976 + 24 * (1 - outCubic(sp))}px;width:1080px;text-align:center;font:800 32px Manrope;color:#fff;opacity:${sp.toFixed(2)}">${o.short} ${o.year} · ${o.kind}</div>`;
  const pp = v(t, T.pill, 0.35);
  if (pp > 0) h += `<div class="abs" style="left:0;top:1024px;width:1080px;text-align:center"><span style="display:inline-block;font:800 28px Manrope;color:${C.dark};background:#fff;padding:8px 22px;border-radius:40px;transform:scale(${(0.6 + 0.4 * outBack(pp, 2.5)).toFixed(3)});opacity:${clamp(pp * 3).toFixed(2)}">${o.reg.pill}${o.key === 'hippo' ? ' · ' + o.tag : ''}</span></div>`;
  const ep = o.extra ? v(t, T.extra, 0.4) : 0;
  if (ep > 0) h += `<div class="abs" style="left:0;top:${1078 + 16 * (1 - outCubic(ep))}px;width:1080px;text-align:center;font:800 27px Manrope;color:${AMBER};opacity:${ep.toFixed(2)}">★ ${o.extra}</div>`;

  // ---- podium steps, rising from the baseline one by one
  const n = o.stages.length, gap = 14, sw = (880 - gap * (n - 1)) / n, base = 1352;
  o.stages.forEach((st0, i) => {
    const at = T.steps[i], p = v(t, at, 0.45); if (p <= 0) return;
    const hh = 148 + i * (n > 3 ? 30 : n > 2 ? 40 : 60), x = 60 + i * (sw + gap), last = i === n - 1;
    const k = outBack(p, 1.6), cur = hh * k, txt = clamp((t - at - 0.18) / 0.25);
    h += `<div class="abs" style="left:${x}px;top:${(base - cur).toFixed(1)}px;width:${sw}px;height:${cur.toFixed(1)}px;border-radius:14px 14px 4px 4px;overflow:hidden;background:${last ? `linear-gradient(180deg, ${AMBER}, #e08a12)` : `linear-gradient(180deg, ${C.main}, ${shade(C.main, -0.3)})`};box-shadow:inset 0 6px 0 rgba(255,255,255,.25), 0 10px 20px rgba(0,0,0,.25)">
      <div style="position:absolute;left:14px;right:10px;top:12px;opacity:${txt.toFixed(2)};font:800 ${sw < 210 ? 23 : 26}px/1.1 Manrope;color:${last ? NAVY : '#fff'}">${st0.name}</div>
      <div style="position:absolute;left:14px;right:10px;bottom:12px;opacity:${txt.toFixed(2)};font:700 ${sw < 210 ? 21 : 24}px/1.15 Manrope;color:${last ? NAVY : 'rgba(255,255,255,.88)'}"><b style="font:900 ${sw < 210 ? 24 : 28}px Montserrat;color:${last ? NAVY : '#fff'}">${st0.when}</b><br>${st0.where}</div></div>`;
    if (last) h += sparkles(t, at + 0.2, x + sw / 2, base - hh, 8, 21, '#fff6c8');
  });

  // ---- HML plate
  const hp2 = v(t, T.hml - 0.35, 0.45);
  if (hp2 > 0) {
    const yo = 70 * (1 - outCubic(hp2)), op = clamp(hp2 * 2.5);
    h += `<div class="abs" style="left:60px;top:${1372 + yo}px;width:880px;height:164px;border-radius:22px;background:${CREAM};background-image:${GRAIN};box-shadow:0 14px 30px rgba(0,0,0,.35);opacity:${op.toFixed(2)}"></div>`;
    const tp = v(t, T.hml - 0.1, 0.5), tsc = 0.4 + 0.6 * outBack(tp, 2);
    h += tree(78, 1392 + yo, 130, `opacity:${clamp(tp * 3).toFixed(2)};transform:scale(${tsc.toFixed(3)});transform-origin:50% 90%`);
    h += `<div class="abs" style="left:226px;top:${1388 + yo}px;font:900 36px/1.05 Montserrat;color:${NAVY};opacity:${op.toFixed(2)}">${HML.name} · бэлтгэл анги</div>`;
    const cp = v(t, T.call, 0.3);
    if (cp > 0) h += `<div class="abs" style="left:226px;top:${1432 + yo}px;font:900 44px/1 Montserrat;color:${ORANGE};transform-origin:0 50%;transform:scale(${(1.35 - 0.35 * outBack(cp, 2.5)).toFixed(3)});opacity:${clamp(cp * 4).toFixed(2)}">${HML.call}</div>`;
    const ti = v(t, T.times, 0.4);
    if (ti > 0) h += `<div class="abs" style="left:226px;top:${1488 + yo}px;font:700 23px Manrope;color:#4b4a5a;opacity:${ti.toFixed(2)};clip-path:inset(0 ${(100 - 100 * outCubic(ti)).toFixed(1)}% 0 0)">${HML.times.map(([a, b]) => `${a} <b style="color:${NAVY}">${b}</b>`).join(' · ')}</div>`;
  }
  // ---- phones, Instagram, sign-off
  const pop = (at) => { const p = v(t, at, 0.35); return { p, s: (0.5 + 0.5 * outBack(p, 2.4)).toFixed(3), o: clamp(p * 3).toFixed(2) }; };
  const a1 = pop(T.ph1), a2 = pop(T.ph2), a3 = pop(T.ig);
  h += `<div class="abs" style="left:60px;top:1560px;width:880px;display:flex;justify-content:space-between;align-items:center;font:900 46px Montserrat;color:#fff">
    <span style="display:inline-block;opacity:${a1.o};transform:scale(${a1.s})">☎ ${HML.phones[0]}</span><span style="display:inline-block;color:${AMBER};opacity:${a2.o};transform:scale(${a2.s})">${HML.phones[1]}</span><span style="display:inline-block;font:800 28px Manrope;color:#fff;opacity:${(a3.o * 0.85).toFixed(2)};transform:scale(${a3.s})">${HML.ig}</span></div>`;
  const sg = v(t, T.sign, 0.6);
  if (sg > 0) h += tree(486, 1690 + 20 * (1 - outCubic(sg)), 108, `opacity:${(0.9 * sg).toFixed(2)}`) + `<div class="abs" style="left:0;top:1780px;width:1080px;text-align:center;font:800 22px Manrope;letter-spacing:6px;color:#fff;opacity:${(0.55 * sg).toFixed(2)}">HIGHER MIND LEARNING</div>`;

  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
