// Three candidate looks for the Hippo-prep Reel, shown on five beats of the real take (style frames for Batu to choose from).
// Beats: 0 the hook (13 March, the Hippo olympiad), 1 the 3+1 offer and enrolment, 2 what we work on (Hippo's official books),
// 3 the placement test (26-27 Dec, 14:00-18:00; on the table shot, with its camera move), 4 "будаа болгоод өгье" and the phones.
// Safe zones: key text stays out of the top 220 px, the bottom 380 px and the right 140 px, and off her face. Cards sit in the
// band above her head (y 236-720; her head starts at about y 750); captions sit over her top (y 1390).
// All Mongolian here is Claude's reading of Batu's transcript, or Claude's own wording, for Batu to check.

export const BEATS = [
  { img: 'frames/00036.jpg', cap: '3-р сарын *13*-нд *Хиппо олимпиад*' },
  { img: 'frames/00270.jpg', cap: '*3 сараар* бүртгүүлээд *1 сар үнэгүй*' },
  { img: 'frames/00610.jpg', cap: '*үгсийн сан, дүрэм*, унших, бичих' },
  { img: 'frames/cam_1104.jpg', cap: '*2-оос 6 цагийн* хооронд' },
  { img: 'frames/cam_1335.jpg', cap: 'хэдүүлээ *будаа болгоод өгье*' },
];
export const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', CREAM = '#fbf6ec', INK = '#0d1c40';
export const T = {
  month: '3-Р САР', day: '13', olymp: 'HIPPO ОЛИМПИАД', klass: 'Олимпиадын бэлтгэл анги', open: 'ЭЛСЭЛТ ЭХЭЛЛЭЭ!',
  free: 'ҮНЭГҮЙ', book: 'Hippo-гийн албан ёсны номоор', skills: ['Үгсийн сан', 'Дүрэм', 'Унших', 'Бичих'], tests: 'Өмнөх жилүүдийн тестүүд',
  place: 'Түвшин тогтоох шалгалт', days: [['26', 'Бямба'], ['27', 'Ням']], dec: '12-Р САР', hours: '14:00 – 18:00',
  crush: 'БУДАА БОЛГОЁ!', thisyear: 'Энэ жил хэдүүлээ', call: 'Бүртгүүлэх', phones: ['9930 4451', '8888 3351'], ig: '@hml_english',
};
const kw = (s, c) => s.replace(/\*([^*]+)\*/g, `<b style="color:${c}">$1</b>`);
const tree = (x, y, w, extra = '') => `<img src="assets/hml-tree.png" class="abs" style="left:${x}px;top:${y}px;width:${w}px;${extra}">`;
const center = (html, y, extra = '') => `<div class="abs" style="left:500px;top:${y}px;transform:translateX(-50%);white-space:nowrap;${extra}">${html}</div>`;
const GRAIN = `url('data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .25  0 0 0 .4 0"/></filter><rect width="260" height="260" filter="url(#n)"/></svg>')}')`;
// a hand-drawn marker ring (orange), stretched to its box
const ring = (x, y, w, h, c = ORANGE, sw = 9, rot = -4) => `<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg)" width="${w}" height="${h}" viewBox="0 0 200 100" preserveAspectRatio="none" fill="none">
  <path d="M150 12C112 0 44 4 18 28 0 46 10 76 50 88c42 13 112 8 136-16 17-18 8-44-28-58-24-9-54-8-72-4" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
const clock = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" style="vertical-align:-0.12em"><circle cx="50" cy="50" r="40"/><path d="M50 26v26l16 10"/></svg>`;
const book = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round"><path d="M50 26C38 16 22 14 8 18v62c14-4 30-2 42 8 12-10 28-12 42-8V18c-14-4-30-2-42 8zM50 26v62"/></svg>`;
const tick = (c, s, w = 14) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="M18 54l22 22 44-50"/></svg>`;

// ================================================================ A · Desk calendar: tear-off pages, marker rings, a kraft tag
const A = {
  name: 'A · Desk calendar',
  css: `
  .pg { position:absolute; background:${CREAM}; background-image:${GRAIN}; border-radius:10px; box-shadow:0 3px 0 #e6dcc4, 0 18px 30px rgba(10,20,50,.45); overflow:hidden; color:${NAVY}; }
  .pg .hd { position:absolute; left:0; right:0; top:0; background:${NAVY}; color:${AMBER}; font:900 34px Montserrat; display:flex; align-items:center; justify-content:center; letter-spacing:1px; }
  .pg .hd::before, .pg .hd::after { content:''; position:absolute; top:10px; width:16px; height:16px; border-radius:8px; background:#0a1530; box-shadow:inset 0 2px 0 rgba(0,0,0,.5); }
  .pg .hd::before { left:8px; } .pg .hd::after { right:8px; }
  .rg { position:absolute; width:14px; height:34px; border-radius:7px; border:4px solid #b9c0cc; border-bottom-color:transparent; }
  .tape { position:absolute; background:${CREAM}; background-image:${GRAIN}; color:${NAVY}; font:800 36px Manrope; padding:12px 30px 14px; box-shadow:0 8px 14px rgba(0,0,0,.3);
    clip-path:polygon(0 8%,3% 0,30% 6%,60% 0,97% 5%,100% 0,99% 92%,70% 100%,40% 94%,8% 100%,1% 93%); white-space:nowrap; }
  .stampA { position:absolute; color:#fff; background:${ORANGE}; font:900 44px Montserrat; padding:12px 30px 14px; letter-spacing:1px; white-space:nowrap;
    box-shadow:inset 0 0 0 5px ${ORANGE}, inset 0 0 0 8px rgba(255,255,255,.85); filter:drop-shadow(0 8px 10px rgba(0,0,0,.35)); }
  .capA { position:absolute; left:500px; top:1390px; transform:translateX(-50%) rotate(-1deg); background:${CREAM}; color:${NAVY}; font:800 46px Manrope; padding:14px 30px 16px;
    border-radius:10px; box-shadow:0 0 0 5px ${NAVY}, 0 14px 22px rgba(0,0,0,.4); white-space:nowrap; }`,
  page(x, y, w, h, head, body, rot = 0, extra = '', hh = 70) {
    const rings = [0.1, 0.9].map((f) => `<div class="rg" style="left:${x + w * f - 7}px;top:${y - 22}px;transform:rotate(${rot}deg)"></div>`).join('');
    return `<div class="pg" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);${extra}"><div class="hd" style="height:${hh}px">${head}</div>${body}</div>` + rings;
  },
  cap: (s) => `<div class="capA">${kw(s, ORANGE)}</div>`,
  beats: [
    () => {   // the hook: the calendar has been flicked to 13 March; torn pages fly off
      let h = '';
      [[70, 330, -20, '12'], [740, 280, 16, '20'], [130, 560, 12, '31']].forEach(([x, y, r, d]) => {
        h += `<div class="pg" style="left:${x}px;top:${y}px;width:200px;height:180px;transform:rotate(${r}deg);opacity:.92;clip-path:polygon(0 6%,8% 0,16% 6%,24% 0,32% 6%,40% 0,48% 6%,56% 0,64% 6%,72% 0,80% 6%,88% 0,96% 6%,100% 2%,100% 100%,0 100%)">
          <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 110px Montserrat;color:rgba(20,41,90,.35)">${d}</div></div>`;
      });
      h += A.page(230, 262, 540, 448, `${T.month} · 2027`, `
        <div class="abs" style="left:0;right:0;top:78px;text-align:center;font:900 250px/1 Montserrat;color:${ORANGE};letter-spacing:-6px">${T.day}</div>
        <div class="abs" style="left:0;right:0;top:350px;text-align:center;font:900 46px Montserrat;color:${NAVY}">${T.olymp}</div>`, -2, '', 72);
      h += ring(300, 330, 400, 270, ORANGE, 10, -3);
      return h;
    },
    () => {   // 3 months + 1 free month: four month pages, the fourth a gift
      let h = center(`<div class="tape" style="position:relative;transform:rotate(-1.5deg)">${T.klass}</div>`, 240);
      ['1', '2', '3'].forEach((n, i) => {
        h += A.page(72 + i * 200, 336, 180, 228, 'САР', `<div class="abs" style="left:0;right:0;top:66px;text-align:center;font:900 130px/1 Montserrat;color:${NAVY}">${n}</div>`, [-4, 2, -2][i], '', 56);
      });
      h += `<div class="abs" style="left:668px;top:410px;width:64px;height:64px;border-radius:32px;background:${ORANGE};color:#fff;font:900 54px/64px Montserrat;text-align:center;box-shadow:0 6px 10px rgba(0,0,0,.35)">+</div>`;
      h += A.page(744, 322, 190, 246, '<span style="font-size:28px">+1 САР</span>', `<div class="abs" style="left:0;right:0;top:62px;text-align:center;font:900 112px/1 Montserrat;color:${NAVY}">1</div>
        <div class="abs" style="left:12px;top:180px;transform:rotate(-8deg);color:${ORANGE};font:900 31px Montserrat;padding:3px 10px;border:4px solid ${ORANGE};border-radius:8px;background:rgba(255,255,255,.55)">${T.free}</div>`, 5, `background:${AMBER};`, 56);
      h += `<svg class="abs" style="left:886px;top:300px;transform:rotate(20deg)" width="64" height="52" viewBox="0 0 74 60"><path d="M37 30C20 6 2 10 6 26s24 6 31 4zM37 30c17-24 35-20 31-4s-24 6-31 4z" fill="${ORANGE}"/><circle cx="37" cy="30" r="8" fill="#c43c10"/></svg>`;
      h += `<div class="stampA" style="left:220px;top:604px;transform:rotate(-3deg)">${T.open}</div>`;
      return h;
    },
    () => {   // the planner page with the four skills as sticky notes, past papers below
      let h = `<div class="pg" style="left:72px;top:262px;width:856px;height:452px;transform:rotate(.8deg);background-image:${GRAIN},repeating-linear-gradient(transparent 0 54px,rgba(70,110,190,.18) 54px 56px)">
        <div class="abs" style="left:34px;top:30px;font:800 34px Manrope;color:${NAVY};display:flex;align-items:center;gap:12px">${book(NAVY, 40)}${T.book}</div></div>`;
      for (let i = 0; i < 16; i++) h += `<div class="rg" style="left:${110 + i * 51}px;top:244px;transform:rotate(.8deg)"></div>`;
      const cols = [AMBER, '#ffc9b0', '#cfe0ff', '#ffffff'];
      T.skills.forEach((s, i) => {
        const x = 104 + (i % 2) * 404, y = 342 + Math.floor(i / 2) * 132, hot = i === 1;
        h += `<div class="abs" style="left:${x}px;top:${y}px;width:380px;height:112px;background:${cols[i]};transform:rotate(${[-2, 1.5, 1, -1.5][i]}deg) ${hot ? 'scale(1.06)' : ''};box-shadow:0 ${hot ? 18 : 8}px ${hot ? 22 : 12}px rgba(0,0,0,.3);display:flex;align-items:center;gap:18px;padding-left:22px;box-sizing:border-box">
          <div style="width:58px;height:58px;border-radius:29px;background:${i <= 1 ? ORANGE : 'rgba(20,41,90,.15)'};display:flex;align-items:center;justify-content:center">${i <= 1 ? tick('#fff', 40) : ''}</div>
          <div style="font:900 40px Montserrat;color:${NAVY};white-space:nowrap">${s}</div></div>`;
      });
      h += `<div class="abs" style="left:150px;top:620px;font:800 36px Manrope;color:${NAVY};background:rgba(255,176,46,.35);padding:6px 18px;border-radius:8px">+ ${T.tests}</div>`;
      return h;
    },
    () => {   // the placement test: two December days ringed in marker, a kraft tag with the hours
      let h = center(`<div class="tape" style="position:relative;background:${NAVY};color:${CREAM};font:900 40px Montserrat;transform:rotate(-1deg)">${T.place.toUpperCase()}</div>`, 238);
      T.days.forEach(([d, wd], i) => {
        const x = 156 + i * 380;
        h += A.page(x, 334, 300, 268, T.dec, `<div class="abs" style="left:0;right:0;top:70px;text-align:center;font:900 140px/1 Montserrat;color:${NAVY}">${d}</div>
          <div class="abs" style="left:0;right:0;top:214px;text-align:center;font:800 34px Manrope;color:${ORANGE}">${wd}</div>`, [-3, 3][i], '', 60);
        h += ring(x + 20, 386, 262, 170, ORANGE, 9, [-6, 4][i]);
      });
      h += `<div class="abs" style="left:240px;top:624px;width:520px;height:86px;background:#d8b47e;background-image:${GRAIN};border-radius:12px 40px 40px 12px;transform:rotate(-2deg);box-shadow:0 10px 16px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;gap:16px;font:900 50px Montserrat;color:${NAVY}">
        ${clock(NAVY, 48)}${T.hours}<div style="position:absolute;right:22px;top:33px;width:20px;height:20px;border-radius:10px;background:#f4ead6;box-shadow:inset 0 2px 3px rgba(0,0,0,.4)"></div></div>`;
      return h;
    },
    () => {   // the end: let's crush it this year; the 13 March page and the phones
      let h = center(`<div class="tape" style="position:relative;transform:rotate(-1.5deg)">${T.thisyear}</div>`, 238);
      h += `<div class="stampA" style="left:178px;top:318px;transform:rotate(-4deg);font-size:72px;padding:14px 34px 18px">${T.crush}</div>`;
      h += A.page(76, 478, 210, 226, T.month, `<div class="abs" style="left:0;right:0;top:56px;text-align:center;font:900 120px/1 Montserrat;color:${ORANGE}">${T.day}</div>
        <div class="abs" style="left:0;right:0;top:182px;text-align:center;font:900 26px Montserrat;color:${NAVY}">HIPPO</div>`, -5, '', 50);
      h += `<div class="pg" style="left:316px;top:474px;width:620px;height:236px;transform:rotate(1.5deg)">
        <div class="abs" style="left:30px;top:22px;background:${AMBER};color:${NAVY};font:900 28px Montserrat;padding:6px 16px;border-radius:8px">${T.call.toUpperCase()}</div>
        <div class="abs" style="left:30px;top:76px;font:900 58px Montserrat;color:${NAVY}">${T.phones[0]}</div>
        <div class="abs" style="left:30px;top:140px;font:900 58px Montserrat;color:${NAVY}">${T.phones[1]}</div>
        <div class="abs" style="right:28px;top:28px;font:800 28px Manrope;color:${ORANGE}">${T.ig}</div>
        ${tree(420, 92, 170)}</div>`;
      return h;
    },
  ],
};

// ================================================================ B · Launch countdown: mission panels, a paper-cut rocket
const panelB = (x, y, w, h, body, extra = '') => `<div class="pB" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">${body}
  <i style="left:-4px;top:-4px;border-width:5px 0 0 5px"></i><i style="right:-4px;top:-4px;border-width:5px 5px 0 0"></i><i style="left:-4px;bottom:-4px;border-width:0 0 5px 5px"></i><i style="right:-4px;bottom:-4px;border-width:0 5px 5px 0"></i></div>`;
function rocket(x, y, s = 1, { stages = null, flame = 0.6, tilt = 0 } = {}) {
  // a flat rocket: cream body, navy bands, orange fins, a porthole with the HML tree; stages = 4 labels lit bottom to top
  const w = 120 * s, hgt = 380 * s;
  let st = '';
  if (stages) {
    const ys = [300, 230, 160, 92];
    stages.forEach((on, i) => { st += `<rect x="8" y="${ys[i]}" width="104" height="${i === 3 ? 66 : 64}" rx="${i === 3 ? 10 : 4}" fill="${on === 2 ? AMBER : on ? '#e9eef7' : '#7f8fb3'}" stroke="${NAVY}" stroke-width="4"/>`; });
  }
  return `<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${tilt}deg);overflow:visible" width="${w}" height="${hgt}" viewBox="0 0 120 380">
    <defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="${AMBER}"/><stop offset="1" stop-color="${ORANGE}" stop-opacity="0"/></linearGradient></defs>
    <path d="M38 360 Q60 ${360 + 150 * flame} 82 360Z" fill="url(#fl)"/>
    <path d="M18 300 L-10 360 L18 350Z M102 300 L130 360 L102 350Z" fill="${ORANGE}" stroke="${NAVY}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M60 8 C100 50 112 120 112 200 L112 360 L8 360 L8 200 C8 120 20 50 60 8Z" fill="${CREAM}" stroke="${NAVY}" stroke-width="5"/>
    ${st}
    <path d="M60 8 C80 28 92 50 100 76 L20 76 C28 50 40 28 60 8Z" fill="${ORANGE}" stroke="${NAVY}" stroke-width="4"/>
    ${stages ? '' : `<rect x="8" y="250" width="104" height="18" fill="${NAVY}"/><rect x="8" y="290" width="104" height="10" fill="${NAVY}"/><circle cx="60" cy="160" r="34" fill="#fff" stroke="${NAVY}" stroke-width="6"/>
    <image href="assets/hml-tree.png" x="34" y="138" width="52" height="40"/>`}
    <path d="M40 360 L80 360 L74 374 L46 374Z" fill="${NAVY}"/></svg>`;
}
const stars = (x, y, w, h, n, seed) => { let s = seed, r = () => ((s = (s * 9301 + 49297) % 233280) / 233280), o = ''; for (let i = 0; i < n; i++) o += `<circle cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(0.8 + r() * 1.8).toFixed(1)}" fill="#fff" opacity="${(0.25 + r() * 0.5).toFixed(2)}"/>`; return `<svg class="abs" style="left:${x}px;top:${y}px" width="${w}" height="${h}">${o}</svg>`; };
const B = {
  name: 'B · Launch countdown',
  css: `
  .pB { position:absolute; background:linear-gradient(180deg, rgba(13,28,64,.95), rgba(20,41,90,.93)); border:3px solid rgba(255,176,46,.85); border-radius:6px; box-shadow:0 18px 34px rgba(0,0,0,.45); color:#fff; }
  .pB > i { position:absolute; width:26px; height:26px; border:0 solid ${AMBER}; }
  .lab { position:absolute; font:800 24px Montserrat; letter-spacing:4px; color:${AMBER}; white-space:nowrap; }
  .capB { position:absolute; left:500px; top:1390px; transform:translateX(-50%); background:rgba(13,28,64,.92); color:#fff; font:800 46px Manrope; padding:14px 30px 16px 36px;
    border-left:10px solid ${AMBER}; border-radius:4px; white-space:nowrap; box-shadow:0 12px 22px rgba(0,0,0,.4); }`,
  cap: (s) => `<div class="capB">${kw(s, AMBER)}</div>`,
  beats: [
    () => {   // the hook: launch date 3.13
      let h = panelB(60, 244, 880, 466, stars(0, 0, 874, 460, 60, 3)
        + `<svg class="abs" style="left:150px;top:40px" width="700" height="300" fill="none"><path d="M10 290 C 120 60, 420 -20, 650 70" stroke="${AMBER}" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round" opacity=".8"/></svg>`
        + `<div class="lab" style="left:300px;top:40px">ХӨӨРӨЛТ · LAUNCH</div>
        <div class="abs" style="left:296px;top:76px;font:900 200px/1 Montserrat;color:${AMBER};letter-spacing:-4px">3.13</div>
        <div class="abs" style="left:302px;top:292px;font:800 34px Manrope;color:#d6e2f5">3-р сарын 13 · 2027</div>
        <div class="abs" style="left:300px;top:352px;font:900 54px Montserrat;color:#fff">${T.olymp}</div>`);
      h += rocket(118, 262, 1.0, { flame: 0.35, tilt: 0 });
      h += `<div class="abs" style="left:84px;top:650px;width:190px;height:40px;border-radius:20px;background:radial-gradient(closest-side,rgba(255,240,220,.9),rgba(255,240,220,0))"></div>`;
      return h;
    },
    () => {   // 3 stages + a free fourth: the rocket's stages are the months
      let h = panelB(60, 244, 880, 466, stars(0, 0, 874, 460, 40, 9)
        + `<div class="lab" style="left:40px;top:30px">${T.klass.toUpperCase()}</div>`);
      h += rocket(118, 300, 1.05, { stages: [1, 1, 1, 2], flame: 0.5 });
      [['1 САР', 0], ['2 САР', 0], ['3 САР', 0], ['+1 САР', 1]].forEach(([l, hot], i) => {
        const y = [600, 526, 452, 382][i];
        h += `<div class="abs" style="left:262px;top:${y}px;width:60px;height:3px;background:${hot ? AMBER : '#8fa2cc'}"></div>
          <div class="abs" style="left:334px;top:${y - 24}px;font:900 ${hot ? 46 : 38}px Montserrat;color:${hot ? AMBER : '#fff'};white-space:nowrap">${l}</div>`;
      });
      h += `<div class="abs" style="left:590px;top:296px;font:900 150px/1 Montserrat;color:${AMBER};text-shadow:0 0 24px rgba(255,176,46,.45)">3+1</div>
        <div class="abs" style="left:596px;top:462px;background:${AMBER};color:${NAVY};font:900 34px Montserrat;padding:8px 16px;border-radius:6px;white-space:nowrap">+1 САР ${T.free}</div>
        <div class="abs" style="left:596px;top:556px;background:${ORANGE};color:#fff;font:900 30px Montserrat;padding:10px 16px;border-radius:6px;white-space:nowrap;box-shadow:0 0 22px rgba(242,88,31,.7)">${T.open}</div>`;
      return h;
    },
    () => {   // systems check: the four skills from Hippo's official books, past papers
      let h = panelB(60, 244, 880, 466, `<div class="lab" style="left:40px;top:30px">БЭЛТГЭЛ · СИСТЕМИЙН ШАЛГАЛТ</div>
        <div class="abs" style="left:40px;top:70px;font:800 36px Manrope;color:#fff">${T.book}</div>`);
      T.skills.forEach((s, i) => {
        const x = 100 + (i % 2) * 410, y = 384 + Math.floor(i / 2) * 112, on = i <= 1;
        h += `<div class="abs" style="left:${x}px;top:${y}px;width:390px;height:92px;border-radius:6px;background:${on ? 'rgba(255,176,46,.16)' : 'rgba(255,255,255,.06)'};border:3px solid ${on ? AMBER : 'rgba(255,255,255,.25)'};display:flex;align-items:center;gap:18px;padding-left:20px;box-sizing:border-box">
          <div style="width:22px;height:22px;border-radius:11px;background:${on ? AMBER : '#4a5b85'};box-shadow:${on ? `0 0 14px ${AMBER}` : 'none'}"></div>
          <div style="font:900 38px Montserrat;color:${on ? '#fff' : '#b8c4dd'};white-space:nowrap">${s}</div>${on ? `<div style="margin-left:auto;margin-right:18px">${tick(AMBER, 46)}</div>` : ''}</div>`;
      });
      h += `<div class="abs" style="left:100px;top:618px;font:800 32px Manrope;color:#d6e2f5;white-space:nowrap">+ ${T.tests}</div>
        <div class="abs" style="left:560px;top:630px;width:340px;height:16px;border-radius:8px;background:rgba(255,255,255,.15)"><div style="width:45%;height:100%;border-radius:8px;background:${AMBER}"></div></div>`;
      return h;
    },
    () => {   // the placement test as the launch window
      let h = panelB(60, 244, 880, 466, stars(0, 0, 874, 460, 30, 5) + `<div class="lab" style="left:40px;top:30px">ХӨӨРӨХИЙН ӨМНӨ</div>
        <div class="abs" style="left:40px;top:66px;font:900 46px Montserrat;color:#fff">${T.place.toUpperCase()}</div>`);
      T.days.forEach(([d, wd], i) => {
        const x = 100 + i * 250;
        h += `<div class="abs" style="left:${x}px;top:390px;width:226px;height:176px;border:3px solid ${AMBER};border-radius:6px;background:rgba(255,176,46,.1);text-align:center">
          <div style="font:800 24px Montserrat;letter-spacing:3px;color:${AMBER};margin-top:12px">${T.dec}</div>
          <div style="font:900 92px/1 Montserrat;color:#fff">${d}</div><div style="font:800 28px Manrope;color:#d6e2f5">${wd}</div></div>`;
      });
      // a time ruler 12-20, the window 14-18 lit
      let rl = '';
      for (let hh = 12; hh <= 20; hh++) { const x = (hh - 12) * 40; rl += `<line x1="${x + 10}" y1="40" x2="${x + 10}" y2="${hh % 2 ? 52 : 60}" stroke="#8fa2cc" stroke-width="3"/>${hh % 2 ? '' : `<text x="${x + 10}" y="84" fill="#b8c4dd" font-family="Montserrat" font-weight="800" font-size="20" text-anchor="middle">${hh}</text>`}`; }
      h += `<svg class="abs" style="left:610px;top:470px" width="340" height="100">${rl}<rect x="90" y="22" width="160" height="22" rx="11" fill="${AMBER}" style="filter:drop-shadow(0 0 10px ${AMBER})"/></svg>
        <div class="abs" style="left:606px;top:398px;font:900 46px Montserrat;color:${AMBER};white-space:nowrap">${clock(AMBER, 40)} 14–18</div>
        <div class="abs" style="left:100px;top:600px;font:900 52px Montserrat;color:#fff">${T.hours}</div>`;
      return h;
    },
    () => {   // lift-off: let's crush it; the phones
      let h = panelB(60, 244, 880, 466, stars(0, 0, 874, 460, 60, 21)
        + `<div class="lab" style="left:40px;top:30px">${T.thisyear.toUpperCase()}</div>
        <div class="abs" style="left:36px;top:70px;font:900 64px Montserrat;color:#fff;white-space:nowrap">${T.crush}</div>
        <div class="abs" style="left:40px;top:184px;font:800 26px Montserrat;letter-spacing:3px;color:${AMBER}">${T.call.toUpperCase()}</div>
        <div class="abs" style="left:38px;top:220px;font:900 60px Montserrat;color:${AMBER}">${T.phones[0]}</div>
        <div class="abs" style="left:38px;top:290px;font:900 60px Montserrat;color:${AMBER}">${T.phones[1]}</div>
        <div class="abs" style="left:40px;top:380px;font:800 32px Manrope;color:#fff">${T.ig}</div>`);
      h += `<div class="abs" style="left:640px;top:560px;width:296px;height:150px;overflow:hidden;border-radius:0 0 6px 0">${[[40, 90, 70], [120, 100, 84], [210, 92, 66], [80, 130, 60], [170, 136, 70], [260, 128, 50]].map(([cx, cy, r]) => `<div class="abs" style="left:${cx - r}px;top:${cy - r * 0.7}px;width:${2 * r}px;height:${1.4 * r}px;border-radius:50%;background:#e9eef7;box-shadow:inset 0 -10px 0 rgba(20,41,90,.18)"></div>`).join('')}</div>`;
      h += rocket(790, 268, 0.72, { flame: 1.0, tilt: 6 });
      return h;
    },
  ],
};

// ================================================================ C · Scoreboard: an LED board in a stadium frame, dots drawn on canvas
const boardC = (x, y, w, h, lines, plate = true) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:14px;background:linear-gradient(180deg,#3a4560,#1e263a);padding:14px;box-sizing:border-box;box-shadow:0 20px 34px rgba(0,0,0,.5)">
  <canvas class="led" width="${w - 28}" height="${h - 28}" data-lines='${JSON.stringify(lines)}' style="display:block;border-radius:6px;background:#06090f"></canvas>
  ${[[8, 8], [w - 16, 8], [8, h - 16], [w - 16, h - 16]].map(([a, b]) => `<div class="abs" style="left:${a}px;top:${b}px;width:8px;height:8px;border-radius:4px;background:#9aa4b8"></div>`).join('')}
  ${plate ? `<div class="abs" style="right:26px;bottom:-24px;height:46px;padding:0 16px 0 8px;border-radius:8px;background:${NAVY};display:flex;align-items:center;gap:8px;font:900 22px Montserrat;color:#fff;box-shadow:0 6px 10px rgba(0,0,0,.4)"><img src="assets/hml-tree.png" style="width:52px">HML ACADEMY</div>` : ''}</div>`;
const C = {
  name: 'C · Scoreboard',
  css: `
  .capC { position:absolute; left:500px; top:1390px; transform:translateX(-50%) skewX(-8deg); background:${NAVY}; color:#fff; font:800 46px Manrope; padding:14px 34px 16px;
    border-bottom:8px solid ${ORANGE}; white-space:nowrap; box-shadow:0 12px 22px rgba(0,0,0,.4); }
  .capC > span { display:inline-block; transform:skewX(8deg); }`,
  cap: (s) => `<div class="capC"><span>${kw(s, AMBER)}</span></div>`,
  // lines: [text, y (dots from top), pitch (px per dot), colour, x? ('c' = centred)]
  beats: [
    () => boardC(60, 244, 880, 470, [['HIPPO ОЛИМПИАД', 26, 7, '#fff3d6'], ['3/13', 104, 20, AMBER], ['3-Р САРЫН 13', 300, 7, ORANGE]]),
    () => boardC(60, 244, 880, 470, [['БЭЛТГЭЛ АНГИ', 22, 7, '#fff3d6'], ['3+1', 100, 22, AMBER], ['+1 САР ҮНЭГҮЙ', 300, 7, ORANGE]])
      + `<div class="abs" style="left:120px;top:672px;background:${ORANGE};color:#fff;font:900 32px Montserrat;padding:10px 20px;border-radius:6px;transform:rotate(-2deg);box-shadow:0 8px 14px rgba(0,0,0,.4)">${T.open}</div>`,
    () => boardC(60, 244, 880, 470, [['HIPPO-ГИЙН НОМ', 18, 6, ORANGE], ['01 ҮГСИЙН САН', 84, 6, '#fff3d6'], ['02 ДҮРЭМ', 146, 6, AMBER], ['03 УНШИХ', 208, 6, '#fff3d6'], ['04 БИЧИХ', 270, 6, '#fff3d6'], ['+ ӨМНӨХ ТЕСТҮҮД', 344, 6, ORANGE]]),
    () => boardC(60, 244, 880, 470, [['ТҮВШИН ТОГТООХ', 16, 6, '#fff3d6'], ['ШАЛГАЛТ', 70, 6, '#fff3d6'], ['12/26-27', 140, 11, AMBER], ['14:00-18:00', 270, 8, ORANGE]]),
    () => boardC(60, 244, 880, 470, [['БУДАА', 18, 14, ORANGE], ['БОЛГОЁ!', 150, 11, AMBER], ['9930 4451', 270, 6, '#fff3d6'], ['8888 3351', 334, 6, '#fff3d6']]) ,
  ],
  // draw the LED text: each line is drawn small in Press Start 2P (8 px glyphs), then every lit pixel becomes a glowing dot
  after(st) {
    st.querySelectorAll('canvas.led').forEach((cv) => {
      const g = cv.getContext('2d'), W = cv.width, H = cv.height, lines = JSON.parse(cv.dataset.lines);
      // unlit dots
      g.fillStyle = '#121a28';
      for (let y = 4; y < H; y += 7) for (let x = 4; x < W; x += 7) { g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); }
      const tmp = document.createElement('canvas'), t = tmp.getContext('2d');
      for (const [text, y0, p, col] of lines) {
        tmp.width = text.length * 8 + 8; tmp.height = 10; t.clearRect(0, 0, tmp.width, tmp.height);
        t.font = '8px "Press Start 2P"'; t.textBaseline = 'top'; t.fillStyle = '#fff'; t.fillText(text, 0, 1);
        const wpx = Math.ceil(t.measureText(text).width), d = t.getImageData(0, 0, tmp.width, 10).data;
        const x0 = Math.round((W - wpx * p) / 2);
        g.save(); g.shadowColor = col; g.shadowBlur = p * 0.9; g.fillStyle = col;
        for (let yy = 0; yy < 10; yy++) for (let xx = 0; xx < tmp.width; xx++) if (d[(yy * tmp.width + xx) * 4 + 3] > 110) {
          g.beginPath(); g.arc(x0 + xx * p + p / 2, y0 + (yy - 1) * p + p / 2, p * 0.42, 0, 7); g.fill();
        }
        g.restore();
      }
    });
  },
};

export const LOOKS = { a: A, b: B, c: C };
