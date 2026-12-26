// The placement-test Reel, look C "Road signs": the graphics layer of the edit (?view=edit). The page is transparent;
// tools/overlay.mjs renders it losslessly with alpha and tools/composite.sh lays it over the take (kept as filmed) in one encode.
// ?bg=1 shows frames/cam_<n>.jpg (frames of the take) behind it, for check stills only.
//
// Over her head a motorway gantry sign drops in and swings on its hangers: ANGLI HELNII OLON ULSYN OLIMPIAD, with KANGAROO and
// HIPPO, each word lighting up as she says it. On her chest the signs drive past, one per thing she says (each slides in from
// the right, overshoots and rocks on its post; the last one leaves to the left, with a horizontal motion blur):
//   1 an amber warning diamond "!" and a navy sign, УДАХГҮЙ! stamping on as she says it
//   2 the diamond and the sign flip over: "?" and an amber plate, "Таны хүүхэд ХЭР БЭЛЭН БЭ?", then "Яаж мэдэх вэ?"
//   3 the HML sign: Түвшин тогтоох шалгалт, a white 0₮ ҮНЭГҮЙ panel on "үнэ төлбөргүй", "+ Зөвлөгөө ч үнэгүй" on "зөвлөгөө"
//   4 an exit sign: Олимпиадын бэлтгэл анги, its arrow on "олимпиадын"
//   5 lane signs: 12/26, 12/27, 12/28, each lane lighting on its day; a time plate, 14:00 then 18:00 as she says them
//   6 a route sign: Ирэх, Шалгалт өгөх, Зөвлөгөө авах, each stop lighting on her words
//   7 an amber plate with both phones rising from below ("доорх утасны дугаараар")
// After her last word the road wipes up over the frame: the end card is HML on a road sign, the phones, the address.
// Times are her words (edit/words.json, tools/align.py). Safe zones: key text stays out of the top 220 px, the bottom 380 px and
// the right 140 px. All Mongolian here is Claude's wording or Claude's reading of the take, for Batu to check.
import { NAVY, ORANGE, AMBER, T, LOOKS } from './looks.js';
import { fit } from './frames.js';
import { W } from './words.js';

const C = LOOKS.c;
export const FPS = 30, NSRC = 1452, TAKE = NSRC / FPS;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, p) => a + (b - a) * p;
const eOut = (p) => 1 - (1 - p) ** 3, eIn = (p) => p ** 3, eIO = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const eBack = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2;
const SHINE = 'linear-gradient(105deg, rgba(255,255,255,0) 40%, rgba(255,255,255,.28) 50%, rgba(255,255,255,0) 60%)';

// ---------------------------------------------------------------- timing (source seconds = output seconds: the take is uncut)
const S = {                                    // when each chest sign comes in (and so when the one before it leaves)
  s1: 0.12, s2: W.tany - 0.12, s3: W.tegvel - 0.06, s4: W.husvel - 0.1, s5: W.tegeher - 0.08, s6: W.ta - 0.1, s7: W.ilu - 0.1,
};
export const E0 = W.last + 0.12;               // the road wipes up after her last word
const EW = 0.45;                               // the wipe
export const DUR = E0 + EW + 2.9;
const IN = 0.42, OUT = 0.3;                    // a sign's way in and out

// ---------------------------------------------------------------- parts
const arrowUp = (s, rot = 0, c = '#fff') => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="transform:rotate(${rot}deg);vertical-align:-0.1em;overflow:visible"><path d="M50 6L88 46H63V94H37V46H12Z" fill="${c}"/></svg>`;
const bent = (s, c = '#fff') => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="overflow:visible"><path d="M30 96V52C30 34 42 24 60 24H66V6L96 34L66 62V44H60C54 44 50 48 50 54V96Z" fill="${c}"/></svg>`;
const phoneI = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="vertical-align:-0.1em"><path d="M30 8c4 0 7 2 8 6l6 16c1 4 0 7-3 9l-8 6c5 11 13 19 24 24l6-8c2-3 5-4 9-3l16 6c4 1 6 4 6 8v12c0 6-5 10-11 10C43 94 6 57 6 19 6 13 10 8 16 8z" fill="${c}"/></svg>`;
const dface = (sym, size, cls) => `<div class="face ${cls}"><div class="abs" style="inset:0;transform:rotate(45deg) scale(.707);border-radius:24px;background:${AMBER};box-shadow:inset 0 0 0 10px #1a1a1a, inset 0 0 0 17px ${AMBER}, 0 14px 18px rgba(0,0,0,.4)"></div>
  <div class="abs" style="inset:0;display:flex;align-items:center;justify-content:center;font:900 ${size}px Montserrat;color:#1a1a1a">${sym}</div></div>`;
const mb = (id) => `<filter id="mb_${id}" x="-20%" y="0" width="140%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0 0"/></filter>`;
const SIGNS = ['s1', 's3', 's4', 's5', 's6', 's7', 'gan', 'esign', 'eplate'];

let st, el = {}, bgOn = false;
export async function init(q) {
  bgOn = !!q.get('bg');
  document.head.insertAdjacentHTML('beforeend', `<style>${C.css}
  html, body { background: transparent !important; }
  .layer { position:absolute; left:0; top:0; width:1080px; height:1920px; }
  .flip { position:absolute; transform-style:preserve-3d; }
  .face { position:absolute; inset:0; backface-visibility:hidden; -webkit-backface-visibility:hidden; }
  .back { transform:rotateY(180deg); }
  .glint { position:absolute; inset:0; border-radius:22px; background:${SHINE}; background-size:300% 100%; background-repeat:no-repeat; background-position:120% 0; pointer-events:none; }
  .lane { position:absolute; top:34px; width:240px; text-align:center; }
  .stop { position:absolute; width:74px; height:74px; border-radius:50%; box-sizing:border-box; border:8px solid #fff; background:${NAVY}; display:flex; align-items:center; justify-content:center; font:900 38px Montserrat; color:${NAVY}; }
  .sl { position:absolute; width:250px; text-align:center; font:800 40px/1.1 Manrope; color:#fff; }
  </style>`);
  st = document.getElementById('stage');
  let h = `<svg width="0" height="0" style="position:absolute">${SIGNS.map(mb).join('')}</svg>`;
  if (bgOn) h += `<img id="bg" style="position:absolute;left:0;top:0;width:1080px;height:1920px">`;
  // ---- the gantry, on two hangers from the ceiling
  h += `<div class="layer" id="gan" style="transform-origin:500px 0">
    <div class="abs" style="left:196px;top:-40px;width:18px;height:290px;background:linear-gradient(90deg,#6f7780,#c9ced4 45%,#6f7780)"></div>
    <div class="abs" style="left:786px;top:-40px;width:18px;height:290px;background:linear-gradient(90deg,#6f7780,#c9ced4 45%,#6f7780)"></div>
    <div class="sg" style="left:70px;top:236px;width:860px;height:178px"><div class="glint" id="ganG"></div>
      <div class="abs" style="left:0;top:22px;width:100%;text-align:center;font:800 30px Manrope;color:${AMBER};letter-spacing:2px">${T.kick.toUpperCase()} ОЛИМПИАД</div>
      <div class="abs" style="left:0;top:72px;width:100%;display:flex;justify-content:center;gap:60px">
        <span class="sgt" id="kw0" style="display:inline-block">${arrowUp(60)} KANGAROO</span><span class="sgt" id="kw1" style="display:inline-block">HIPPO ${arrowUp(60, 45)}</span></div></div></div>`;
  // ---- 1 and 2: the diamond and the sign, which flip over
  h += `<div class="layer" id="s1" style="display:none">
    <div class="flip" id="dia" style="left:60px;top:1150px;width:300px;height:300px">${dface('!', 150, 'front')}${dface('?', 170, 'back')}</div>
    <div class="flip" id="pl" style="left:390px;top:1170px;width:540px;height:300px">
      <div class="face front sg"><div class="glint" id="plG"></div>
        <div class="abs" id="udah" data-fit="456" style="left:40px;top:52px;font:900 84px Montserrat;color:${AMBER};white-space:nowrap">УДАХГҮЙ!</div>
        <div class="abs" data-fit="460" style="left:42px;top:178px;font:800 44px Manrope;white-space:nowrap">зохион байгуулагдана</div></div>
      <div class="face back plt">
        <div class="abs" id="askA" style="left:0;top:0;width:100%;height:100%">
          <div class="abs" style="left:40px;top:58px;font:800 58px Manrope;white-space:nowrap">${T.ask[0]}</div>
          <div class="abs" id="ask2" data-fit="460" style="left:40px;top:142px;font:900 66px Montserrat;white-space:nowrap">${T.ask[1].toUpperCase()}</div></div>
        <div class="abs" id="askB" style="left:0;top:0;width:100%;height:100%;opacity:0">
          <div class="abs" style="left:40px;top:58px;font:800 58px Manrope;white-space:nowrap">Яаж</div>
          <div class="abs" data-fit="460" style="left:40px;top:142px;font:900 66px Montserrat;white-space:nowrap">МЭДЭХ ВЭ?</div></div></div></div></div>`;
  // ---- 3: the HML sign: the placement test, free, and free advice
  h += `<div class="layer" id="s3" style="display:none"><div class="sg" style="left:70px;top:1120px;width:860px;height:400px"><div class="glint" id="s3G"></div>
    <div class="abs" style="left:46px;top:38px;padding:6px 16px 8px;border-radius:10px;background:${AMBER};color:${NAVY};font:900 28px Montserrat;letter-spacing:2px">HML ACADEMY</div>
    <div class="abs" style="left:46px;top:104px;font:800 62px/1.12 Manrope;width:500px">${T.test}</div>
    <div class="abs" id="adv" style="left:46px;top:276px;font:800 50px Manrope;color:${AMBER};white-space:nowrap">+ ${T.adv}</div>
    <div class="abs" id="free" style="left:570px;top:52px;width:250px;height:214px;border-radius:16px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:inset 0 0 0 7px ${ORANGE}, 0 8px 14px rgba(0,0,0,.35)">
      <div style="font:900 74px Montserrat;color:${NAVY};line-height:1">0₮</div><div style="font:900 40px Montserrat;color:${ORANGE};margin-top:8px">${T.free}</div></div></div></div>`;
  // ---- 4: the exit to the olympiad prep class
  h += `<div class="layer" id="s4" style="display:none"><div class="sg" style="left:70px;top:1120px;width:860px;height:400px"><div class="glint" id="s4G"></div>
    <div class="abs" style="left:46px;top:38px;padding:6px 16px 8px;border-radius:10px;background:${AMBER};color:${NAVY};font:900 28px Montserrat;letter-spacing:2px">HML ACADEMY</div>
    <div class="abs" style="left:46px;top:110px;font:800 70px/1.1 Manrope;white-space:nowrap">Олимпиадын<br>бэлтгэл анги</div>
    <div class="abs" id="ex" style="left:640px;top:80px;transform-origin:50% 100%">${bent(190)}</div></div></div>`;
  // ---- 5: three lanes, three days; the time plate
  h += `<div class="layer" id="s5" style="display:none"><div class="sg" style="left:70px;top:1110px;width:860px;height:300px"><div class="glint" id="s5G"></div>
    ${T.days.map((d, k) => `<div class="lane" id="ln${k}" style="left:${40 + k * 270}px">${arrowUp(110, 180)}<div style="font:900 62px Montserrat;margin-top:8px">${d}</div></div>`).join('')}
    <div class="abs" style="left:300px;top:30px;width:4px;height:240px;background:#fff;opacity:.5"></div><div class="abs" style="left:570px;top:30px;width:4px;height:240px;background:#fff;opacity:.5"></div></div>
    <div class="abs" id="hrs" style="left:200px;top:1412px;width:600px;height:118px;background:#fff;border-radius:12px;box-shadow:inset 0 0 0 6px #1a1a1a, 0 12px 18px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;font:900 84px Montserrat;color:#1a1a1a;white-space:nowrap">
      <span id="h0">14:00</span><span id="h1">-18:00</span></div></div>`;
  // ---- 6: the route: come, take the test, get the advice
  const SX = [190, 470, 750];
  h += `<div class="layer" id="s6" style="display:none"><div class="sg" style="left:70px;top:1120px;width:860px;height:400px"><div class="glint" id="s6G"></div>
    <div class="abs" style="left:0;top:34px;width:100%;text-align:center;font:800 38px Manrope;color:${AMBER};letter-spacing:1px">12/26-28 · ${T.hours}</div>
    <div class="abs" style="left:${SX[0] - 70}px;top:150px;width:${SX[2] - SX[0]}px;height:10px;border-radius:5px;background:rgba(255,255,255,.25)"></div>
    <div class="abs" id="rt" style="left:${SX[0] - 70}px;top:150px;width:0;height:10px;border-radius:5px;background:${AMBER}"></div>
    ${SX.map((x, k) => `<div class="stop" id="st${k}" style="left:${x - 70 - 37}px;top:118px">${k + 1}</div>`).join('')}
    ${['Ирэх', 'Шалгалт<br>өгөх', 'Зөвлөгөө<br>авах'].map((s, k) => `<div class="sl" id="sl${k}" style="left:${SX[k] - 70 - 125}px;top:222px">${s}</div>`).join('')}</div></div>`;
  // ---- 7: the phones, from below
  h += `<div class="layer" id="s7" style="display:none"><div class="plt" style="left:150px;top:1150px;width:740px;height:330px">
    <div class="abs" style="left:0;top:36px;width:100%;text-align:center;font:800 38px Manrope">${phoneI(40, '#1a1a1a')} Утсаар холбогдоорой</div>
    ${T.phones.map((p, k) => `<div class="abs" id="ph${k}" style="left:0;top:${100 + k * 104}px;width:100%;text-align:center;font:900 88px Montserrat">${p}</div>`).join('')}</div></div>`;
  // ---- the end card: the road wipes up, HML on a road sign
  h += `<div class="layer" id="road" style="display:none;background:linear-gradient(180deg,#3a3f47,#22262c)">
    <div class="layer" style="background-image:url('data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .22 0"/></filter><rect width="260" height="260" filter="url(#n)"/></svg>')}')"></div>
    <div class="abs" id="lanes" style="left:507px;top:-220px;width:26px;height:2360px;background:repeating-linear-gradient(180deg,${AMBER} 0 120px,transparent 120px 220px);opacity:.9"></div>
    <div class="abs" style="left:36px;top:0;width:10px;height:1920px;background:#e8e8e4;opacity:.75"></div><div class="abs" style="left:1034px;top:0;width:10px;height:1920px;background:#e8e8e4;opacity:.75"></div>
    <div class="layer" id="esign" style="transform-origin:500px 0">
      <div class="abs" style="left:250px;top:1000px;width:30px;height:920px;background:linear-gradient(90deg,#8c939c,#c9ced4,#7b828b)"></div><div class="abs" style="left:720px;top:1000px;width:30px;height:920px;background:linear-gradient(90deg,#8c939c,#c9ced4,#7b828b)"></div>
      <div class="sg" style="left:70px;top:250px;width:860px;height:800px"><div class="glint" id="eG"></div>
        <img src="assets/hml-tree.png" class="abs" style="left:300px;top:46px;width:260px">
        <div class="abs" style="left:0;top:326px;width:100%;text-align:center;font:900 92px Montserrat;letter-spacing:2px">HML ACADEMY</div>
        <div class="abs" style="left:0;top:446px;width:100%;text-align:center;font:700 40px/1.3 Manrope;color:#d7def0">${T.addr.join('<br>')}</div>
        <div class="abs" style="left:0;top:590px;width:100%;display:flex;justify-content:center">${arrowUp(110, 0, AMBER)}</div>
        <div class="abs" style="left:0;top:716px;width:100%;text-align:center;font:800 42px Manrope;color:${AMBER}">${T.ig}</div></div></div>
    <div class="layer" id="eplate"><div class="plt" style="left:130px;top:1110px;width:740px;height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center">
      ${T.phones.map((p) => `<div style="font:900 88px/1.15 Montserrat">${p}</div>`).join('')}</div></div></div>`;
  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].filter((i) => i.id !== 'bg').map((i) => i.decode().catch(() => {})));
  for (const x of st.querySelectorAll('[id]')) el[x.id] = x;
  for (const id of SIGNS) el['mb_' + id] = document.getElementById('mb_' + id).firstElementChild;
  ['s1', 's3', 's4', 's5', 's6', 's7'].forEach((id) => { el[id].style.display = 'block'; });
  fit(st);
  ['s1', 's3', 's4', 's5', 's6', 's7'].forEach((id) => { el[id].style.display = 'none'; });
  window.EV = cues();
}

// ---------------------------------------------------------------- helpers per frame
// horizontal motion blur from the speed (px per frame), through the element's own SVG filter
function blur(id, v) {
  const s = Math.min(36, Math.abs(v) * 0.22);
  el['mb_' + id].setAttribute('stdDeviation', `${s.toFixed(1)} 0`);
  el[id].style.filter = s > 0.3 ? `url(#mb_${id})` : 'none';
}
// a chest sign: in from the right with an overshoot, rocking on its post as it settles; out to the left
function xOf(t, tin, tout) {
  const pi = clamp((t - tin) / IN), po = tout == null ? 0 : clamp((t - tout) / OUT);
  return lerp(1150, 0, eBack(pi)) - 1200 * eIn(po);
}
function sign(id, t, tin, tout) {
  const e = el[id], on = t >= tin && (tout == null || t < tout + OUT);
  e.style.display = on ? 'block' : 'none';
  if (!on) return false;
  const x = xOf(t, tin, tout), v = x - xOf(t - 1 / FPS, tin, tout), u = t - tin - IN;
  const rock = u > 0 ? 2.4 * Math.exp(-u * 4.2) * Math.sin(u * 13) : lerp(-5, 0, clamp((t - tin) / IN));
  e.style.transform = `translateX(${x.toFixed(1)}px) rotate(${rock.toFixed(2)}deg)`;
  e.style.transformOrigin = '500px 1700px';
  blur(id, v);
  return true;
}
const glint = (g, p) => { if (g) g.style.backgroundPosition = `${lerp(120, -20, clamp(p))}% 0`; };
// a word or a part that lights up: a white flash and a little scale overshoot
function light(e, t, t0, from = 0.25) {
  const p = clamp((t - t0) / 0.22);
  e.style.opacity = lerp(from, 1, clamp(p * 2));
  e.style.transform = `scale(${t < t0 ? 1 : lerp(1.18, 1, eOut(p))})`;
  const f = t >= t0 ? Math.exp(-(t - t0) * 5) : 0;
  e.style.textShadow = f > 0.02 ? `0 0 ${(26 * f).toFixed(1)}px rgba(255,255,255,${(0.95 * f).toFixed(2)})` : 'none';
}
function pop(e, t, t0, d = 0.3, from = 0.3) {
  const p = clamp((t - t0) / d);
  e.style.opacity = clamp(p * 3);
  e.style.transform = `scale(${lerp(from, 1, eBack(p))})`;
}

export async function frame(t) {
  if (bgOn) { el.bg.src = `frames/cam_${Math.min(NSRC - 1, Math.round(t * FPS))}.jpg`; await el.bg.decode().catch(() => {}); }
  const covered = t >= E0 + EW;                   // the road covers the whole frame from here
  // ---- the gantry: drops in on its hangers and swings to rest; KANGAROO and HIPPO light up as she says them
  el.gan.style.display = covered ? 'none' : 'block';
  if (!covered) {
    const p = clamp(t / 0.42), y = lerp(-440, 0, eBack(p));
    const sw = t > 0.42 ? 2.2 * Math.exp(-(t - 0.42) * 3.2) * Math.sin((t - 0.42) * 9) : lerp(-3, 0, p);
    el.gan.style.transform = `translateY(${y.toFixed(1)}px) rotate(${sw.toFixed(2)}deg)`;
    blur('gan', 0);
    [W.kang, W.hippo].forEach((w0, i) => light(el['kw' + i], t, w0, 1));
    glint(el.ganG, (t - 0.45) / 0.8);
  }
  // ---- 1-2: the diamond and the sign; they flip over on "Таны хүүхэд"
  if (sign('s1', t, S.s1, S.s3)) {
    const fp = eIO(clamp((t - S.s2) / 0.45)), fq = eIO(clamp((t - S.s2 - 0.08) / 0.45));
    el.dia.style.transform = `perspective(1200px) rotateY(${(180 * fp).toFixed(1)}deg)`;
    el.pl.style.transform = `perspective(1400px) rotateY(${(180 * fq).toFixed(1)}deg)`;
    const up = clamp((t - (W.udah - 0.04)) / 0.2);
    el.udah.style.opacity = clamp(up * 3); el.udah.style.transform = `scale(${t < W.udah - 0.04 ? 1.7 : lerp(1.7, 1, eOut(up))})`; el.udah.style.transformOrigin = '0 50%';
    glint(el.plG, (t - (W.udah + 0.1)) / 0.7);
    light(el.ask2, t, W.her, 1);
    const sp = clamp((t - (W.yaaj - 0.08)) / 0.24);
    el.askA.style.opacity = 1 - sp; el.askA.style.transform = `translateY(${lerp(0, -40, eOut(sp))}px)`;
    el.askB.style.opacity = sp; el.askB.style.transform = `translateY(${lerp(40, 0, eOut(sp))}px)`;
  }
  // ---- 3: the placement test, free, free advice
  if (sign('s3', t, S.s3, S.s4)) {
    glint(el.s3G, (t - W.tuvshin) / 0.7);
    const fp = clamp((t - (W.tulbur - 0.05)) / 0.3);
    el.free.style.opacity = clamp(fp * 3); el.free.style.transform = `rotate(${lerp(-14, 0, eOut(fp))}deg) scale(${t < W.tulbur - 0.05 ? 1.8 : lerp(1.8, 1, eOut(fp))})`;
    const ap = clamp((t - (W.zuvlug - 0.04)) / 0.3);
    el.adv.style.opacity = ap; el.adv.style.transform = `translateX(${lerp(-40, 0, eOut(ap))}px)`;
  }
  // ---- 4: the exit to the olympiad prep class
  if (sign('s4', t, S.s4, S.s5)) {
    const xp = clamp((t - (W.olymp - 0.04)) / 0.32);
    el.ex.style.opacity = clamp(xp * 3); el.ex.style.transform = `scale(${lerp(0.3, 1, eBack(xp))})`;
    glint(el.s4G, (t - W.beltgel) / 0.7);
  }
  // ---- 5: the three days, then the hours
  if (sign('s5', t, S.s5, S.s6)) {
    [W.d26, W.d27, W.d28].forEach((w0, k) => light(el['ln' + k], t, w0, 0.22));
    const hp = clamp((t - (W.h2 - 0.04)) / 0.3);
    el.hrs.style.opacity = clamp(hp * 3); el.hrs.style.transform = `translateY(${lerp(60, 0, eBack(hp))}px)`;
    light(el.h0, t, W.h2, 0.2); light(el.h1, t, W.h6, 0.2);
  }
  // ---- 6: the route
  if (sign('s6', t, S.s6, S.s7)) {
    const ST = [W.ireed, W.shalg, W.zuvl];
    ST.forEach((w0, k) => {
      const p = clamp((t - (w0 - 0.04)) / 0.24), s = el['st' + k];
      s.style.background = p > 0 ? AMBER : NAVY; s.style.color = p > 0 ? NAVY : 'transparent';
      s.style.transform = `scale(${p > 0 ? lerp(1.4, 1, eOut(p)) : 1})`;
      light(el['sl' + k], t, w0, 0.35);
    });
    const r = t < ST[0] ? 0 : t < ST[1] ? 0.5 * eOut(clamp((t - ST[0]) / (ST[1] - ST[0]))) : 0.5 + 0.5 * eOut(clamp((t - ST[1]) / (ST[2] - ST[1])));
    el.rt.style.width = `${(560 * r).toFixed(1)}px`;
  }
  // ---- 7: the phones rise from below
  el.s7.style.display = t >= S.s7 && !covered ? 'block' : 'none';
  if (t >= S.s7 && !covered) {
    const p = clamp((t - S.s7) / 0.45), y = lerp(560, 0, eBack(p)), v = y - lerp(560, 0, eBack(clamp((t - 1 / FPS - S.s7) / 0.45)));
    el.s7.style.transform = `translateY(${y.toFixed(1)}px)`;
    el.mb_s7.setAttribute('stdDeviation', `0 ${Math.min(30, Math.abs(v) * 0.2).toFixed(1)}`); el.s7.style.filter = Math.abs(v) > 1.5 ? 'url(#mb_s7)' : 'none';
    [W.utas, W.dugaar].forEach((w0, k) => light(el['ph' + k], t, w0, 1));
  }
  // ---- the end card: the road wipes up, the sign drops in on its posts, the phones
  el.road.style.display = t >= E0 ? 'block' : 'none';
  if (t >= E0) {
    const wp = eIO(clamp((t - E0) / EW));
    el.road.style.clipPath = `inset(${(100 * (1 - wp)).toFixed(2)}% 0 0 0)`;
    el.lanes.style.transform = `translateY(${(((t - E0) * 900) % 220).toFixed(1)}px)`;
    const sp = clamp((t - (E0 + 0.25)) / 0.5), sy = lerp(-1200, 0, eBack(sp)), u = t - E0 - 0.75;
    el.esign.style.transform = `translateY(${sy.toFixed(1)}px) rotate(${(u > 0 ? 1.6 * Math.exp(-u * 3.5) * Math.sin(u * 10) : 0).toFixed(2)}deg)`;
    const pp = clamp((t - (E0 + 0.6)) / 0.4);
    el.eplate.style.opacity = clamp(pp * 3); el.eplate.style.transform = `translateY(${lerp(300, 0, eBack(pp))}px)`;
    glint(el.eG, (t - (E0 + 0.9)) / 0.9);
  }
}

// ---------------------------------------------------------------- cues for the score (window.EV)
function cues() {
  const ev = [{ t: 0, k: 'drop' }, { t: S.s1 + 0.1, k: 'dia' }, { t: W.udah, k: 'udah' }, { t: W.kang, k: 'kw', i: 0 }, { t: W.hippo, k: 'kw', i: 1 },
    { t: S.s2, k: 'flip' }, { t: W.her, k: 'ask' }, { t: W.yaaj, k: 'swap' },
    { t: S.s3, k: 'sign', i: 3 }, { t: W.tulbur, k: 'free' }, { t: W.zuvlug, k: 'adv' },
    { t: S.s4, k: 'sign', i: 4 }, { t: W.olymp, k: 'exit' },
    { t: S.s5, k: 'sign', i: 5 }, { t: W.d26, k: 'date', i: 0 }, { t: W.d27, k: 'date', i: 1 }, { t: W.d28, k: 'date', i: 2 }, { t: W.h2, k: 'hour', i: 0 }, { t: W.h6, k: 'hour', i: 1 },
    { t: S.s6, k: 'sign', i: 6 }, { t: W.ireed, k: 'step', i: 0 }, { t: W.shalg, k: 'step', i: 1 }, { t: W.zuvl, k: 'step', i: 2 },
    { t: S.s7, k: 'sign', i: 7 }, { t: W.utas, k: 'phone', i: 0 }, { t: W.dugaar, k: 'phone', i: 1 },
    { t: E0, k: 'wipe' }, { t: E0 + EW, k: 'end' }, { t: E0 + 0.25 + 0.5, k: 'endsign' }, { t: E0 + 0.6 + 0.4, k: 'endph' }];
  // her speech, phrase by phrase, so the score can hold its bars to her
  for (const [k, v] of Object.entries(W)) ev.push({ t: v, k: 'w', w: k });
  return ev.sort((a, b) => a.t - b.t);
}
