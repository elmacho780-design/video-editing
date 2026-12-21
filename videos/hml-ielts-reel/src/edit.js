// The "Beginner vs IELTS" Reel, look A "Glow-up": the graphics layer of the edit (?view=edit). The page is transparent;
// tools/overlay.mjs renders it losslessly with alpha and tools/composite.sh lays it over the take (flipped back: it was filmed
// mirrored) in one encode. ?bg=1 shows frames/cam_<n>.jpg (flipped frames of the take) behind it, for check stills only.
//
// She says seven pairs, a beginner word then its IELTS word. For each pair: the beginner word pops up in pencil on a scrap of
// notebook paper; as she starts the IELTS word an orange marker strikes it out, an arrow draws, and the IELTS word lands in gold
// foil on a navy card (a light sweeps across the gold, an IELTS seal stamps on, two sparkles), its Mongolian meaning under it.
// Before her next word the pair files itself into the list on the left, which builds up beside her (x 44-520; her face is at
// x 600-920). Then the quiz: her question builds word by word, "angry" and "annoying" pop up with "???" cards, and they file into
// the list too. On "Комментоо үлдээгээрэй" a navy-gold card with the HML tree rises; after the take it grows into the end card.
// Times are her word onsets from the voice envelope (edit/onsets.txt), which Whisper put about 0.5 s early (tools/onsets.py).
// Safe zones: key text stays out of the top 220 px, the bottom 380 px and the right 140 px.
// All Mongolian here is Claude's wording or Claude's reading of the take, for Batu to check.
import { NAVY, ORANGE, AMBER, CREAM, PAIRS, QUIZ, LOOKS } from './looks.js';
import { fit } from './frames.js';

const A = LOOKS.a;
export const FPS = 30, TAKE = 639 / FPS, END = 2.6, DUR = TAKE + END;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, p) => a + (b - a) * p;
const eOut = (p) => 1 - (1 - p) ** 3, eIO = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const eBack = (p) => 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2;
const GOLD = 'linear-gradient(180deg,#fff3cf 0%,#ffd98a 30%,#f5a93a 58%,#d9862a 72%,#ffe2a0 100%)';
const SHINE = 'linear-gradient(100deg, rgba(255,255,255,0) 42%, rgba(255,255,255,.95) 50%, rgba(255,255,255,0) 58%)';

// ---------------------------------------------------------------- timing (source seconds = output seconds: the take is uncut)
// [beginner word, IELTS word, end of the IELTS word]
export const P = [[0.0, 0.68, 1.45], [1.97, 2.99, 3.67], [4.36, 5.53, 6.38], [6.87, 8.15, 8.79], [9.33, 10.28, 10.91], [11.42, 12.13, 12.87], [13.75, 14.69, 15.33]];
const FLY = P.map((p, i) => (i < 6 ? P[i + 1][0] - 0.4 : 15.55));    // each pair files into the list before her next word
const FD = 0.32;                                                     // the flight
// the quiz: her question, word by word ("Angry болон annoying дээр юу гэж хэлэх вэ?"), then the two words with "???" cards
const ASK = [[['Angry', 16.02, 1], ['болон', 16.62], ['annoying', 17.08, 1]], [['дээр', 17.78], ['юу', 18.22], ['гэж', 18.36], ['хэлэх', 18.52], ['вэ?', 18.86]]];
const QW = [16.02, 17.08], QFLY = 19.18;
const CTA = 19.80, CW = [['Комментоо', 19.86], ['үлдээгээрэй!', 20.26]], IG = 20.55;
const EXP = [21.02, 21.40];                                         // the card grows into the end card (the take ends at 21.30)
const E0 = EXP[1];

// ---------------------------------------------------------------- parts
const STK = (w = 6) => `<svg style="position:absolute;left:-6%;width:112%;top:46%;height:24%;overflow:visible;transform:rotate(-3deg)" viewBox="0 0 100 20" preserveAspectRatio="none" fill="none">
  <path class="stk" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" d="M1 13C22 8 40 14 60 9S88 6 99 8" stroke="${ORANGE}" stroke-width="${w}" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
const scrap = (word, size, struck, style, id = '') => `<div class="scrap" ${id ? `id="${id}"` : ''} style="${style}"><div style="font-size:${size}px"><span class="w">${word}${struck ? STK(Math.max(4, size / 9)) : ''}</span></div></div>`;
const ARROW = (x, y, w, h, rot, id) => `<svg id="${id}" class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);overflow:visible" width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
  <path pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" d="M6 8C40 2 78 18 86 78" vector-effect="non-scaling-stroke"/><path pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" d="M66 64L86 84L97 58" vector-effect="non-scaling-stroke"/></svg>`;
const SPARK = (x, y, s, c, id) => `<svg id="${id}" class="abs" style="left:${x}px;top:${y}px" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z" fill="${c}"/></svg>`;
const bubble = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="vertical-align:-0.16em"><path d="M14 14h72a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8H44L24 92V74H14a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z" fill="${c}"/><circle cx="32" cy="45" r="7" fill="${NAVY}"/><circle cx="50" cy="45" r="7" fill="${NAVY}"/><circle cx="68" cy="45" r="7" fill="${NAVY}"/></svg>`;
const phone = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="vertical-align:-0.12em"><path d="M30 8c4 0 7 2 8 6l6 16c1 4 0 7-3 9l-8 6c5 11 13 19 24 24l6-8c2-3 5-4 9-3l16 6c4 1 6 4 6 8v12c0 6-5 10-11 10C43 94 6 57 6 19 6 13 10 8 16 8z" fill="${c}"/></svg>`;
const qmarks = (n, size) => `<div class="q" style="font:400 ${size}px 'DM Serif Display';letter-spacing:6px;white-space:nowrap">${'<span class="gt" style="display:inline-block;font-size:inherit">?</span>'.repeat(n)}</div>`;

// ---------------------------------------------------------------- the page
let st, el = {}, bgOn = false;
const $ = (id) => document.getElementById(id);
export async function init(q) {
  bgOn = !!q.get('bg');
  document.head.insertAdjacentHTML('beforeend', `<style>${A.css}
  html, body { background: transparent !important; }
  .gt { background:${SHINE}, ${GOLD}; background-size:300% 100%, 100% 100%; background-repeat:no-repeat; background-position:110% 0, 0 0; -webkit-background-clip:text; background-clip:text; }
  .layer { position:absolute; left:0; top:0; width:1080px; height:1920px; }
  .ask b { color:${AMBER}; }
  .ask span { display:inline-block; }
  #card { position:absolute; overflow:hidden; }
  #card .gt { filter:none; }
  </style>`);
  st = document.getElementById('stage');
  let h = bgOn ? `<img id="bg" style="position:absolute;left:0;top:0;width:1080px;height:1920px">` : '';
  // the list (below everything else)
  h += `<div class="layer" id="list">`;
  PAIRS.forEach((p, k) => { h += `<div id="r${k}" style="opacity:0">${A.row(k, k)}</div>`; });
  QUIZ.forEach((w, j) => { h += `<div id="r${7 + j}" style="opacity:0">${A.qrow(w, 7 + j)}</div>`; });
  h += `</div><div class="layer" id="title">${A.title()}</div>`;
  // the heroes: one per pair
  PAIRS.forEach(([b, w, m], i) => {
    h += `<div class="layer" id="h${i}" style="display:none">
      ${scrap(b, 76, true, 'left:80px;top:356px', `hs${i}`)}
      ${ARROW(390, 360, 120, 96, -8, `ha${i}`)}
      <div class="gold" id="hc${i}" style="left:70px;top:476px;width:860px;height:206px;display:flex;flex-direction:column;align-items:center;justify-content:center">
        <div class="gt" data-fit="780">${w[0].toUpperCase() + w.slice(1)}</div><div class="gl" id="hg${i}" style="margin-top:4px">${m}</div></div>
      <div class="seal" id="hl${i}" style="left:806px;top:452px">IELTS</div>
      ${SPARK(60, 640, 54, '#ffe3a1', `hx${i}`)}${SPARK(890, 610, 34, '#ffd27a', `hy${i}`)}</div>`;
  });
  // the quiz
  h += `<div class="layer" id="qz" style="display:none">
    <div class="abs ask" id="ask" style="left:490px;top:346px;width:max-content;transform:translateX(-50%);text-align:center;font:800 44px Manrope;line-height:1.22;color:${CREAM};white-space:nowrap;text-shadow:0 3px 12px rgba(0,0,0,.8)">
      ${ASK.map((line) => line.map(([s, , k], j) => `<span>${k ? `<b>${s}</b>` : s}</span>`).join(' ')).join('<br>')}</div>`;
  QUIZ.forEach((w, i) => {
    const y = 482 + i * 112;
    h += scrap(w, 62, false, `left:${i ? 70 : 120}px;top:${y}px`, `qs${i}`)
      + ARROW(i ? 370 : 360, y + 14, 120, 50, -24, `qa${i}`)
      + `<div class="gold" id="qc${i}" style="left:520px;top:${y + 4}px;width:300px;height:88px;display:flex;align-items:center;justify-content:center">${qmarks(3, 78)}</div>`;
  });
  h += `</div>`;
  // the comment card, which grows into the end card
  h += `<div class="gold" id="card" style="display:none">
      <div class="layer" id="ctaIn" style="width:860px;height:250px">
        <img src="assets/hml-tree.png" class="abs" style="left:40px;top:40px;width:170px">
        <div class="abs" id="cw0" style="left:236px;top:44px;font:900 50px Montserrat;color:${CREAM};white-space:nowrap"><span id="bub" style="display:inline-block">${bubble(AMBER, 54)}</span> Комментоо</div>
        <div class="abs" id="cw1" style="left:236px;top:108px;font:900 50px Montserrat;color:${CREAM};white-space:nowrap">үлдээгээрэй!</div>
        <div class="abs gt" id="cig" style="left:236px;top:168px;font-size:56px">@hml_english</div></div>
      <div class="layer" id="endIn" style="opacity:0;left:12px;top:12px">
        <div class="abs" id="eframe" style="left:40px;top:40px;width:1000px;height:1840px;box-sizing:border-box;border:4px solid #e8ab45;border-radius:26px;box-shadow:inset 0 0 0 10px ${NAVY}, inset 0 0 0 12px rgba(255,214,140,.5)"></div>
        <img id="etree" src="assets/hml-tree.png" class="abs" style="left:278px;top:400px;width:484px">
        <div class="abs" id="ename" style="left:520px;top:818px;transform:translateX(-50%);font:900 78px Montserrat;color:${CREAM};letter-spacing:4px;white-space:nowrap">HML ACADEMY</div>
        <div class="abs gt" id="eig" style="left:520px;top:928px;transform:translateX(-50%);font-size:92px">@hml_english</div>
        <div class="abs" id="eph" style="left:520px;top:1096px;transform:translateX(-50%);font:800 54px Manrope;color:${CREAM};white-space:nowrap;text-align:center;line-height:1.35">
          ${phone(AMBER, 46)} 9930 4451<br>${phone(AMBER, 46)} 8888 3351</div>
        ${SPARK(190, 360, 60, '#ffe3a1', 'es1')}${SPARK(800, 720, 40, '#ffd27a', 'es2')}${SPARK(230, 1180, 44, '#ffd27a', 'es3')}</div></div>`;
  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].filter((i) => i.id !== 'bg').map((i) => i.decode().catch(() => {})));
  for (const x of st.querySelectorAll('[id]')) el[x.id] = x;
  fit(st);
  // where things fly: centres of the hero parts and of their rows in the list
  const ctr = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; };
  el.rows = [...Array(9)].map((_, k) => ({ s: ctr(el['r' + k].querySelector('.scrap')), c: ctr(el['r' + k].querySelector('.gold')) }));
  el.heroes = PAIRS.map((_, i) => { el['h' + i].style.display = 'block'; const r = { s: ctr(el['hs' + i]), c: ctr(el['hc' + i]) }; el['h' + i].style.display = 'none'; return r; });
  el.qz.style.display = 'block'; el.quiz = [0, 1].map((i) => ({ s: ctr(el['qs' + i]), c: ctr(el['qc' + i]) })); el.qz.style.display = 'none';
  el.askSpans = [...el.ask.querySelectorAll('span')];
  window.EV = cues();
}

// ---------------------------------------------------------------- helpers per frame
// a stroke drawn on (p 0..1); hidden before it starts, or its round cap would show as a dot
const draw = (svgOrPath, p) => { for (const x of (svgOrPath.tagName === 'path' ? [svgOrPath] : svgOrPath.querySelectorAll('path'))) { x.setAttribute('stroke-dashoffset', (100 * (1 - p)).toFixed(2)); x.style.visibility = p > 0.001 ? 'visible' : 'hidden'; } };
const shine = (e, p) => { e.style.backgroundPosition = `${lerp(110, -10, clamp(p))}% 0, 0 0`; };
// a part that flies from its hero centre a to its list centre b, scaling to the list's size
function flight(e, a, b, rot, sc, q, fade = [0.55, 1]) {
  const k = eIO(q);
  e.style.transform = `translate(${lerp(0, b[0] - a[0], k)}px,${lerp(0, b[1] - a[1], k)}px) rotate(${rot}deg) scale(${sc * lerp(1, b[3] / a[3], k)})`;
  e.style.opacity = 1 - clamp((q - fade[0]) / (fade[1] - fade[0]));
}
function pop(e, p, rot, from = 0.5) { e.style.transform = `rotate(${rot}deg) scale(${lerp(from, 1, eBack(p))})`; e.style.opacity = clamp(p * 4); }
const sparkle = (e, t, t0, ph = 0) => {
  const p = clamp((t - t0) / 0.3);
  e.style.transform = `rotate(${(t - t0) * 60 + ph}deg) scale(${p <= 0 ? 0 : eBack(p) * (1 + 0.12 * Math.sin((t - t0) * 7 + ph))})`;
};

export async function frame(t) {
  if (bgOn) { el.bg.src = `frames/cam_${Math.min(638, Math.round(t * FPS))}.jpg`; await el.bg.decode().catch(() => {}); }
  // ---- the pairs
  PAIRS.forEach((_, i) => {
    const [b, u] = P[i], f = FLY[i], g = el['h' + i];
    const on = t >= b - 0.06 - (i ? 0 : 1) && t < f + FD;
    g.style.display = on ? 'block' : 'none';
    if (!on) return;
    const H = el.heroes[i], R = el.rows[i], q = clamp((t - f) / FD);
    // the beginner word: pops up (already up on the first frame), struck out as she starts the IELTS word
    const sp = i ? clamp((t - (b - 0.05)) / 0.22) : 1;
    const s = el['hs' + i];
    if (q > 0) flight(s, H.s, R.s, lerp(-4, i % 2 ? 2 : -2, eIO(q)), 1, q);
    else pop(s, sp, lerp(-14, -4, eOut(sp)), 0.4);
    draw(s.querySelector('.stk'), eOut(clamp((t - (u - 0.16)) / 0.2)));
    // the arrow, the card, the seal, the sparkles, the meaning
    draw(el['ha' + i], eOut(clamp((t - (u - 0.06)) / 0.22)));
    el['ha' + i].style.opacity = 1 - clamp(q / 0.25);
    const c = el['hc' + i], cp = clamp((t - u) / 0.26);
    if (q > 0) flight(c, H.c, R.c, 0, 1, q);
    else { c.style.transform = `perspective(900px) rotateX(${lerp(-70, 0, eOut(cp))}deg) scale(${lerp(0.7, 1, eBack(cp))})`; c.style.opacity = clamp(cp * 3); }
    shine(c.querySelector('.gt'), (t - (u + 0.08)) / 0.6);
    const lp = clamp((t - (u + 0.14)) / 0.16), seal = el['hl' + i];
    seal.style.transform = `rotate(${lerp(-10, 6, eOut(lp))}deg) scale(${lerp(2.2, 1, eOut(lp))})`; seal.style.opacity = clamp(lp * 3) * (1 - clamp(q / 0.25));
    sparkle(el['hx' + i], t, u + 0.18); sparkle(el['hy' + i], t, u + 0.28, 40);
    el['hx' + i].style.opacity = el['hy' + i].style.opacity = 1 - clamp(q / 0.25);
    const gp = clamp((t - (u + 0.18)) / 0.22);
    el['hg' + i].style.opacity = gp; el['hg' + i].style.transform = `translateY(${lerp(14, 0, eOut(gp))}px)`;
  });
  // ---- the list: each row lands as its pair arrives
  for (let k = 0; k < 9; k++) {
    const land = (k < 7 ? FLY[k] : QFLY) + FD * 0.6, p = clamp((t - land) / 0.2), r = el['r' + k];
    r.style.opacity = clamp(p * 3);
    r.style.transform = `scale(${lerp(0.92, 1, eBack(p))})`; r.style.transformOrigin = `${el.rows[k].c[0]}px ${el.rows[k].c[1]}px`;
    shine(r.querySelector('.gt'), (t - land - 0.05) / 0.5);
  }
  // ---- the quiz
  const qon = t >= QW[0] - 0.06 && t < QFLY + FD;
  el.qz.style.display = qon ? 'block' : 'none';
  if (qon) {
    const q = clamp((t - QFLY) / FD);
    let j = 0;
    for (const line of ASK) for (const [, w0] of line) {
      const p = clamp((t - (w0 - 0.03)) / 0.16), sp = el.askSpans[j++];
      sp.style.opacity = clamp(p * 2) * (1 - clamp((t - (QFLY - 0.05)) / 0.2));
      sp.style.transform = `translateY(${lerp(18, 0, eOut(p))}px) scale(${lerp(0.8, 1, eBack(p))})`;
    }
    [0, 1].forEach((i) => {
      const w0 = QW[i], Hq = el.quiz[i], R = el.rows[7 + i];
      const s = el['qs' + i], sp = clamp((t - (w0 - 0.05)) / 0.22);
      if (q > 0) flight(s, Hq.s, R.s, lerp(i ? 2 : -3, i ? 2 : -2, eIO(q)), 1, q);
      else pop(s, sp, lerp(-14, i ? 2 : -3, eOut(sp)), 0.4);
      draw(el['qa' + i], eOut(clamp((t - (w0 + 0.12)) / 0.22)));
      el['qa' + i].style.opacity = 1 - clamp(q / 0.25);
      const c = el['qc' + i], cp = clamp((t - (w0 + 0.28)) / 0.26);
      if (q > 0) flight(c, Hq.c, R.c, 0, 1, q);
      else { c.style.transform = `perspective(900px) rotateX(${lerp(-70, 0, eOut(cp))}deg) scale(${lerp(0.7, 1, eBack(cp))})`; c.style.opacity = clamp(cp * 3); }
      // the question marks bob, one after another
      [...c.querySelectorAll('.q span')].forEach((m, k) => {
        const ph = (t - w0) * 5.2 - k * 0.9;
        m.style.transform = `translateY(${(-9 * Math.max(0, Math.sin(ph))).toFixed(1)}px)`;
      });
    });
  }
  // ---- the comment card, and the end card it grows into
  const con = t >= CTA - 0.02;
  el.card.style.display = con ? 'block' : 'none';
  if (con) {
    const xp = eIO(clamp((t - EXP[0]) / (EXP[1] - EXP[0])));
    const [x, y, w, hh] = [lerp(70, -12, xp), lerp(392, -12, xp), lerp(860, 1104, xp), lerp(250, 1944, xp)];
    Object.assign(el.card.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${hh}px`, borderRadius: `${lerp(18, 0, xp)}px` });
    const cp = clamp((t - CTA) / 0.3);
    el.card.style.transform = xp > 0 ? 'none' : `translateY(${lerp(40, 0, eOut(cp))}px) scale(${lerp(0.85, 1, eBack(cp))})`;
    el.card.style.opacity = clamp(cp * 3);
    el.ctaIn.style.opacity = 1 - clamp(xp / 0.3);
    el.ctaIn.style.transform = `translate(${lerp(0, 160, xp)}px,${lerp(0, 380, xp)}px)`;
    CW.forEach(([, w0], i) => {
      const p = clamp((t - (w0 - 0.03)) / 0.18);
      el['cw' + i].style.opacity = clamp(p * 3); el['cw' + i].style.transform = `translateY(${lerp(16, 0, eOut(p))}px)`;
    });
    const bp = clamp((t - (CW[0][1] - 0.03)) / 0.25);
    el.bub.style.transform = `scale(${lerp(0.3, 1, eBack(bp))}) rotate(${lerp(-20, 0, eOut(bp))}deg)`;
    const ip = clamp((t - IG) / 0.22);
    el.cig.style.opacity = clamp(ip * 3); el.cig.style.transform = `scale(${lerp(0.8, 1, eBack(ip))})`; el.cig.style.transformOrigin = '0 50%';
    shine(el.cig, (t - IG - 0.1) / 0.6);
    // the end card
    const en = xp > 0.45;
    el.endIn.style.opacity = clamp((xp - 0.45) / 0.4);
    if (en) {
      el.eframe.style.opacity = clamp((t - (E0 - 0.1)) / 0.2);
      const tp = clamp((t - (E0 - 0.14)) / 0.4);
      el.etree.style.opacity = clamp(tp * 3); el.etree.style.transform = `scale(${lerp(0.6, 1, eBack(tp))}) rotate(${lerp(-8, 0, eOut(tp))}deg)`;
      [['ename', E0 + 0.12], ['eig', E0 + 0.26], ['eph', E0 + 0.42]].forEach(([id, w0]) => {
        const p = clamp((t - w0) / 0.24);
        el[id].style.opacity = clamp(p * 3); el[id].style.transform = `translateX(-50%) translateY(${lerp(26, 0, eOut(p))}px)`;
      });
      shine(el.eig, (t - (E0 + 0.36)) / 0.7);
      sparkle(el.es1, t, E0 + 0.3); sparkle(el.es2, t, E0 + 0.5, 30); sparkle(el.es3, t, E0 + 0.7, 60);
    }
  }
  // the title and the list stay until the end card covers them
}

// ---------------------------------------------------------------- cues for the score (window.EV)
function cues() {
  const ev = [];
  P.forEach(([b, u, e], i) => {
    ev.push({ t: b, k: 'beg', i }, { t: u, k: 'up', i, end: e }, { t: FLY[i], k: 'file', i });
  });
  ASK.flat().forEach(([s, t0, key]) => ev.push({ t: t0, k: key ? 'qkey' : 'qword', text: s }));
  QW.forEach((t0, i) => ev.push({ t: t0 + 0.28, k: 'qcard', i }));
  ev.push({ t: QFLY, k: 'qfile' }, { t: CTA, k: 'cta' }, { t: CW[1][1], k: 'cta2' }, { t: IG, k: 'ig' }, { t: EXP[0], k: 'expand' }, { t: E0, k: 'end' },
    { t: E0 + 0.26, k: 'endig' }, { t: E0 + 0.42, k: 'endph' });
  return ev.sort((a, b) => a.t - b.t);
}
