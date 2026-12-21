// The comparison sheet: ?view=board at 2940x3520. Three looks (rows) x five beats (columns), from the stills in stills/src/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['1 · The hook: good → excellent (1 s)', '2 · beautiful → stunning (8 s)', '3 · smart → brilliant (15 s)', '4 · The quiz: angry, annoying (17 s)', '5 · Comment call (20 s)'];
const MUSIC = {
  a: 'Music: light pizzicato and vibraphone; a soft pencil tick on each beginner word, a gold chime (glockenspiel, harp) on each IELTS word.',
  b: 'Music: a playful marimba groove; a card tap on each common card, a sparkling bell shimmer as each rare card lands.',
  c: 'Music: harp and soft pizzicato; each IELTS word blooms on a rising harp and glockenspiel, the stem grows on a low pluck.',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '2940px'; st.style.height = '3520px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 60px Montserrat;color:#fff">Beginner vs IELTS Reel · three looks</div>`;
  COLS.forEach((c, i) => { g += `<div class="abs" style="left:${40 + i * 580}px;top:120px;font:800 32px Manrope;color:#ffb02e">${c}</div>`; });
  ['a', 'b', 'c'].forEach((k, r) => {
    const y = 180 + r * 1100;
    g += `<div class="abs" style="left:40px;top:${y}px;font:900 44px Montserrat;color:#fff">${LOOKS[k].name}</div>`
      + `<div class="abs" style="left:40px;top:${y + 56}px;width:2860px;font:600 27px/1.25 Manrope;color:#cfd7e6">${LOOKS[k].about} ${MUSIC[k]}</div>`;
    for (let i = 0; i < 5; i++) g += `<img src="stills/src/${k}_${i}.jpg" style="position:absolute;left:${40 + i * 580}px;top:${y + 134}px;width:540px;height:960px;border-radius:18px">`;
  });
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
