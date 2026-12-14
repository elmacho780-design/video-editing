// Style frames: ?view=frames&look=a|b|c, t = 0, 1, 2 picks the beat over a real frame of her take.
//  0: saying 1 (YOU) at 2.5 s · 1: saying 4 (ME) at 12.8 s · 2: the recap during her Mongolian line, at 21.0 s
import { LOOKS } from './looks.js';
export const DUR = 3;
const BEATS = [
  { bg: 'frames/f_2.5.jpg', k: 0, t: 2.5 },
  { bg: 'frames/f_12.8.jpg', k: 3, t: 12.8 },
  { bg: 'frames/f_21.0.jpg', k: 'end', t: 21.0 },
];
let st;
export async function init() { st = document.getElementById('stage'); }
export async function frame(t, q) {
  const b = BEATS[Math.min(2, Math.round(t))], look = LOOKS[q.get('look') || 'a'];
  const s = { p: 1, hit: 1, mean: 1, draw: 1, cap: 1, t: b.t };
  st.innerHTML = `<img src="${b.bg}" class="abs" style="left:0;top:0;width:1080px;height:1920px">` + look.fn(b.k, s)
    + (q.get('guides') ? `<div class="abs" style="inset:0;border-top:220px solid rgba(255,0,0,.25);border-bottom:380px solid rgba(255,0,0,.25);border-right:140px solid rgba(255,0,0,.25)"></div>` : '');
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
