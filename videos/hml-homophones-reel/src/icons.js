// The sixteen pictures, one per word, drawn once and rendered three ways: as neon tubes (look A), as layered paper-cut (look B)
// and as enamel on a coin (look C). Each picture is a list of parts in a 200x200 box: d = the SVG path, f = its colour role
// (a orange, b amber, c cream, n navy, u blue, g green, k dark) or null for a line only, w = a thicker line (x w).
export const ICONS = {
  // weak: a battery nearly empty
  weak: [
    { d: 'M30 66Q30 58 38 58L152 58Q160 58 160 66L160 134Q160 142 152 142L38 142Q30 142 30 134Z', f: 'c' },
    { d: 'M160 84L170 84Q175 84 175 89L175 111Q175 116 170 116L160 116Z', f: 'c' },
    { d: 'M44 74L68 74L68 126L44 126Z', f: 'a' },
    { d: 'M112 76L104 100L120 100L110 124', f: null },
  ],
  // week: a calendar page with a 7
  week: [
    { d: 'M36 54Q36 44 46 44L154 44Q164 44 164 54L164 166Q164 176 154 176L46 176Q36 176 36 166Z', f: 'c' },
    { d: 'M36 54Q36 44 46 44L154 44Q164 44 164 54L164 80L36 80Z', f: 'a' },
    { d: 'M70 30L70 58', f: null, w: 1.3 }, { d: 'M130 30L130 58', f: null, w: 1.3 },
    { d: 'M78 102L124 102L96 156', f: null, w: 1.2 },
  ],
  // meat: a drumstick
  meat: [
    { d: 'M96 120L70 146C74 156 66 166 56 162C52 172 38 170 38 158C28 158 26 144 36 140C34 128 48 126 54 134L82 108Z', f: 'c' },
    { d: 'M150 36C178 52 178 98 152 118C134 132 112 134 96 126C84 120 74 108 72 94C68 72 84 48 106 38C120 32 138 30 150 36Z', f: 'a' },
    { d: 'M118 52C136 50 152 62 154 78', f: null },
  ],
  // meet: two people side by side
  meet: [
    { d: 'M28 168C28 126 54 110 72 110C90 110 114 126 114 168Z', f: 'a' },
    { d: 'M50 74A22 22 0 1 0 94 74A22 22 0 1 0 50 74Z', f: 'a' },
    { d: 'M86 168C86 126 110 110 128 110C146 110 172 126 172 168Z', f: 'b' },
    { d: 'M106 74A22 22 0 1 0 150 74A22 22 0 1 0 106 74Z', f: 'b' },
    { d: 'M100 22L100 38', f: null }, { d: 'M82 30L90 42', f: null }, { d: 'M118 30L110 42', f: null },
  ],
  // sale: a price tag with %
  sale: [
    { d: 'M44 44L104 44L164 104Q170 110 164 116L116 164Q110 170 104 164L44 104Z', f: 'a' },
    { d: 'M60 70A10 10 0 1 0 80 70A10 10 0 1 0 60 70Z', f: 'c' },
    { d: 'M64 64C46 46 34 32 26 18', f: null },
    { d: 'M96 132L132 96', f: null },
    { d: 'M90 102A8 8 0 1 0 106 102A8 8 0 1 0 90 102Z', f: 'c' },
    { d: 'M120 126A8 8 0 1 0 136 126A8 8 0 1 0 120 126Z', f: 'c' },
  ],
  // sail: a sailing boat
  sail: [
    { d: 'M34 136L166 136L148 164Q146 168 140 168L60 168Q54 168 52 164Z', f: 'n' },
    { d: 'M100 26L100 136', f: null },
    { d: 'M106 34L106 124L162 124Z', f: 'c' },
    { d: 'M94 48L94 124L46 124Z', f: 'a' },
    { d: 'M100 26L118 32L100 38', f: 'a' },
    { d: 'M22 184Q34 176 46 184T70 184T94 184T118 184T142 184T166 184', f: null },
  ],
  // flower
  flower: [
    { d: 'M100 104L100 184', f: null, w: 1.2 },
    { d: 'M100 156C112 134 140 128 158 134C148 158 120 168 100 156Z', f: 'g' },
    ...[[128, 76], [114, 100.2], [86, 100.2], [72, 76], [86, 51.8], [114, 51.8]].map(([x, y]) => ({ d: `M${x - 20} ${y}A20 20 0 1 0 ${x + 20} ${y}A20 20 0 1 0 ${x - 20} ${y}Z`, f: 'a' })),
    { d: 'M84 76A16 16 0 1 0 116 76A16 16 0 1 0 84 76Z', f: 'b' },
  ],
  // flour: a sack with an ear of wheat
  flour: [
    { d: 'M58 64C50 100 44 140 50 170Q52 178 60 178L140 178Q148 178 150 170C156 140 150 100 142 64Z', f: 'c' },
    { d: 'M58 64C50 52 46 40 52 30C66 36 80 40 100 40C120 40 134 36 148 30C154 40 150 52 142 64Z', f: 'c' },
    { d: 'M56 66C80 76 120 76 144 66', f: null, w: 1.2 },
    { d: 'M100 164L100 94', f: null },
    { d: 'M100 98C94 88 94 78 100 68C106 78 106 88 100 98Z', f: 'b' },
    { d: 'M100 112C88 108 84 98 86 90C96 92 102 102 100 112Z', f: 'b' }, { d: 'M100 112C112 108 116 98 114 90C104 92 98 102 100 112Z', f: 'b' },
    { d: 'M100 134C88 130 84 120 86 112C96 114 102 124 100 134Z', f: 'b' }, { d: 'M100 134C112 130 116 120 114 112C104 114 98 124 100 134Z', f: 'b' },
  ],
  // break: a plate cracked in two
  break: [
    { d: 'M98 30A70 70 0 0 0 98 170L86 142L102 116L84 90L100 62Z', f: 'c' },
    { d: 'M114 36A70 70 0 0 1 114 176L102 148L118 122L100 96L116 68Z', f: 'c' },
    { d: 'M96 54A48 48 0 0 0 90 146', f: null }, { d: 'M118 60A48 48 0 0 1 112 152', f: null },
    { d: 'M156 26L170 18L168 36Z', f: 'b' }, { d: 'M106 14L108 2', f: null }, { d: 'M128 20L136 10', f: null },
  ],
  // brake: a disc brake with its calliper
  brake: [
    { d: 'M30 104A64 64 0 1 0 158 104A64 64 0 1 0 30 104Z', f: 'c' },
    { d: 'M74 104A20 20 0 1 0 114 104A20 20 0 1 0 74 104Z', f: 'b' },
    ...[[130.4, 125], [94, 146], [57.6, 125], [57.6, 83], [94, 62], [130.4, 83]].map(([x, y]) => ({ d: `M${x - 6} ${y}A6 6 0 1 0 ${x + 6} ${y}A6 6 0 1 0 ${x - 6} ${y}Z`, f: 'k' })),
    { d: 'M138 44C180 62 186 136 148 164L132 148C160 126 158 82 128 62Z', f: 'a' },
  ],
  // mail: an envelope
  mail: [
    { d: 'M28 62Q28 52 38 52L162 52Q172 52 172 62L172 142Q172 152 162 152L38 152Q28 152 28 142Z', f: 'c' },
    { d: 'M32 58L100 112L168 58Z', f: 'a' },
    { d: 'M34 146L82 102', f: null }, { d: 'M166 146L118 102', f: null },
  ],
  // male: the male sign
  male: [
    { d: 'M36 120A46 46 0 1 0 128 120A46 46 0 1 0 36 120ZM52 120A30 30 0 1 1 112 120A30 30 0 1 1 52 120Z', f: 'a', rule: 'evenodd' },
    { d: 'M112 88L150 50', f: null, w: 2.2 },
    { d: 'M122 38L166 34L162 78Z', f: 'a' },
  ],
  // blue: a drop of blue paint
  blue: [
    { d: 'M100 26C100 26 48 92 48 124C48 154 72 176 100 176C128 176 152 154 152 124C152 92 100 26 100 26Z', f: 'u' },
    { d: 'M74 126C74 144 84 156 98 160', f: null },
    { d: 'M156 58C156 58 144 74 144 82C144 88 150 92 156 92C162 92 168 88 168 82C168 74 156 58 156 58Z', f: 'u' },
  ],
  // blew: a candle just blown out, the wind still blowing
  blew: [
    { d: 'M62 176L138 176Q140 188 128 190L72 190Q60 188 62 176Z', f: 'b' },
    { d: 'M82 104L118 104L118 176L82 176Z', f: 'c' },
    { d: 'M100 104L100 92', f: null },
    { d: 'M100 86C86 74 114 64 100 50C88 38 108 30 102 16', f: null },
    { d: 'M20 62L58 62C70 62 72 48 62 44', f: null }, { d: 'M12 86L72 86', f: null }, { d: 'M22 110L54 110C66 110 68 124 58 128', f: null },
  ],
  // hear: an ear and sound
  hear: [
    { d: 'M106 32C74 32 52 56 52 88C52 108 62 118 68 130C74 144 80 166 102 166C116 166 126 156 128 142C130 128 122 120 126 106C132 90 138 78 136 66C132 46 122 32 106 32Z', f: 'c' },
    { d: 'M116 92C118 74 106 62 92 62C78 62 70 74 72 86', f: null },
    { d: 'M92 84C102 84 106 94 100 104C96 112 88 112 88 120', f: null },
    { d: 'M152 72C164 84 164 110 152 122', f: null }, { d: 'M168 58C188 80 188 114 168 136', f: null },
  ],
  // here: a map pin
  here: [
    { d: 'M54 176C54 166 146 166 146 176C146 186 54 186 54 176Z', f: 'b' },
    { d: 'M100 22C70 22 48 44 48 74C48 110 100 166 100 166C100 166 152 110 152 74C152 44 130 22 100 22Z', f: 'a' },
    { d: 'M80 74A20 20 0 1 0 120 74A20 20 0 1 0 80 74Z', f: 'c' },
  ],
};

export const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec', INK = '#0d1c40';
const PAPER = { a: '#f2581f', b: '#ffb02e', c: '#fbf6ec', n: '#14295a', u: '#2f7fe0', g: '#3f9b5a', k: '#14295a' };

let uid = 0;
// Neon tubes: every part's outline as a glass tube. lit 0..1 (0 = the unlit glass), draw 0..1 (how much of each tube is drawn).
// The halo colour comes from the part's role; the core is near white.
const NEON = { a: ['#ff5a1f', '#ffe3d4'], b: ['#ffae22', '#fff1cf'], c: ['#ff8a3d', '#fff4e8'], n: ['#ffae22', '#fff1cf'], u: ['#2f9bff', '#e2f3ff'], g: ['#38d27a', '#e4ffef'], k: ['#ff8a3d', '#fff4e8'] };
export function neon(key, size, { lit = 1, draw = 1, tube = 6.5, hue = null } = {}) {
  const id = 'ng' + (uid++), parts = ICONS[key];
  const dash = (draw < 1) ? `stroke-dasharray="1 1" stroke-dashoffset="${(1 - draw).toFixed(4)}"` : '';
  const path = (p, col, w) => `<path d="${p.d}" pathLength="1" ${dash} fill="none" stroke="${col}" stroke-width="${(w * (p.w || 1)).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let glass = '', halo = '', core = '';
  for (const p of parts) {
    const [h, c] = NEON[hue || p.f || 'c'];
    glass += path(p, 'rgba(235,240,255,.16)', tube + 1.5) + path(p, 'rgba(255,255,255,.28)', 1.2);
    halo += path(p, h, tube + 2);
    core += path(p, c, tube * 0.55);
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" style="overflow:visible">
    <defs><filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b1"/><feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b2"/><feGaussianBlur in="SourceGraphic" stdDeviation="22" result="b3"/>
    <feMerge><feMergeNode in="b3"/><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g opacity="${(1 - lit * 0.6).toFixed(3)}">${glass}</g>
    <g opacity="${lit}" filter="url(#${id})">${halo}</g><g opacity="${lit}">${core}</g></svg>`;
}

// Paper-cut: each part cut from coloured card, stacked with a soft shadow under each layer; lines are cut navy strips.
export function paper(key, size, { shadow = 1 } = {}) {
  const id = 'pp' + (uid++), parts = ICONS[key];
  let g = '';
  parts.forEach((p, i) => {
    if (p.f) g += `<path d="${p.d}" fill="${PAPER[p.f]}" ${p.rule ? `fill-rule="${p.rule}"` : ''} filter="url(#${id})"/>`;
    else g += `<path d="${p.d}" fill="none" stroke="${NAVY}" stroke-width="${7 * (p.w || 1)}" stroke-linecap="round" stroke-linejoin="round" filter="url(#${id})"/>`;
  });
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" style="overflow:visible">
    <defs><filter id="${id}" filterUnits="userSpaceOnUse" x="-60" y="-60" width="320" height="320"><feDropShadow dx="2.5" dy="4" stdDeviation="${3 * shadow}" flood-color="#0d1c40" flood-opacity=".38"/></filter></defs>${g}</svg>`;
}

// Enamel: flat colour fields inside raised gold lines (an enamel badge).
export function enamel(key, size, { line = 7 } = {}) {
  const id = 'en' + (uid++), parts = ICONS[key];
  let fills = '', lines = '';
  parts.forEach((p) => {
    if (p.f) fills += `<path d="${p.d}" fill="${PAPER[p.f]}" ${p.rule ? `fill-rule="${p.rule}"` : ''}/>`;
    lines += `<path d="${p.d}" fill="none" stroke="url(#${id})" stroke-width="${line * (p.w || 1) * (p.f ? 1 : 1.25)}" stroke-linecap="round" stroke-linejoin="round" ${p.rule ? `fill-rule="${p.rule}"` : ''}/>`;
  });
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" style="overflow:visible">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".35" stop-color="#e2b350"/><stop offset=".7" stop-color="#9c6b1c"/><stop offset="1" stop-color="#f0cf78"/></linearGradient></defs>
    ${fills}<g style="filter:drop-shadow(0 1.5px 0 rgba(0,0,0,.35))">${lines}</g></svg>`;
}
