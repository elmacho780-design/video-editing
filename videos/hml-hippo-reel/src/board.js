// The comparison sheet: ?view=board at 2940x3520. Three looks (rows) x five beats (columns), from the stills in stills/src/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['1 · The hook (1 s)', '2 · 3+1, enrolment (9 s)', '3 · What we work on (20 s)', '4 · Placement test (37 s)', '5 · "будаа болгоод өгье" (44 s)'];
const ABOUT = {
  a: 'Flicked to 13 March; 3+1 as four month pages (the fourth a gift); skills as sticky notes; test days ringed in marker. Music: bright pizzicato, glockenspiel.',
  b: 'Mission panels and a flat rocket (the HML tree in its window); 3+1 are its stages; lift-off on "будаа". Music: a building pulse that takes off.',
  c: 'A stadium LED scoreboard: "3+1" as the score, the skills as a team sheet, the test as the fixture. Music: a sporty drum-and-brass "match day" beat.',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '2940px'; st.style.height = '3520px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 60px Montserrat;color:#fff">Hippo-prep Reel (3+1, placement test) · three looks</div>`;
  COLS.forEach((c, i) => { g += `<div class="abs" style="left:${40 + i * 580}px;top:120px;font:800 34px Manrope;color:#ffb02e">${c}</div>`; });
  ['a', 'b', 'c'].forEach((k, r) => {
    const y = 180 + r * 1100;
    g += `<div class="abs" style="left:40px;top:${y}px;font:900 44px Montserrat;color:#fff">${LOOKS[k].name}</div>`
      + `<div class="abs" style="left:40px;top:${y + 58}px;width:2860px;font:600 30px Manrope;color:#cfd7e6">${ABOUT[k]}</div>`;
    for (let i = 0; i < 5; i++) g += `<img src="stills/src/${k}_${i}.jpg" style="position:absolute;left:${40 + i * 580}px;top:${y + 112}px;width:540px;height:960px;border-radius:18px">`;
  });
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
