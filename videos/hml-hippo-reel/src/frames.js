// Style frames: ?view=frames&look=a|b|c. t = 0..4 shows that beat of the look on its frame of the take (as filmed: the book's
// text reads the right way round, so it is not mirrored). Beats 3 and 4 use the table shot with its camera move (tools/camera.py).
import { LOOKS, BEATS } from './looks.js';
export const DUR = 5;
let st, L;
export async function init(q) {
  L = LOOKS[q.get('look') || 'a'];
  document.head.insertAdjacentHTML('beforeend', `<style>${L.css}</style>`);
  st = document.getElementById('stage');
}
export async function frame(t, q) {
  const i = Math.max(0, Math.min(BEATS.length - 1, Math.floor(t + 1e-6))), b = BEATS[i];
  st.innerHTML = `<img src="${b.img}" style="position:absolute;left:0;top:0;width:1080px;height:1920px">` + L.beats[i]() + L.cap(b.cap)
    + (q.get('guides') ? `<div class="abs" style="inset:0;border-top:220px solid rgba(255,0,0,.25);border-bottom:380px solid rgba(255,0,0,.25);border-right:140px solid rgba(255,0,0,.25)"></div>` : '');
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
  if (L.after) L.after(st);
}
