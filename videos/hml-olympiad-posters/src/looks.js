// Three looks for the olympiad posters (final frames). Each is a function of the olympiad record from data.js.
//  a · Boarding pass: the olympiad as a trip from Ulaanbaatar to the world final; a dot map with the route, a ticket, HML is the check-in stub.
//  b · Gold medal: a big medal on the olympiad's ribbon, the stages as podium steps that rise to the final.
//  c · Bold type: a Swiss-style type poster in the olympiad's colours, giant numbers, a numbered stage list, an orange HML block.
import { HML, NAVY, ORANGE, AMBER, CREAM, plate, tree, mapSvg, GRAIN, barcode } from './parts.js';

const esc = (s) => String(s);

// ---------- A · Boarding pass ----------
function lookA(o) {
  const C = o.c;
  const X = 60, Y = 760, W = 880, H = 780;
  const stub = 200, perfY = Y + H - stub;
  let h = `<div class="layer" style="background:radial-gradient(120% 70% at 70% 20%, #1c3a7a 0%, ${NAVY} 45%, #0c1a3d 100%)"></div>`;
  // headline
  h += `<div class="abs" style="left:60px;top:226px;font:800 30px Manrope;letter-spacing:1px;color:${AMBER}">${o.short} ${o.year} · ${o.kind}</div>`;
  h += `<div class="abs" style="left:56px;top:262px;font:900 78px/1 Montserrat;color:#fff;letter-spacing:-1px">БҮРТГЭЛ ЭХЭЛЛЭЭ!</div>`;
  // map with the route
  const offs = { ulaanbaatar: [0, -24], italy: [10, 40, 'middle'], england: [0, -22], indonesia: [-22, 9, 'end'], dubai: [0, 40] };
  const pa = { hippo: [1, 0.55], kgl: [0, 0.62], silverzone: [0, 0.58] }[o.key];
  h += mapSvg(o, { x: 220, y: 362, s: 0.64, dotA: 0.22, labelSize: 27, labelOffsets: offs, planeAt: pa });
  // the ticket
  h += `<div class="abs" style="left:${X}px;top:${Y}px;width:${W}px;height:${H}px;border-radius:30px;background:${CREAM};background-image:${GRAIN};box-shadow:0 30px 60px rgba(0,0,0,.45);overflow:hidden">`;
  // header band
  h += `<div class="abs" style="left:0;top:0;width:${W}px;height:124px;background:${C.main}"></div>`;
  h += plate(o, 22, 16, o.lw > o.lh * 1.2 ? 150 : 104, 92, { r: 16, pad: 8, shadow: false });
  const hx = o.lw > o.lh * 1.2 ? 196 : 150;
  h += `<div class="abs" style="left:${hx}px;top:22px;font:800 20px Manrope;letter-spacing:5px;color:rgba(255,255,255,.85)">ОЛИМПИАДЫН ТАСАЛБАР</div>`;
  h += `<div class="abs" style="left:${hx}px;top:50px;font:900 52px/1 Montserrat;color:#fff">${o.short} <span style="color:${o.key === 'silverzone' ? AMBER : NAVY}">${o.year}</span></div>`;
  h += `<div class="abs" style="right:28px;top:28px;font:800 22px/1.25 Manrope;color:#fff;text-align:right;opacity:.9">${o.tag.replace(/ (?=[^ ]*$)/, '<br>')}</div>`;
  // route row
  const dc = o.dest.code, dfs = dc.length <= 3 ? 104 : 64;
  h += `<div class="abs" style="left:36px;top:142px;font:900 104px/1 Montserrat;color:${C.ink}">ULN</div>`;
  h += `<div class="abs" style="left:40px;top:252px;font:700 26px Manrope;color:#6b6457">Улаанбаатар</div>`;
  h += `<div class="abs" style="right:36px;top:${142 + (104 - dfs) / 2}px;font:900 ${dfs}px/1 Montserrat;color:${C.ink};text-align:right">${dc}</div>`;
  h += `<div class="abs" style="right:40px;top:252px;font:700 26px Manrope;color:#6b6457;text-align:right">${o.dest.name}</div>`;
  h += `<svg class="abs" style="left:280px;top:170px" width="${W - 280 - (dc.length <= 3 ? 290 : 300)}" height="60"><line x1="0" y1="30" x2="100%" y2="30" stroke="${C.main}" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>
    <g transform="translate(${(W - 280 - 290) / 2} 30) scale(1.15)"><path d="M-22 -3 L2 -3 L-9 -21 L-1 -21 L15 -3 L27 -3 Q35 0 27 3 L15 3 L-1 21 L-9 21 L2 3 L-22 3 L-27 11 L-32 11 L-29 0 L-32 -11 L-27 -11 Z" fill="${C.main}"/></g></svg>`;
  // fields
  o.fields.forEach(([k, v], i) => {
    const fx = 40 + i * 284;
    h += `<div class="abs" style="left:${fx}px;top:300px;font:800 19px Manrope;letter-spacing:3px;color:#8a8273;text-transform:uppercase">${k}</div>`;
    h += `<div class="abs" style="left:${fx}px;top:326px;font:800 31px Manrope;color:${C.ink}">${v}</div>`;
  });
  h += `<div class="abs" style="left:36px;right:36px;top:382px;border-top:3px dotted #cfc5b2"></div>`;
  // itinerary
  const rows = o.stages.length + (o.extra ? 1 : 0), rh = 42;
  o.stages.forEach((s, i) => {
    const ry = 394 + i * rh, last = i === o.stages.length - 1;
    h += `<div class="abs" style="left:40px;top:${ry + 12}px;width:16px;height:16px;border-radius:50%;background:${last ? ORANGE : C.main}"></div>`;
    if (i < o.stages.length - 1) h += `<div class="abs" style="left:46.5px;top:${ry + 28}px;width:3px;height:${rh - 16}px;background:${C.main};opacity:.45"></div>`;
    h += `<div class="abs" style="left:72px;top:${ry}px;font:800 29px Manrope;color:${C.ink}">${s.name}</div>`;
    h += `<div class="abs" style="left:356px;top:${ry + 2}px;font:800 27px Manrope;color:${last ? ORANGE : C.main}">${s.when}</div>`;
    h += `<div class="abs" style="right:40px;top:${ry + 2}px;font:700 27px Manrope;color:#5d574c;text-align:right">${s.where}</div>`;
  });
  if (o.extra) h += `<div class="abs" style="left:40px;top:${394 + o.stages.length * rh + 4}px;font:800 26px Manrope;color:${C.ink};background:${AMBER}55;padding:2px 12px;border-radius:8px">★ ${o.extra}</div>`;
  // stub
  h += `<div class="abs" style="left:0;top:${H - stub}px;width:${W}px;height:${stub}px;background:${ORANGE}"></div>`;
  h += `<div class="abs" style="left:0;top:${H - stub - 2}px;width:${W}px;border-top:4px dashed ${CREAM}"></div>`;
  h += `<div class="abs" style="left:26px;top:${H - stub + 26}px;width:120px;height:120px;border-radius:50%;background:#fff"></div>` + tree(36, H - stub + 50, 100);
  h += `<div class="abs" style="left:166px;top:${H - stub + 20}px;font:800 21px Manrope;letter-spacing:4px;color:${NAVY}">ЧЕК-ИН · ${HML.name.toUpperCase()}</div>`;
  h += `<div class="abs" style="left:166px;top:${H - stub + 50}px;font:900 38px/1.05 Montserrat;color:#fff">${HML.cls}<br><span style="color:${NAVY}">${HML.call}</span></div>`;
  h += `<div class="abs" style="left:166px;top:${H - stub + 142}px;font:700 23px Manrope;color:#fff">${HML.times.map(([a, b]) => `${a} <b style="color:${NAVY}">${b}</b>`).join(' &nbsp;·&nbsp; ')}</div>`;
  h += barcode(W - 92, H - stub + 26, 58, 100, 'rgba(20,41,90,.8)');
  h += `</div>`;
  // perforation notches
  h += `<div class="abs" style="left:${X - 22}px;top:${perfY - 22}px;width:44px;height:44px;border-radius:50%;background:#10214c"></div><div class="abs" style="left:${X + W - 22}px;top:${perfY - 22}px;width:44px;height:44px;border-radius:50%;background:#10214c"></div>`;
  // phones under the ticket (key text stays above the bottom ~380 px), then a quiet HML sign-off in the Reels UI zone
  h += phonesRow(1560, '#fff', AMBER);
  h += signoff('#fff');
  return h;
}

function signoff(color) {
  return tree(486, 1690, 108, 'opacity:.9') + `<div class="abs" style="left:0;top:1780px;width:1080px;text-align:center;font:800 22px Manrope;letter-spacing:6px;color:${color};opacity:.55">HIGHER MIND LEARNING</div>`;
}

function phonesRow(y, color, accent) {
  return `<div class="abs" style="left:60px;top:${y}px;width:880px;display:flex;justify-content:space-between;align-items:center;font:900 46px Montserrat;color:${color}">
    <span>☎ ${HML.phones[0]}</span><span style="color:${accent}">${HML.phones[1]}</span><span style="font:800 28px Manrope;color:${color};opacity:.85">${HML.ig}</span></div>`;
}

// ---------- B · Gold medal ----------
function lookB(o) {
  const C = o.c;
  let h = `<div class="layer" style="background:radial-gradient(90% 55% at 50% 30%, ${shade(C.main, 0.15)} 0%, ${C.dark} 55%, ${shade(C.dark, -0.45)} 100%)"></div>`;
  // soft rays
  h += `<div class="layer" style="background:repeating-conic-gradient(from 0deg at 50% 30%, rgba(255,255,255,.06) 0deg 6deg, transparent 6deg 15deg);-webkit-mask-image:radial-gradient(60% 40% at 50% 30%, #000 0%, transparent 100%)"></div>`;
  // confetti
  let r = 11; const conf = [];
  for (let i = 0; i < 46; i++) {
    r = (r * 9301 + 49297) % 233280; const x = r % 1080; r = (r * 9301 + 49297) % 233280; const y = 200 + (r % 1000);
    if (Math.abs(x - 540) < 300 && y > 260 && y < 900) continue;
    r = (r * 9301 + 49297) % 233280; const cl = [AMBER, '#fff', C.main, ORANGE][r % 4], rot = r % 180;
    conf.push(`<div class="abs" style="left:${x}px;top:${y}px;width:${10 + r % 10}px;height:${5 + r % 5}px;background:${cl};transform:rotate(${rot}deg);opacity:.85;border-radius:2px"></div>`);
  }
  h += conf.join('');
  // ribbon (two straps into a V)
  const stripes = C.ribbon.map((c, i, a) => `${c} ${(i / a.length * 100).toFixed(1)}% ${((i + 1) / a.length * 100).toFixed(1)}%`).join(',');
  const strap = (x, rot) => `<div class="abs" style="left:${x}px;top:-120px;width:150px;height:560px;transform-origin:50% 100%;transform:rotate(${rot}deg);background:linear-gradient(90deg, ${stripes});box-shadow:inset 0 0 0 4px rgba(0,0,0,.12)"></div>`;
  h += strap(400, 22) + strap(530, -22);
  // the medal
  const cx = 540, cy = 590, R = 250;
  h += `<div class="abs" style="left:${cx - R - 8}px;top:${cy - R + 14}px;width:${2 * R + 16}px;height:${2 * R + 16}px;border-radius:50%;background:rgba(0,0,0,.35);filter:blur(14px)"></div>`;
  h += `<div class="abs" style="left:${cx - 46}px;top:${cy - R - 54}px;width:92px;height:80px;border-radius:18px;background:linear-gradient(180deg,#f9e08a,#c8902a);box-shadow:inset 0 -6px 0 rgba(0,0,0,.18)"></div>`;
  h += `<div class="abs" style="left:${cx - R}px;top:${cy - R}px;width:${2 * R}px;height:${2 * R}px;border-radius:50%;background:radial-gradient(circle at 35% 30%, #fff3b8 0%, #f6cc52 28%, #d99a1e 62%, #a8680e 100%)"></div>`;
  h += `<div class="abs" style="left:${cx - R + 14}px;top:${cy - R + 14}px;width:${2 * R - 28}px;height:${2 * R - 28}px;border-radius:50%;background:repeating-conic-gradient(rgba(120,70,0,.28) 0deg 2deg, transparent 2deg 6deg);-webkit-mask-image:radial-gradient(circle, transparent 84%, #000 85%)"></div>`;
  h += `<div class="abs" style="left:${cx - R + 40}px;top:${cy - R + 40}px;width:${2 * R - 80}px;height:${2 * R - 80}px;border-radius:50%;background:radial-gradient(circle at 60% 70%, #e9b23c, #c78a1c);box-shadow:inset 0 8px 14px rgba(255,255,255,.45), inset 0 -10px 16px rgba(90,50,0,.35)"></div>`;
  const ir = R - 66, wide = o.lw > o.lh * 1.2, lw = wide ? 280 : 330, lh = wide ? lw * o.lh / o.lw : lw;
  h += `<div class="abs" style="left:${cx - ir}px;top:${cy - ir}px;width:${2 * ir}px;height:${2 * ir}px;border-radius:50%;background:#fff;overflow:hidden;box-shadow:inset 0 6px 14px rgba(0,0,0,.18)">
    <img src="${o.logo}" style="position:absolute;left:${ir - lw / 2}px;top:${ir - lh / 2}px;width:${lw}px;height:${lh}px"></div>`;
  // shine
  h += `<div class="abs" style="left:${cx - R}px;top:${cy - R}px;width:${2 * R}px;height:${2 * R}px;border-radius:50%;background:linear-gradient(120deg, transparent 30%, rgba(255,255,255,.35) 42%, transparent 52%);mix-blend-mode:screen"></div>`;
  // headline
  h += `<div class="abs" style="left:0;top:872px;width:1080px;text-align:center;font:900 86px/1 Montserrat;color:${AMBER};text-shadow:0 6px 0 ${shade(C.dark, -0.4)}, 0 14px 30px rgba(0,0,0,.4)">БҮРТГЭЛ ЭХЭЛЛЭЭ!</div>`;
  h += `<div class="abs" style="left:0;top:976px;width:1080px;text-align:center;font:800 32px Manrope;color:#fff">${o.short} ${o.year} · ${o.kind}</div>`;
  h += `<div class="abs" style="left:0;top:1024px;width:1080px;text-align:center"><span style="display:inline-block;font:800 28px Manrope;color:${C.dark};background:#fff;padding:8px 22px;border-radius:40px">${o.reg.pill}${o.key === 'hippo' ? ' · ' + o.tag : ''}</span></div>`;
  // podium steps
  const n = o.stages.length, gap = 14, sw = (880 - gap * (n - 1)) / n, base = 1352;
  o.stages.forEach((s, i) => {
    const hh = 148 + i * (n > 3 ? 30 : n > 2 ? 40 : 60), x = 60 + i * (sw + gap), y = base - hh, last = i === n - 1;
    h += `<div class="abs" style="left:${x}px;top:${y}px;width:${sw}px;height:${hh}px;border-radius:14px 14px 4px 4px;background:${last ? `linear-gradient(180deg, ${AMBER}, #e08a12)` : `linear-gradient(180deg, ${C.main}, ${shade(C.main, -0.3)})`};box-shadow:inset 0 6px 0 rgba(255,255,255,.25), 0 10px 20px rgba(0,0,0,.25)">
      <div style="position:absolute;left:14px;right:10px;top:12px;font:800 ${sw < 210 ? 23 : 26}px/1.1 Manrope;color:${last ? NAVY : '#fff'}">${s.name}</div>
      <div style="position:absolute;left:14px;right:10px;bottom:12px;font:700 ${sw < 210 ? 21 : 24}px/1.15 Manrope;color:${last ? NAVY : 'rgba(255,255,255,.88)'}"><b style="font:900 ${sw < 210 ? 24 : 28}px Montserrat;color:${last ? NAVY : '#fff'}">${s.when}</b><br>${s.where}</div></div>`;
  });
  if (o.extra) h += `<div class="abs" style="left:0;top:1078px;width:1080px;text-align:center;font:800 27px Manrope;color:${AMBER}">★ ${o.extra}</div>`;
  // HML plate
  h += `<div class="abs" style="left:60px;top:1372px;width:880px;height:164px;border-radius:22px;background:${CREAM};background-image:${GRAIN};box-shadow:0 14px 30px rgba(0,0,0,.35)"></div>`;
  h += tree(78, 1392, 130);
  h += `<div class="abs" style="left:226px;top:1388px;font:900 36px/1.05 Montserrat;color:${NAVY}">${HML.name} · бэлтгэл анги</div>`;
  h += `<div class="abs" style="left:226px;top:1432px;font:900 44px/1 Montserrat;color:${ORANGE}">${HML.call}</div>`;
  h += `<div class="abs" style="left:226px;top:1488px;font:700 23px Manrope;color:#4b4a5a">${HML.times.map(([a, b]) => `${a} <b style="color:${NAVY}">${b}</b>`).join(' · ')}</div>`;
  h += phonesRow(1560, '#fff', AMBER);
  h += signoff('#fff');
  return h;
}

// ---------- C · Bold type ----------
function lookC(o) {
  const C = o.c;
  let h = `<div class="layer" style="background:${C.light}"></div>`;
  // grid lines
  h += `<div class="layer" style="background-image:linear-gradient(${C.dark}14 2px, transparent 2px), linear-gradient(90deg, ${C.dark}14 2px, transparent 2px);background-size:90px 90px;background-position:-2px -2px"></div>`;
  // name, huge
  const nm = o.short, fs = nm.length <= 3 ? 250 : nm.length <= 5 ? 236 : 116, long = nm.length > 5;
  h += `<div class="abs" style="left:50px;top:${long ? 262 : 224}px;font:900 ${fs}px/0.86 Montserrat;color:${C.dark};letter-spacing:${long ? -2 : -4}px">${nm}</div>`;
  h += `<div class="abs" style="left:56px;top:${long ? 392 : 442}px;font:900 104px/1 'Montserrat Outline';color:transparent;-webkit-text-stroke:4px ${C.main}">${o.year}</div>`;
  h += plate(o, 706, long ? 384 : 424, 224, 130, { r: 22, pad: 10 });
  // bar
  h += `<div class="abs" style="left:0;top:572px;width:1080px;height:116px;background:${C.main}"></div>`;
  h += `<div class="abs" style="left:56px;top:594px;font:900 72px/1 Montserrat;color:#fff;letter-spacing:-1px">БҮРТГЭЛ ЭХЭЛЛЭЭ!</div>`;
  // giant number + kind
  h += `<div class="abs" style="left:50px;top:712px;font:900 ${o.reg.big.length > 6 ? 142 : 190}px/1 Montserrat;color:${C.dark};letter-spacing:-4px">${o.reg.big}</div>`;
  h += `<div class="abs" style="left:58px;top:${o.reg.big.length > 6 ? 862 : 906}px;font:800 30px Manrope;color:${C.dark}">${o.reg.bigSub ? o.reg.bigSub : 'Бүртгэлийн хугацаа · ' + o.reg.text}</div>`;
  h += `<div class="abs" style="left:58px;top:${o.reg.big.length > 6 ? 904 : 946}px;font:700 28px Manrope;color:${C.dark};opacity:.75">${o.kind} · ${o.tag}</div>`;
  // numbered stages
  const top = 1000, rh = o.stages.length > 3 ? 74 : 84;
  o.stages.forEach((s, i) => {
    const y = top + i * rh, last = i === o.stages.length - 1;
    h += `<div class="abs" style="left:50px;top:${y}px;width:880px;border-top:3px solid ${C.dark}"></div>`;
    h += `<div class="abs" style="left:52px;top:${y + 8}px;font:900 52px/1 'Montserrat Outline';color:transparent;-webkit-text-stroke:2.5px ${last ? ORANGE : C.main}">0${i + 1}</div>`;
    h += `<div class="abs" style="left:150px;top:${y + 14}px;font:900 34px Montserrat;color:${C.dark}">${s.name}</div>`;
    h += `<div class="abs" style="right:140px;top:${y + 10}px;text-align:right;font:800 26px/1.1 Manrope;color:${last ? ORANGE : C.main}">${s.when}<br><span style="color:${C.dark};font-weight:700;opacity:.8">${s.where}</span></div>`;
  });
  const endY = top + o.stages.length * rh;
  h += `<div class="abs" style="left:50px;top:${endY}px;width:880px;border-top:3px solid ${C.dark}"></div>`;
  if (o.extra) h += `<div class="abs" style="left:52px;top:${endY + 14}px;font:800 26px Manrope;color:${C.dark}">★ ${o.extra}</div>`;
  // HML block
  const hy = 1338;
  h += `<div class="abs" style="left:0;top:${hy}px;width:1080px;height:582px;background:${ORANGE}"></div>`;
  h += `<div class="abs" style="left:56px;top:${hy + 24}px;font:800 26px Manrope;letter-spacing:4px;color:${NAVY}">${HML.name.toUpperCase()} · ${HML.cls.toUpperCase()}</div>`;
  h += `<div class="abs" style="left:52px;top:${hy + 62}px;font:900 70px/1 Montserrat;color:#fff;letter-spacing:-1px">${HML.call}</div>`;
  h += `<div class="abs" style="left:56px;top:${hy + 146}px;font:700 26px Manrope;color:${NAVY}">${HML.times.map(([a, b]) => `${a} <b>${b}</b>`).join(' &nbsp;·&nbsp; ')}</div>`;
  h += `<div class="abs" style="left:0;top:${hy + 198}px;width:1080px;height:384px;background:${NAVY}"></div>`;
  h += `<div class="abs" style="left:56px;top:${hy + 214}px;font:900 50px Montserrat;color:#fff">☎ ${HML.phones[0]} <span style="color:${AMBER}">· ${HML.phones[1]}</span></div>`;
  h += `<div class="abs" style="left:56px;top:${hy + 286}px;font:800 28px Manrope;color:#cfd7e6">${HML.ig}</div>`;
  h += tree(840, hy + 246, 150, 'opacity:.95');
  return h;
}

// lighten (+) or darken (-) a hex colour
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

export const LOOKS = {
  a: { name: 'A · Boarding pass', fn: lookA },
  b: { name: 'B · Gold medal', fn: lookB },
  c: { name: 'C · Bold type', fn: lookC },
};
