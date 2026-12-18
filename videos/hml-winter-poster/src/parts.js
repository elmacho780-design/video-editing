// Shared pieces: brand colours, a seeded random, the HML tree, paper grain, kids' cut-paper snowflakes, text measuring.
export const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec', INK = '#0d1c40';
export const CX = 500;                                   // centre of the safe text column (x 60-940)
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (p) => 1 - Math.pow(1 - clamp(p), 3);
export const back = (p, s = 1.8) => { p = clamp(p); return 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); };
export function rng(seed) { let s = (seed * 9301 + 49297) >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
let mctx;
export function tw(text, font) { mctx = mctx || document.createElement('canvas').getContext('2d'); mctx.font = font; return mctx.measureText(text).width; }
// the largest font size (up to max) at which text fits in w
export const fitSize = (text, weight, family, max, w) => Math.min(max, Math.floor(max * w / tw(text, `${weight} ${max}px ${family}`)));

export const tree = (x, y, w, style = '') => `<img src="assets/hml-tree-clean.png" class="abs" style="left:${x}px;top:${y}px;width:${w}px;${style}">`;
// single quotes outside, so it can sit inside a style="..." attribute (the SVG's own double quotes are encoded)
export const GRAIN = `url('data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 .5 0"/></filter><rect width="300" height="300" filter="url(#n)"/></svg>')}')`;

// A kids' cut-paper snowflake: a square folded into a 30-degree wedge, notches and holes cut, unfolded (6-fold, mirrored).
// Returns an <svg> centred on its own middle (viewBox -R..R). `open` 0..1 unfolds it (for the animation): 0 = a folded wedge.
export function snowflake(R, seed, { fill = CREAM, open = 1, tape = true, id = `sf${seed}_${Math.round(R)}` } = {}) {
  const r = rng(seed), tipP = 1 + r() * 1.5, base = 0.8 + r() * 0.1, scN = [24, 36, 48][Math.floor(r() * 3)], scA = 0.04 + r() * 0.04;
  let outline = '';
  for (let i = 0; i <= 360; i++) {
    const th = (i / 360) * 2 * Math.PI, rr = R * (base + (1 - base) * Math.pow(Math.abs(Math.cos(3 * th)), tipP) - scA * Math.abs(Math.sin((scN * th) / 2)));
    outline += `${i ? 'L' : 'M'}${(rr * Math.cos(th)).toFixed(1)} ${(rr * Math.sin(th)).toFixed(1)}`;
  }
  // holes in one 30-degree wedge (angle from the arm's axis), then mirrored and turned six times
  const holes = [], n = 7 + Math.floor(r() * 4);
  for (let i = 0; i < n; i++) {
    const edge = i < 2, rho = edge ? R * (0.86 + 0.08 * r()) : R * (0.2 + 0.6 * ((i - 2) / (n - 2)) + 0.08 * r()), phi = 0.08 + r() * 0.36, a = R * (0.05 + 0.07 * r()), b = R * (0.035 + 0.05 * r()), ty = edge ? 1 : Math.floor(r() * 4);
    const sh = ty === 0 ? `<path d="M${-a} ${-b} L${a} 0 L${-a} ${b}Z"/>` : ty === 1 ? `<path d="M${-a} 0 L0 ${-b} L${a} 0 L0 ${b}Z"/>`
      : ty === 2 ? `<circle r="${b * 1.1}"/>` : `<rect x="${-a}" y="${-b / 3}" width="${2 * a}" height="${(2 * b) / 3}" rx="${b / 3}"/>`;
    holes.push(`<g transform="translate(${(rho * Math.cos(phi)).toFixed(1)} ${(rho * Math.sin(phi)).toFixed(1)}) rotate(${((phi * 180) / Math.PI).toFixed(1)})">${sh}</g>`);
  }
  const axis = r() < 0.6 ? `<path d="M${R * 0.3} 0 L${R * 0.42} ${-R * 0.04} L${R * 0.54} 0 L${R * 0.42} ${R * 0.04}Z"/>` : '';
  let cut = '';
  for (let k = 0; k < 6; k++) for (const s of [1, -1]) cut += `<g transform="rotate(${k * 60}) scale(1 ${s})">${holes.join('')}${s === 1 ? axis : ''}</g>`;
  const hex = R * (0.07 + 0.05 * r());
  cut += `<path d="${[...Array(6)].map((_, k) => `${k ? 'L' : 'M'}${(hex * Math.cos((k * Math.PI) / 3 + Math.PI / 6)).toFixed(1)} ${(hex * Math.sin((k * Math.PI) / 3 + Math.PI / 6)).toFixed(1)}`).join('')}Z"/>`;
  // unfolding: a wedge that opens into the full flake
  const ang = 30 + 330 * ease(open), clip = open >= 1 ? '' : `<clipPath id="${id}c"><path d="M0 0 L${R * 1.2} 0 A${R * 1.2} ${R * 1.2} 0 ${ang > 180 ? 1 : 0} 0 ${(R * 1.2 * Math.cos((-ang * Math.PI) / 180)).toFixed(1)} ${(R * 1.2 * Math.sin((-ang * Math.PI) / 180)).toFixed(1)}Z"/></clipPath>`;
  const tp = tape ? `<rect x="${-R * 0.16}" y="${-R * 1.02}" width="${R * 0.32}" height="${R * 0.2}" fill="rgba(255,250,232,.55)" transform="rotate(${(r() * 16 - 8).toFixed(1)} 0 ${-R * 0.92})"/>` : '';
  return `<svg viewBox="${-R * 1.1} ${-R * 1.1} ${R * 2.2} ${R * 2.2}" width="${R * 2.2}" height="${R * 2.2}" style="overflow:visible">
    <defs><mask id="${id}m" maskUnits="userSpaceOnUse" x="${-R * 1.2}" y="${-R * 1.2}" width="${R * 2.4}" height="${R * 2.4}"><path d="${outline}" fill="#fff"/><g fill="#000">${cut}</g></mask>${clip}
    <pattern id="${id}g" width="300" height="300" patternUnits="userSpaceOnUse"><image href="${GRAIN.slice(5, -2)}" width="300" height="300"/></pattern></defs>
    <g ${clip ? `clip-path="url(#${id}c)"` : ''} transform="rotate(-90)"><g mask="url(#${id}m)"><rect x="${-R * 1.2}" y="${-R * 1.2}" width="${R * 2.4}" height="${R * 2.4}" fill="${fill}"/>
    <rect x="${-R * 1.2}" y="${-R * 1.2}" width="${R * 2.4}" height="${R * 2.4}" fill="url(#${id}g)" opacity=".5" style="mix-blend-mode:multiply"/></g></g>${open >= 1 ? tp : ''}</svg>`;
}
