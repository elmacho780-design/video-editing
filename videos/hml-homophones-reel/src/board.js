// The comparison sheet: ?view=board at 2940x3290. Three looks (rows) x six beats (columns), from the stills in stills/src/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['1 · "weak": the hook (0.5 s)', '2 · "week" arriving (1.1 s)', '3 · meat, meet (3.5 s)', '4 · on to the next pair (6.2 s)', '5 · break, brake (10 s)', '6 · End card: all 8 pairs to save'];
const MUSIC = {
  a: 'Music: a late-night groove (vibraphone, electric bass, muted electric guitar, brushes on a shaker); a glockenspiel sparkle as each tube lights, and both words of a pair get the same vibraphone note, because they sound the same.',
  b: 'Music: a storybook waltz (harp, glockenspiel, pizzicato strings, marimba); a plucked note as each picture pops up (the same note for both words of a pair, because they sound the same), a harp sweep on every page turn.',
  c: 'Music: a clockwork tune (marimba, pizzicato, woodblock, glockenspiel); one woodblock click for every ring that rolls, a triangle "ting" as it settles, the same note for both words of a pair, a harp run as the lock opens.',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '2940px'; st.style.height = '3290px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 60px Montserrat;color:#fff">Homophones Reel · three looks</div>`;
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
