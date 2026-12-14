// Three looks for the intonation Reel. Every look shows, above her head (y 220-800, x 60-940, clear of the Reels UI and her face):
// the hook ("1 өгүүлбэр · 5 утга"), the sentence with the stressed word picked out, and what that stress means, in Mongolian.
// At the end, while she says her Mongolian line, a recap of all five and her line as a caption on her chest (not her face).
//  a · Pitch line: a navy card; an amber pitch line drawn over the sentence peaks above the stressed word, which grows and turns amber.
//  b · Paper-cut: the Daily English series look; words on paper tiles, the stressed tile jumps up in amber, the meaning on a torn orange strip.
//  c · Equaliser: a dark glass panel; a level bar over every word, the stressed word's bar shoots to the top.
// Each look is a function of (k, s) = which saying (0-4, or 'end') and its state s: { p: card in 0..1, hit: stress 0..1, mean: meaning 0..1, t }.
import { WORDS, SAYS, HOOK, OUTRO } from './content.js';

export const NAVY = '#14295a', ORANGE = '#ff6a2b', AMBER = '#ffb02e', CREAM = '#f6eedc', INK = '#0d1c40';
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const outCubic = (p) => 1 - Math.pow(1 - clamp(p), 3);
export const outBack = (p, s = 1.8) => { p = clamp(p); return 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); };
let ctx;
export function tw(text, font) { ctx = ctx || document.createElement('canvas').getContext('2d'); ctx.font = font; return ctx.measureText(text).width; }
const shownWord = (w, i, k) => (i === k ? w.toUpperCase() : w);
const CX = 500;   // the centre of the text column (x 60-940)

// lay the sentence out on one line: returns [{ w, x, cx, width, size, stressed }], scaled to fit maxW
function lineLayout(k, { size = 56, big = 78, gap = 20, maxW = 820, weight = 800, bigWeight = 900, font = 'Montserrat', hit = 1 } = {}) {
  const bigNow = size + (big - size) * hit;
  const items = WORDS.map((w, i) => {
    const st = i === k, s = st ? bigNow : size, txt = shownWord(w, i, st ? k : -1);
    return { w: txt, size: s, stressed: st, width: tw(txt, `${st ? bigWeight : weight} ${s}px ${font}`) };
  });
  let total = items.reduce((a, b) => a + b.width, 0) + gap * (items.length - 1), sc = Math.min(1, maxW / total);
  let x = CX - total * sc / 2;
  for (const it of items) { it.size *= sc; it.width *= sc; it.x = x; it.cx = x + it.width / 2; x += it.width + gap * sc; }
  return items;
}
const meanHTML = (k, color, keyColor, extra = '') => SAYS[k].mn.replace(/<b>/g, `<b style="color:${keyColor};${extra}">`);

// ---------------------------------------------------------------- the closing caption (her own line), on her chest, not her face
function outroCaption(look, e, chunk = 1) {
  if (e <= 0) return '';
  const st = {
    a: `background:rgba(14,28,64,.88);color:#fff;border-radius:22px;border:2px solid ${AMBER}55`,
    b: `background:${CREAM};color:${NAVY};border-radius:14px;box-shadow:0 6px 0 rgba(8,16,40,.18),0 16px 18px rgba(8,16,40,.35)`,
    c: `background:rgba(8,14,34,.86);color:#fff;border-radius:18px;box-shadow:0 0 0 2px rgba(110,200,255,.35)`,
  }[look];
  const key = { a: AMBER, b: ORANGE, c: AMBER }[look];
  return `<div class="abs" style="left:${CX}px;top:1432px;transform:translateX(-50%) translateY(${(14 * (1 - outCubic(e))).toFixed(1)}px);white-space:nowrap;padding:14px 26px 16px;font:800 36px/1.2 Manrope;${st};opacity:${clamp(e * 3)}">
    ${OUTRO[chunk].replace('<b>', `<b style="color:${key}">`)}</div>`;
}

// ================================================================ A · Pitch line
function pitchPath(items, k, hit, draw) {
  // points above each word: a gentle line, the peak over the stressed word
  const base = 430, peak = 345;
  const pts = [[items[0].x - 10, base + 6]];
  items.forEach((it, i) => pts.push([it.cx, i === k ? base - (base - peak) * hit : base - 6 * Math.sin(i * 1.7)]));
  pts.push([items[items.length - 1].x + items[items.length - 1].width + 10, base + 8]);
  // Catmull-Rom to cubic Bézier
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return { d, pts };
}
function lookA(k, s) {
  let h = '';
  // the hook pill (always on)
  h += `<div class="abs" style="left:${CX}px;top:232px;transform:translateX(-50%);white-space:nowrap;background:${ORANGE};color:#fff;font:900 34px Montserrat;letter-spacing:2px;padding:10px 26px 12px;border-radius:40px;box-shadow:0 8px 20px rgba(0,0,0,.3)">${HOOK.toUpperCase()}</div>`;
  if (k === 'end') return h + recap('a', s) + outroCaption('a', s.cap);
  const p = outCubic(s.p);
  h += `<div class="abs" style="left:60px;top:300px;width:880px;height:440px;border-radius:34px;background:rgba(14,28,64,.86);box-shadow:0 20px 50px rgba(0,0,0,.35);opacity:${clamp(s.p * 3)};transform:translateY(${(30 * (1 - p)).toFixed(1)}px)">
    <div style="position:absolute;right:26px;top:22px;font:900 28px Montserrat;color:${AMBER}">${k + 1}/5</div></div>`;
  const hit = outBack(s.hit, 2.2), items = lineLayout(SAYS[k].k, { hit: clamp(hit, 0, 1.15) });
  const { d, pts } = pitchPath(items, SAYS[k].k, clamp(hit, 0, 1.15));
  h += `<svg class="abs" style="left:0;top:0;overflow:visible;opacity:${clamp(s.p * 3)}" width="1080" height="800">
    <path d="${d}" fill="none" stroke="${AMBER}" stroke-opacity=".35" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - outCubic(s.draw)).toFixed(3)}"/>
    <path d="${d}" fill="none" stroke="${AMBER}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - outCubic(s.draw)).toFixed(3)}"/>
    ${pts.slice(1, -1).map(([x, y], i) => (i / (pts.length - 3) <= s.draw + 0.02 ? `<circle cx="${x}" cy="${y}" r="${i === SAYS[k].k ? 11 + 6 * clamp(hit, 0, 1) : 7}" fill="${i === SAYS[k].k ? AMBER : '#fff'}" stroke="${NAVY}" stroke-width="3"/>` : '')).join('')}</svg>`;
  items.forEach((it) => {
    h += `<div class="abs" style="left:${it.x.toFixed(1)}px;top:${(520 - it.size).toFixed(1)}px;font:${it.stressed ? 900 : 800} ${it.size.toFixed(1)}px/1.2 Montserrat;color:${it.stressed ? AMBER : 'rgba(255,255,255,.92)'};white-space:nowrap;opacity:${clamp(s.p * 3)};${it.stressed ? `text-shadow:0 0 24px ${AMBER}66` : ''}">${it.w}</div>`;
  });
  // the meaning
  const m = outCubic(s.mean);
  if (s.mean > 0) h += `<div class="abs" style="left:${CX - 340 * m}px;top:566px;width:${680 * m}px;height:3px;border-radius:2px;background:${AMBER};opacity:.55"></div>
    <div class="abs" style="left:90px;top:${588 + 16 * (1 - m)}px;width:820px;text-align:center;font:800 42px/1.25 Manrope;color:${CREAM};opacity:${clamp(s.mean * 2.5)}">${meanHTML(k, CREAM, AMBER, 'font-weight:800')}</div>`;
  return h;
}

// the recap at the end: all five, each with its stressed word and the key word of its meaning
const KEYS = ['ЧИ', 'ЁСТОЙ', 'ХЭЛЭХ', 'НАДАД', 'ЭРТ'];
function recap(look, s) {
  const e = (i) => outCubic(clamp((s.p * 5 - i) / 1.2));
  const sty = {
    a: { card: `background:rgba(14,28,64,.86);border-radius:34px;box-shadow:0 20px 50px rgba(0,0,0,.35)`, txt: 'rgba(255,255,255,.9)', st: AMBER, pill: `background:${ORANGE};color:#fff` },
    b: { card: '', txt: NAVY, st: INK, pill: `background:${ORANGE};color:#fff` },
    c: { card: `background:rgba(8,14,34,.86);border-radius:26px;box-shadow:0 0 0 2px rgba(110,200,255,.3), 0 20px 50px rgba(0,0,0,.4)`, txt: 'rgba(255,255,255,.9)', st: AMBER, pill: `background:${AMBER};color:${INK}` },
  }[look];
  let h = look === 'b' ? paperSheet(300, 470) : `<div class="abs" style="left:60px;top:300px;width:880px;height:470px;${sty.card};opacity:${clamp(s.p * 3)}"></div>`;
  SAYS.forEach((sy, i) => {
    const y = 326 + i * 88, items = lineLayout(sy.k, { size: 36, big: 44, gap: look === 'b' ? 30 : 13, maxW: 600 }), dx = -110, a = e(i);
    items.forEach((it) => {
      const tile = look === 'b' && it.stressed ? `background:${AMBER};border-radius:8px;padding:0 8px;margin-left:-8px;box-shadow:0 4px 0 rgba(8,16,40,.18);` : '';
      h += `<div class="abs" style="left:${(it.x + dx).toFixed(1)}px;top:${y + 44 - it.size}px;font:${it.stressed ? 900 : 800} ${it.size.toFixed(1)}px/1.2 Montserrat;color:${it.stressed ? sty.st : sty.txt};white-space:nowrap;${tile}opacity:${a};transform:translateX(${(-30 * (1 - a)).toFixed(1)}px)">${it.w}</div>`;
    });
    h += `<div class="abs" style="left:742px;top:${y + 2}px;width:170px;text-align:center;font:900 30px Montserrat;${sty.pill};border-radius:30px;padding:6px 0 8px;opacity:${a};transform:scale(${(0.6 + 0.4 * outBack(a)).toFixed(3)})">${KEYS[i]}</div>`;
  });
  return h;
}

// ================================================================ B · Paper-cut (the Daily English series look)
const TEX_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
const TEX = `url(data:image/svg+xml;base64,${btoa(TEX_SVG)})`;
const DEPTH = 'filter:drop-shadow(0 6px 0 rgba(8,16,40,.18)) drop-shadow(0 16px 18px rgba(8,16,40,.35))';
function paperSheet(y, hgt, color = CREAM, seed = 3) {
  return `<svg class="abs" style="left:0;top:0;overflow:visible;${DEPTH}" width="1080" height="1920"><defs><filter id="ed${seed}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter></defs>
    <rect x="52" y="${y}" width="896" height="${hgt}" rx="10" fill="${color}" filter="url(#ed${seed})"/></svg>
    <div class="abs" style="left:52px;top:${y}px;width:896px;height:${hgt}px;background-image:${TEX};mix-blend-mode:multiply;opacity:.9"></div>`;
}
function lookB(k, s) {
  let h = `<div class="abs" style="left:${CX}px;top:226px;transform:translateX(-50%) rotate(-2deg);white-space:nowrap;background-color:${ORANGE};background-image:${TEX};color:#fff;font:900 36px Montserrat;letter-spacing:3px;padding:12px 30px 14px;clip-path:polygon(0 0,100% 0,97% 50%,100% 100%,0 100%,3% 50%);z-index:2">${HOOK.toUpperCase()}</div>`;
  if (k === 'end') return h + recap('b', s) + outroCaption('b', s.cap);
  h += paperSheet(296, 300);
  const hit = clamp(outBack(s.hit, 2.4), 0, 1.15);
  const items = lineLayout(SAYS[k].k, { size: 44, big: 58, gap: 44, maxW: 800, hit });
  items.forEach((it, i) => {
    const pad = 12 * (it.size / 44), st = it.stressed, lift = st ? -22 * hit : 0, rot = st ? -5 * hit : [1.2, -0.8, 0.6, -1.1, 0.9, -0.5][i];
    h += `<div class="abs" style="left:${(it.x - pad).toFixed(1)}px;top:${(372 + lift - it.size * 0.3).toFixed(1)}px;padding:${(pad * 0.6).toFixed(1)}px ${pad.toFixed(1)}px;border-radius:10px;background-color:${st ? AMBER : '#fffaf0'};background-image:${TEX};font:900 ${it.size.toFixed(1)}px/1.1 Montserrat;color:${INK};white-space:nowrap;transform:rotate(${rot}deg);${DEPTH};opacity:${clamp(s.p * 3)}">${it.w}</div>`;
  });
  h += `<div class="abs" style="left:878px;top:312px;font:900 28px Montserrat;color:${ORANGE}">${k + 1}/5</div>`;
  // the meaning on a torn orange strip
  const m = outCubic(s.mean);
  if (s.mean > 0) h += `<div class="abs" style="left:80px;top:${505 + 14 * (1 - m)}px;width:840px;opacity:${clamp(s.mean * 2.5)};transform:rotate(-1deg)">
    ${paperSheet(0, 128, ORANGE, 9).replace(/left:52px;top:0px;width:896px/, 'left:-28px;top:0px;width:896px').replace('x="52"', 'x="-28"')}
    <div style="position:absolute;left:0;top:0;width:840px;height:128px;display:flex;align-items:center;justify-content:center;text-align:center;font:800 38px/1.2 Manrope;color:#fff"><span>${meanHTML(k, '#fff', INK, 'font-weight:900')}</span></div></div>`;
  return h;
}

// ================================================================ C · Equaliser
function lookC(k, s) {
  let h = `<div class="abs" style="left:${CX}px;top:232px;transform:translateX(-50%);white-space:nowrap;font:900 34px Montserrat;letter-spacing:2px;color:${AMBER};background:rgba(8,14,34,.86);padding:10px 26px 12px;border-radius:14px;box-shadow:0 0 0 2px rgba(110,200,255,.35)">${HOOK.toUpperCase()}</div>`;
  if (k === 'end') return h + recap('c', s) + outroCaption('c', s.cap);
  h += `<div class="abs" style="left:60px;top:300px;width:880px;height:440px;border-radius:26px;background:rgba(8,14,34,.86);box-shadow:0 0 0 2px rgba(110,200,255,.3), 0 20px 50px rgba(0,0,0,.4);opacity:${clamp(s.p * 3)}">
    <div style="position:absolute;right:24px;top:18px;font:900 26px Montserrat;color:rgba(110,200,255,.9)">${k + 1}/5</div></div>`;
  const hit = clamp(outBack(s.hit, 2), 0, 1.1), sk = SAYS[k].k;
  const items = lineLayout(sk, { size: 40, big: 56, gap: 26, maxW: 800, hit });
  const SEG = 11, segH = 17, segG = 5, baseY = 560;
  items.forEach((it, i) => {
    const st = it.stressed, idle = 2 + Math.round(1.5 + 1.5 * Math.sin(s.t * 9 + i * 2.1));
    const lvl = st ? Math.round(idle + (SEG - idle) * clamp(hit)) : idle, bw = Math.min(it.width, 74);
    let bars = '';
    for (let j = 0; j < SEG; j++) {
      const on = j < lvl, c = j >= 9 ? ORANGE : j >= 6 ? AMBER : st ? AMBER : '#6ec8ff';
      bars += `<div style="position:absolute;left:0;bottom:${j * (segH + segG)}px;width:${bw}px;height:${segH}px;border-radius:4px;background:${on ? c : 'rgba(255,255,255,.07)'};${on && st ? `box-shadow:0 0 14px ${c}` : ''}"></div>`;
    }
    h += `<div class="abs" style="left:${(it.cx - bw / 2).toFixed(1)}px;top:${baseY - SEG * (segH + segG)}px;width:${bw}px;height:${SEG * (segH + segG)}px;opacity:${clamp(s.p * 3)}">${bars}</div>`;
    h += `<div class="abs" style="left:${it.x.toFixed(1)}px;top:${(baseY + 8).toFixed(1)}px;font:${st ? 900 : 800} ${it.size.toFixed(1)}px/1.2 Montserrat;color:${st ? AMBER : 'rgba(255,255,255,.9)'};white-space:nowrap;opacity:${clamp(s.p * 3)};${st ? `text-shadow:0 0 20px ${AMBER}88` : ''}">${it.w}</div>`;
  });
  const m = outCubic(s.mean);
  if (s.mean > 0) h += `<div class="abs" style="left:90px;top:${648 + 14 * (1 - m)}px;width:820px;text-align:center;font:800 38px/1.25 Manrope;color:#fff;opacity:${clamp(s.mean * 2.5)}">${meanHTML(k, '#fff', AMBER, '')}</div>`;
  return h;
}

export const LOOKS = {
  a: { name: 'A · Pitch line', fn: lookA },
  b: { name: 'B · Paper-cut (the Daily English series look)', fn: lookB },
  c: { name: 'C · Equaliser', fn: lookC },
};
