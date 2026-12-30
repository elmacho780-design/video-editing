// Three candidate looks for the homophones Reel (one 16.5 s selfie take: she says eight pairs of English words that sound the
// same, one word a second: weak week, meat meet, sale sail, flower flour, break brake, mail male, blue blew, hear here),
// shown on five beats of the real take and the end card (style frames for Batu).
// The take was filmed mirrored (the front camera, like the IELTS and food idioms takes of the same teacher) and is shown flipped back.
// Layout shared by all three looks (1080x1920, flipped; her head is at about x 330-850, its top at y 700, eyes at y 920-1050):
//   top    y 232-690, x 40-940: the pair (both words, the letters that differ picked out, the sound, the meanings)
//   left   x 40-340, y 720-1020: the picture of the word she has just said, on the dark window beside her head
//   end    the full frame (after the take): all eight pairs on one page to save, HML, @hml_english
// Safe zones: nothing key in the top 220 px, the bottom 380 px (y > 1540) or the right 140 px (x > 940), nothing on her face.
// All Mongolian here is Claude's, for Batu to check.
import { ICONS, neon, paper, enamel, NAVY, ORANGE, AMBER, CREAM, INK } from './icons.js';

// the eight pairs: a, b = the words in the order she says them, ma, mb = their Mongolian, ipa = the one sound (British)
export const P = [
  { a: 'weak', b: 'week', ma: 'сул дорой', mb: 'долоо хоног', ipa: '/wiːk/' },
  { a: 'meat', b: 'meet', ma: 'мах', mb: 'уулзах', ipa: '/miːt/' },
  { a: 'sale', b: 'sail', ma: 'хямдрал', mb: 'дарвуул', ipa: '/seɪl/' },
  { a: 'flower', b: 'flour', ma: 'цэцэг', mb: 'гурил', ipa: '/ˈflaʊə/' },
  { a: 'break', b: 'brake', ma: 'эвдэх, хагалах', mb: 'тоормос', ipa: '/breɪk/' },
  { a: 'mail', b: 'male', ma: 'шуудан', mb: 'эрэгтэй', ipa: '/meɪl/' },
  { a: 'blue', b: 'blew', ma: 'цэнхэр', mb: 'үлээсэн', ipa: '/bluː/' },
  { a: 'hear', b: 'here', ma: 'сонсох', mb: 'энд', ipa: '/hɪə/' },
];
export const T = { title: 'HOMOPHONES', titleMn: 'ижил дуудлагатай үгс', save: 'Хадгалаад аваарай!', ig: '@hml_english', phones: ['9930 4451', '8888 3351'] };
// the part of each word that differs from its twin: [before, the letters that differ, after]
export function split(w, o) {
  let i = 0; while (i < w.length && i < o.length && w[i] === o[i]) i++;
  let j = 0; while (j < w.length - i && j < o.length - i && w[w.length - 1 - j] === o[o.length - 1 - j]) j++;
  return [w.slice(0, i), w.slice(i, w.length - j), w.slice(w.length - j)];
}
// beats: 0 weak, the hook (0.47 s); 1 week arriving (1.13 s); 2 meat, meet (3.5 s); 3 into flower (6.2 s); 4 break, brake (10.0 s); 5 the end card
export const BEATS = [
  { img: 'frames/f_00014.jpg', i: 0, ph: 'A' }, { img: 'frames/f_00034.jpg', i: 0, ph: 'B', p: 0.5 },
  { img: 'frames/f_00105.jpg', i: 1, ph: 'both' }, { img: 'frames/f_00186.jpg', i: 3, ph: 'in', p: 0.5 },
  { img: 'frames/f_00300.jpg', i: 4, ph: 'both' }, { img: 'frames/f_00495.jpg', end: true },
];

const GRAIN = (o = .35, c = '.35  0 0 0 0 .3  0 0 0 0 .25') => `url('data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 ${c}  0 0 0 ${o} 0"/></filter><rect width="260" height="260" filter="url(#n)"/></svg>`)}')`;
const tree = (x, y, w, extra = '') => `<img src="assets/hml-tree.png" class="abs" style="left:${x}px;top:${y}px;width:${w}px;${extra}">`;

// ===================================================================================================== A: Neon sign
const neoWord = (w, o, { lit = 1, n = 99, half = -1 } = {}) => {
  const [p, m, s] = split(w, o); let h = '', k = 0;
  for (const [txt, cls] of [[p, 't-o'], [m, 't-a'], [s, 't-o']]) for (const ch of txt) {
    const on = lit && (k < n), fl = k === half;
    h += `<span class="${on || fl ? cls : 't-off'}" style="${fl ? 'opacity:.55' : ''}">${ch}</span>`; k++;
  }
  return h.replace(/(<span class="t-a"[^>]*>[^<]*<\/span>)+/, (x) => `<span class="${lit ? 'uA' : ''}">${x}</span>`);
};
const A = {
  name: 'A · Neon sign',
  about: 'The office at night, so the pair is a neon sign on smoked navy glass above her head: the first word lights up as she says it, its twin waits in dark glass tubes and flickers on with her, the letters that differ glow amber. Beside her, the picture is one neon line that re-bends into the next word (a battery into a calendar). The sound and both meanings sit on the sign; the end card is a neon wall of all eight pairs to save.',
  css: `
  .nA-glow{position:absolute;left:-120px;top:120px;width:1320px;height:720px;background:radial-gradient(ellipse at 50% 50%,rgba(255,110,40,.30),rgba(255,110,40,.10) 45%,rgba(255,110,40,0) 70%)}
  .nA-panel{position:absolute;left:40px;top:232px;width:900px;height:452px;border-radius:28px;background:linear-gradient(170deg,rgba(26,46,98,.9),rgba(10,19,46,.93));box-shadow:inset 0 0 0 2px rgba(255,255,255,.14),inset 0 3px 0 rgba(255,255,255,.2),0 24px 50px rgba(0,0,0,.45)}
  .nA-sheen{position:absolute;left:40px;top:232px;width:900px;height:452px;border-radius:28px;background:linear-gradient(112deg,rgba(255,255,255,.09) 0%,rgba(255,255,255,0) 26%,rgba(255,255,255,0) 72%,rgba(255,255,255,.05) 86%,rgba(255,255,255,0) 100%)}
  .nA-bolt{position:absolute;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#c9d0dc 40%,#5b6476 82%);box-shadow:0 2px 3px rgba(0,0,0,.5)}
  .neo{font-family:'Tilt Neon';white-space:nowrap;line-height:1}
  .t-o{color:#ffd9c8;text-shadow:0 0 2px #fff0e6,0 0 7px #ff5a1f,0 0 16px #ff4a10,0 0 34px #f23a08,0 0 72px rgba(242,58,8,.85)}
  .t-a{color:#fff7dc;text-shadow:0 0 3px #fffaf0,0 0 9px #ffc23e,0 0 20px #ffb02e,0 0 40px #ffa21a,0 0 80px rgba(255,170,30,.9)}
  .t-o{}
  .uA{position:relative;display:inline-block}.uA::after{content:'';position:absolute;left:6%;right:6%;bottom:-10px;border-top:5px solid #fff1c8;border-radius:4px;box-shadow:0 0 6px #ffb02e,0 0 16px #ffa21a}
  .t-w{color:#fff8f0;text-shadow:0 0 2px #fff,0 0 7px #ffd9b8,0 0 16px #ff9a5a,0 0 34px rgba(255,120,60,.7)}
  .t-off{color:rgba(205,215,240,.10);-webkit-text-stroke:1.4px rgba(225,232,255,.28);text-shadow:none}
  .mnA{font-family:Manrope;font-weight:800;white-space:nowrap}
  .ipaA{font-family:'Noto Sans';font-weight:600}
  .tubeA{position:absolute;height:0;border-top:4px solid #ffd2b8;box-shadow:0 0 6px #ff6a2b,0 0 16px #ff5a1f,0 0 30px rgba(255,74,16,.7);border-radius:4px}
  `,
  sign(i, { la = 1, lb = 1, nb = 99, halfb = -1, na = 99, halfa = -1, mb = 1 } = {}) {
    const q = P[i];
    let h = `<div class="nA-glow" style="opacity:${0.5 + 0.5 * Math.max(la, lb)}"></div><div class="nA-panel"></div><div class="nA-sheen"></div>`;
    for (const [x, y] of [[58, 250], [898, 250], [58, 642], [898, 642]]) h += `<div class="nA-bolt" style="left:${x}px;top:${y}px"></div>`;
    h += `<div class="abs neo t-w" style="left:96px;top:258px;font-size:40px;letter-spacing:.12em">${T.title}</div>`
      + `<div class="abs mnA t-a" style="left:418px;top:266px;font-size:27px">${T.titleMn}</div>`
      + `<div class="abs neo t-w" style="left:760px;top:258px;width:126px;text-align:right;font-size:40px">${i + 1}/8</div>`
      + `<div class="tubeA" style="left:96px;top:322px;width:790px;opacity:.55"></div>`;
    const row = (y, w, o, m, lit, n, half, ml) => `<div class="abs neo" data-fit="470" style="left:90px;top:${y}px;font-size:156px">${neoWord(w, o, { lit, n, half })}</div>`
      + `<div class="abs mnA ${ml > 0.5 ? 't-w' : 't-off'}" data-fit="300" style="left:590px;top:${y + 52}px;font-size:40px;${ml > 0 && ml < 1 ? `opacity:${0.4 + 0.6 * ml}` : ''}">${m}</div>`;
    h += row(334, q.a, q.b, q.ma, la, na, halfa, la);
    h += `<div class="tubeA" style="left:96px;top:500px;width:520px;opacity:.35"></div>`
      + `<div class="abs" style="left:632px;top:478px;width:254px;height:46px;border:3px solid #ffe6c0;border-radius:24px;box-shadow:0 0 6px #ffb02e,0 0 16px #ffa21a,inset 0 0 8px rgba(255,176,46,.6)"></div>`
      + `<div class="abs ipaA t-a" style="left:632px;top:481px;width:260px;text-align:center;font-size:32px">${q.ipa}</div>`;
    h += row(518, q.b, q.a, q.mb, lb, nb, halfb, mb);
    return h;
  },
  beat(k, b) {
    const q = P[b.i];
    if (b.ph === 'A') return this.sign(b.i, { lb: 0, mb: 0 }) + `<div class="abs" style="left:50px;top:732px">${neon(q.a, 280)}</div>`;
    if (b.ph === 'B') return this.sign(b.i, { nb: 2, halfb: 2, mb: 0.6 })
      + `<div class="abs" style="left:50px;top:732px">${neon(q.a, 280, { draw: 0.35, lit: 0.8 })}</div><div class="abs" style="left:50px;top:732px">${neon(q.b, 280, { draw: 0.62 })}</div>`;
    if (b.ph === 'both') return this.sign(b.i) + `<div class="abs" style="left:50px;top:732px">${neon(q.b, 280)}</div>`;
    if (b.ph === 'in') return this.sign(b.i, { na: 3, halfa: 3, lb: 0, mb: 0 })
      + `<div class="abs" style="left:50px;top:732px">${neon(P[b.i - 1].b, 280, { draw: 0.22, lit: 0.7 })}</div><div class="abs" style="left:50px;top:732px">${neon(q.a, 280, { draw: 0.58 })}</div>`;
  },
  end() {
    let h = `<div class="layer" style="background:linear-gradient(180deg,#0b1532,#081025);"></div>
      <div class="layer" style="background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 2px,transparent 2px 86px),repeating-linear-gradient(90deg,rgba(255,255,255,.025) 0 2px,transparent 2px 172px)"></div>
      <div class="abs" style="left:-200px;top:200px;width:1480px;height:1400px;background:radial-gradient(ellipse at 50% 45%,rgba(255,110,40,.20),rgba(255,110,40,0) 60%)"></div>
      <div class="abs neo t-w" style="left:0;width:940px;text-align:center;top:250px;font-size:64px;letter-spacing:.08em">8 ${T.title}</div>
      <div class="abs mnA t-a" style="left:0;width:940px;text-align:center;top:334px;font-size:34px">${T.titleMn}</div>`;
    P.forEach((q, i) => {
      const y = 404 + i * 108;
      h += `<div class="abs" style="left:58px;top:${y}px">${neon(q.a, 82, { tube: 8 })}</div>`
        + `<div class="abs neo" style="left:150px;width:640px;text-align:center;top:${y + 8}px;font-size:70px">${neoWord(q.a, q.b)}<span class="t-w" style="font-size:52px;padding:0 22px;opacity:.75">=</span>${neoWord(q.b, q.a)}</div>`
        + `<div class="abs" style="left:800px;top:${y}px">${neon(q.b, 82, { tube: 8 })}</div>`;
    });
    h += tree(380, 1282, 180, 'filter:drop-shadow(0 0 10px rgba(255,170,60,.8)) drop-shadow(0 0 26px rgba(255,120,40,.6))')
      + `<div class="abs neo t-w" style="left:0;width:940px;text-align:center;top:1428px;font-size:44px">${T.ig}</div>`
      + `<div class="abs mnA t-a" style="left:0;width:940px;text-align:center;top:1486px;font-size:30px">${T.save}</div>`;
    return h;
  },
};

// ===================================================================================================== B: Pop-up book
const bkWord = (w, o, { n = 99, drop = -1, dp = 0 } = {}) => {
  const [p, m, s] = split(w, o); let h = '', k = 0;
  const rot = [-3, 2, -1.5, 3, -2, 1.5];
  for (const [txt, col] of [[p, NAVY], [m, ORANGE], [s, NAVY]]) for (const ch of txt) {
    const shown = k < n || k === drop, y = k === drop ? -60 * (1 - dp) : 0;
    h += `<span style="display:inline-block;color:${col};transform:translateY(${y}px) rotate(${rot[k % 6]}deg);opacity:${shown ? (k === drop ? dp : 1) : 0}">${ch}</span>`; k++;
  }
  return h;
};
const B = {
  name: 'B · Pop-up book',
  about: 'A paper-cut pop-up book opens above her head, one pair to a spread: on the left page the first word, on the right its twin. Each picture is cut from layered card and pops up off its page as she says the word; the word drops on letter by letter, the letters that differ cut from orange card; the sound is an orange index tab on top. Every new pair is a page turn. The end card is the last page: all eight pairs, to save.',
  css: `
  .bkW{font-family:Rubik;font-weight:900;white-space:nowrap;line-height:1;text-shadow:0 1px 0 rgba(13,28,64,.5),2px 4px 0 rgba(13,28,64,.18),3px 8px 10px rgba(13,28,64,.22)}
  .bkM{font-family:Manrope;font-weight:800;color:${NAVY};white-space:nowrap}
  .bkHead{font-family:Rubik;font-weight:800;font-size:20px;letter-spacing:.22em;color:${ORANGE}}
  `,
  page(x0, side, q, w, o, m, key, { pop = 0, n = 99, drop = -1, dp = 0, mo = 1, i } = {}) {
    // side: 0 left, 1 right. pop: 0 standing up, 90 folded flat.
    const g = side ? 'linear-gradient(90deg,#d9cbae 0%,#f3ead6 6%,#fbf6ec 18%,#fbf6ec 90%,#efe4cd 100%)' : 'linear-gradient(90deg,#efe4cd 0%,#fbf6ec 10%,#fbf6ec 82%,#f3ead6 94%,#d9cbae 100%)';
    let h = `<div class="abs" style="left:${x0}px;top:258px;width:446px;height:420px;background:${GRAIN(.12)},${g};border-radius:${side ? '0 12px 12px 0' : '12px 0 0 12px'}"></div>`;
    h += side ? `<div class="abs bkM" style="left:${x0 + 30}px;top:274px;width:386px;text-align:right;font-size:20px;opacity:.75">${T.titleMn}</div>`
      : `<div class="abs bkHead" style="left:${x0 + 30}px;top:276px">${T.title}</div>`;
    h += `<div class="abs bkHead" style="left:${x0 + (side ? 386 : 30)}px;top:646px;color:${NAVY};opacity:.6;letter-spacing:.1em">${side ? '' : (i + 1) + '/8'}</div>`;
    // the pop-up: its ground shadow, two fold tabs, the picture standing on its fold line
    const c = x0 + 223, fl = 470, sh = Math.cos(pop * Math.PI / 180);
    // a layered paper sun behind the pop-up (three cut arcs, each with its own shadow)
    [[150, '#fdebc8'], [126, '#fbd99a'], [102, '#f9c56a']].forEach(([r, col], j) => {
      h += `<div class="abs" style="left:${c - r}px;top:${fl - r}px;width:${2 * r}px;height:${r}px;border-radius:${r}px ${r}px 0 0;background:${GRAIN(.1)},${col};box-shadow:0 -2px 6px rgba(13,28,64,.16)"></div>`;
    });
    h += `<div class="abs" style="left:${x0 + 16}px;top:${fl}px;width:414px;height:3px;background:rgba(13,28,64,.12)"></div>`;
    h += `<div class="abs" style="left:${c - 110}px;top:${fl - 12}px;width:220px;height:26px;border-radius:50%;background:radial-gradient(ellipse,rgba(13,28,64,${0.28 * sh + 0.06}),rgba(13,28,64,0) 70%)"></div>`
      + `<div class="abs" style="left:${c - 64}px;top:${fl - 4}px;width:40px;height:14px;background:#e9dcc0;transform:skewX(-30deg);box-shadow:0 2px 2px rgba(0,0,0,.15)"></div>`
      + `<div class="abs" style="left:${c + 24}px;top:${fl - 4}px;width:40px;height:14px;background:#e9dcc0;transform:skewX(30deg);box-shadow:0 2px 2px rgba(0,0,0,.15)"></div>`
      + `<div class="abs" style="left:${c - 104}px;top:${fl - 206}px;width:208px;height:208px;transform-origin:50% 96%;transform:perspective(620px) rotateX(${pop}deg)">${paper(key, 208, { shadow: 1 })}</div>`;
    h += `<div class="abs bkW" data-fit="400" style="left:${x0 + 23}px;top:${fl + 14}px;width:400px;text-align:center;font-size:96px">${bkWord(w, o, { n, drop, dp })}</div>`
      + `<div class="abs bkM" data-fit="380" style="left:${x0 + 33}px;top:${fl + 124}px;width:380px;text-align:center;font-size:34px;opacity:${mo}">${m}</div>`;
    return h;
  },
  book(i, h1, tab = true) {
    const q = P[i];
    let h = `<div class="abs" style="left:28px;top:246px;width:924px;height:446px;border-radius:20px;background:${GRAIN(.25, '.9  0 0 0 0 .9  0 0 0 0 1')},linear-gradient(180deg,#1b3570,#14295a);box-shadow:0 26px 44px rgba(0,0,0,.45),inset 0 0 0 3px rgba(255,255,255,.08)"></div>`
      + `<div class="abs" style="left:44px;top:672px;width:892px;height:14px;background:repeating-linear-gradient(180deg,#efe6d2 0 2px,#cfc2a6 2px 3px);border-radius:0 0 8px 8px"></div>`;
    h += h1;
    h += `<div class="abs" style="left:470px;top:258px;width:40px;height:420px;background:linear-gradient(90deg,rgba(13,28,64,0),rgba(13,28,64,.28) 50%,rgba(13,28,64,0))"></div>`;
    if (tab) h += `<div class="abs" style="left:400px;top:228px;width:180px;height:52px;border-radius:12px 12px 4px 4px;background:${GRAIN(.18)},${ORANGE};box-shadow:0 4px 6px rgba(13,28,64,.3)"></div>`
      + `<div class="abs" style="left:400px;top:236px;width:180px;text-align:center;font:800 30px 'Noto Sans';color:${CREAM}">${q.ipa}</div>`;
    return h;
  },
  beat(k, b) {
    const i = b.i, q = P[i];
    const L = (o) => this.page(44, 0, q, q.a, q.b, q.ma, q.a, { i, ...o }), R = (o) => this.page(490, 1, q, q.b, q.a, q.mb, q.b, { i, ...o });
    if (b.ph === 'A') return this.book(i, L() + R({ pop: 88, n: 0, mo: 0 }));
    if (b.ph === 'B') return this.book(i, L() + R({ pop: 42, n: 2, drop: 2, dp: 0.5, mo: 0.5 }));
    if (b.ph === 'both') return this.book(i, L() + R());
    if (b.ph === 'in') {
      // the page turns: the old right page (sail) lifts and swings over to the left; its back is the new left page (flower)
      const o = P[i - 1], ang = -128;
      const under = this.page(44, 0, o, o.a, o.b, o.ma, o.a, { i: i - 1 }) + R({ pop: 88, n: 0, mo: 0 });
      const front = this.page(0, 1, o, o.b, o.a, o.mb, o.b, { i: i - 1 }), back = this.page(0, 0, q, q.a, q.b, q.ma, q.a, { i, pop: 60, n: 3, mo: 0 });
      const turn = `<div class="layer" style="perspective:1500px;perspective-origin:490px 468px"><div class="abs" style="left:490px;top:0;width:446px;height:1920px;transform-origin:0 468px;transform:rotateY(${ang}deg);transform-style:preserve-3d">
          <div class="abs" style="left:0;top:0;width:446px;height:1920px;backface-visibility:hidden">${front}</div>
          <div class="abs" style="left:0;top:0;width:446px;height:1920px;backface-visibility:hidden;transform:rotateY(180deg)">${back}</div></div></div>
        <div class="abs" style="left:44px;top:258px;width:446px;height:420px;background:linear-gradient(90deg,rgba(13,28,64,.05),rgba(13,28,64,.3));opacity:.8"></div>`;
      return this.book(i, under + turn, true);
    }
  },
  end() {
    let h = `<div class="layer" style="background:${GRAIN(.25, '.9  0 0 0 0 .9  0 0 0 0 1')},linear-gradient(180deg,#1b3570,#14295a)"></div>
      <div class="abs" style="left:56px;top:236px;width:868px;height:1290px;border-radius:16px;background:${GRAIN(.12)},#fbf6ec;box-shadow:0 20px 40px rgba(0,0,0,.4)"></div>
      <div class="abs" style="left:56px;top:1510px;width:868px;height:12px;background:repeating-linear-gradient(180deg,#efe6d2 0 2px,#cfc2a6 2px 3px);border-radius:0 0 8px 8px"></div>
      <div class="abs bkW" style="left:56px;width:868px;text-align:center;top:268px;font-size:66px;color:${NAVY}">8 ${T.title}</div>
      <div class="abs bkM" style="left:56px;width:868px;text-align:center;top:346px;font-size:32px;color:${ORANGE}">${T.titleMn}</div>`;
    P.forEach((q, i) => {
      const y = 404 + i * 104;
      h += `<div class="abs" style="left:96px;top:${y}px">${paper(q.a, 84, { shadow: .7 })}</div>`
        + `<div class="abs bkW" style="left:190px;width:600px;text-align:center;top:${y + 16}px;font-size:58px">${bkWord(q.a, q.b)}<span style="color:${NAVY};opacity:.4;padding:0 18px;font-size:44px">=</span>${bkWord(q.b, q.a)}</div>`
        + `<div class="abs" style="left:800px;top:${y}px">${paper(q.b, 84, { shadow: .7 })}</div>`;
    });
    h += `<img src="assets/hml-logo.png" class="abs" style="left:420px;top:1252px;width:140px;border-radius:50%;box-shadow:0 6px 12px rgba(13,28,64,.3)">`
      + `<div class="abs bkW" style="left:56px;width:868px;text-align:center;top:1404px;font-size:40px;color:${NAVY}">${T.ig}</div>`
      + `<div class="abs bkM" style="left:56px;width:868px;text-align:center;top:1458px;font-size:30px;color:${ORANGE}">${T.save}</div>`;
    return h;
  },
};

// ===================================================================================================== C: Letter lock
const RX = (r) => 156 + r * 113;                                  // ring r's left edge (six rings)
const AB = 'abcdefghijklmnopqrstuvwxyz';
const ringCell = (ch, diff) => ch === ' ' ? `<div style="height:130px;display:flex;align-items:center;justify-content:center"><div style="width:22px;height:22px;background:${NAVY};transform:rotate(45deg);box-shadow:0 1px 0 rgba(255,236,180,.6)"></div></div>`
  : `<div class="lkL" style="height:130px;color:${diff ? '#e0521c' : '#3a2508'}">${ch}</div>`;
const C = {
  name: 'C · Letter lock',
  about: 'A brass and navy combination lock lies above her head with the word on its letter rings. For the twin only the rings that differ roll round, with a click, so the change in spelling is the movement (weak to week: one ring); a new pair spins every ring. Beside her a gold coin flips from one picture to the other; the sound and the meaning are engraved on a brass plate. At the end the lock opens and a scroll rolls out with all eight pairs.',
  css: `
  .lkRing{position:absolute;top:330px;width:109px;height:206px;overflow:hidden;background:linear-gradient(180deg,#3a2606 0%,#8a6420 14%,#e9c76f 32%,#fff1b8 40%,#d9b157 52%,#a07628 74%,#4a3208 100%);box-shadow:inset 3px 0 0 rgba(80,52,10,.8),inset -3px 0 0 rgba(255,230,160,.5)}
  .lkShade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,12,0,.95) 0%,rgba(20,12,0,.55) 14%,rgba(20,12,0,.12) 26%,rgba(255,255,255,.12) 38%,rgba(255,255,255,0) 50%,rgba(20,12,0,.12) 72%,rgba(20,12,0,.55) 86%,rgba(20,12,0,.95) 100%)}
  .lkL{font-family:'Roboto Slab';font-weight:800;font-size:98px;line-height:130px;text-align:center;text-shadow:0 2px 0 rgba(255,236,180,.6),0 -1px 1px rgba(0,0,0,.55)}
  .lkCap{position:absolute;top:322px;height:222px;background:linear-gradient(180deg,#07112b 0%,#1c3a7a 30%,#2c4f9a 40%,#14295a 60%,#07112b 100%);box-shadow:inset 0 0 0 3px #c9a24a}
  .lkGold{background:linear-gradient(180deg,#5a3d0c,#e9c76f 35%,#fff1b8 45%,#b88a32 70%,#4a3208)}
  .lkPlate{position:absolute;background:linear-gradient(180deg,#f6e3a6,#d8b25a 45%,#b88a32 100%);border-radius:14px;box-shadow:inset 0 2px 0 rgba(255,255,255,.6),inset 0 -2px 0 rgba(90,60,10,.5),0 10px 18px rgba(0,0,0,.35)}
  .lkEng{font-family:'Roboto Slab';font-weight:800;color:#3a2508;text-shadow:0 1px 0 rgba(255,240,200,.7)}
  .lkMn{font-family:Manrope;font-weight:800;color:${NAVY};text-shadow:0 1px 0 rgba(255,240,200,.7);white-space:nowrap}
  `,
  // the letters on the rings: word w (its twin o) centred on six rings; roll[r] = how far ring r still has to go (0 = settled), blur when moving
  lock(w, o, roll = []) {
    const pad = Math.floor((6 - w.length) / 2), cells = (' '.repeat(pad) + w).padEnd(6, ' ').split('');
    const [p, m] = split(w, o), d0 = pad + p.length, d1 = d0 + m.length;
    let h = `<svg width="0" height="0" class="abs"><filter id="vblur" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="0 7"/></filter></svg>`;
    // the caps, with their end faces
    h += `<div class="lkCap" style="left:62px;width:92px;border-radius:30px 6px 6px 30px"></div><div class="abs lkGold" style="left:120px;top:322px;width:14px;height:222px"></div><div class="abs" style="left:86px;top:322px;width:10px;height:222px;background:${ORANGE};opacity:.9"></div>`
      + `<div class="lkCap" style="left:834px;width:92px;border-radius:6px 30px 30px 6px"></div><div class="abs lkGold" style="left:852px;top:322px;width:14px;height:222px"></div><div class="abs" style="left:892px;top:322px;width:10px;height:222px;background:${ORANGE};opacity:.9"></div>`
      + `<div class="abs" style="left:140px;top:420px;width:0;height:0;border-top:13px solid transparent;border-bottom:13px solid transparent;border-left:16px solid #e9c76f"></div>`
      + `<div class="abs" style="left:830px;top:420px;width:0;height:0;border-top:13px solid transparent;border-bottom:13px solid transparent;border-right:16px solid #e9c76f"></div>`;
    cells.forEach((ch, r) => {
      const diff = r >= d0 && r < d1, rr = roll[r] || 0;
      let strip = '';
      const seq = ch === ' ' ? [' ', ' ', ' ', ' ', ' '] : [-2, -1, 0, 1, 2].map((dd) => AB[(AB.indexOf(ch) + dd + 26) % 26]);
      seq.forEach((c2, j) => { strip += ringCell(c2, diff && j === 2); });
      const off = -130 * 2 + 38 + rr * 130;
      h += `<div class="lkRing" style="left:${RX(r)}px"><div class="abs" style="left:0;top:${off}px;width:109px;${rr ? 'filter:url(#vblur)' : ''}">${strip}</div><div class="lkShade"></div></div>`;
    });
    h += `<div class="abs lkGold" style="left:154px;top:324px;width:680px;height:6px;border-radius:3px"></div><div class="abs lkGold" style="left:154px;top:536px;width:680px;height:6px;border-radius:3px"></div>`;
    return h;
  },
  head(i) {
    return `<div class="abs" style="left:62px;top:240px;width:864px;height:66px;border-radius:16px;background:${GRAIN(.2, '.9  0 0 0 0 .9  0 0 0 0 1')},linear-gradient(180deg,#1c3a7a,#14295a);box-shadow:inset 0 0 0 3px #c9a24a,0 8px 14px rgba(0,0,0,.35)"></div>`
      + `<div class="abs" style="left:92px;top:252px;font:800 34px 'Roboto Slab';letter-spacing:.14em;background:linear-gradient(180deg,#fff1b8,#e2b350 60%,#b88a32);-webkit-background-clip:text;color:transparent">${T.title}</div>`
      + `<div class="abs" style="left:440px;top:262px;font:700 25px Manrope;color:${CREAM}">${T.titleMn}</div>`
      + `<div class="abs" style="left:790px;top:252px;width:110px;text-align:right;font:800 34px 'Roboto Slab';color:#e9c76f">${i + 1}/8</div>`;
  },
  plate(q, cur, mo = 1) {
    const other = cur === q.a ? q.b : q.a, first = cur === q.a;
    return `<div class="lkPlate" style="left:230px;top:556px;width:520px;height:116px"></div>`
      + [[248, 568], [718, 568], [248, 642], [718, 642]].map(([x, y]) => `<div class="abs" style="left:${x}px;top:${y}px;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c4,#a07628 70%);box-shadow:inset 0 0 0 1px rgba(80,52,10,.6)"></div>`).join('')
      + `<div class="abs lkEng" style="left:230px;top:566px;width:520px;text-align:center;font-size:34px">${first ? `<b>${q.a}</b> <span style="opacity:.35">· ${q.b}</span>` : `<span style="opacity:.35">${q.a} ·</span> <b>${q.b}</b>`}</div>`
      + `<div class="abs" style="left:230px;top:614px;width:520px;text-align:center"><span style="font:800 30px 'Noto Sans';color:${ORANGE}">${q.ipa}</span><span class="lkMn" style="font-size:30px;margin-left:16px;opacity:${mo}">${first ? q.ma : q.mb}</span></div>`;
  },
  coin(key, sx = 1, key2 = null) {
    const face = (k) => `<div class="abs" style="left:0;top:0;width:290px;height:290px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff3c4,#e2b350 40%,#9c6b1c 75%,#5a3d0c);box-shadow:0 14px 24px rgba(0,0,0,.45)"></div>
      <div class="abs" style="left:18px;top:18px;width:254px;height:254px;border-radius:50%;background:repeating-radial-gradient(circle,rgba(255,255,255,.05) 0 2px,rgba(255,255,255,0) 2px 7px),radial-gradient(circle at 40% 35%,#2c4f9a,#14295a 60%,#0b1838);box-shadow:inset 0 0 0 3px #f0cf78,inset 0 6px 14px rgba(0,0,0,.5)"></div>
      <div class="abs" style="left:55px;top:55px">${enamel(k, 180)}</div>`;
    return `<div class="abs" style="left:48px;top:726px;width:290px;height:290px;transform:scaleX(${sx})">${face(key)}</div>`
      + (sx < 0.5 ? `<div class="abs" style="left:${48 + 145 + 145 * sx - 6}px;top:726px;width:14px;height:290px;border-radius:50%;background:linear-gradient(90deg,#5a3d0c,#e9c76f,#5a3d0c)"></div>` : '');
  },
  beat(k, b) {
    const i = b.i, q = P[i];
    if (b.ph === 'A') return this.head(i) + this.lock(q.a, q.b) + this.plate(q, q.a) + this.coin(q.a);
    if (b.ph === 'B') {
      const pad = Math.floor((6 - q.b.length) / 2), d = pad + split(q.b, q.a)[0].length;
      const roll = []; roll[d] = 0.45;
      return this.head(i) + this.lock(q.b, q.a, roll) + this.plate(q, q.b, 0.5) + this.coin(q.b, 0.36);
    }
    if (b.ph === 'both') return this.head(i) + this.lock(q.b, q.a) + this.plate(q, q.b) + this.coin(q.b);
    if (b.ph === 'in') return this.head(i) + this.lock(q.a, q.b, [0.15, 0.55, 0.85, 0.35, 0.7, 0.25]) + this.plate(q, q.a, 0.4) + this.coin(P[i - 1].b, 0.36);
  },
  end() {
    let h = `<div class="layer" style="background:radial-gradient(ellipse at 50% 40%,#1c3a7a,#0a1430 75%)"></div>`;
    // the opened lock: its two halves, lifted apart at the top
    h += `<div class="abs" style="left:0;top:0;width:1080px;height:600px;clip-path:inset(0 586px 0 0);transform:translate(-52px,-118px) rotate(-4deg);transform-origin:494px 433px">${this.lock('unlock', 'unlock')}</div>`;
    h += `<div class="abs" style="left:0;top:0;width:1080px;height:600px;clip-path:inset(0 0 0 494px);transform:translate(42px,-118px) rotate(4deg);transform-origin:494px 433px">${this.lock('unlock', 'unlock')}</div>`;
    // the scroll
    h += `<div class="abs" style="left:110px;top:426px;width:760px;height:1076px;background:${GRAIN(.16)},linear-gradient(90deg,#e8d9b6,#fbf6ec 12%,#fbf6ec 88%,#e8d9b6);box-shadow:0 20px 40px rgba(0,0,0,.45)"></div>`
      + `<div class="abs lkGold" style="left:84px;top:408px;width:812px;height:34px;border-radius:17px;box-shadow:0 6px 10px rgba(0,0,0,.4)"></div>`
      + `<div class="abs lkGold" style="left:84px;top:1490px;width:812px;height:34px;border-radius:17px;box-shadow:0 6px 10px rgba(0,0,0,.4)"></div>`
      + `<div class="abs lkEng" style="left:110px;width:760px;text-align:center;top:456px;font-size:50px;letter-spacing:.06em">8 ${T.title}</div>`
      + `<div class="abs lkMn" style="left:110px;width:760px;text-align:center;top:518px;font-size:28px;color:${ORANGE}">${T.titleMn}</div>`;
    P.forEach((q, i) => {
      const y = 566 + i * 88;
      const wd = (w, o) => { const [p, m, s] = split(w, o); return `${p}<span style="color:#e0521c">${m}</span>${s}`; };
      h += `<div class="abs" style="left:146px;top:${y}px">${enamel(q.a, 70, { line: 9 })}</div>`
        + `<div class="abs lkEng" style="left:230px;width:520px;text-align:center;top:${y + 10}px;font-size:46px">${wd(q.a, q.b)}<span style="opacity:.35;padding:0 16px">=</span>${wd(q.b, q.a)}</div>`
        + `<div class="abs" style="left:764px;top:${y}px">${enamel(q.b, 70, { line: 9 })}</div>`;
    });
    h += `<img src="assets/hml-logo.png" class="abs" style="left:430px;top:1278px;width:110px;border-radius:50%;box-shadow:0 4px 10px rgba(0,0,0,.3)">`
      + `<div class="abs lkEng" style="left:110px;width:760px;text-align:center;top:1394px;font-size:34px">${T.ig}</div>`
      + `<div class="abs lkMn" style="left:110px;width:760px;text-align:center;top:1440px;font-size:26px;color:${ORANGE}">${T.save}</div>`;
    return h;
  },
};

export const LOOKS = { a: A, b: B, c: C };
