// The eight foods, drawn in SVG (200x200 box), each in two states: the food as it is (the word) and the food turned into
// its idiom (cheese with a crown = big cheese, a cracked angry egg = bad egg, the sweet that is an eye = eye candy, ...).
// food(key, idiom, size, opts) returns an <svg>. opts.cut adds the die-cut white sticker border, opts.mono draws it in one ink
// (for the thermal-print receipt), opts.id keeps gradient ids unique when one page shows several.

export const INK = '#0d1c40', NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec';
const SW = 6;   // outline width
const o = `stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"`;

// small shared bits
const shine = (x, y, w, h, r = -20) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fff" opacity=".7" transform="rotate(${r} ${x} ${y})"/>`;
const spark = (x, y, s, c = AMBER) => `<path d="M${x} ${y - s}Q${x + s * .18} ${y - s * .18} ${x + s} ${y}Q${x + s * .18} ${y + s * .18} ${x} ${y + s}Q${x - s * .18} ${y + s * .18} ${x - s} ${y}Q${x - s * .18} ${y - s * .18} ${x} ${y - s}Z" fill="${c}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
const heart = (x, y, s, c = ORANGE, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s / 20})" d="M0 6C-4 -2 -16 -2 -16 8C-16 16 -6 22 0 27C6 22 16 16 16 8C16 -2 4 -2 0 6Z" fill="${c}" stroke="${INK}" stroke-width="${3.5 * 20 / s}" stroke-linejoin="round"/>`;
const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5.5" fill="${ORANGE}" opacity=".45"/>`;
const smile = (x, y, w = 14) => `<path d="M${x - w / 2} ${y}Q${x} ${y + w * .55} ${x + w / 2} ${y}" fill="none" ${o} stroke-width="5"/>`;
const dotEye = (x, y, r = 5.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .32}" fill="#fff"/>`;
const motion = (x, y, n = 3, l = 26, gap = 12, ang = 0) => {
  let s = ''; for (let i = 0; i < n; i++) s += `<path d="M${x} ${y + i * gap}h${-l + i * 6}" ${o} stroke-width="5" transform="rotate(${ang} ${x} ${y})"/>`;
  return s;
};

const D = {
  // ---------------------------------------------------------------- cheese → big cheese (a crown, sparkles)
  cheese(idiom, id) {
    let s = `<defs><linearGradient id="ch1${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe07a"/><stop offset="1" stop-color="#ffc93c"/></linearGradient>
      <linearGradient id="ch2${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffbe2e"/><stop offset="1" stop-color="#f29a12"/></linearGradient></defs>`;
    const y0 = idiom ? 18 : 0;
    s += `<g transform="translate(0 ${y0})">
      <path d="M28 108L154 62L176 108Z" fill="url(#ch1${id})" ${o}/>
      <path d="M28 108H176V166H28Z" fill="url(#ch2${id})" ${o}/>
      <ellipse cx="66" cy="132" rx="13" ry="11" fill="#e0870a"/><ellipse cx="66" cy="129" rx="13" ry="8" fill="#c97405" opacity=".55"/>
      <ellipse cx="118" cy="148" rx="9" ry="7.5" fill="#e0870a"/><ellipse cx="148" cy="124" rx="11" ry="9" fill="#e0870a"/>
      <circle cx="96" cy="122" r="5" fill="#e0870a"/><circle cx="160" cy="153" r="4.5" fill="#e0870a"/>
      <ellipse cx="128" cy="90" rx="9" ry="4.5" fill="#f2a51e"/><ellipse cx="96" cy="99" rx="6" ry="3" fill="#f2a51e"/>
      <path d="M34 114H170" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>
      ${shine(150, 76, 10, 3.5, -22)}`;
    if (idiom) s += `${dotEye(78, 146, 5)}${dotEye(112, 146, 5)}${smile(95, 152, 12)}${blush(64, 156)}${blush(126, 156)}`;
    s += `</g>`;
    if (idiom) s += `<g transform="translate(100 64) rotate(-8)">
      <path d="M-44 22L-50 -26L-24 -2L0 -36L24 -2L50 -26L44 22Z" fill="${AMBER}" ${o}/>
      <path d="M-44 22H44V34H-44Z" fill="#f29a12" ${o}/>
      <circle cx="0" cy="8" r="7" fill="${ORANGE}" stroke="${INK}" stroke-width="3.5"/><circle cx="-26" cy="12" r="4.5" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="26" cy="12" r="4.5" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <circle cx="-50" cy="-30" r="5" fill="${AMBER}" stroke="${INK}" stroke-width="3.5"/><circle cx="0" cy="-40" r="5" fill="${AMBER}" stroke="${INK}" stroke-width="3.5"/><circle cx="50" cy="-30" r="5" fill="${AMBER}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M-36 -8L-34 12" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>
      ${spark(26, 54, 11)}${spark(178, 40, 9)}${spark(182, 92, 6, '#fff')}`;
    return s;
  },
  // ---------------------------------------------------------------- egg → bad egg (cracked, angry)
  egg(idiom, id) {
    let s = `<defs><radialGradient id="eg${id}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#fbf3e2"/><stop offset="1" stop-color="#e8d6b4"/></radialGradient></defs>`;
    const egg = 'M100 22C142 22 166 86 166 122C166 160 138 182 100 182C62 182 34 160 34 122C34 86 58 22 100 22Z';
    s += `<path d="${egg}" fill="url(#eg${id})" ${o}/>${shine(74, 60, 13, 22, 24)}`;
    if (idiom) s += `<path d="M52 92L70 80L80 98L98 84L110 102L126 88L146 98" fill="none" ${o} stroke-width="5"/>
      <path d="M68 116L90 126M132 116L110 126" ${o} stroke-width="7"/>
      <path d="M78 132Q84 140 90 132M110 132Q116 140 122 132" fill="${INK}" ${o} stroke-width="5"/>
      <path d="M86 158Q100 148 114 158" fill="none" ${o} stroke-width="5.5"/>
      <path d="M154 54l10 -10M164 66l14 -4M146 42l2 -14" ${o} stroke-width="5" stroke="${ORANGE}"/>
      <path d="M36 50q8 -14 22 -8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".0"/>`;
    return s;
  },
  // ---------------------------------------------------------------- candy → eye candy (the sweet is an eye; hearts)
  candy(idiom, id) {
    let s = `<defs><radialGradient id="cd${id}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ff8a4c"/><stop offset="1" stop-color="#e2470f"/></radialGradient>
      <clipPath id="cc${id}"><circle cx="100" cy="104" r="46"/></clipPath></defs>`;
    s += `<path d="M58 104L18 74Q12 104 18 134Z" fill="${AMBER}" ${o}/><path d="M142 104L182 74Q188 104 182 134Z" fill="${AMBER}" ${o}/>
      <path d="M28 88L44 100M28 120L44 108M172 88L156 100M172 120L156 108" stroke="#e08e0b" stroke-width="4" stroke-linecap="round"/>`;
    if (!idiom) {
      s += `<circle cx="100" cy="104" r="46" fill="url(#cd${id})"/>
        <g clip-path="url(#cc${id})" fill="none" stroke="#fff" stroke-width="10" opacity=".9"><path d="M100 104m-30 0a30 30 0 0 1 60 0a22 22 0 0 1 -44 0a14 14 0 0 1 28 0"/></g>
        <circle cx="100" cy="104" r="46" fill="none" ${o}/>${shine(82, 80, 10, 5, -30)}`;
    } else {
      s += `<circle cx="100" cy="104" r="46" fill="#fff" ${o}/>
        <circle cx="100" cy="106" r="27" fill="url(#cd${id})" stroke="${INK}" stroke-width="4"/><circle cx="100" cy="106" r="13" fill="${INK}"/>
        <circle cx="108" cy="97" r="6" fill="#fff"/><circle cx="92" cy="114" r="3" fill="#fff"/>
        <path d="M62 74L52 60M80 62L76 46M100 58V42M120 62L124 46M138 74L148 60" ${o} stroke-width="5.5"/>
        ${heart(30, 30, 20, ORANGE, -16)}${heart(170, 22, 16, AMBER, 14)}${heart(178, 164, 13, ORANGE, 10)}${spark(24, 170, 9)}`;
    }
    return s;
  },
  // ---------------------------------------------------------------- cookie → smart cookie (glasses, a mortarboard)
  cookie(idiom, id) {
    let s = `<defs><radialGradient id="ck${id}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#e9b678"/><stop offset=".75" stop-color="#d6964f"/><stop offset="1" stop-color="#b8763a"/></radialGradient></defs>`;
    const cy = idiom ? 118 : 104;
    s += `<path d="M100 ${cy - 70}C142 ${cy - 72} 172 ${cy - 40} 170 ${cy}C172 ${cy + 40} 140 ${cy + 72} 100 ${cy + 70}C58 ${cy + 72} 28 ${cy + 40} 30 ${cy}C28 ${cy - 42} 60 ${cy - 70} 100 ${cy - 70}Z" fill="url(#ck${id})" ${o}/>`;
    const chips = idiom ? [[60, cy + 34, 8], [142, cy + 30, 9], [100, cy + 50, 7], [56, cy - 30, 6]] : [[70, cy - 30, 9], [120, cy - 36, 8], [96, cy, 10], [58, cy + 22, 8], [138, cy + 14, 9], [104, cy + 42, 8], [148, cy - 12, 6]];
    chips.forEach(([x, y, r]) => { s += `<path d="M${x - r} ${y + r * .3}Q${x - r * .6} ${y - r} ${x + r * .2} ${y - r * .8}Q${x + r * 1.1} ${y - r * .2} ${x + r * .6} ${y + r * .7}Q${x - r * .2} ${y + r * 1.1} ${x - r} ${y + r * .3}Z" fill="#5a3417"/>`; });
    s += `<circle cx="84" cy="${cy - 52}" r="3" fill="#b8763a"/><circle cx="150" cy="${cy + 40}" r="2.5" fill="#b8763a"/>${shine(70, cy - 46, 12, 5, -30)}`;
    if (idiom) s += `<g fill="#fff" fill-opacity=".35" ${o} stroke-width="5.5"><circle cx="76" cy="${cy - 2}" r="20"/><circle cx="124" cy="${cy - 2}" r="20"/></g>
      <path d="M96 ${cy - 4}Q100 ${cy - 10} 104 ${cy - 4}" fill="none" ${o} stroke-width="5"/>
      ${dotEye(76, cy - 2, 5)}${dotEye(124, cy - 2, 5)}${smile(100, cy + 26, 16)}
      <g transform="translate(100 ${cy - 74}) rotate(-6)"><path d="M-30 6V24Q0 36 30 24V6" fill="${NAVY}" ${o}/>
        <path d="M0 -20L64 0L0 20L-64 0Z" fill="${NAVY}" ${o}/><path d="M0 0L44 8V34" fill="none" stroke="${AMBER}" stroke-width="5" stroke-linecap="round"/>
        <path d="M38 34h12l-2 14h-8Z" fill="${AMBER}" ${o} stroke-width="3.5"/><circle cx="0" cy="0" r="5" fill="${AMBER}" stroke="${INK}" stroke-width="3"/></g>
      ${spark(176, 76, 9)}${spark(24, 92, 7, '#fff')}`;
    return s;
  },
  // ---------------------------------------------------------------- nuts → go nuts (spiral eyes, jumping, excited)
  nuts(idiom, id) {
    let s = `<defs><linearGradient id="nt${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1c98c"/><stop offset="1" stop-color="#c98f4a"/></linearGradient></defs>`;
    const pea = (tx, ty, r, sc, face) => {
      let p = `<g transform="translate(${tx} ${ty}) rotate(${r}) scale(${sc})">
        <path d="M0 -62C26 -62 36 -40 30 -22C26 -10 26 -2 32 10C42 32 28 64 0 64C-28 64 -42 32 -32 10C-26 -2 -26 -10 -30 -22C-36 -40 -26 -62 0 -62Z" fill="url(#nt${id})" ${o}/>
        <g stroke="#b07a3a" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-14 -44l6 6M6 -48l6 6M-18 -28l6 6M12 -30l6 6M-20 24l6 6M2 20l6 6M18 30l6 6M-10 44l6 6M10 48l6 6"/></g>
        ${shine(-14, -44, 6, 10, 20)}`;
      if (face === 'calm') p += `${dotEye(-10, 26, 4.5)}${dotEye(12, 26, 4.5)}${smile(1, 34, 10)}`;
      if (face === 'nuts') p += `<g fill="none" ${o} stroke-width="3.5"><path d="M-12 24m-8 0a8 8 0 1 1 8 8a5 5 0 1 1 -5 -5a2 2 0 1 1 2 2"/><path d="M14 24m-8 0a8 8 0 1 1 8 8a5 5 0 1 1 -5 -5a2 2 0 1 1 2 2"/></g>
        <path d="M-10 40Q1 58 12 40Z" fill="${ORANGE}" ${o} stroke-width="4"/>`;
      return p + '</g>';
    };
    if (!idiom) s += pea(100, 102, -18, 1.18, 'none') + `<path d="M100 40" />`;
    else s += pea(96, 94, 16, 1.12, 'nuts') + `<path d="M58 184h24M66 194h12" ${o} stroke-width="5" opacity=".5"/>
      <path d="M30 40l12 10M22 70l16 2M170 34l-12 12M180 64l-16 4" ${o} stroke-width="5"/>
      <text x="150" y="176" font-family="Montserrat" font-weight="900" font-size="40" fill="${ORANGE}" stroke="${INK}" stroke-width="4" paint-order="stroke" transform="rotate(12 160 160)">!!</text>
      ${spark(30, 116, 8)}`;
    return s;
  },
  // ---------------------------------------------------------------- butter → butterfingers (a buttery hand drops a cup)
  butter(idiom, id) {
    let s = `<defs><linearGradient id="bt1${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1a8"/><stop offset="1" stop-color="#ffe066"/></linearGradient>
      <linearGradient id="bt2${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd84a"/><stop offset="1" stop-color="#f4bf2a"/></linearGradient></defs>`;
    if (!idiom) {
      s += `<path d="M18 150Q100 196 182 150L176 140Q100 176 24 140Z" fill="#dfe8f5" ${o}/>
        <path d="M14 140Q100 182 186 140Q100 112 14 140Z" fill="#fff" ${o}/>
        <path d="M44 92L120 72L164 92L88 116Z" fill="url(#bt1${id})" ${o}/>
        <path d="M44 92L88 116V150L44 128Z" fill="#f4c43a" ${o}/><path d="M88 116L164 92V126L88 150Z" fill="url(#bt2${id})" ${o}/>
        <path d="M96 72q20 -22 40 -6q-14 -4 -22 8" fill="#fff1a8" ${o} stroke-width="4.5"/>
        ${shine(78, 94, 12, 3.5, -16)}<path d="M100 124V140" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
    } else {
      // an open hand, fingers dripping with butter; a mug tumbling out of it
      s += `<g transform="translate(96 60) rotate(-10)">
        <path d="M-40 34C-44 10 -42 -18 -36 -40C-34 -48 -24 -48 -23 -40L-20 -8L-14 -50C-12 -60 0 -60 0 -50L0 -10L8 -48C10 -58 22 -56 21 -46L16 -6L28 -36C31 -44 42 -40 40 -32L28 22C24 44 6 56 -12 56C-28 56 -38 48 -40 34Z" fill="#f6cfa8" ${o}/>
        <path d="M-40 34C-48 28 -58 18 -58 8C-58 0 -50 -2 -44 4L-36 16" fill="#f6cfa8" ${o}/>
        <path d="M-37 -42q2 10 -4 14q4 8 2 14q-6 -8 -4 -16Z M-12 -54q2 10 -4 16q6 6 2 14q-6 -10 -3 -18Z M10 -50q2 10 -3 16q5 6 2 14q-6 -9 -3 -18Z M30 -36q1 8 -4 12q4 6 1 11q-5 -7 -2 -14Z" fill="#ffd84a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></g>
        <g transform="translate(136 146) rotate(32)"><path d="M-26 -26H22V20Q22 32 10 32H-14Q-26 32 -26 20Z" fill="${NAVY}" ${o}/>
          <path d="M22 -14Q40 -14 40 2Q40 16 22 14" fill="none" ${o}/><path d="M-26 -14H22" stroke="${AMBER}" stroke-width="5"/>
          <path d="M-18 -8V18" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/></g>
        <path d="M170 110q-2 -12 8 -18M184 124q8 -6 14 0M150 102q0 -12 8 -16" fill="none" ${o} stroke-width="4.5" stroke="${ORANGE}"/>
        ${motion(110, 116, 3, 22, 13, 32)}
        <path d="M54 140q-4 10 0 14q6 -2 4 -10Z M70 156q-3 8 0 11q5 -2 3 -8Z" fill="#ffd84a" stroke="${INK}" stroke-width="3.5"/>`;
    }
    return s;
  },
  // ---------------------------------------------------------------- bread and butter (toast with butter; coins)
  bread(idiom, id) {
    let s = `<defs><linearGradient id="br${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3b6"/><stop offset="1" stop-color="#f1cd8f"/></linearGradient></defs>`;
    const bx = idiom ? -18 : 0;
    s += `<g transform="translate(${bx} 0)"><path d="M44 176V92C24 88 20 60 34 44C50 24 80 26 100 30C120 26 150 24 166 44C180 60 176 88 156 92V176Z" fill="#c57a2e" ${o}/>
      <path d="M58 166V88C42 84 40 66 50 56C62 42 84 44 100 47C116 44 138 42 150 56C160 66 158 84 142 88V166Z" fill="url(#br${id})"/>
      <g fill="#e2b06a"><circle cx="76" cy="130" r="3"/><circle cx="120" cy="146" r="2.5"/><circle cx="92" cy="152" r="2"/><circle cx="130" cy="116" r="2.5"/></g>
      <path d="M70 86Q96 72 124 76Q138 84 132 100Q118 104 112 100Q110 116 100 116Q92 116 92 104Q80 108 74 102Q64 96 70 86Z" fill="#ffe066" ${o} stroke-width="5"/>
      <path d="M82 86Q100 80 116 82" fill="none" stroke="#fff6c8" stroke-width="5" stroke-linecap="round"/>
      <path d="M104 92q8 -2 12 2" fill="none" stroke="#f4bf2a" stroke-width="4" stroke-linecap="round"/>
      ${shine(92, 84, 10, 3, -12)}</g>`;
    if (idiom) {
      const coin = (x, y) => `<ellipse cx="${x}" cy="${y + 7}" rx="26" ry="10" fill="#e0870a" ${o} stroke-width="5"/><ellipse cx="${x}" cy="${y}" rx="26" ry="10" fill="${AMBER}" ${o} stroke-width="5"/>`;
      s += coin(160, 176) + coin(160, 160) + coin(160, 144) + coin(160, 128);
      s += `<g transform="translate(164 82)"><circle r="26" fill="${AMBER}" ${o}/><circle r="18" fill="none" stroke="#e0870a" stroke-width="3.5"/>
        <text x="0" y="12" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="32" fill="${INK}">₮</text></g>
        ${spark(132, 40, 9)}${spark(190, 46, 6, '#fff')}`;
    }
    return s;
  },
  // ---------------------------------------------------------------- ice → break the ice (a cracked cube, a chip flying off)
  ice(idiom, id) {
    let s = `<defs><linearGradient id="ic1${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9f7ff"/><stop offset="1" stop-color="#b8e2fb"/></linearGradient>
      <linearGradient id="ic2${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe6fd"/><stop offset="1" stop-color="#83c5ef"/></linearGradient>
      <linearGradient id="ic3${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fd6f7"/><stop offset="1" stop-color="#5eaee6"/></linearGradient></defs>`;
    s += `<path d="M30 72L104 46L172 70L98 98Z" fill="url(#ic1${id})" ${o}/>
      <path d="M30 72L98 98V176L30 146Z" fill="url(#ic2${id})" ${o}/><path d="M98 98L172 70V146L98 176Z" fill="url(#ic3${id})" ${o}/>
      <path d="M42 86V128M52 90V112" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M60 70L102 56" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;
    if (idiom) s += `<path d="M112 92L124 112L114 126L132 142L124 168" fill="none" ${o} stroke-width="5"/><path d="M124 112L146 106M114 126L102 132" fill="none" ${o} stroke-width="4"/>
      <path d="M50 96L62 110L58 124L70 134" fill="none" ${o} stroke-width="4.5"/>
      <g transform="translate(176 34) rotate(24)"><path d="M-14 -8L10 -14L16 8L-6 14Z" fill="url(#ic1${id})" ${o} stroke-width="4.5"/></g>
      <g transform="translate(30 30) rotate(-30)"><path d="M-9 -5L7 -9L10 6L-4 9Z" fill="url(#ic2${id})" ${o} stroke-width="4"/></g>
      <path d="M150 50l10 -12M164 58l14 -4M136 40l0 -14" ${o} stroke-width="4.5" stroke="${ORANGE}"/>`;
    return s;
  },
};

let uid = 0;
export function food(key, idiom = false, size = 200, opts = {}) {
  const id = (opts.id || 'f') + (uid++);
  let inner = D[key](idiom, id);
  const pad = opts.cut ? 16 : 0;
  let filt = '';
  if (opts.cut) {
    filt = `<filter id="cut${id}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${opts.cut}" result="d"/>
      <feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    inner = `<g filter="url(#cut${id})">${inner}</g>`;
  }
  if (opts.mono) inner = `<g filter="url(#mono${id})">${inner}</g>`, filt += `<filter id="mono${id}"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="discrete" tableValues="0.1 0.1 0.55 1 1"/><feFuncG type="discrete" tableValues="0.1 0.1 0.55 1 1"/><feFuncB type="discrete" tableValues="0.12 0.12 0.57 1 1"/></feComponentTransfer></filter>`;
  return `<svg width="${size}" height="${size}" viewBox="${-pad} ${-pad} ${200 + pad * 2} ${200 + pad * 2}" style="display:block;overflow:visible${opts.style ? ';' + opts.style : ''}"><defs>${filt}</defs>${inner}</svg>`;
}
export const KEYS = ['cheese', 'egg', 'candy', 'cookie', 'nuts', 'butter', 'bread', 'ice'];
