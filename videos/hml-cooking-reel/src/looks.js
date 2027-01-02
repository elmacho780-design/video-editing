// Three looks for the cooking verbs Reel, in the reference's format (a panel above her head with a real clip of the action,
// "I am ____ the onion." with the blank filled as she says the verb, the Mongolian under it) but in HML's own materials:
//   A "Recipe card"  a recipe card on a navy gingham tablecloth, the clip as a taped photo, handwriting, a kitchen timer
//   B "Chalkboard"   a navy café chalkboard, the clip as a photo pegged to a string, chalk writing, a chalk clock
//   C "Order up"     a steel kitchen pass: the clip through the pass window under a heat lamp, the sentence on an order
//                    ticket hanging from the rail, the verb stamped on, the Mongolian on the kitchen display
// The clip window is always an axis-aligned rectangle (W below): in the edit the clip is laid under the graphics by ffmpeg.
export const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec', INK = '#0d1c40';
// the twelve sentences: the verb, the rest, the Mongolian (Claude's, to check), the Mongolian verb in it, its dictionary form
export const S = [
  { v: 'chopping', n: 'the onion.', mn: 'Би сонгино жижиглэж байна.', mv: 'жижиглэж', md: 'жижиглэх' },
  { v: 'peeling', n: 'the potato.', mn: 'Би төмс хальсалж байна.', mv: 'хальсалж', md: 'хальслах' },
  { v: 'whisking', n: 'the eggs.', mn: 'Би өндөг хутгаж байна.', mv: 'хутгаж', md: 'хутгах' },
  { v: 'stirring', n: 'the sauce.', mn: 'Би соусаа хутгаж байна.', mv: 'хутгаж', md: 'хутгах' },
  { v: 'grating', n: 'the cheese.', mn: 'Би бяслаг үрж байна.', mv: 'үрж', md: 'үрэх' },
  { v: 'slicing', n: 'the tomato.', mn: 'Би улаан лооль зүсэж байна.', mv: 'зүсэж', md: 'зүсэх' },
  { v: 'mashing', n: 'the potatoes.', mn: 'Би төмс нухаж байна.', mv: 'нухаж', md: 'нухах' },
  { v: 'squeezing', n: 'the lemon.', mn: 'Би нимбэг шахаж байна.', mv: 'шахаж', md: 'шахах' },
  { v: 'mixing', n: 'the ingredients.', mn: 'Би орцуудаа хольж байна.', mv: 'хольж', md: 'холих' },
  { v: 'boiling', n: 'the water.', mn: 'Би ус буцалгаж байна.', mv: 'буцалгаж', md: 'буцалгах' },
  { v: 'seasoning', n: 'the food.', mn: 'Би хоолоо амтлаж байна.', mv: 'амтлаж', md: 'амтлах' },
  { v: 'tasting', n: 'the sauce.', mn: 'Би соусаа амсаж байна.', mv: 'амсаж', md: 'амсах' },
];
export const T = { q: 'WHAT AM I DOING?', qmn: 'Би юу хийж байна вэ?', turn: 'Таны ээлж!', hint: '(Би ... байна.)', ig: '@hml_english',
  save: 'Хадгалаад аваарай!', endmn: 'Хоол хийх 12 үйл үг' };
const still = (k, t) => `stock/stills/${String(k).padStart(2, '0')}_${t}.jpg`;
// the six beats of the board: 0 her question (the blank, the timer running), 1 the answer, 2 on to the next card,
// 3 and 4 two more answers, 5 the end card
export const BEATS = [
  { img: 'frames/f_00048.jpg', k: 0, st: 'ask', tm: 0.45, clip: still(0, 1.6) },
  { img: 'frames/f_00105.jpg', k: 0, st: 'ans', clip: still(0, 3.5) },
  { img: 'frames/f_00141.jpg', k: 1, st: 'go', p: 0.5, clip: still(1, 0.6), prev: still(0, 3.5) },
  { img: 'frames/f_00378.jpg', k: 2, st: 'ans', clip: still(2, 2.6) },
  { img: 'frames/f_00984.jpg', k: 7, st: 'ans', clip: still(7, 2.6) },
  { img: 'frames/f_01507.jpg', end: true },
];
const nn = (k) => String(k + 1).padStart(2, '0');
const mnHTML = (s, col) => s.mn.replace(s.mv, `<span style="color:${col}">${s.mv}</span>`);
// a wobbly hand-drawn line from (x0,y) to (x1,y)
function wob(x0, x1, y, amp = 2.2, seed = 1) {
  let d = `M${x0} ${y}`, r = seed;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280 - 0.5);
  for (let x = x0 + 30; x < x1; x += 30) d += ` L${x} ${(y + rnd() * amp * 2).toFixed(1)}`;
  return d + ` L${x1} ${y + rnd() * amp}`;
}
// a wobbly rectangle (chalk frame)
function wrect(x, y, w, h, seed) {
  return [wob(x - 4, x + w + 6, y, 1.6, seed), wob(x - 6, x + w + 4, y + h, 1.6, seed + 3)].join(' ')
    + ` M${x} ${y - 5} L${x + 1.5} ${y + h / 2} L${x - 1} ${y + h + 6} M${x + w} ${y - 6} L${x + w - 1.5} ${y + h / 2} L${x + w + 1} ${y + h + 5}`;
}

// ============================================================================================ A · Recipe card
const A_W = { x: 110, y: 300, w: 588, h: 331 };
const A = {
  name: 'A · Recipe card',
  about: 'A recipe card on a navy gingham tablecloth above her head. The real clip is a photo taped to the card; a little kitchen timer runs while she pauses ("Таны ээлж!"), then the verb is written into the blank in orange as she says it, underlined, and the Mongolian appears under the sentence with its verb in orange. Each new sentence is a new card slid in from the recipe box. The end card is the whole recipe: all twelve verbs with a photo each.',
  css: `
  .aCloth{position:absolute;left:0;top:0;width:1080px;height:772px;background-color:#f3ead8;
    background-image:linear-gradient(90deg,rgba(20,41,90,.40) 50%,transparent 50%),linear-gradient(rgba(20,41,90,.40) 50%,transparent 50%);
    background-size:68px 68px}
  .aCloth:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 35%,rgba(255,255,255,.18),rgba(0,0,0,.12) 80%)}
  .aHem{position:absolute;left:0;top:752px;width:1080px;height:22px;background:#f3ead8;box-shadow:0 8px 16px rgba(0,0,0,.35)}
  .aHem:after{content:'';position:absolute;left:0;right:0;top:9px;border-top:3px dashed ${NAVY};opacity:.55}
  .aCard{position:absolute;background:#fffaf0;border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.38),0 2px 0 rgba(0,0,0,.08);overflow:hidden}
  .aCard .lines{position:absolute;left:0;right:0;top:0;bottom:0;background:repeating-linear-gradient(180deg,transparent 0 55px,rgba(70,120,200,.22) 55px 57px);background-position:0 18px}
  .aHead{position:absolute;left:0;top:0;right:0;height:58px;background:${NAVY}}
  .aHead:after{content:'';position:absolute;left:0;right:0;bottom:-6px;height:6px;background:${ORANGE}}
  .aPh{position:absolute;background:#fff;box-shadow:0 6px 14px rgba(0,0,0,.28)}
  .aTape{position:absolute;width:128px;height:36px;background:rgba(255,176,46,.78);box-shadow:0 1px 2px rgba(0,0,0,.15);
    background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 6px,transparent 6px 14px)}
  .hand{font-family:Pangolin;color:${NAVY}}
  .mnA{font:700 28px Manrope;color:${NAVY}}`,
  card(s, k, st, x0 = 0, tm = 0.5, clip) {
    const X = (v) => v + x0, W = A_W;
    let h = `<div class="aCard" style="left:${X(66)}px;top:226px;width:864px;height:518px"><div class="lines"></div>
      <div class="aHead"></div>
      <div class="abs" style="left:30px;top:12px;font:600 27px Oswald;letter-spacing:.14em;color:${CREAM}">${T.q}</div>
      <div class="abs" style="left:300px;top:14px;font:700 24px Manrope;color:${AMBER}">${T.qmn}</div>
      <div class="abs" style="right:28px;top:8px;font:700 32px Oswald;color:${CREAM}">${nn(k)}<span style="opacity:.55;font-size:24px">/12</span></div></div>`;
    // the photo: white border, the clip in the window, two strips of tape
    h += `<div class="aPh" style="left:${X(W.x - 10)}px;top:${W.y - 10}px;width:${W.w + 20}px;height:${W.h + 20}px"></div>`;
    if (clip) h += `<img src="${clip}" class="abs" style="left:${X(W.x)}px;top:${W.y}px;width:${W.w}px;height:${W.h}px;object-fit:cover">`;
    h += `<div class="aTape" style="left:${X(W.x - 52)}px;top:${W.y - 14}px;transform:rotate(-24deg)"></div>`
      + `<div class="aTape" style="left:${X(W.x + W.w - 74)}px;top:${W.y - 14}px;transform:rotate(22deg)"></div>`;
    // the right column: the timer, or the tick once answered
    const cx = X(814), cy = 372;
    if (st === 'ask') {
      const a = Math.round(360 * (1 - tm));
      h += `<div class="abs" style="left:${cx - 58}px;top:${cy - 58}px;width:116px;height:116px;border-radius:50%;background:${ORANGE};box-shadow:0 6px 12px rgba(0,0,0,.25)"></div>
        <div class="abs" style="left:${cx - 46}px;top:${cy - 46}px;width:92px;height:92px;border-radius:50%;background:conic-gradient(${AMBER} 0 ${a}deg,#fff3dc ${a}deg 360deg)"></div>
        <div class="abs" style="left:${cx - 7}px;top:${cy - 74}px;width:14px;height:18px;border-radius:4px;background:${NAVY}"></div>
        <div class="abs" style="left:${cx - 5}px;top:${cy - 5}px;width:10px;height:10px;border-radius:50%;background:${NAVY}"></div>
        <div class="abs hand" style="left:${cx - 90}px;top:${cy + 70}px;width:180px;text-align:center;font-size:30px;transform:rotate(-3deg)">${T.turn}</div>`;
    } else {
      h += `<svg class="abs" style="left:${cx - 64}px;top:${cy - 64}px" width="128" height="128" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r="54" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-dasharray="300 40" transform="rotate(-70 64 64)" stroke-linecap="round"/>
        <path d="M36 66 L56 86 L94 42" fill="none" stroke="${NAVY}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <div class="abs hand" style="left:${cx - 90}px;top:${cy + 70}px;width:180px;text-align:center;font-size:30px;color:${ORANGE};transform:rotate(-3deg)">${s.v}!</div>`;
    }
    // the sentence and the Mongolian
    const verb = st === 'ask' ? `<span style="display:inline-block;width:210px"></span>` : `<span style="color:${ORANGE};display:inline-block;transform:rotate(-2deg)">${s.v}</span>`;
    h += `<div class="abs hand" data-fit="856" style="left:${X(70)}px;width:856px;text-align:center;top:636px;font-size:58px;white-space:nowrap">I am ${verb} ${s.n}</div>`;
    h += st === 'ask'
      ? `<div id="aBlank"></div>`
      : `<svg class="abs" style="left:0;top:0;overflow:visible" width="1080" height="800"><path id="aUl" d="" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/></svg>`;
    h += `<div class="abs mnA" data-fit="856" style="left:${X(70)}px;width:856px;text-align:center;top:702px;white-space:nowrap;${st === 'ask' ? 'color:#8a93a8;font-style:italic;font-weight:600' : ''}">${st === 'ask' ? T.hint : mnHTML(s, ORANGE)}</div>`;
    return h;
  },
  beat(i, b) {
    let h = `<div class="aCloth"></div><div class="aHem"></div>`;
    if (b.st === 'go') {
      // the next card slides in from the right over the last one
      const sh = Math.round(1000 * (1 - b.p));
      h += A.card(S[b.k - 1], b.k - 1, 'ans', -Math.round(40 * b.p), 0, b.prev).replace('class="aCard"', 'class="aCard" data-old="1"');
      h += `<div style="filter:drop-shadow(-14px 0 16px rgba(0,0,0,.3))">${A.card(S[b.k], b.k, 'ask', sh, 0, b.clip)}</div>`;
      return h;
    }
    return h + A.card(S[b.k], b.k, b.st, 0, b.tm, b.clip);
  },
  post(st) {
    // underline the written verb (measured from the text) or draw the blank
    const sent = [...st.querySelectorAll('.hand')].find((e) => e.textContent.startsWith('I am'));
    if (!sent) return;
    const sp = sent.querySelector('span'), r = sp.getBoundingClientRect(), o = st.getBoundingClientRect();
    const x0 = r.left - o.left - 6, x1 = r.right - o.left + 6, y = r.bottom - o.top - 4;
    const ul = st.querySelector('#aUl');
    if (ul) ul.setAttribute('d', wob(x0, x1, y, 2, 7));
    else {
      const b = st.querySelector('#aBlank');
      if (b) b.outerHTML = `<svg class="abs" style="left:0;top:0;overflow:visible" width="1080" height="800"><path d="${wob(x0 + 8, x1 - 8, y, 1.5, 3)}" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/></svg>`;
    }
  },
  end() {
    let h = `<div class="layer" style="background-color:#f3ead8;background-image:linear-gradient(90deg,rgba(20,41,90,.40) 50%,transparent 50%),linear-gradient(rgba(20,41,90,.40) 50%,transparent 50%);background-size:68px 68px"></div>
      <div class="aCard" style="left:70px;top:236px;width:860px;height:1156px"><div class="lines" style="background-position:0 40px"></div><div class="aHead" style="height:96px"></div>
      <div class="abs" style="left:0;right:0;top:12px;text-align:center;font:700 40px Oswald;letter-spacing:.1em;color:${CREAM}">RECIPE: 12 COOKING VERBS</div>
      <div class="abs" style="left:0;right:0;top:58px;text-align:center;font:700 26px Manrope;color:${AMBER}">${T.endmn}</div>`;
    S.forEach((s, k) => {
      const y = 122 + k * 84;
      h += `<img src="${still(k, 1.6)}" class="abs" style="left:40px;top:${y}px;width:124px;height:70px;object-fit:cover;border:4px solid #fff;box-shadow:0 3px 6px rgba(0,0,0,.25)">`
        + `<div class="abs hand" style="left:196px;top:${y + 4}px;font-size:46px;color:${ORANGE}">${s.v}</div>`
        + `<div class="abs" style="left:520px;top:${y + 18}px;font:700 30px Manrope;color:${NAVY}">${s.md}</div>`;
    });
    h += `</div><div class="abs" style="left:250px;top:1404px;width:500px;height:124px;border-radius:16px;background:${NAVY};box-shadow:0 10px 20px rgba(0,0,0,.35)"></div>
      <img src="assets/hml-tree.png" class="abs" style="left:268px;top:1414px;width:104px">
      <div class="abs hand" style="left:386px;top:1418px;font-size:46px;color:${CREAM}">${T.ig}</div>
      <div class="abs" style="left:388px;top:1478px;font:800 28px Manrope;color:${AMBER}">${T.save}</div>`;
    return h;
  },
};

// ============================================================================================ B · Chalkboard
const B_W = { x: 96, y: 312, w: 572, h: 322 };
const chalk = `filter:url(#chalk)`;
const B = {
  name: 'B · Chalkboard',
  about: 'A navy café chalkboard above her head with a light-oak ledge. The real clip is a photo print pegged to a string; a chalk clock ticks while she pauses ("Таны ээлж!"), then the verb is chalked into the blank in orange as she says it, with a puff of chalk dust, and the Mongolian appears under it in amber. Each new sentence: the duster wipes the board and a new photo is pegged up. The end card is the café menu of all twelve verbs with their Mongolian.',
  css: `
  .bBoard{position:absolute;left:0;top:0;width:1080px;height:770px;background:#13223d;
    background-image:radial-gradient(ellipse 380px 160px at 240px 700px,rgba(255,255,255,.07),transparent 70%),radial-gradient(ellipse 420px 180px at 820px 300px,rgba(255,255,255,.06),transparent 70%),radial-gradient(ellipse 300px 120px at 560px 520px,rgba(255,255,255,.045),transparent 70%),linear-gradient(180deg,#172848,#101c33)}
  .bLedge{position:absolute;left:0;top:760px;width:1080px;height:34px;background:linear-gradient(180deg,#d9a86d,#b07a45 60%,#8e5d30);box-shadow:0 10px 18px rgba(0,0,0,.4)}
  .bLedge:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(90,50,20,.18) 0 2px,transparent 2px 37px,rgba(255,240,210,.12) 37px 39px,transparent 39px 71px)}
  .ck{font-family:Caveat;font-weight:700;color:#f4f1ea}
  .mnB{font:700 30px Manrope;color:${AMBER}}`,
  defs: `<svg width="0" height="0" class="abs"><defs><filter id="chalk" x="-5%" y="-20%" width="110%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" result="d"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.2 1.75" result="holes"/>
    <feComposite in="d" in2="holes" operator="in"/></filter></defs></svg>`,
  card(s, k, st, tm = 0.5, clip, wipe = 0) {
    const W = B_W;
    let h = B.defs;
    h += `<div class="abs ck" style="left:96px;top:226px;font-size:52px;${chalk}">${T.qmn}</div>
      <div class="abs" style="left:520px;top:246px;font:600 26px Oswald;letter-spacing:.16em;color:#f4f1ea;opacity:.8;${chalk}">${T.q}</div>
      <div class="abs ck" style="left:820px;top:226px;width:110px;text-align:right;font-size:54px;color:${AMBER};${chalk}">${k + 1}<span style="font-size:36px;opacity:.8">/12</span></div>`;
    // the string, the photo and the peg
    h += `<svg class="abs" style="left:0;top:0" width="1080" height="800"><path d="M-10 286 Q382 312 700 288 T1090 280" fill="none" stroke="#e8dcc4" stroke-width="3" opacity=".85"/></svg>`;
    h += `<div class="abs" style="left:${W.x - 12}px;top:${W.y - 12}px;width:${W.w + 24}px;height:${W.h + 24}px;background:#fdfbf6;box-shadow:0 10px 20px rgba(0,0,0,.45)"></div>`;
    if (clip) h += `<img src="${clip}" class="abs" style="left:${W.x}px;top:${W.y}px;width:${W.w}px;height:${W.h}px;object-fit:cover">`;
    const px = W.x + W.w / 2 - 14;
    h += `<div class="abs" style="left:${px}px;top:272px;width:28px;height:74px;border-radius:5px;background:linear-gradient(90deg,#c8965c,#e6bd85 45%,#b98447);box-shadow:0 4px 6px rgba(0,0,0,.35)"></div>
      <div class="abs" style="left:${px - 3}px;top:300px;width:34px;height:7px;background:#8d9299;border-radius:3px"></div>`;
    // the right column: the chalk clock, or a chalk tick
    const cx = 806, cy = 420;
    if (st === 'ask') {
      const a = -90 + 360 * tm;
      h += `<svg class="abs" style="left:${cx - 90}px;top:${cy - 90}px;${chalk}" width="180" height="180" viewBox="0 0 180 180">
        <path d="M90 14 C132 12 166 46 166 90 C166 134 132 166 90 166 C46 168 14 132 14 90 C12 48 46 16 92 12" fill="none" stroke="#f4f1ea" stroke-width="6" stroke-linecap="round"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((j) => { const r = j * Math.PI / 6; return `<line x1="${90 + 62 * Math.cos(r)}" y1="${90 + 62 * Math.sin(r)}" x2="${90 + 72 * Math.cos(r)}" y2="${90 + 72 * Math.sin(r)}" stroke="#f4f1ea" stroke-width="5" stroke-linecap="round"/>`; }).join('')}
        <path d="M90 90 L90 24 A66 66 0 ${tm > 0.5 ? 1 : 0} 1 ${90 + 66 * Math.cos(a * Math.PI / 180)} ${90 + 66 * Math.sin(a * Math.PI / 180)} Z" fill="${ORANGE}" opacity=".55"/>
        <line x1="90" y1="90" x2="${90 + 58 * Math.cos(a * Math.PI / 180)}" y2="${90 + 58 * Math.sin(a * Math.PI / 180)}" stroke="${AMBER}" stroke-width="8" stroke-linecap="round"/></svg>
        <div class="abs ck" style="left:${cx - 110}px;top:${cy + 92}px;width:220px;text-align:center;font-size:44px;color:${AMBER};${chalk}">${T.turn}</div>`;
    } else {
      h += `<svg class="abs" style="left:${cx - 80}px;top:${cy - 80}px;${chalk}" width="160" height="160" viewBox="0 0 160 160">
        <path d="M30 86 L64 118 L132 36" fill="none" stroke="${AMBER}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <div class="abs ck" style="left:${cx - 110}px;top:${cy + 92}px;width:220px;text-align:center;font-size:48px;color:${ORANGE};${chalk}">${s.v}!</div>`;
    }
    const verb = st === 'ask' ? `<span style="display:inline-block;width:220px;border-bottom:5px solid #f4f1ea;transform:translateY(-10px)"></span>` : `<span style="color:${ORANGE}">${s.v}</span>`;
    h += `<div class="abs ck" data-fit="880" style="left:60px;width:880px;text-align:center;top:638px;font-size:70px;white-space:nowrap;${chalk}">I am ${verb} ${s.n}</div>`;
    h += `<div class="abs mnB" data-fit="880" style="left:60px;width:880px;text-align:center;top:708px;white-space:nowrap;${st === 'ask' ? 'color:#a9b3c8;font-weight:600' : ''};${chalk}">${st === 'ask' ? T.hint : mnHTML(s, ORANGE)}</div>`;
    if (wipe > 0) {
      // the duster's wipe: a smear of chalk dust across the board, the duster at its front
      const x = -200 + wipe * 1400;
      h += `<div class="abs" style="left:0;top:220px;width:${Math.max(0, x)}px;height:548px;background:repeating-linear-gradient(180deg,rgba(255,255,255,.05) 0 7px,transparent 7px 15px),linear-gradient(90deg,rgba(38,56,90,.97),rgba(58,76,108,.94) 78%,rgba(190,198,212,.6))"></div>
        <div class="abs" style="left:${x - 30}px;top:240px;width:120px;height:520px;background:radial-gradient(ellipse at 30% 50%,rgba(230,235,245,.55),transparent 70%)"></div>
        <div class="abs" style="left:${x}px;top:430px;width:96px;height:190px;border-radius:14px;background:linear-gradient(90deg,#8a5a2e,#c48a52);box-shadow:0 8px 14px rgba(0,0,0,.5)"></div>
        <div class="abs" style="left:${x - 12}px;top:436px;width:22px;height:178px;border-radius:6px;background:#e9e3d6"></div>`;
    }
    return h;
  },
  beat(i, b) {
    let h = `<div class="bBoard"></div><div class="bLedge"></div>
      <div class="abs" style="left:846px;top:748px;width:84px;height:16px;border-radius:8px;background:#f4f1ea;box-shadow:0 2px 3px rgba(0,0,0,.4)"></div>`;
    if (b.st === 'go') return h + B.card(S[b.k - 1], b.k - 1, 'ans', 0, b.prev, b.p);
    return h + B.card(S[b.k], b.k, b.st, b.tm, b.clip);
  },
  end() {
    let h = B.defs + `<div class="layer" style="background:#13223d;background-image:radial-gradient(ellipse 500px 300px at 300px 1400px,rgba(255,255,255,.06),transparent 70%),radial-gradient(ellipse 500px 260px at 760px 500px,rgba(255,255,255,.05),transparent 70%)"></div>
      <div class="abs" style="left:40px;top:220px;width:900px;height:1330px;border:16px solid #c99660;border-radius:10px;box-shadow:inset 0 0 0 3px rgba(0,0,0,.3),0 10px 20px rgba(0,0,0,.4)"></div>
      <div class="abs ck" style="left:40px;width:930px;text-align:center;top:262px;font-size:96px;${chalk}">MENU</div>
      <div class="abs mnB" style="left:40px;width:930px;text-align:center;top:384px;font-size:34px;${chalk}">${T.endmn}</div>`;
    S.forEach((s, k) => {
      const y = 456 + k * 76;
      h += `<div class="abs ck" style="left:110px;top:${y}px;font-size:54px;color:${k % 2 ? '#f4f1ea' : ORANGE};${chalk}">${s.v}</div>
        <div class="abs" style="left:380px;top:${y + 40}px;width:240px;border-bottom:4px dotted rgba(244,241,234,.55)"></div>
        <div class="abs mnB" style="left:640px;top:${y + 16}px;font-size:32px;color:#f4f1ea;${chalk}">${s.md}</div>`;
    });
    h += `<div class="abs ck" style="left:40px;width:930px;text-align:center;top:1378px;font-size:56px;color:${AMBER};${chalk}">${T.ig}</div>
      <div class="abs mnB" style="left:40px;width:930px;text-align:center;top:1450px;font-size:34px;color:#f4f1ea;${chalk}">${T.save}</div>`;
    return h;
  },
};

// ============================================================================================ C · Order up
const C_W = { x: 64, y: 312, w: 572, h: 322 };
const mono = 'IBM Plex Mono';
const C = {
  name: 'C · Order up',
  about: 'A steel kitchen pass above her head. The real clip is seen through the pass window under a heat lamp; the sentence is an order ticket on the rail. While she pauses the kitchen display blinks "Таны ээлж!" with a timer; on the verb it is stamped on the ticket in orange and the display shows the Mongolian. Each new sentence: a steel shutter drops and rises on the next dish. The end card is the bill, all twelve verbs on one receipt.',
  css: `
  .cSteel{position:absolute;left:0;top:0;width:1080px;height:786px;background:linear-gradient(180deg,#d3d8df,#a9b1bc 70%,#959ea9);
    box-shadow:0 12px 20px rgba(0,0,0,.42)}
  .cSteel:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.10) 0 1px,transparent 1px 3px,rgba(0,0,0,.05) 3px 4px,transparent 4px 7px)}
  .cSteel:after{content:'';position:absolute;left:0;right:0;bottom:0;height:16px;background:linear-gradient(180deg,#eef1f5,#8e97a2)}
  .cRail{position:absolute;left:20px;top:238px;width:1040px;height:20px;border-radius:10px;background:linear-gradient(180deg,#fafcff,#9aa4b0 55%,#e5e9ee);box-shadow:0 4px 6px rgba(0,0,0,.3)}
  .cBezel{position:absolute;border-radius:20px;background:linear-gradient(180deg,#eef1f4,#8f98a4);box-shadow:inset 0 2px 0 #fff,0 8px 16px rgba(0,0,0,.35)}
  .cTicket{position:absolute;background:#fbfaf6;color:#1b1b1b;font-family:'${mono}';box-shadow:0 10px 18px rgba(0,0,0,.35);transform-origin:50% 0}
  .cLed{position:absolute;border-radius:12px;background:linear-gradient(180deg,#0c1424,#121d33);box-shadow:inset 0 0 0 3px #59616c,inset 0 4px 10px rgba(0,0,0,.6)}
  .glowA{color:#ffc35a;text-shadow:0 0 6px rgba(255,170,40,.9),0 0 16px rgba(255,120,20,.55)}`,
  zig(w, h) { let p = `0 0,${w}px 0,${w}px ${h - 10}px`; for (let x = w; x > 0; x -= 14) p += `,${x - 7}px ${h}px,${x - 14}px ${h - 10}px`; return `clip-path:polygon(${p})`; },
  ticket(s, k, st, dx = 0, dy = 0, rot = 1.2) {
    const w = 262, hh = 510;
    const verb = st === 'ask'
      ? `<div style="margin:6px 0 8px;height:62px;border:3px dashed #9a9a9a;border-radius:6px"></div>`
      : `<div style="margin:6px -6px 8px;padding:2px 0 4px;text-align:center;font:700 50px Oswald;letter-spacing:.02em;color:${ORANGE};border:5px solid ${ORANGE};border-radius:10px;transform:rotate(-4deg);opacity:.92">${s.v.toUpperCase()}</div>`;
    return `<div class="cTicket" style="left:${676 + dx}px;top:${252 + dy}px;width:${w}px;height:${hh}px;transform:rotate(${rot}deg);${C.zig(w, hh)}">
      <div style="padding:22px 22px 0">
        <div style="font:700 20px '${mono}';text-align:center;letter-spacing:.08em">HML KITCHEN</div>
        <div style="font:700 36px '${mono}';text-align:center;margin-top:4px">ORDER #${nn(k)}</div>
        <div style="border-top:3px dashed #555;margin:12px 0 14px"></div>
        <div style="font:500 36px '${mono}'">I am</div>${verb}
        <div data-fit="218" style="font:500 36px '${mono}';white-space:nowrap">${s.n}</div>
        <div style="border-top:3px dashed #555;margin:16px 0 12px"></div>
        <div style="font:500 20px '${mono}';display:flex;justify-content:space-between"><span>QTY 1</span><span>${k + 1}/12</span></div>
      </div></div>
      <div class="abs" style="left:${792 + dx}px;top:230px;width:30px;height:40px;border-radius:6px;background:linear-gradient(90deg,#8b94a0,#eef1f4,#8b94a0);box-shadow:0 3px 4px rgba(0,0,0,.35)"></div>`;
  },
  card(s, k, st, tm, clip, shut = 0) {
    const W = C_W;
    let h = `<div class="cBezel" style="left:${W.x - 22}px;top:${W.y - 22}px;width:${W.w + 44}px;height:${W.h + 44}px"></div>
      <div class="abs" style="left:${W.x - 6}px;top:${W.y - 6}px;width:${W.w + 12}px;height:${W.h + 12}px;border-radius:10px;background:#1a1d22"></div>`;
    if (clip) h += `<img src="${clip}" class="abs" style="left:${W.x}px;top:${W.y}px;width:${W.w}px;height:${W.h}px;object-fit:cover">`;
    // the heat lamp: its housing above the window and its warm light falling on the dish
    h += `<div class="abs" style="left:${W.x}px;top:${W.y}px;width:${W.w}px;height:${W.h}px;background:linear-gradient(180deg,rgba(255,150,40,.34),rgba(255,150,40,0) 45%)"></div>
      <div class="abs" style="left:${W.x + 40}px;top:${W.y - 30}px;width:${W.w - 80}px;height:22px;border-radius:8px;background:linear-gradient(180deg,#3a3f47,#1c1f24);box-shadow:0 4px 8px rgba(0,0,0,.4)"></div>
      <div class="abs" style="left:${W.x + 56}px;top:${W.y - 12}px;width:${W.w - 112}px;height:6px;border-radius:3px;background:#ffb347;box-shadow:0 0 10px #ff9a2e,0 0 24px #ff7a1a"></div>`;
    if (shut > 0) {
      const sh = Math.round(W.h * shut);
      h += `<div class="abs" style="left:${W.x}px;top:${W.y}px;width:${W.w}px;height:${sh}px;background:repeating-linear-gradient(180deg,#c3c9d1 0 18px,#8d96a1 18px 21px,#e7eaee 21px 24px);box-shadow:0 6px 10px rgba(0,0,0,.45)"></div>`;
    }
    // the kitchen display under the window
    h += `<div class="cLed" style="left:${W.x - 22}px;top:664px;width:${W.w + 44}px;height:92px"></div>`;
    if (st === 'ask') h += `<div class="abs glowA" style="left:${W.x}px;top:684px;font:800 40px Manrope">${T.turn}</div>
        <div class="abs glowA" style="left:${W.x + W.w - 150}px;top:680px;width:150px;text-align:right;font:700 44px '${mono}'">0:0${Math.max(1, Math.round(3 * (1 - tm)))}</div>`;
    else h += `<div class="abs glowA" data-fit="${W.w}" style="left:${W.x}px;width:${W.w}px;top:686px;text-align:center;font:800 34px Manrope;white-space:nowrap">${s.mn.replace(s.mv, `<span style="color:#fff3d6">${s.mv}</span>`)}</div>`;
    return h;
  },
  beat(i, b) {
    let h = `<div class="cSteel"></div><div class="cRail"></div>`;
    if (b.st === 'go') {
      // the old ticket is pulled off the rail, the shutter is down, the new ticket slides along the rail
      h += C.card(S[b.k], b.k, 'ask', 0, b.clip, 0.92);
      h += C.ticket(S[b.k], b.k, 'ask', 170, 0, 4);
      return h;
    }
    return h + C.card(S[b.k], b.k, b.st, b.tm, b.clip) + C.ticket(S[b.k], b.k, b.st);
  },
  end() {
    let h = `<div class="layer" style="background:linear-gradient(180deg,#cfd5dc,#9ea7b2)"></div><div class="layer" style="background:repeating-linear-gradient(90deg,rgba(255,255,255,.10) 0 1px,transparent 1px 3px,rgba(0,0,0,.05) 3px 4px,transparent 4px 7px)"></div>
      <div class="cRail" style="top:216px"></div>`;
    const w = 700, hh = 1330;
    h += `<div class="cTicket" style="left:150px;top:232px;width:${w}px;height:${hh}px;${C.zig(w, hh)}"><div style="padding:36px 48px 0">
      <div style="font:700 30px '${mono}';text-align:center;letter-spacing:.1em">HML KITCHEN</div>
      <div style="font:700 50px '${mono}';text-align:center;margin-top:4px">12 COOKING VERBS</div>
      <div style="font:700 28px Manrope;text-align:center;margin-top:4px;color:${NAVY}">${T.endmn}</div>
      <div style="border-top:3px dashed #555;margin:18px 0 12px"></div>`;
    S.forEach((s, k) => {
      h += `<div style="display:flex;align-items:baseline;font:500 34px '${mono}';height:64px"><span style="width:62px;color:#777">${nn(k)}</span>
        <span style="width:270px;font-weight:700;color:${k % 2 ? '#1b1b1b' : ORANGE}">${s.v}</span><span style="font:700 30px Manrope;color:${NAVY}">${s.md}</span></div>`;
    });
    h += `<div style="border-top:3px dashed #555;margin:10px 0 12px"></div>
      <div style="display:flex;justify-content:space-between;font:700 36px '${mono}'"><span>TOTAL</span><span>12 VERBS</span></div>
      <div style="height:54px;margin:18px 60px 0;background:repeating-linear-gradient(90deg,#111 0 3px,transparent 3px 6px,#111 6px 7px,transparent 7px 11px,#111 11px 15px,transparent 15px 17px)"></div>
      <div style="font:700 36px '${mono}';text-align:center;margin-top:14px">${T.ig}</div>
      <div style="font:800 30px Manrope;text-align:center;margin-top:6px;color:${ORANGE}">${T.save}</div></div></div>`;
    return h;
  },
};

export const LOOKS = { a: A, b: B, c: C };
