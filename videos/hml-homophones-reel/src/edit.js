// The edit, look A "Neon sign" (?view=edit; ?bg=1 puts the take's frames behind for checks: frames/cam_<n>.jpg, flipped).
// The graphics only, on a transparent page: tools/overlay.mjs renders them losslessly and tools/composite.sh lays them over the take.
//   the sign    smoked navy glass above her head, on from the first frame: HOMOPHONES · ижил дуудлагатай үгс, the pair number.
//               Each word is a glass tube that fills with light from left to right as she says it (2 frames early), then flickers
//               and settles; its twin waits in dark glass underneath and fills when she says it. The letters that differ are amber,
//               underlined, and pulse once after the twin lights. The meanings light a beat after each word; the sound (IPA) after the first.
//   between     the tubes flicker off, the glass is rewired to the next pair, and the next word fills.
//   the picture one neon line beside her head: it draws itself on with the word, and re-bends into the twin's picture.
//   the end     after her last word the room goes dark, the sign switches off, and a neon wall lights up: 8 HOMOPHONES, the eight
//               pairs row by row with their pictures, the HML tree, @hml_english, "Хадгалаад аваарай!".
import { LOOKS, P, T, split } from './looks.js';
import { neon } from './icons.js';
import { fit } from './frames.js';

export const FPS = 30, NSRC = 496;
// her words (the voice envelope's onsets, edit/onsets.txt): the first and second word of each pair
export const TA = [0.13, 2.07, 4.20, 6.44, 8.41, 10.39, 12.46, 14.34];
export const TB = [1.06, 3.12, 5.21, 7.52, 9.31, 11.43, 13.40, 15.46];
export const LAST = 15.86;                                     // the end of "here"
const LEAD = 0.06, FILL = 0.18, FLK = 0.12;
const SW = TA.map((a, k) => (k ? a - 0.2 : -1));                // the sign is rewired to pair k here
export const E0 = 16.45;                                        // the end: the room goes dark
export const DUR = 21.2;
const ROW0 = E0 + 0.72, RG = 0.1, TREE = ROW0 + 8 * RG + 0.12;

const cl = (x) => Math.max(0, Math.min(1, x));
const eIO = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const eOut = (x) => 1 - (1 - x) ** 2;
const hum = (t, k = 0) => 0.965 + 0.035 * Math.sin(2 * Math.PI * (7.3 * t + 0.37 * k)) * Math.sin(2 * Math.PI * (0.9 * t + 0.21 * k));
// a tube lighting at t0: how far the light has filled it (0..1) and its brightness (a flicker as it catches)
const FL = [0.3, 1, 0.5, 1, 0.75];
function ign(t, t0, fill = FILL) {
  if (t < t0) return { m: 0, o: 0 };
  const m = eOut(cl((t - t0) / fill)), f = t - t0 - fill;
  return { m, o: f >= 0 && f < FLK ? FL[Math.floor(f / (FLK / FL.length))] : 1 };
}
// a tube switching off at t1 (a short flicker down to dark)
const OFF = [0.5, 0.95, 0.25, 0.6, 0.1];
const off = (t, t1) => (t < t1 ? 1 : t >= t1 + 0.1 ? 0 : OFF[Math.floor((t - t1) / 0.02)]);
const mask = (m) => (m >= 1 ? 'none' : `linear-gradient(90deg,#000 0%,#000 ${(m * 100).toFixed(2)}%,transparent ${(m * 100 + 7).toFixed(2)}%)`);

let st, q, bg;
const $ = (id) => document.getElementById(id);
const wordHTML = (w, o, lit) => {
  const [p, m, s] = split(w, o);
  if (!lit) return `<span class="t-off">${w}</span>`;
  return `<span class="t-o">${p}</span><span class="uA"><span class="t-a">${m}</span></span><span class="t-o">${s}</span>`;
};
export async function init(qq) {
  q = qq; bg = q.get('bg');
  document.head.insertAdjacentHTML('beforeend', `<style>${LOOKS.a.css}
    .lit{-webkit-mask-repeat:no-repeat}
    body{background:${bg ? '#000' : 'transparent'}} html{background:transparent}</style>`);
  st = $('stage'); st.style.background = 'transparent';
  let h = bg ? '<img id="cam" class="abs" style="left:0;top:0;width:1080px;height:1920px">' : '';
  // the sign
  h += `<div id="sign"><div id="glow" class="nA-glow"></div><div class="nA-panel"></div><div class="nA-sheen"></div>`;
  for (const [x, y] of [[58, 250], [898, 250], [58, 642], [898, 642]]) h += `<div class="nA-bolt" style="left:${x}px;top:${y}px"></div>`;
  h += `<div id="hdr"><div class="abs neo t-w" style="left:96px;top:258px;font-size:40px;letter-spacing:.12em">${T.title}</div>`
    + `<div class="abs mnA t-a" style="left:418px;top:266px;font-size:27px">${T.titleMn}</div>`
    + `<div id="cnt" class="abs neo t-w" style="left:760px;top:258px;width:126px;text-align:right;font-size:40px">1/8</div>`
    + `<div class="tubeA" style="left:96px;top:322px;width:790px;opacity:.55"></div></div>`;
  P.forEach((p, k) => {
    h += `<div id="pg${k}" class="layer">`;
    const row = (r, y, w, o, m) => `<div class="abs neo" data-fit="470" style="left:90px;top:${y}px;font-size:156px">${wordHTML(w, o, false)}</div>`
      + `<div id="w${k}${r}" class="abs neo lit" data-fit="470" style="left:90px;top:${y}px;font-size:156px">${wordHTML(w, o, true)}</div>`
      + `<div class="abs mnA t-off" data-fit="300" style="left:590px;top:${y + 52}px;font-size:40px">${m}</div>`
      + `<div id="m${k}${r}" class="abs mnA t-w lit" data-fit="300" style="left:590px;top:${y + 52}px;font-size:40px">${m}</div>`;
    h += row('a', 334, p.a, p.b, p.ma);
    h += `<div class="tubeA" style="left:96px;top:500px;width:520px;opacity:.35"></div>`
      + `<div class="abs" style="left:632px;top:478px;width:254px;height:46px;border:3px solid rgba(225,232,255,.28);border-radius:24px"></div>`
      + `<div class="abs ipaA t-off" style="left:632px;top:481px;width:260px;text-align:center;font-size:32px">${p.ipa}</div>`
      + `<div id="ip${k}" class="lit"><div class="abs" style="left:632px;top:478px;width:254px;height:46px;border:3px solid #ffe6c0;border-radius:24px;box-shadow:0 0 6px #ffb02e,0 0 16px #ffa21a,inset 0 0 8px rgba(255,176,46,.6)"></div>`
      + `<div class="abs ipaA t-a" style="left:632px;top:481px;width:260px;text-align:center;font-size:32px">${p.ipa}</div></div>`;
    h += row('b', 518, p.b, p.a, p.mb);
    h += `</div>`;
  });
  h += `</div><div id="ico" class="abs" style="left:50px;top:732px;width:280px;height:280px"></div>`;
  // the end: the room goes dark, then the neon wall
  h += `<div id="dark" class="layer" style="background:#050916;opacity:0"></div>`
    + `<div id="wall" class="layer" style="opacity:0"><div class="layer" style="background:linear-gradient(180deg,#0b1532,#081025)"></div>
      <div class="layer" style="background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 2px,transparent 2px 86px),repeating-linear-gradient(90deg,rgba(255,255,255,.025) 0 2px,transparent 2px 172px)"></div>
      <div id="wglow" class="abs" style="left:-200px;top:200px;width:1480px;height:1400px;background:radial-gradient(ellipse at 50% 45%,rgba(255,110,40,.22),rgba(255,110,40,0) 60%);opacity:0"></div></div>`
    + `<div id="end" class="layer">`
    + `<div id="et" class="abs neo t-w lit" style="left:0;width:940px;text-align:center;top:250px;font-size:64px;letter-spacing:.08em">8 ${T.title}</div>`
    + `<div id="es" class="abs mnA t-a lit" style="left:0;width:940px;text-align:center;top:334px;font-size:34px">${T.titleMn}</div>`;
  P.forEach((p, i) => {
    const y = 404 + i * 108;
    h += `<div id="ea${i}" class="abs" style="left:58px;top:${y}px;width:82px;height:82px"></div>`
      + `<div id="er${i}" class="abs neo lit" style="left:150px;width:640px;text-align:center;top:${y + 8}px;font-size:70px">${wordHTML(p.a, p.b, true)}<span class="t-w" style="font-size:52px;padding:0 22px;opacity:.75">=</span>${wordHTML(p.b, p.a, true)}</div>`
      + `<div id="eb${i}" class="abs" style="left:800px;top:${y}px;width:82px;height:82px"></div>`;
  });
  h += `<img id="etree" src="assets/hml-tree.png" class="abs" style="left:380px;top:1282px;width:180px;filter:drop-shadow(0 0 10px rgba(255,170,60,.8)) drop-shadow(0 0 26px rgba(255,120,40,.6));opacity:0">`
    + `<div id="eig" class="abs neo t-w lit" style="left:0;width:940px;text-align:center;top:1428px;font-size:44px">${T.ig}</div>`
    + `<div id="esv" class="abs mnA t-a lit" style="left:0;width:940px;text-align:center;top:1486px;font-size:30px">${T.save}</div></div>`;
  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
  fit(st);
  P.forEach((_, k) => { $('pg' + k).style.display = 'none'; });
  cues();
}

// set a lit layer: fill m, brightness o
function lit(el, { m, o }) {
  el.style.opacity = o.toFixed(3);
  el.style.webkitMaskImage = mask(m);
  el.style.visibility = o > 0.001 && m > 0.001 ? 'visible' : 'hidden';
}
const mul = (a, f) => ({ m: a.m, o: a.o * f });

export async function frame(t) {
  const n = Math.min(NSRC - 1, Math.round(t * FPS));
  if (bg) { $('cam').src = `frames/cam_${String(n).padStart(5, '0')}.jpg`; await $('cam').decode().catch(() => {}); }
  // which pair is on the sign
  let k = 0; for (let j = 1; j < 8; j++) if (t >= SW[j]) k = j;
  const p = P[k], a = TA[k], b = TB[k];
  const next = k < 7 ? SW[k + 1] : E0;                          // the sign switches off for the next pair (or the end) here
  const sOff = off(t, k < 7 ? next - 0.1 : E0), H = hum(t, k);
  P.forEach((_, j) => { $('pg' + j).style.display = j === k ? 'block' : 'none'; });
  // the glass of the new pair comes in over a few frames
  const gin = k ? cl((t - SW[k]) / 0.07) : 1;
  $('pg' + k).style.opacity = (k < 7 || t < E0 ? 1 : 1) * gin;
  $('cnt').textContent = `${k + 1}/8`;
  lit($('w' + k + 'a'), mul(ign(t, a - LEAD), sOff * H));
  lit($('m' + k + 'a'), mul(ign(t, a + 0.1, 0.15), sOff * H));
  lit($('ip' + k), mul(ign(t, a + 0.3, 0.2), sOff * H));
  lit($('w' + k + 'b'), mul(ign(t, b - LEAD), sOff * H));
  lit($('m' + k + 'b'), mul(ign(t, b + 0.1, 0.15), sOff * H));
  // the letters that differ pulse once after the twin lights
  const pu = cl((t - b - 0.4) / 0.42), bump = pu > 0 && pu < 1 ? Math.sin(Math.PI * pu) : 0;
  st.querySelectorAll(`#pg${k} .uA`).forEach((u) => { u.style.transform = `scale(${1 + 0.07 * bump})`; u.style.filter = bump ? `brightness(${1 + 0.45 * bump})` : ''; });
  // the header hums; the whole sign switches off at the end
  const endOff = off(t, E0);
  $('hdr').style.opacity = (H * endOff).toFixed(3);
  $('glow').style.opacity = (0.35 + 0.65 * Math.max(ign(t, a - LEAD).m * sOff, k ? 0 : 0)) * H * (0.4 + 0.6 * endOff);
  const sg = 1 - eIO(cl((t - E0 - 0.08) / 0.3));
  $('sign').style.opacity = sg.toFixed(3); $('sign').style.display = sg > 0 ? 'block' : 'none';
  // the picture: A draws on with her word, re-bends into B, B draws off before the next pair
  const dA = Math.min(eIO(cl((t - a + LEAD) / 0.4)), 1 - eIO(cl((t - b + 0.04) / 0.22)));
  const dB = Math.min(eIO(cl((t - b + 0.02) / 0.4)), 1 - eIO(cl((t - next + 0.12) / 0.2)));
  let ic = '';
  if (dA > 0.002) ic += `<div class="abs" style="left:0;top:0">${neon(p.a, 280, { draw: dA, lit: H })}</div>`;
  if (dB > 0.002) ic += `<div class="abs" style="left:0;top:0">${neon(p.b, 280, { draw: dB, lit: H })}</div>`;
  $('ico').innerHTML = ic;
  // the end
  $('dark').style.opacity = (0.92 * eIO(cl((t - E0) / 0.4))).toFixed(3);
  const wl = eIO(cl((t - E0 - 0.28) / 0.35));
  $('wall').style.opacity = wl.toFixed(3);
  $('end').style.display = t >= E0 + 0.3 ? 'block' : 'none';
  if (t >= E0 + 0.3) {
    const HE = hum(t, 9);
    $('wglow').style.opacity = (cl((t - ROW0) / 0.8) * HE).toFixed(3);
    lit($('et'), mul(ign(t, E0 + 0.45, 0.25), HE));
    lit($('es'), mul(ign(t, E0 + 0.6, 0.22), HE));
    P.forEach((pp, i) => {
      const t0 = ROW0 + i * RG;
      lit($('er' + i), mul(ign(t, t0, 0.22), hum(t, i)));
      const d = eIO(cl((t - t0) / 0.4));
      $('ea' + i).innerHTML = d > 0.002 ? neon(pp.a, 82, { tube: 8, draw: d, lit: hum(t, i) }) : '';
      $('eb' + i).innerHTML = d > 0.002 ? neon(pp.b, 82, { tube: 8, draw: cl(d * 1.15 - 0.15), lit: hum(t, i) }) : '';
    });
    const tr = ign(t, TREE, 0.01);
    $('etree').style.opacity = (tr.o * HE).toFixed(3);
    lit($('eig'), mul(ign(t, TREE + 0.18, 0.25), HE));
    lit($('esv'), mul(ign(t, TREE + 0.34, 0.25), HE));
  }
}

// the cues for the score (window.EV)
function cues() {
  const ev = [{ t: 0, k: 'start' }];
  P.forEach((p, k) => {
    if (k) ev.push({ t: SW[k] - 0.1, k: 'off', i: k });
    ev.push({ t: TA[k] - LEAD, k: 'wa', i: k }, { t: TA[k], k: 'a', i: k }, { t: TA[k] + 0.3, k: 'ipa', i: k },
      { t: TB[k] - LEAD, k: 'wb', i: k }, { t: TB[k], k: 'b', i: k }, { t: TB[k] + 0.4, k: 'pulse', i: k });
  });
  ev.push({ t: LAST, k: 'last' }, { t: E0, k: 'dark' }, { t: E0 + 0.45, k: 'title' });
  P.forEach((_, i) => ev.push({ t: ROW0 + i * RG, k: 'row', i }));
  ev.push({ t: TREE, k: 'tree' }, { t: TREE + 0.18, k: 'ig' }, { t: TREE + 0.34, k: 'save' });
  window.EV = ev.sort((x, y) => x.t - y.t);
}
