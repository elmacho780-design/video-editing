// A test sheet of the sixteen pictures in the three renderings: ?view=sheet at 1080x1920.
import { ICONS, neon, paper, enamel } from './icons.js';
export const DUR = 1;
export async function init() {}
export async function frame() {
  const st = document.getElementById('stage'), K = Object.keys(ICONS);
  let h = '';
  K.forEach((k, i) => {
    const y = 10 + i * 118;
    h += `<div class="abs" style="left:0;top:${y}px;width:360px;height:116px;background:#0b1430"></div><div class="abs" style="left:20px;top:${y + 8}px">${neon(k, 100)}</div>`
      + `<div class="abs" style="left:200px;top:${y + 8}px">${neon(k, 100, { lit: 0 })}</div>`
      + `<div class="abs" style="left:360px;top:${y}px;width:360px;height:116px;background:#efe6d2"></div><div class="abs" style="left:480px;top:${y + 8}px">${paper(k, 100)}</div>`
      + `<div class="abs" style="left:720px;top:${y}px;width:360px;height:116px;background:#14295a"></div><div class="abs" style="left:840px;top:${y + 8}px">${enamel(k, 100)}</div>`
      + `<div class="abs" style="left:620px;top:${y + 40}px;font:800 22px Manrope;color:#14295a">${k}</div>`;
  });
  st.innerHTML = h;
}
