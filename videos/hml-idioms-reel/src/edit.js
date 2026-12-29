// The food idioms Reel, look A "Food stickers": the graphics layer of the edit (?view=edit). The page is transparent;
// tools/overlay.mjs renders it losslessly with alpha and tools/composite.sh lays it over the take (flipped back) in one encode.
// ?bg=1 shows frames/cam_<n>.jpg (flipped frames of the take) behind it, for check stills only.
//
// Over her head, a navy sticker label (one per idiom; it re-sticks with a little pop as she starts each one):
//   the food word stamps on big as she says it ("CHEESE"), its Mongolian under it as she says that ("бяслаг");
//   on the idiom the food word shrinks up into a small line ("cheese = бяслаг") and the idiom stamps on ("BIG CHEESE");
//   then the meaning writes itself in, word by word, as she says each word.
// Beside her face, the food is a die-cut sticker: it slaps on with her food word, and on the idiom it flips over into the idiom
// (the cheese gets a crown, the egg cracks and frowns, ...) with a burst of sparkles. When she finishes, it flies down into its
// slot on the sticker sheet on her chest, which fills up: FOOD IDIOMS 1/8 ... 8/8.
// The quiz (ice, break the ice): the label says "= ???" on "ямар утгатай", the slot gets a "?", and a speech bubble
// "Комментод бичээрэй!" pops on "доорх комментод", an arrow bouncing down to the comments.
// After her last word a navy sticker page slides up over the frame: the end card (all eight stickers, HML, the quiz, phones).
// Times are her words (src/words.js from edit/words.json, tools/align.py). Safe zones: key text stays out of the top 220 px, the
// bottom 380 px and the right 140 px, and off her face. All Mongolian here is Batu's wording or Claude's, for Batu to check.
import { NAVY, ORANGE, AMBER, CREAM, I, T, LOOKS } from './looks.js';
import { food } from './food.js';
import { fit } from './frames.js';
import { IDI, Q } from './words.js';

const A = LOOKS.a;
export const FPS = 30, NSRC = 1619, TAKE = NSRC / FPS;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, p) => a + (b - a) * p;
const eOut = (p) => 1 - (1 - p) ** 3, eIn = (p) => p ** 3, eIO = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const eBack = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2;
const up = (s) => s.toUpperCase();
const GRAIN = (o = .35) => `url('data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .25  0 0 0 ${o} 0"/></filter><rect width="260" height="260" filter="url(#n)"/></svg>`)}')`;

// ---------------------------------------------------------------- timing (source seconds = output seconds: the take is uncut)
const N = I.length;
const PAGE = IDI.map((d, j) => (j ? d.w - 0.14 : 0));            // when each label page re-sticks
const POP = IDI.map((d) => Math.max(0.03, d.w - 0.12));            // the food sticker slaps on
const FLIP = IDI.map((d) => d.id - 0.06);                          // ... and flips over into the idiom
const FLY = IDI.map((d, j) => (j < N - 1 ? IDI[j + 1].w - 0.5 : Infinity));   // ... and flies down into its slot
const FD = 0.45, PD = 0.4, FL = 0.3;
export const E0 = Q.last + 0.1;                                     // the end page slides up after her last word
const EW = 0.5;
export const DUR = E0 + EW + 2.8;

// ---------------------------------------------------------------- where things sit
const BIG = { x: 52, y: 640, s: 360 }, BC = { x: BIG.x + BIG.s / 2, y: BIG.y + BIG.s / 2 };
const REST = [-7, 6, -5, 7, -6, 5, -8, 6];                          // the big sticker's tilt, per idiom
const LROT = [-1.5, 1.2, -1.2, 1.4, -1.5, 1.0, -1.3, 1.5];          // the label's tilt, per page
const SH = { x: 44, y: 1376, w: 668, h: 140, rot: 1.2 }, SLROT = [-8, 6, -4, 9, -7, 5, -10, 4];
const slotLocal = (j) => ({ x: 26 + j * 80 + 36, y: 60 });
function slotPage(j) {                                               // a slot's centre on the page (the sheet is tilted)
  const l = slotLocal(j), a = SH.rot * Math.PI / 180, dx = l.x - SH.w / 2, dy = l.y - SH.h / 2;
  return { x: SH.x + SH.w / 2 + dx * Math.cos(a) - dy * Math.sin(a), y: SH.y + SH.h / 2 + dx * Math.sin(a) + dy * Math.cos(a) };
}
const MINI = 84 / BIG.s;
const star = (s, c) => `<svg width="${s}" height="${s}" viewBox="-50 -50 100 100" style="display:block;overflow:visible"><path d="M0 -50Q9 -9 50 0Q9 9 0 50Q-9 9 -50 0Q-9 -9 0 -50Z" fill="${c}" stroke="#0d1c40" stroke-width="8" stroke-linejoin="round"/></svg>`;
const SPK = [[-200, -150, AMBER, 46], [190, -170, '#fff', 34], [215, 40, AMBER, 40], [-210, 80, '#fff', 30], [-60, -215, ORANGE, 30], [90, 205, AMBER, 34], [-150, 200, ORANGE, 26], [40, -230, '#fff', 26]];
const ENDP = [[70, 250, -10], [300, 236, 8], [560, 250, -6], [800, 280, 10], [60, 1300, 8], [300, 1340, -8], [560, 1320, 6], [800, 1290, -10]];

let st, el = {}, bgOn = false;
const $ = (id) => el[id] || (el[id] = document.getElementById(id));
export async function init(q) {
  bgOn = !!q.get('bg');
  document.head.insertAdjacentHTML('beforeend', `<style>${A.css}
  html, body { background: transparent !important; }
  .layer { position:absolute; left:0; top:0; width:1080px; height:1920px; }
  .pg { position:absolute; inset:0; }
  .mw { display:inline-block; }
  .lbA .idm, .lbA .lit { transform-origin:0 50%; }
  .stk { position:absolute; filter:drop-shadow(0 16px 14px rgba(0,0,0,.45)); transform-origin:50% 50%; visibility:hidden; }
  .stk .fc { position:absolute; inset:0; }
  .sp { position:absolute; left:0; top:0; visibility:hidden; }
  .ec { position:absolute; left:0; right:0; text-align:center; }
  </style>`);
  st = document.getElementById('stage');
  let h = bgOn ? `<img id="bg" style="position:absolute;left:0;top:0;width:1080px;height:1920px">` : '';
  // ---- the sticker sheet on her chest
  h += `<div id="sheet" class="shA" style="left:${SH.x}px;top:${SH.y}px;width:${SH.w}px;height:${SH.h}px;transform:rotate(${SH.rot}deg)">`;
  for (let j = 0; j < N; j++) h += `<div class="slot" style="left:${26 + j * 80}px;top:24px"></div>`;
  h += `<div id="qslot" class="abs" style="left:${26 + 7 * 80}px;top:24px;width:72px;height:72px;display:flex;align-items:center;justify-content:center;font:900 54px Montserrat;color:${ORANGE};visibility:hidden">?</div>`;
  h += `<div class="cap" id="cap">FOOD IDIOMS · 0/8</div></div>`;
  // ---- the label over her head: one page per idiom
  h += `<div id="lbl" class="lbA" style="transform-origin:50% 100%;visibility:hidden">`;
  I.forEach((it, j) => {
    const quiz = it.m === '???';
    h += `<div class="pg" id="pg${j}">
      <div class="tab" id="tab${j}" style="${quiz ? `background:${AMBER};color:${NAVY}` : ''}">${quiz ? 'QUIZ · 8/8' : `FOOD IDIOMS · ${j + 1}/8`}</div>
      <div class="lit" id="lit${j}"><b>${it.w}</b> = ${it.mn}</div>
      <div class="idm" id="lb${j}" data-fit="770" style="color:${AMBER}">${up(it.w)}</div>
      <div class="mn" id="ls${j}" style="font:800 54px Manrope;white-space:nowrap">${it.mn}</div>
      <div class="idm" id="id${j}" data-fit="770">${up(it.id)}</div>`;
    if (quiz) h += `<div class="mn" id="mn${j}" style="top:208px;font:900 76px Montserrat;color:${AMBER}"><span class="mw" id="q0">=</span> <span class="mw" id="q1">?</span><span class="mw" id="q2">?</span><span class="mw" id="q3">?</span></div>`;
    else h += `<div class="mn" id="mn${j}" data-fith="92">${IDI[j].m.map(([w], k) => `<span class="mw" id="w${j}_${k}">${w}</span>`).join(' ')}</div>`;
    h += `</div>`;
  });
  h += `</div>`;
  // ---- the food stickers (the plain food and its idiom), and the sparkles
  I.forEach((it, j) => {
    h += `<div class="stk" id="s${j}" style="left:${BIG.x}px;top:${BIG.y}px;width:${BIG.s}px;height:${BIG.s}px"><div class="fc" id="sf${j}">
      <div class="fc" id="sp${j}">${food(it.pk || it.k, false, BIG.s, { cut: 11, id: 'p' + j })}</div>
      <div class="fc" id="si${j}" style="opacity:0">${food(it.k, true, BIG.s, { cut: 11, id: 'i' + j })}</div></div></div>`;
  });
  SPK.forEach(([, , c, s], k) => { h += `<div class="sp" id="k${k}">${star(s, c)}</div>`; });
  // ---- the quiz bubble and its arrow
  h += `<div id="bub" class="bubA" style="left:54px;top:1066px;width:340px;box-sizing:border-box;transform-origin:20% 100%;visibility:hidden">Комментод<br>бичээрэй!
    <div class="abs" style="left:56px;bottom:-30px;width:0;height:0;border-left:14px solid transparent;border-right:22px solid transparent;border-top:32px solid ${ORANGE}"></div></div>
    <div id="arr" class="abs" style="left:300px;top:1218px;visibility:hidden"><svg width="70" height="110" viewBox="0 0 70 110" style="overflow:visible"><path d="M35 6V84M10 62L35 92L60 62" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 6V84M10 62L35 92L60 62" fill="none" stroke="${ORANGE}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  // ---- the end card: a navy sticker page
  h += `<div id="end" class="layer" style="visibility:hidden"><div id="page" class="abs" style="left:-20px;top:0;width:1120px;height:2000px;background:${NAVY};background-image:${GRAIN(.5)};border-radius:44px 44px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.45)"></div>`;
  ENDP.forEach(([x, y, r], j) => { h += `<div class="abs" id="e${j}" style="left:${x}px;top:${y}px;width:200px;height:200px;filter:drop-shadow(0 10px 8px rgba(0,0,0,.4));visibility:hidden">${food(I[j].k, true, 200, { cut: 10, id: 'e' + j })}</div>`; });
  h += `<div class="abs" id="etree" style="left:390px;top:520px;width:300px;height:300px;visibility:hidden"><div class="abs" style="inset:0;border-radius:50%;background:${CREAM};box-shadow:0 0 0 12px #fff, 0 18px 26px rgba(0,0,0,.45)"></div>
      <img src="assets/hml-tree.png" class="abs" style="left:30px;top:40px;width:240px"></div>
    <div class="ec" id="et0" style="top:860px;font:900 92px Montserrat;color:#fff;letter-spacing:1px">HML ACADEMY</div>
    <div class="ec" id="et1" style="top:990px;font:900 54px Montserrat;color:${AMBER}">Break the ice = ?</div>
    <div class="ec" id="et2" style="top:1066px;left:120px;right:120px;font:800 46px/1.15 Manrope;color:#fff">${T.comment}</div>
    <div class="ec" id="et3" style="top:1190px;font:900 50px Montserrat;color:#fff">${T.phones.join('  ·  ')}</div>
    <div class="ec" id="et4" style="top:1258px;font:800 40px Manrope;color:${CREAM}">${T.ig}</div></div>`;
  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
  await document.fonts.ready;
  fit(st);                                                       // the pages are laid out (hidden, not display:none), so they fit
  for (let j = 0; j < N; j++) $('pg' + j).style.display = 'none';
  window.EV = cues();
}

function show(id, on) { const e = $(id); const v = on ? 'visible' : 'hidden'; if (e.style.visibility !== v) e.style.visibility = v; }
const pop = (t, t0, d = 0.3) => clamp((t - t0) / d);

export async function frame(t) {
  if (bgOn) { const n = Math.min(NSRC - 1, Math.round(t * FPS)); const src = `frames/cam_${String(n).padStart(5, '0')}.jpg`; if (!$('bg').src.endsWith(src)) { $('bg').src = src; await $('bg').decode().catch(() => {}); } }
  const endOn = t >= E0, pe = clamp((t - E0) / EW), covered = pe >= 1;

  // ---- the label
  const pg = Math.max(0, PAGE.findLastIndex((x) => t >= x)), d = IDI[pg];
  show('lbl', !covered);
  for (let j = 0; j < N; j++) { const v = j === pg && !covered ? 'block' : 'none'; if ($('pg' + j).style.display !== v) $('pg' + j).style.display = v; }
  {
    const p0 = pop(t, 0, 0.38), pp = pg ? pop(t, PAGE[pg], 0.3) : 1;
    const s = (0.82 + 0.18 * eBack(p0)) * (0.92 + 0.08 * eBack(pp));
    const r = pg ? lerp(LROT[pg - 1], LROT[pg], eOut(pp)) : LROT[0];
    $('lbl').style.transform = `translateY(${-110 * (1 - eOut(p0))}px) rotate(${r}deg) scale(${s})`;
    $('lbl').style.opacity = clamp(t / 0.1);
    const tp = pop(t, PAGE[pg] + 0.06, 0.3);
    $('tab' + pg).style.transform = `rotate(-4deg) scale(${0.5 + 0.5 * eBack(tp)})`;
    $('tab' + pg).style.opacity = clamp(tp * 3);
    // the food word, big, then its Mongolian; both shrink up into the small line as the idiom lands
    const pw = pop(t, d.w - 0.05, 0.22), pm = pop(t, d.mn - 0.05, 0.25), px = pop(t, d.id - 0.17, 0.15);
    $('lb' + pg).style.transform = `translateY(${-62 * eIn(px)}px) scale(${(1.25 - 0.25 * eOut(pw)) * (1 - 0.55 * eIn(px))})`;
    $('lb' + pg).style.opacity = clamp(pw * 3) * (1 - px);
    $('ls' + pg).style.transform = `translateY(${18 * (1 - eOut(pm)) - 150 * eIn(px)}px) scale(${1 - 0.5 * eIn(px)})`;
    $('ls' + pg).style.opacity = clamp(pm * 2) * (1 - px);
    const pl = pop(t, d.id + 0.02, 0.25);
    $('lit' + pg).style.transform = `translateY(${-14 * (1 - eOut(pl))}px)`;
    $('lit' + pg).style.opacity = pl;
    // the idiom stamps on
    const pi = pop(t, d.id - 0.06, 0.32);
    $('id' + pg).style.transform = `rotate(${-3 * (1 - eOut(pi))}deg) scale(${lerp(1.45, 1, eBack(pi))})`;
    $('id' + pg).style.opacity = clamp(pi * 4);
    // the meaning, word by word as she says it
    if (I[pg].m === '???') {
      for (let k = 0; k < 4; k++) {
        const pq = pop(t, Q.yamar - 0.05 + k * 0.09, 0.28);
        $('q' + k).style.opacity = clamp(pq * 3);
        $('q' + k).style.transform = `translateY(${-26 * (1 - eOut(pq))}px) scale(${0.4 + 0.6 * eBack(pq)}) rotate(${k ? 9 * Math.sin((t - Q.yamar) * 7 + k * 1.7) * clamp((t - Q.yamar) * 2) : 0}deg)`;
      }
    } else d.m.forEach(([, tw], k) => {
      const pm2 = pop(t, tw - 0.06, 0.16);
      const e = $(`w${pg}_${k}`); e.style.opacity = pm2; e.style.transform = `translateY(${12 * (1 - eOut(pm2))}px)`;
    });
  }

  // ---- the stickers
  let landed = 0;
  for (let j = 0; j < N; j++) {
    const on = t >= POP[j] && !covered;
    show('s' + j, on);
    if (!on) continue;
    const p = pop(t, POP[j], PD), f = pop(t, FLIP[j], FL), fl = pop(t, FLY[j], FD);
    if (fl >= 1) landed++;
    // the flip: the plain food turns edge-on, and the idiom turns back out of it
    $('sf' + j).style.transform = `scaleX(${Math.max(0.02, Math.abs(Math.cos(Math.PI * f)))}) scale(${1 + 0.12 * Math.sin(Math.PI * f)})`;
    $('sp' + j).style.opacity = f < 0.5 ? 1 : 0; $('si' + j).style.opacity = f < 0.5 ? 0 : 1;
    let x = BC.x, y = BC.y, s = eBack(p), r = REST[j] - 24 * (1 - eOut(p));
    y += -46 * (1 - eOut(p));
    if (fl < 1 || FLY[j] === Infinity) {                        // a gentle breath while it sits beside her
      const u = t - POP[j]; r += 1.2 * Math.sin(u * 2.3 + j); y += 3 * Math.sin(u * 1.7 + j * 2);
    }
    if (fl > 0) {
      const sp = slotPage(j), q = eIO(fl);
      x = lerp(BC.x, sp.x, q); y = lerp(BC.y, sp.y, q) - 110 * Math.sin(Math.PI * q);
      r = lerp(REST[j], SLROT[j], q); s = lerp(1, MINI, q);
      const b = pop(t, FLY[j] + FD, 0.22); s *= 1 + 0.28 * Math.sin(Math.PI * b);
    }
    $('s' + j).style.transform = `translate(${x - BC.x}px, ${y - BC.y}px) rotate(${r}deg) scale(${s})`;
  }
  // the sparkles of the latest flip
  const lf = FLIP.findLastIndex((x) => t >= x + FL / 2), ps = lf >= 0 ? (t - FLIP[lf] - FL / 2) / 0.6 : 2;
  SPK.forEach(([dx, dy, , sz], k) => {
    const on = ps >= 0 && ps < 1 && !covered && FLY[lf] > t;
    show('k' + k, on); if (!on) return;
    const q = eOut(ps), sc = Math.sin(Math.PI * Math.min(1, ps * 1.2));
    $('k' + k).style.transform = `translate(${BC.x + dx * (0.45 + 0.55 * q) - sz / 2}px, ${BC.y + dy * (0.45 + 0.55 * q) - sz / 2}px) rotate(${ps * 160}deg) scale(${sc})`;
  });
  // the sheet: in from below at the start, a bump as each sticker lands, the count; the quiz "?" in the last slot
  {
    const p = pop(t, 0.3, 0.45), lb = FLY.findLastIndex((x) => t >= x + FD), b = lb >= 0 ? pop(t, FLY[lb] + FD, 0.22) : 1;
    $('sheet').style.transform = `translateY(${70 * (1 - eOut(p))}px) rotate(${SH.rot}deg) scale(${1 + 0.025 * Math.sin(Math.PI * b)})`;
    $('sheet').style.opacity = clamp(p * 2);
    show('sheet', !covered);
    const n = landed + (t >= Q.yamar ? 1 : 0), txt = `FOOD IDIOMS · ${n}/8`;
    if ($('cap').textContent !== txt) $('cap').textContent = txt;
    const pq = pop(t, Q.yamar + 0.3, 0.3);
    show('qslot', pq > 0 && !covered);
    $('qslot').style.transform = `scale(${eBack(pq)}) rotate(${8 * Math.sin((t - Q.yamar) * 6)}deg)`;
  }
  // the quiz bubble and the arrow
  {
    const p = pop(t, Q.doorh - 0.12, 0.35), on = p > 0 && !covered;
    show('bub', on); show('arr', on && t >= Q.komment);
    $('bub').style.transform = `rotate(3deg) scale(${eBack(p)})`;
    const pa = pop(t, Q.komment, 0.3);
    $('arr').style.transform = `translateY(${16 * Math.abs(Math.sin((t - Q.komment) * 5))}px) scale(${eBack(pa)})`;
  }

  // ---- the end card
  show('end', endOn);
  if (endOn) {
    $('page').style.transform = `translateY(${1960 * (1 - eIO(pe))}px) rotate(${4 * (1 - eOut(pe))}deg)`;
    $('page').style.borderRadius = `${44 * (1 - pe)}px ${44 * (1 - pe)}px 0 0`;
    ENDP.forEach(([, , r], j) => {
      const p = pop(t, E0 + 0.32 + j * 0.07, 0.36);
      show('e' + j, p > 0);
      $('e' + j).style.transform = `rotate(${r - 20 * (1 - eOut(p))}deg) scale(${eBack(p)})`;
    });
    const pt = pop(t, E0 + 0.5, 0.4);
    show('etree', pt > 0); $('etree').style.transform = `scale(${eBack(pt)}) rotate(${-10 * (1 - eOut(pt))}deg)`;
    [0.72, 0.9, 1.0, 1.16, 1.26].forEach((dt, k) => {
      const p = pop(t, E0 + dt, 0.3);
      $('et' + k).style.opacity = p; $('et' + k).style.transform = `translateY(${24 * (1 - eOut(p))}px) scale(${k === 1 ? 0.7 + 0.3 * eBack(p) : 1})`;
    });
  }
}

// ---------------------------------------------------------------- cues for the score (window.EV)
function cues() {
  const ev = [{ t: 0, k: 'start' }, { t: 0.3, k: 'sheet' }];
  IDI.forEach((d, j) => {
    ev.push({ t: POP[j] + 0.12, k: 'pop', i: j }, { t: d.w, k: 'word', i: j }, { t: d.mn, k: 'mn', i: j },
      { t: d.id, k: 'idiom', i: j }, { t: FLIP[j] + FL / 2, k: 'flip', i: j });
    if (j) ev.push({ t: PAGE[j], k: 'page', i: j });
    d.m.forEach(([, tw], k) => ev.push({ t: tw, k: 'mw', i: j, n: k }));
    if (FLY[j] < Infinity) ev.push({ t: FLY[j], k: 'fly', i: j }, { t: FLY[j] + FD, k: 'land', i: j });
    ev.push({ t: d.end, k: 'end_i', i: j });
  });
  ev.push({ t: Q.yamar, k: 'qmark' }, { t: Q.doorh, k: 'bub' }, { t: Q.komment, k: 'arrow' }, { t: Q.last, k: 'last' },
    { t: E0, k: 'wipe' }, { t: E0 + EW, k: 'endpage' });
  ENDP.forEach((_, j) => ev.push({ t: E0 + 0.32 + j * 0.07 + 0.12, k: 'endpop', i: j }));
  ev.push({ t: E0 + 0.5 + 0.15, k: 'endtree' }, { t: E0 + 0.72, k: 'endtext' });
  return ev.sort((a, b) => a.t - b.t);
}
