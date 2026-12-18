// The comparison sheet: ?view=board at 1980x1530. The three looks side by side (final frame of each), from the stills in stills/src/.
import { LOOKS } from './looks.js';
export const DUR = 1;
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '1980px'; st.style.height = '1530px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:28px;font:900 52px Montserrat;color:#fff">Winter-break poster · three looks</div>
    <div class="abs" style="left:40px;top:96px;font:700 27px Manrope;color:#cfd7e6">The final frame of each, at full size on a phone. Pick one; it is then animated (15 s, like the olympiad posters) with its own music.</div>`;
  ['a', 'b', 'c'].forEach((k, i) => {
    const x = 40 + i * 640;
    g += `<img src="stills/src/${k}_0.jpg" style="position:absolute;left:${x}px;top:160px;width:600px;height:1067px;border-radius:16px">
      <div class="abs" style="left:${x}px;top:1250px;font:900 36px Montserrat;color:#ffb02e">${LOOKS[k].name}</div>
      <div class="abs" style="left:${x}px;top:1302px;width:600px;font:600 23px/1.35 Manrope;color:#cfd7e6">${LOOKS[k].about}</div>`;
  });
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
