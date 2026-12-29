// Test sheet of the eight foods: ?view=sheet. Top row as they are, then as idioms, then die-cut, then mono (receipt).
import { food, KEYS } from './food.js';
export const DUR = 1;
export async function init() { const st = document.getElementById('stage'); st.style.background = '#8aa0c4'; }
export async function frame() {
  let h = '';
  KEYS.forEach((k, i) => {
    const x = 20 + (i % 4) * 265, y0 = i < 4 ? 20 : 980;
    h += `<div class="abs" style="left:${x}px;top:${y0}px">${food(k, false, 230)}</div>`;
    h += `<div class="abs" style="left:${x}px;top:${y0 + 240}px">${food(k, true, 230)}</div>`;
    h += `<div class="abs" style="left:${x}px;top:${y0 + 480}px;filter:drop-shadow(0 8px 8px rgba(0,0,0,.4))">${food(k, true, 230, { cut: 9 })}</div>`;
    h += `<div class="abs" style="left:${x}px;top:${y0 + 720};background:#fff;top:${y0 + 720}px">${food(k, true, 230, { mono: 1 })}</div>`;
  });
  document.getElementById('stage').innerHTML = h;
}
