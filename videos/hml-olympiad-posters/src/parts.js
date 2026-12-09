// Shared pieces for the three looks: logo plates, the dot map with a flight route, a plane, the HML tree, paper grain.
import { HML } from './data.js';

export const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec';
let MAP = null;
export async function loadMap() { if (!MAP) MAP = await (await fetch('data/map.json')).json(); return MAP; }

// The olympiad's own logo, as supplied by Batu, on a white plate (the logos are on white).
export function plate(o, x, y, w, h, { r = 22, pad = 12, shadow = true, style = '' } = {}) {
  return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;background:#fff;${shadow ? 'box-shadow:0 10px 30px rgba(0,0,0,.25);' : ''}${style}">
    <img src="${o.logo}" style="position:absolute;left:${pad}px;top:${pad}px;width:${w - 2 * pad}px;height:${h - 2 * pad}px;object-fit:contain"></div>`;
}

export const tree = (x, y, w, style = '') => `<img src="assets/hml-tree-clean.png" class="abs" style="left:${x}px;top:${y}px;width:${w}px;${style}">`;

// A top-view plane pointing right, centred on 0,0, about 64 px long.
export const PLANE = 'M-22 -3 L2 -3 L-9 -21 L-1 -21 L15 -3 L27 -3 Q35 0 27 3 L15 3 L-1 21 L-9 21 L2 3 L-22 3 L-27 11 L-32 11 L-29 0 L-32 -11 L-27 -11 Z';

// Points on the map, in map units (1000 x 625); 'westEdge' leaves the map to the west (a final whose city is not known yet).
function pt(M, k) { return k === 'westEdge' ? [-30, 150] : M.cities[k]; }

// The arc between two points: a quadratic bowing up (towards the top of the frame).
function arc(a, b) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return { c: [mx, my - d * 0.32], a, b };
}
function qAt(s, u) { const v = 1 - u; return [v * v * s.a[0] + 2 * v * u * s.c[0] + u * u * s.b[0], v * v * s.a[1] + 2 * v * u * s.c[1] + u * u * s.b[1]]; }
function qTan(s, u) { return [2 * (1 - u) * (s.c[0] - s.a[0]) + 2 * u * (s.b[0] - s.c[0]), 2 * (1 - u) * (s.c[1] - s.a[1]) + 2 * u * (s.b[1] - s.c[1])]; }

// The dot map (land from Natural Earth) with the olympiad's route: dashed arcs, pins and city names, the plane at progress p (0..1).
export function mapSvg(o, { x, y, s, dot = '#ffffff', dotA = 0.18, line = AMBER, pin = AMBER, label = '#fff', p = 1, labelSize = 30, labelOffsets = {}, planeAt = null }) {
  const M = MAP, W = M.w * s, H = M.h * s, r = M.step * s * 0.36;
  let g = '';
  for (const [dx, dy] of M.dots) g += `<circle cx="${(dx * s).toFixed(1)}" cy="${(dy * s).toFixed(1)}" r="${r.toFixed(2)}"/>`;
  const P = o.route.map((k) => pt(M, k).map((v) => v * s));
  const segs = []; for (let i = 0; i + 1 < P.length; i++) segs.push(arc(P[i], P[i + 1]));
  const n = segs.length, prog = Math.max(0, Math.min(1, p)) * n;
  let path = '';
  segs.forEach((S, i) => {
    const u = Math.max(0, Math.min(1, prog - i));
    if (u <= 0) return;
    // draw the part of the arc up to u by sampling (keeps the dash pattern simple)
    let d = `M${S.a[0].toFixed(1)} ${S.a[1].toFixed(1)}`;
    for (let k = 1; k <= 40; k++) { const q = qAt(S, (k / 40) * u); d += ` L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }
    path += `<path d="${d}" fill="none" stroke="${line}" stroke-width="${(5 * Math.max(s, 0.7)).toFixed(1)}" stroke-dasharray="2 12" stroke-linecap="round"/>`;
  });
  let pins = '';
  o.route.forEach((k, i) => {
    if (k === 'westEdge') return;
    if (i > 0 && prog < i - 0.02) return;
    const [px, py] = P[i], off = labelOffsets[k] || [0, -26], first = i === 0;
    pins += `<circle cx="${px}" cy="${py}" r="${first ? 15 : 12}" fill="${pin}" opacity=".28"/><circle cx="${px}" cy="${py}" r="${first ? 8 : 7}" fill="${pin}" stroke="#fff" stroke-width="3"/>`;
    pins += `<text x="${px + off[0]}" y="${py + off[1]}" text-anchor="${off[2] || 'middle'}" font-family="Manrope" font-weight="800" font-size="${labelSize}" fill="${label}" paint-order="stroke" stroke="rgba(10,20,50,.55)" stroke-width="6" stroke-linejoin="round">${o.city[k]}</text>`;
  });
  // plane at the head of the route
  let plane = '';
  if (prog > 0 && !(prog >= n && !planeAt)) {
    const i = planeAt ? planeAt[0] : Math.min(n - 1, Math.floor(prog - 1e-6)), u = planeAt ? planeAt[1] : Math.min(1, prog - i), S = segs[i];
    const [hx, hy] = qAt(S, u), [tx, ty] = qTan(S, Math.max(0.001, u));
    const ang = Math.atan2(ty, tx) * 180 / Math.PI, sc = Math.max(0.8, s * 1.1);
    plane = `<g transform="translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${sc})"><path d="${PLANE}" fill="#fff" stroke="${NAVY}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
  }
  return `<svg class="abs" style="left:${x}px;top:${y}px;overflow:visible" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <g fill="${dot}" opacity="${dotA}">${g}</g>${path}${pins}${plane}</svg>`;
}

// Fine paper grain, as a background layer.
export const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 .55 0"/></filter><rect width="300" height="300" filter="url(#n)"/></svg>')}")`;

// A fake barcode (decoration).
export function barcode(x, y, w, h, color = NAVY, seed = 7) {
  let g = '', cx = 0, r = seed;
  while (cx < w) { r = (r * 9301 + 49297) % 233280; const bw = 2 + (r % 4) * 2; if ((r >> 3) % 3) g += `<rect x="${cx}" y="0" width="${bw}" height="${h}"/>`; cx += bw + 3; }
  return `<svg class="abs" style="left:${x}px;top:${y}px" width="${w}" height="${h}"><g fill="${color}">${g}</g></svg>`;
}

export { HML };
