// The comparison sheet: ?view=board at 2940x3520. Three looks (rows) x five beats (columns), from the stills in stills/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['1 · The hook (1 s)', '2 · "it doesn\'t mean…" (10 s)', '3 · Kangaroo, Hippo (19 s)', '4 · What we teach (37 s)', '5 · Classes, phones (57 s)'];
const ABOUT = {
  a: 'An olympiad answer sheet: a test question for parents, pencil-filled bubbles, red-pen marks, a stopwatch, the phone numbers on pencils. Music: light pizzicato and marimba, a ticking clock.',
  b: 'An athletics broadcast: slanted panels, a running track in HML orange with numbered lanes, a gold medal with the HML tree, scoreboard digits. Music: a bright, driving "training" tune.',
  c: 'Our ABC blocks: wooden toy blocks and painted planks, the house look of the last Reels. Music: the toy-box tune (marimba, kalimba, soft piano).',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '2940px'; st.style.height = '3520px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 60px Montserrat;color:#fff">Olympiad-prep Reel (Kangaroo, Hippo) · three looks</div>`;
  COLS.forEach((c, i) => { g += `<div class="abs" style="left:${40 + i * 580}px;top:120px;font:800 34px Manrope;color:#ffb02e">${c}</div>`; });
  ['a', 'b', 'c'].forEach((k, r) => {
    const y = 180 + r * 1100;
    g += `<div class="abs" style="left:40px;top:${y}px;font:900 44px Montserrat;color:#fff">${LOOKS[k].name}</div>`
      + `<div class="abs" style="left:40px;top:${y + 58}px;width:2860px;font:600 30px Manrope;color:#cfd7e6">${ABOUT[k]}</div>`;
    for (let i = 0; i < 5; i++) g += `<img src="stills/${k}${i}.jpg" style="position:absolute;left:${40 + i * 580}px;top:${y + 112}px;width:540px;height:960px;border-radius:18px">`;
  });
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
