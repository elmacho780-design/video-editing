// Style frames: ?view=frames&look=a|b|c. t = 0..5 shows that beat of the look on its frame of the take (5 is the end card).
import { LOOKS, BEATS } from './looks.js';
export const DUR = 6;
let st, L;
export async function init(q) {
  L = LOOKS[q.get('look') || 'a'];
  document.head.insertAdjacentHTML('beforeend', `<style>${L.css}</style>`);
  st = document.getElementById('stage');
}
// shrink any [data-fit=W] text until it is no wider than W px, and any [data-fith=H] text until it is no taller than H px
export function fit(root) {
  root.querySelectorAll('[data-fit]').forEach((el) => {
    const max = +el.dataset.fit;
    let s = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > max && s > 12) { s -= 2; el.style.fontSize = s + 'px'; }
    if (el.firstElementChild && el.scrollWidth > max) { el.style.transformOrigin = '0 0'; el.style.transform = `scale(${max / el.scrollWidth})`; }
  });
  root.querySelectorAll('[data-fith]').forEach((el) => {
    const max = +el.dataset.fith;
    let s = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollHeight > max && s > 12) { s -= 1; el.style.fontSize = s + 'px'; }
  });
}
export async function frame(t, q) {
  const i = Math.max(0, Math.min(BEATS.length - 1, Math.floor(t + 1e-6))), b = BEATS[i];
  let h = `<img src="${b.img}" style="position:absolute;left:0;top:0;width:1080px;height:1920px">`;
  h += b.end ? L.end() : L.beat(i, b);
  if (q.get('guides')) h += `<div class="abs" style="inset:0;border-top:220px solid rgba(255,0,0,.25);border-bottom:380px solid rgba(255,0,0,.25);border-right:140px solid rgba(255,0,0,.25)"></div>`;
  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
  fit(st);
  if (L.post) L.post(st);
}
