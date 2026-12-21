// Style frames: ?view=frames&look=a|b|c. t = 0..4 shows that beat of the look on its (flipped) frame of the take.
import { LOOKS, BEATS, QUIZ } from './looks.js';
export const DUR = 5;
let st, L;
export async function init(q) {
  L = LOOKS[q.get('look') || 'a'];
  document.head.insertAdjacentHTML('beforeend', `<style>${L.css}</style>`);
  st = document.getElementById('stage');
}
// shrink any [data-fit=W] text until it is no wider than W px
export function fit(root) {
  root.querySelectorAll('[data-fit]').forEach((el) => {
    const max = +el.dataset.fit;
    let s = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > max && s > 12) { s -= 2; el.style.fontSize = s + 'px'; }
  });
}
export async function frame(t, q) {
  const i = Math.max(0, Math.min(BEATS.length - 1, Math.floor(t + 1e-6))), b = BEATS[i];
  let h = `<img src="${b.img}" style="position:absolute;left:0;top:0;width:1080px;height:1920px">`;
  if (L.stem) h += L.stem(b.list + (b.quiz ? QUIZ.length : 0));
  for (let k = 0; k < b.list; k++) h += L.row(k, k);
  if (b.quiz) QUIZ.forEach((w, j) => { h += L.qrow(w, b.list + j); });
  else if (L.empty && b.list) h += L.empty(b.list);
  h += L.title();
  h += b.hero === 'quiz' ? L.quiz() : b.hero === 'cta' ? L.cta() : L.hero(b.hero);
  if (q.get('guides')) h += `<div class="abs" style="inset:0;border-top:220px solid rgba(255,0,0,.25);border-bottom:380px solid rgba(255,0,0,.25);border-right:140px solid rgba(255,0,0,.25)"></div>`;
  st.innerHTML = h;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
  fit(st);
}
