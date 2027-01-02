// The comparison sheet: ?view=board at 2940x3290. Three looks (rows) x six beats (columns), from the stills in stills/src/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['1 · The pause, the timer (1.6 s)', '2 · "chopping": the answer (3.5 s)', '3 · On to the next sentence (4.7 s)', '4 · Whisking the eggs (12.6 s)', '5 · Squeezing the lemon (32.8 s)', '6 · End card: all 12 verbs to save'];
const MUSIC = {
  a: 'Music: a bright kitchen tune (ukulele, pizzicato, marimba, glockenspiel); a soft woodblock tick under each pause, a glockenspiel note as each verb is written, a harp glide as each new card slides in.',
  b: 'Music: a café tune (nylon guitar, plucked double bass, a shaker, vibraphone); a clock tick under each pause, a vibraphone chime on every verb, a soft strum as the duster wipes the board.',
  c: 'Music: a busy-kitchen groove (electric bass, muted guitar, cajón); a ticket-printer tick under each pause, the order bell as each verb is stamped.',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '2940px'; st.style.height = '3290px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 60px Montserrat;color:#fff">Cooking verbs Reel · three looks</div>`;
  COLS.forEach((c, i) => { g += `<div class="abs" style="left:${40 + i * 480}px;top:120px;width:460px;font:800 28px Manrope;color:#ffb02e">${c}</div>`; });
  ['a', 'b', 'c'].forEach((k, r) => {
    const y = 180 + r * 1030;
    g += `<div class="abs" style="left:40px;top:${y}px;font:900 44px Montserrat;color:#fff">${LOOKS[k].name}</div>`
      + `<div class="abs" style="left:40px;top:${y + 56}px;width:2860px;font:600 26px/1.25 Manrope;color:#cfd7e6">${LOOKS[k].about} ${MUSIC[k]}</div>`;
    for (let i = 0; i < 6; i++) g += `<img src="stills/src/${k}_${i}.jpg" style="position:absolute;left:${40 + i * 480}px;top:${y + 178}px;width:450px;height:800px;border-radius:16px">`;
  });
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
