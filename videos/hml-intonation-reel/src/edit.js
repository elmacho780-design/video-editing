// The edit, Look A "Pitch line" (picked by Batu): the graphics layer only, transparent, laid over the untouched take by
// tools/composite.sh. ?bg=1 puts the take's frame behind it for checks (frames/all/f_<frame>.jpg, extracted on demand).
//
// One navy card above her head, up from the first frame. For each of the five sayings:
//  · the words light up as she says them, and an amber pitch line is drawn along under her voice, a dot on each word;
//  · on the stress the line jumps up over that word, which grows, turns amber and capitalises (a ring bursts off its dot);
//  · the Mongolian meaning comes in under a thin rule; it stays until the next saying is under way (each is up 2.2 s or more);
//  · while the meaning slot is empty, three amber dots wait for the next one.
// Then, as she starts her Mongolian line, the card turns into a recap of all five, her line runs as a one-line caption on
// her chest (its key word lights as she says it), and the hook pill flips to the HML tree and @hml_english.
import { WORDS, SAYS, HOOK, OUTRO } from './content.js';
import { NAVY, ORANGE, AMBER, CREAM, clamp, outCubic, outBack, tw } from './looks.js';
export const DUR = 23.0;
const CX = 500, FPS = 30;

// timings from the take: saying starts and word onsets from the loudness envelope and Whisper (edit/words.json),
// stress onsets from the pitch rise (YOU to 333 Hz, SHOULD to 400 Hz, TOLD and EARLIER on the loudest syllable, ME to 254 Hz)
export const T = {
  say: [
    { a: 0.00, hit: 0.15, on: [0.15, 1.05, 1.25, 1.55, 1.80, 2.05] },
    { a: 3.75, hit: 4.25, on: [3.80, 4.25, 4.75, 5.55, 5.80, 6.05] },
    { a: 6.95, hit: 7.70, on: [7.00, 7.12, 7.30, 7.70, 8.25, 9.00] },
    { a: 10.25, hit: 11.75, on: [10.30, 10.40, 10.55, 11.25, 11.75, 12.50] },
    { a: 13.75, hit: 15.70, on: [13.80, 13.95, 14.10, 14.70, 15.00, 15.70] },
  ],
  recap: 18.45,                                       // in the pause before "өргөлтөө"
  cap: [{ a: 17.15, b: 20.08, key: 18.6 }, { a: 20.1, b: 23.2, key: 20.95 }],   // her line: 17.2-20.05 and 20.1-22.65
  sign: 21.8,                                         // the hook pill flips to @hml_english
};
const S = T.say;
const mIn = (k) => S[k].hit + 0.1, mOut = (k) => (k < 4 ? S[k + 1].a + 0.35 : T.recap);
const ramp = (t, a, d) => clamp((t - a) / d);

// ---------------------------------------------------------------- word layout with a weight per word (0 plain, 1 stressed)
function layout(w, { size = 56, big = 78, gap = 20, maxW = 820, cx = CX } = {}) {
  const items = WORDS.map((word, i) => {
    const s = size + (big - size) * w[i], up = w[i] > 0.5, txt = up ? word.toUpperCase() : word;
    return { w: txt, size: s, wt: w[i], up, width: tw(txt, `${up ? 900 : 800} ${s}px Montserrat`) };
  });
  const total = items.reduce((a, b) => a + b.width, 0) + gap * (items.length - 1), sc = Math.min(1, maxW / total);
  let x = cx - total * sc / 2;
  for (const it of items) { it.size *= sc; it.width *= sc; it.x = x; it.cx = x + it.width / 2; x += it.width + gap * sc; }
  return items;
}
function path(items, kk, h) {
  const base = 430, peak = 345, pts = [[items[0].x - 10, base + 6]];
  items.forEach((it, i) => pts.push([it.cx, i === kk ? base - (base - peak) * h : base - 6 * Math.sin(i * 1.7)]));
  pts.push([items[items.length - 1].x + items[items.length - 1].width + 10, base + 8]);
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return { d, pts };
}
// how far along the line is drawn at time t: it reaches word i's dot at its onset (by length along the line)
function drawn(pts, on, t) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const times = [on[0] - 0.12, ...on, on[on.length - 1] + 0.35];
  if (t <= times[0]) return 0;
  for (let i = 1; i < times.length; i++) if (t < times[i]) {
    const u = (t - times[i - 1]) / (times[i] - times[i - 1]);
    return (L[i - 1] + (L[i] - L[i - 1]) * u) / L[L.length - 1];
  }
  return 1;
}
const strokes = (d, off, o) => `<path d="${d}" fill="none" stroke="${AMBER}" stroke-opacity="${(0.35 * o).toFixed(3)}" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="${off.toFixed(4)}"/>
  <path d="${d}" fill="none" stroke="${AMBER}" stroke-opacity="${o.toFixed(3)}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="${off.toFixed(4)}"/>`;

// ---------------------------------------------------------------- the saying card
function sayingCard(t) {
  let k = 0; while (k < 4 && t >= S[k + 1].a) k++;
  const sk = SAYS[k].k, out = 1 - outCubic(ramp(t, T.recap, 0.25));          // all of it leaves for the recap
  if (out <= 0) return '';
  // weights: this saying's stress pops on its onset; the previous one deflates as this saying starts
  const w = WORDS.map(() => 0);
  if (t >= S[k].hit) w[sk] = clamp(outBack(ramp(t, S[k].hit, 0.45), 2.2), 0, 1.15);
  if (k > 0) w[SAYS[k - 1].k] = Math.max(w[SAYS[k - 1].k], 1 - outCubic(ramp(t, S[k].a, 0.3)));
  const items = layout(w), hk = w[sk];
  let h = '';
  // the pitch line: this saying's, drawn as she speaks; the previous one fades as this one starts
  let svg = '';
  if (k > 0 && t < S[k].a + 0.25) {
    const pk = SAYS[k - 1].k, { d } = path(items, pk, w[pk]);
    svg += strokes(d, 0, 1 - ramp(t, S[k].a, 0.22));
  }
  const { d, pts } = path(items, sk, hk), f = drawn(pts, S[k].on, t);
  if (f > 0) svg += strokes(d, 1 - f, 1);
  S[k].on.forEach((o, i) => {
    if (t < o) return;
    const [x, y] = pts[i + 1], st = i === sk && t >= S[k].hit, e = outBack(ramp(t, o, 0.22), 2.5);
    svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${((st ? 11 + 6 * clamp(hk) : 7) * e).toFixed(2)}" fill="${st ? AMBER : '#fff'}" stroke="${NAVY}" stroke-width="3"/>`;
    if (st) { const b = ramp(t, S[k].hit, 0.5); if (b < 1) svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(14 + 40 * outCubic(b)).toFixed(1)}" fill="none" stroke="${AMBER}" stroke-width="${(5 * (1 - b)).toFixed(2)}" opacity="${(1 - b).toFixed(3)}"/>`; }
  });
  h += `<svg class="abs" style="left:0;top:0;overflow:visible" width="1080" height="800">${svg}</svg>`;
  // the words: dim until she says them; the stressed one amber
  items.forEach((it, i) => {
    const lit = k > 0 ? 0.5 + 0.5 * ramp(t, S[k].on[i] - 0.05, 0.12) : 1;   // the first saying is fully lit from frame 0 (the hook)
    const col = it.wt > 0.02 ? mix('#ffffff', AMBER, clamp(it.wt)) : '#ffffff';
    h += `<div class="abs" style="left:${it.x.toFixed(1)}px;top:${(520 - it.size).toFixed(1)}px;font:${it.up ? 900 : 800} ${it.size.toFixed(1)}px/1.2 Montserrat;color:${col};white-space:nowrap;opacity:${Math.max(lit, clamp(it.wt)).toFixed(3)};${it.wt > 0.3 ? `text-shadow:0 0 ${(24 * clamp(it.wt)).toFixed(0)}px ${AMBER}66` : ''}">${it.w}</div>`;
  });
  // the counter
  const c = ramp(t, S[k].a, 0.28);
  h += `<div class="abs" style="left:860px;top:318px;width:60px;height:36px;overflow:hidden;font:900 28px/36px Montserrat;color:${AMBER};text-align:right">
    ${k > 0 && c < 1 ? `<div style="position:absolute;right:0;top:${(-36 * outCubic(c)).toFixed(1)}px">${k}/5</div>` : ''}
    <div style="position:absolute;right:0;top:${(k > 0 ? 36 * (1 - outCubic(c)) : 0).toFixed(1)}px">${k + 1}/5</div></div>`;
  // the meaning: in after the stress, out once the next saying is under way
  let mk = -1, m = 0;
  for (let j = 0; j <= k; j++) {
    const e = outCubic(ramp(t, mIn(j), 0.35)) * (1 - outCubic(ramp(t, mOut(j), 0.25)));
    if (e > 0.001) { mk = j; m = e; }
  }
  if (mk >= 0) {
    const leaving = t >= mOut(mk);
    h += `<div class="abs" style="left:${CX - 340 * m}px;top:566px;width:${680 * m}px;height:3px;border-radius:2px;background:${AMBER};opacity:.55"></div>
    <div class="abs" style="left:70px;top:${(588 + (leaving ? -10 * (1 - m) : 16 * (1 - m))).toFixed(1)}px;width:860px;text-align:center;white-space:nowrap;font:800 ${fit(SAYS[mk].mn)}px/1.25 Manrope;color:${CREAM};opacity:${clamp(m * 1.6).toFixed(3)}">${SAYS[mk].mn.replace(/<b>/g, `<b style="color:${AMBER};font-weight:800">`)}</div>`;
  } else {
    // waiting for the next meaning: three dots
    const since = t - mOut(Math.max(0, k - 1)) - 0.25, e = clamp(since / 0.2) * (1 - ramp(t, mIn(k) - 0.15, 0.15));
    if (e > 0) for (let i = 0; i < 3; i++) {
      const b = Math.max(0, Math.sin((t * 2.2 - i * 0.18) * Math.PI * 2));
      h += `<div class="abs" style="left:${CX - 40 + i * 32}px;top:${(612 - 10 * b).toFixed(1)}px;width:14px;height:14px;border-radius:7px;background:${AMBER};opacity:${(e * (0.45 + 0.55 * b)).toFixed(3)}"></div>`;
    }
  }
  return `<div class="layer" style="opacity:${out.toFixed(3)}">${h}</div>`;
}
// the meaning on one line: 42 px, smaller if it would not fit in 840 px
const fit = (mn) => Math.min(42, Math.floor(42 * 840 / tw(mn.replace(/<\/?b>/g, ''), '800 42px Manrope')));
function mix(a, b, u) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * u)).join(',')})`;
}

// ---------------------------------------------------------------- the recap: all five, each with the key word of its meaning
const KEYS = ['ЧИ', 'ЁСТОЙ', 'ХЭЛЭХ', 'НАДАД', 'ЭРТ'];
function recap(t) {
  if (t < T.recap) return '';
  let h = '';
  SAYS.forEach((sy, i) => {
    const a0 = T.recap + 0.12 + i * 0.12, a = outCubic(ramp(t, a0, 0.35)), y = 326 + i * 88;
    if (a <= 0) return;
    const w = WORDS.map((_, j) => (j === sy.k ? 1 : 0));
    layout(w, { size: 36, big: 44, gap: 13, maxW: 600, cx: 390 }).forEach((it) => {
      h += `<div class="abs" style="left:${it.x.toFixed(1)}px;top:${y + 44 - it.size}px;font:${it.up ? 900 : 800} ${it.size.toFixed(1)}px/1.2 Montserrat;color:${it.up ? AMBER : 'rgba(255,255,255,.9)'};white-space:nowrap;opacity:${a.toFixed(3)};transform:translateX(${(-30 * (1 - a)).toFixed(1)}px)">${it.w}</div>`;
    });
    const pp = outBack(ramp(t, a0 + 0.12, 0.35), 2.2);
    if (pp > 0) h += `<div class="abs" style="left:742px;top:${y + 2}px;width:170px;text-align:center;font:900 30px Montserrat;background:${ORANGE};color:#fff;border-radius:30px;padding:6px 0 8px;transform:scale(${(0.5 + 0.5 * pp).toFixed(3)});opacity:${clamp(pp * 2).toFixed(3)}">${KEYS[i]}</div>`;
  });
  return h;
}

// ---------------------------------------------------------------- her line, as a caption on her chest
function caption(t) {
  let h = '';
  T.cap.forEach((c, i) => {
    const e = ramp(t, c.a, 0.18) * (1 - ramp(t, c.b, 0.12));
    if (e <= 0) return;
    const kk = ramp(t, c.key, 0.15), pop = -7 * Math.sin(Math.PI * clamp((t - c.key) / 0.3));   // a small hop, no scale (keeps the spaces)
    const txt = OUTRO[i].replace(/<b>(.*?)<\/b>/, (_, w) => `<b style="display:inline-block;color:${mix('#ffffff', AMBER, kk)};transform:translateY(${pop.toFixed(2)}px)">${w}</b>`);
    h += `<div class="abs" style="left:${CX}px;top:1432px;transform:translateX(-50%) translateY(${(12 * (1 - outCubic(e))).toFixed(1)}px);white-space:nowrap;padding:14px 26px 16px;font:800 36px/1.2 Manrope;background:rgba(14,28,64,.88);color:#fff;border-radius:22px;border:2px solid ${AMBER}55;opacity:${clamp(e * 1.5).toFixed(3)}">${txt}</div>`;
  });
  return h;
}

// ---------------------------------------------------------------- the hook pill, which flips to @hml_english at the end
function pill(t) {
  const f = ramp(t, T.sign, 0.36), a = f < 0.5 ? 1 - outCubic(f * 2) : outBack((f - 0.5) * 2, 2), back = f >= 0.5;
  const inner = back
    ? `<img src="assets/hml-tree-clean.png" style="height:40px;margin:-8px 12px -10px -6px;vertical-align:middle">@hml_english`
    : HOOK.toUpperCase();
  return `<div class="abs" style="left:${CX}px;top:232px;transform:translateX(-50%) scaleY(${a.toFixed(3)});white-space:nowrap;background:${back ? NAVY : ORANGE};color:#fff;font:900 34px Montserrat;letter-spacing:${back ? 0 : 2}px;padding:10px 26px 12px;border-radius:40px;box-shadow:0 8px 20px rgba(0,0,0,.3);${back ? `border:3px solid ${ORANGE}` : ''}">${inner}</div>`;
}

// ---------------------------------------------------------------- the frame
let st, BG;
export async function init(q) {
  st = document.getElementById('stage'); BG = q.get('bg') === '1';
  if (!BG) for (const el of [document.documentElement, document.body, st]) el.style.setProperty('background', 'transparent', 'important');
  const ev = [];
  S.forEach((s, k) => { ev.push({ t: s.a, type: 'say', i: k }, { t: s.hit, type: 'stress', i: k }, { t: mIn(k), type: 'meaning', i: k });
    s.on.forEach((o, j) => ev.push({ t: o, type: 'word', i: k, j })); });
  ev.push({ t: T.recap, type: 'recap' });
  SAYS.forEach((_, i) => ev.push({ t: T.recap + 0.12 + i * 0.12, type: 'row', i }));
  T.cap.forEach((c, i) => ev.push({ t: c.a, type: 'cap', i }, { t: c.key, type: 'key', i }));
  ev.push({ t: T.sign, type: 'sign' });
  window.EV = ev.sort((a, b) => a.t - b.t);
}
export async function frame(t) {
  const card = 440 + 30 * outCubic(ramp(t, T.recap, 0.35));
  let h = BG ? `<img src="frames/all/f_${Math.min(689, Math.round(t * FPS))}.jpg" class="abs" style="left:0;top:0;width:1080px;height:1920px">` : '';
  h += `<div class="abs" style="left:60px;top:300px;width:880px;height:${card.toFixed(1)}px;border-radius:34px;background:rgba(14,28,64,.86);box-shadow:0 20px 50px rgba(0,0,0,.35)"></div>`;
  h += sayingCard(t) + recap(t) + caption(t) + pill(t);
  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
