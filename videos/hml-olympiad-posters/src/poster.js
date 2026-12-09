// One poster: ?view=poster&look=a|b|c&o=hippo|kgl|silverzone (the final frame for now; the animation comes after Batu picks a look).
import { OLY } from './data.js';
import { LOOKS } from './looks.js';
import { loadMap } from './parts.js';
export const DUR = 1;
let st, L, O;
export async function init(q) {
  L = LOOKS[q.get('look') || 'a']; O = OLY[q.get('o') || 'hippo'];
  await loadMap();
  st = document.getElementById('stage');
}
export async function frame() {
  st.innerHTML = L.fn(O);
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
