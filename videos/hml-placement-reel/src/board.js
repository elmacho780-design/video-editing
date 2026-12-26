// The comparison sheet: ?view=board at 2940x3520. Three looks (rows) x five beats (columns), from the stills in stills/src/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['1 · The hook: Kangaroo, Hippo (4 s)', '2 · "How ready is your child?" (8 s)', '3 · Free test, free advice (21 s)', '4 · 12/26-28, 14:00-18:00 (34 s)', '5 · End card (after the take)'];
const MUSIC = {
  a: 'Music: bright pizzicato and marimba; a tape-measure zip as the tape pulls out, a felt-tip squeak on each mark, a soft bell on the question.',
  b: 'Music: clean vibraphone and harp, a "ping" on each chart row as it lights, a stamp thump on ҮНЭГҮЙ, a little chime on each date.',
  c: 'Music: a driving road-trip groove (pizzicato bass, glockenspiel, woodblock), an indicator-style tick under the question, a pass on each sign.',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '2940px'; st.style.height = '3520px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 60px Montserrat;color:#fff">Kangaroo and Hippo placement-test Reel · three looks</div>`;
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
