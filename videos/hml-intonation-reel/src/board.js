// The comparison sheet: ?view=board at 1980x3900. Three looks (rows) x three beats (columns), from the stills in stills/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['Saying 1 · YOU (2.5 s)', 'Saying 4 · ME (12.8 s)', 'The end · all five, her line (21 s)'];
const ABOUT = {
  a: 'A navy card above her head. An amber pitch line is drawn over the sentence and jumps up over the word she stresses; that word grows and turns amber. The Mongolian meaning sits under a thin rule, its key word in amber too.',
  b: 'The Daily English paper-cut look: words on paper tiles on a torn cream sheet. The stressed tile jumps up in amber and tilts; the meaning lands on a torn orange strip. Tiles boil at 8 fps like the series.',
  c: 'A dark glass panel with a level meter over every word, flickering as she talks. On the stressed word its bar shoots to the top and glows; the meaning appears below.',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '1980px'; st.style.height = '3900px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 56px Montserrat;color:#fff">Intonation Reel · three looks</div>`;
  g += `<div class="abs" style="left:40px;top:100px;font:700 28px Manrope;color:#cfd7e6">Each look on three moments of your take. Pick one; the whole Reel is then edited in it.</div>`;
  ['a', 'b', 'c'].forEach((k, r) => {
    const y = 170 + r * 1240;
    g += `<div class="abs" style="left:40px;top:${y}px;font:900 44px Montserrat;color:#ffb02e">${LOOKS[k].name}</div>`
      + `<div class="abs" style="left:40px;top:${y + 58}px;width:1900px;font:600 27px/1.3 Manrope;color:#cfd7e6">${ABOUT[k]}</div>`;
    [0, 1, 2].forEach((i) => {
      g += `<img src="stills/src/${k}_${i}.jpg" style="position:absolute;left:${40 + i * 640}px;top:${y + 140}px;width:600px;height:1067px;border-radius:16px">`
        + `<div class="abs" style="left:${40 + i * 640}px;top:${y + 1212}px;width:600px;font:700 22px Manrope;color:#9fb0cf;text-align:center">${COLS[i]}</div>`;
    });
  });
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
