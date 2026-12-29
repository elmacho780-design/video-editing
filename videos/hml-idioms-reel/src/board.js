// The comparison sheet: ?view=board at 2940x3290. Three looks (rows) x six beats (columns), from the stills in stills/src/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['1 · cheese → big cheese (4 s)', '2 · candy → eye candy (17 s)', '3 · nuts → go nuts (30 s)', '4 · butter → butterfingers (38 s)', '5 · The quiz: break the ice (53 s)', '6 · End card (after the take)'];
const MUSIC = {
  a: 'Music: a bouncy kitchen tune (pizzicato, marimba, ukulele); a plucked "pop" as each sticker lands, a glockenspiel sparkle as it turns into its idiom, a harp run on the quiz.',
  b: 'Music: a light shopping-trip groove (vibraphone, electric bass, shaker); a till "ding" (triangle and glockenspiel) on each idiom, claves ticking as the receipt prints a line, a cowbell on ???.',
  c: 'Music: a cheerful toy-kitchen tune (kalimba, xylophone, pizzicato); a woodblock "clack" for each magnetic letter, a vibraphone chord as the note goes up, a rising xylophone on the quiz.',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '2940px'; st.style.height = '3290px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 60px Montserrat;color:#fff">Food idioms Reel · three looks</div>`;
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
