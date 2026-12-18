// One look's poster: ?view=poster&look=a|b|c (for now the final frame; the chosen look is animated after Batu picks it).
import { LOOKS } from './looks.js';
export const DUR = 1;
let st;
export async function init() { st = document.getElementById('stage'); }
export async function frame(t, q) {
  const L = LOOKS[q.get('look') || 'a'];
  st.innerHTML = L.fn(t) + (q.get('guides') ? `<div class="abs" style="inset:0;border-top:220px solid rgba(255,0,0,.25);border-bottom:380px solid rgba(255,0,0,.25);border-right:140px solid rgba(255,0,0,.25)"></div>` : '');
  if (L.after) L.after(st);
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
