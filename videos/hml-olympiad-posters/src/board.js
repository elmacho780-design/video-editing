// The comparison sheet: ?view=board at 1980x3900. Three looks (rows) x the three olympiads (columns), from the stills in stills/.
import { LOOKS } from './looks.js';
export const DUR = 1;
const COLS = ['Hippo', 'KGL (Kangaroo)', 'SilverZone'], KEYS = ['hippo', 'kgl', 'silverzone'];
const ABOUT = {
  a: 'The olympiad as a trip: a dot map with the flight from Ulaanbaatar to the final, a boarding pass with the dates, HML as the check-in stub. Animation: the plane flies the route, the ticket prints, stamps land.',
  b: 'A gold medal on the olympiad\'s own ribbon; the stages are podium steps that rise to the final. Animation: the medal drops and swings, confetti, the steps rise one by one.',
  c: 'A bold type poster in the olympiad\'s colours: giant name and numbers, a numbered list of stages, an orange HML block. Animation: kinetic type, bars wipe in on the beat.',
};
let st;
export async function init() {
  st = document.getElementById('stage');
  st.style.width = '1980px'; st.style.height = '3900px'; st.style.background = '#14295a';
}
export async function frame() {
  let g = `<div class="abs" style="left:40px;top:30px;font:900 56px Montserrat;color:#fff">Olympiad posters · three looks</div>`;
  g += `<div class="abs" style="left:40px;top:100px;font:700 28px Manrope;color:#cfd7e6">Each look is shown on all three posters (final frame). Pick one look; all three posters are then animated in it.</div>`;
  ['a', 'b', 'c'].forEach((k, r) => {
    const y = 170 + r * 1240;
    g += `<div class="abs" style="left:40px;top:${y}px;font:900 44px Montserrat;color:#ffb02e">${LOOKS[k].name}</div>`
      + `<div class="abs" style="left:40px;top:${y + 58}px;width:1900px;font:600 27px/1.3 Manrope;color:#cfd7e6">${ABOUT[k]}</div>`;
    KEYS.forEach((o, i) => {
      g += `<img src="stills/${k}_${o}_0.jpg" style="position:absolute;left:${40 + i * 640}px;top:${y + 140}px;width:600px;height:1067px;border-radius:16px">`;
      if (r === 0) g += '';
    });
  });
  st.innerHTML = g;
  await Promise.all([...st.querySelectorAll('img')].map((x) => x.decode().catch(() => {})));
}
