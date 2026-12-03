// Three candidate looks for the olympiad-prep Reel (Kangaroo, Hippo), shown on five beats of the real take (style frames for
// Batu to choose from). Beats: 0 the hook (a test question for parents), 1 "it doesn't mean they'll do well", 2 Kangaroo and Hippo
// are coming, registration is open, 3 what we teach, 4 the classes and the phone numbers.
// Safe zones: key text stays out of the top 220 px, the bottom 380 px and the right 140 px, and off her face (about x 360-820,
// y 730-1310). Cards sit in the band above her head (y 236-690); captions sit over her top (y 1390).
// All Mongolian here is Claude's reading of Batu's transcript, or Claude's own wording, for Batu to check.
import * as BL from './blocks.js';

export const BEATS = [
  { frame: 30, cap: 'Хүүе, *үүнийг заавал* хэлэх хэрэгтэй' },
  { frame: 300, cap: 'шууд *амжилттай оролцоно* гэсэн үг биш' },
  { frame: 560, cap: '*Кангару, Хиппо* гэх мэт олимпиадууд' },
  { frame: 1100, cap: '*цагийн менежмент*, тест бөглөх стратеги' },
  { frame: 1700, cap: 'доорх *утасны дугаараар* холбогдоорой' },
];
const kw = (s) => s.replace(/\*([^*]+)\*/g, '<b>$1</b>');
const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e', RED = '#e0321c';
const SKILLS = ['Жишиг даалгавар', 'Цагийн менежмент', 'Тест бөглөх стратеги', 'Тактик'];

// drawn here (ours): a stopwatch, a tick, a red-pen ring and slash
const ICON = {
  watch: (c = NAVY, w = 8) => `<svg viewBox="0 0 100 110" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="50" cy="62" r="38"/><path d="M40 10h20M50 10v14M82 30l7-7"/><path d="M50 62V40M50 62l14 10"/></svg>`,
  tick: (c = '#fff', w = 14) => `<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="M18 52l22 22 44-48"/></svg>`,
  ring: (c = RED, w = 7) => `<svg viewBox="0 0 200 100" preserveAspectRatio="none" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round">
    <path d="M150 14C118 2 52 4 22 26 2 42 8 74 46 88c40 14 112 10 138-14 18-17 10-44-26-58-22-8-50-8-66-6" vector-effect="non-scaling-stroke"/></svg>`,
  slash: (c = RED, w = 9) => `<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><path d="M74 8C62 36 44 66 28 94"/></svg>`,
};
const NE = (c, s = 56, w = 9) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="display:inline-block;vertical-align:-0.12em" fill="none" stroke="${c}" stroke-width="${w * 100 / s}" stroke-linecap="round"><path d="M14 38h72M14 64h72M66 10L36 92"/></svg>`;
const ic = (svg, x, y, w, h, extra = '') => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">${svg}</div>`;

// ---------------------------------------------------------------- A · Answer sheet: an olympiad answer sheet, pencil-filled bubbles,
// red-pen marks, a stopwatch, pencils with the phone numbers
const A = {
  name: 'A · Answer sheet',
  css: `
  .sh { position: absolute; border-radius: 10px; color: ${NAVY}; background: #fbf7ec;
    background-image: repeating-linear-gradient(transparent 0 58px, rgba(70,110,190,.2) 58px 60px);
    box-shadow: 0 2px 0 #e9e1cc, 0 16px 28px rgba(10,20,50,.45); }
  .sh::after { content: ''; position: absolute; right: 18px; top: 70px; bottom: 22px; width: 18px;
    background: repeating-linear-gradient(#1c1f26 0 10px, transparent 10px 30px); opacity: .85; }
  .sh .hd { position: absolute; left: 0; right: 0; top: 0; height: 60px; border-radius: 10px 10px 0 0; background: ${NAVY}; color: ${AMBER};
    font: 800 26px/60px Manrope; letter-spacing: 3px; padding-left: 34px; }
  .sh .hd i { font-style: normal; color: #fff; opacity: .75; margin-left: 14px; }
  .sh .q { font: 900 50px/1.12 Montserrat; letter-spacing: -.5px; }
  .bub { position: absolute; width: 60px; height: 60px; border-radius: 50%; border: 5px solid ${NAVY}; box-sizing: border-box;
    font: 800 26px/50px Manrope; text-align: center; color: ${NAVY}; background: #fff; }
  .bub.f { background: #2f343d; color: transparent;
    background-image: repeating-linear-gradient(-60deg, rgba(255,255,255,.10) 0 3px, transparent 3px 7px); border-color: #2f343d; }
  .opt { position: absolute; font: 800 40px/60px Manrope; }
  .row { position: absolute; left: 34px; height: 76px; display: flex; align-items: center; gap: 22px; font: 800 44px/1 Manrope; }
  .row .n { width: 40px; font: 900 34px Montserrat; color: #8a93a8; }
  .row .bub { position: relative; flex: none; }
  .pen { position: absolute; height: 84px; display: flex; filter: drop-shadow(0 12px 14px rgba(10,20,50,.45)); }
  .pen .body { flex: 1; display: flex; align-items: center; padding: 0 26px; font: 900 54px/1 Montserrat; color: ${NAVY}; letter-spacing: 1px; white-space: nowrap;
    background: linear-gradient(#ffd27a 0 30%, #ffb02e 30% 70%, #e8951a 70%); }
  .pen .fer { width: 34px; background: repeating-linear-gradient(90deg, #d5dae2 0 7px, #9aa2ae 7px 10px); }
  .pen .era { width: 46px; background: linear-gradient(#ff8a57, ${ORANGE} 60%, #c8410f); border-radius: 0 16px 16px 0; }
  .stampA { position: absolute; padding: 8px 24px 12px; border: 7px solid ${RED}; border-radius: 12px; color: ${RED}; font: 900 44px/1.05 Montserrat; letter-spacing: 2px;
    background: rgba(255,250,240,.9); box-shadow: inset 0 0 0 3px ${RED}; }
  .stampA span { filter: url(#inkA); }
  .acap { position: absolute; left: 0; right: 0; margin: 0 auto; width: fit-content; max-width: 840px; padding: 16px 34px 20px; border-radius: 8px; text-align: center;
    background: #fbf7ec; color: ${NAVY}; font: 800 52px/1.16 Manrope; box-shadow: inset 8px 0 0 ${NAVY}, 0 14px 24px rgba(10,20,50,.45); }
  .acap b { font-weight: 800; background: linear-gradient(transparent 58%, rgba(255,176,46,.75) 58% 92%, transparent 92%); }`,
  defs: `<svg width="0" height="0" style="position:absolute"><filter id="inkA"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5"/>
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6"/><feComposite in="SourceGraphic" operator="in"/></filter></svg>`,
  pencil: (text, x, y, w, r = 0) => `<div class="pen" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)">
    <svg width="86" height="84" viewBox="0 0 86 84"><path d="M0 42L86 0v84z" fill="#efcf9c"/><path d="M0 42l26-12.7v25.4z" fill="#2f343d"/></svg>
    <div class="body">${text}</div><div class="fer"></div><div class="era"></div></div>`,
  question: (answered) => `<div class="sh" style="left:70px;top:236px;width:810px;height:450px;transform:rotate(-1.2deg)">
      <div class="hd">АСУУЛТ 1<i>· эцэг эхчүүдэд</i></div>
      <div class="q abs" style="left:34px;top:92px;width:700px">Англиар чөлөөтэй ярьдаг ${answered ? NE(RED, 48, 8) : '='} олимпиадад амжилттай?</div>
      <div class="bub ${answered ? '' : ''}" style="left:40px;top:330px">A</div><div class="opt" style="left:118px;top:330px">ТИЙМ</div>
      <div class="bub ${answered ? 'f' : ''}" style="left:330px;top:330px">B</div><div class="opt" style="left:408px;top:330px">ҮГҮЙ</div>
      ${answered ? ic(ICON.ring(), 306, 304, 250, 112) : ''}</div>`,
  cap: (s, y = 1390) => `<div class="acap" style="top:${y}px">${kw(s)}</div>`,
  beats: [
    () => A.defs + A.question(false) + A.pencil('', 640, 556, 300, -24) + A.cap(BEATS[0].cap),
    () => A.defs + A.question(true) + A.cap(BEATS[1].cap),
    () => A.defs + `<div class="sh" style="left:70px;top:236px;width:810px;height:420px;transform:rotate(-1deg)">
        <div class="hd">УДАХГҮЙ БОЛНО<i>· англи хэлний олимпиад</i></div>
        <div class="abs" style="left:34px;top:96px;font:900 92px/1 Montserrat;letter-spacing:-1px">KANGAROO</div>
        <div class="abs" style="left:34px;top:206px;font:900 92px/1 Montserrat;letter-spacing:-1px">HIPPO</div>
        <div class="abs" style="left:36px;top:326px;font:800 38px Manrope;color:#5b6780">бэлтгэл ангид <b style="color:${ORANGE}">шинэ элсэлт</b></div></div>`
      + `<div class="stampA" style="left:530px;top:416px;transform:rotate(-9deg)"><span>БҮРТГЭЛ<br>НЭЭЛТТЭЙ</span></div>`
      + A.cap(BEATS[2].cap),
    () => A.defs + `<div class="sh" style="left:70px;top:236px;width:810px;height:452px;transform:rotate(-1deg)">
        <div class="hd">БИД ЗААНА<i>· 4 чадвар</i></div>
        ${SKILLS.map((s, i) => `<div class="row" style="top:${78 + i * 92}px"><span class="n">${i + 1}</span><div class="bub f"></div>${s}</div>`).join('')}
        ${ic(ICON.watch(ORANGE, 8), 690, 176, 64, 70)}
        ${SKILLS.map((_, i) => ic(ICON.tick(RED, 12), 116, 76 + i * 92, 58, 58, 'transform:rotate(-6deg)')).join('')}</div>`
      + A.cap(BEATS[3].cap),
    () => A.defs + `<div class="sh" style="left:70px;top:236px;width:810px;height:268px;transform:rotate(-1deg)">
        <div class="hd">ХУВААРЬ<i>· олимпиадын бэлтгэл</i></div>
        <div class="row" style="top:76px;font-size:40px"><div class="bub f"></div>Ажлын өдөр</div>
        <div class="row" style="top:166px;font-size:40px"><div class="bub f"></div>Амралтын өдөр <b style="font:900 40px Montserrat;color:${ORANGE}">13:00 · 14:30</b></div></div>`
      + A.pencil('9930 4451', 64, 528, 680, -1.5) + A.pencil('8888 3351', 120, 626, 680, 1)
      + A.cap(BEATS[4].cap),
  ],
};

// ---------------------------------------------------------------- B · Champion's track: an athletics broadcast. Slanted navy panels with
// amber edges, a running track in HML orange with numbered lanes, a gold medal carrying the HML tree, scoreboard digits
const B = {
  name: 'B · Champion\'s track',
  css: `
  .pn { position: absolute; color: #fff; background: linear-gradient(100deg, #1d3a78, ${NAVY} 60%); clip-path: polygon(26px 0, 100% 0, calc(100% - 26px) 100%, 0 100%);
    filter: drop-shadow(0 14px 18px rgba(10,20,50,.5)); }
  .edge { position: absolute; background: ${AMBER}; clip-path: polygon(26px 0, 100% 0, calc(100% - 26px) 100%, 0 100%); }
  .pn .k { position: absolute; font: 800 26px/1 Manrope; letter-spacing: 4px; color: ${AMBER}; }
  .pn .t { position: absolute; font: 900 54px/1.08 Montserrat; letter-spacing: -.5px; transform: skewX(-7deg); }
  .trk { position: absolute; overflow: hidden; border-radius: 6px; background: #d4572a;
    background-image: repeating-linear-gradient(transparent 0 92px, #fff7ea 92px 98px), radial-gradient(rgba(0,0,0,.08) 1px, transparent 1.5px);
    background-size: auto, 7px 7px; box-shadow: 0 16px 26px rgba(10,20,50,.45); }
  .lane { position: absolute; left: 0; height: 92px; display: flex; align-items: center; gap: 24px; font: 900 46px/1 Montserrat; color: #fff; letter-spacing: -.3px;
    text-shadow: 0 3px 0 rgba(120,30,0,.35); }
  .lane .no { width: 92px; height: 92px; display: flex; align-items: center; justify-content: center; background: #fff7ea; color: ${NAVY}; font: 900 54px Montserrat; }
  .chip { position: absolute; padding: 10px 22px 12px; background: ${AMBER}; color: ${NAVY}; font: 900 30px/1 Montserrat; letter-spacing: 2px; transform: skewX(-10deg); }
  .flap { display: inline-block; width: 52px; height: 78px; margin-right: 6px; border-radius: 8px; background: linear-gradient(#0f1d40 50%, #0a1636 50%);
    color: ${AMBER}; font: 900 60px/80px Montserrat; text-align: center; box-shadow: inset 0 -2px 0 rgba(255,255,255,.08), 0 6px 10px rgba(0,0,0,.35); position: relative; }
  .flap::after { content: ''; position: absolute; left: 0; right: 0; top: 38px; height: 2px; background: rgba(0,0,0,.6); }
  .flap.sp { width: 22px; background: none; box-shadow: none; }
  .medal { position: absolute; }
  .acap { position: absolute; left: 0; right: 0; margin: 0 auto; width: fit-content; max-width: 840px; padding: 16px 44px 20px; text-align: center; color: #fff;
    background: ${NAVY}; font: 800 52px/1.16 Manrope; clip-path: polygon(18px 0, 100% 0, calc(100% - 18px) 100%, 0 100%);
    box-shadow: inset 0 -8px 0 ${AMBER}; }
  .acap b { color: ${AMBER}; }`,
  defs: '',
  panel: (x, y, w, h, inner) => `<div class="edge" style="left:${x - 12}px;top:${y + 12}px;width:${w}px;height:${h}px"></div><div class="pn" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${inner}</div>`,
  medal: (x, y, s = 220) => `<div class="medal" style="left:${x}px;top:${y}px;width:${s}px;height:${s * 1.5}px">
      <svg class="abs" style="left:0;top:0" width="${s}" height="${s * 0.7}" viewBox="0 0 100 70"><path d="M18 0h26l18 52H36z" fill="${ORANGE}"/><path d="M56 0h26L64 52H38z" fill="#1d3a78"/>
        <path d="M27 0h8l18 52h-8z" fill="${AMBER}" opacity=".9"/><path d="M65 0h8L55 52h-8z" fill="${AMBER}" opacity=".9"/></svg>
      <div class="abs" style="left:${s * 0.08}px;top:${s * 0.5}px;width:${s * 0.84}px;height:${s * 0.84}px;border-radius:50%;
        background:radial-gradient(circle at 35% 30%, #fff1b8, #ffcf4d 35%, #e09a12 70%, #b8740a);box-shadow:inset 0 0 0 ${s * 0.04}px rgba(255,255,255,.35), inset 0 0 0 ${s * 0.08}px #d48c0e, 0 12px 20px rgba(10,20,50,.5)">
        <img src="assets/hml-tree.png" style="position:absolute;left:18%;top:14%;width:64%;height:64%;object-fit:contain;filter:sepia(1) saturate(2.2) hue-rotate(-12deg) brightness(.62) contrast(1.4)"></div></div>`,
  flaps: (s) => [...s].map((c) => c === ' ' ? '<span class="flap sp"></span>' : `<span class="flap">${c}</span>`).join(''),
  cap: (s, y = 1390) => `<div class="acap" style="top:${y}px">${kw(s)}</div>`,
  beats: [
    () => B.panel(84, 250, 820, 330, `<div class="k" style="left:58px;top:40px">АСУУЛТ · ЭЦЭГ ЭХЧҮҮДЭД</div>
        <div class="t" style="left:58px;top:92px;width:700px">Англиар чөлөөтэй ярьдаг = олимпиадад амжилттай?</div>`)
      + B.cap(BEATS[0].cap),
    () => B.panel(84, 250, 820, 330, `<div class="k" style="left:58px;top:40px">АСУУЛТ · ЭЦЭГ ЭХЧҮҮДЭД</div>
        <div class="t" style="left:58px;top:92px;width:700px">Англиар чөлөөтэй ярьдаг ${NE(AMBER, 52)} олимпиадад амжилттай</div>`)
      + `<div class="chip" style="left:600px;top:560px;font-size:64px;padding:14px 34px 16px;background:${ORANGE};color:#fff">ҮГҮЙ</div>`
      + B.cap(BEATS[1].cap),
    () => B.panel(84, 240, 820, 120, `<div class="k" style="left:58px;top:24px">УДАХГҮЙ ЭХЭЛНЭ</div><div class="t" style="left:58px;top:56px;font-size:44px">Англи хэлний олимпиадууд</div>`)
      + `<div class="trk" style="left:70px;top:396px;width:820px;height:196px">
          <div class="lane" style="top:0"><div class="no">1</div>KANGAROO</div><div class="lane" style="top:98px"><div class="no">2</div>HIPPO</div></div>`
      + `<div class="chip" style="left:520px;top:612px">БҮРТГЭЛ НЭЭЛТТЭЙ</div>`
      + B.cap(BEATS[2].cap),
    () => `<div class="trk" style="left:70px;top:300px;width:820px;height:386px">
          ${SKILLS.map((s, i) => `<div class="lane" style="top:${i * 98}px"><div class="no">${i + 1}</div>${s}</div>`).join('')}</div>`
      + `<div class="chip" style="left:84px;top:244px">БЭЛТГЭЛИЙН ХӨТӨЛБӨР</div>`
      + ic(ICON.watch(AMBER, 9), 784, 222, 86, 96)
      + B.cap(BEATS[3].cap),
    () => B.medal(70, 228, 200)
      + B.panel(300, 250, 600, 190, `<div class="k" style="left:50px;top:30px">АМРАЛТЫН ӨДӨР</div><div class="t" style="left:50px;top:72px;font-size:64px">13:00 · 14:30</div>
          <div class="abs" style="left:52px;top:150px;font:700 26px Manrope;color:#cfd7e6">ажлын өдрийн анги бас бий</div>`)
      + `<div class="abs" style="left:300px;top:478px">${B.flaps('9930 4451')}</div><div class="abs" style="left:300px;top:576px">${B.flaps('8888 3351')}</div>`
      + B.cap(BEATS[4].cap),
  ],
};

// ---------------------------------------------------------------- C · ABC blocks: our wooden toy blocks and painted planks (the house look)
const C = {
  name: 'C · ABC blocks',
  css: BL.css + `.acap { top: 1390px; }`,
  defs: '',
  cap: (s) => BL.cap({ text: s, y: 1390, fs: 52 }),
  q: (answered) => BL.plank({ text: 'Англиар чөлөөтэй', x: 80, y: 250, cls: 'cream', r: -2, up: true })
    + BL.block({ ch: answered ? NE('#fff', 74, 12) : '=', x: 80, y: 392, s: 132, pal: answered ? 'orange' : 'navy', r: answered ? -8 : 3, fs: 96 })
    + BL.plank({ text: 'олимпиадад амжилттай?', x: 232, y: 404, cls: answered ? '' : 'navy', r: 1.5, fs: 44 })
    + (answered ? BL.block({ ch: 'ҮГҮЙ', x: 600, y: 540, s: 150, pal: 'amber', r: 8, fs: 40 }).replace('width:150px', 'width:230px') : ''),
  beats: [
    () => C.q(false) + C.cap(BEATS[0].cap),
    () => C.q(true) + C.cap(BEATS[1].cap),
    () => BL.tag({ text: 'УДАХГҮЙ', x: 90, y: 240, r: -3 })
      + BL.plank({ text: 'KANGAROO', x: 90, y: 316, cls: 'navy', r: -1.5, fs: 72 })
      + BL.plank({ text: 'HIPPO', x: 300, y: 440, cls: '', r: 2, fs: 72 })
      + BL.plank({ text: 'бүртгэл нээлттэй', x: 120, y: 574, cls: 'cream', r: -1, fs: 44 })
      + C.cap(BEATS[2].cap),
    () => SKILLS.map((s, i) => BL.block({ ch: String(i + 1), x: 70, y: 236 + i * 112, s: 96, pal: ['amber', 'orange', 'navy', 'cream'][i], r: [-4, 3, -2, 4][i], fs: 56 })
        + BL.plank({ text: s, x: 186, y: 240 + i * 112, cls: i === 1 ? '' : 'cream', r: [1, -1, 1.5, -1][i], fs: 46, up: true })).join('')
      + C.cap(BEATS[3].cap),
    () => BL.tag({ text: 'АМРАЛТЫН ӨДӨР', x: 90, y: 240, r: -2 })
      + BL.block({ ch: '13:00', x: 90, y: 314, s: 150, pal: 'amber', r: -4, fs: 50 }).replace('width:150px', 'width:220px')
      + BL.block({ ch: '14:30', x: 340, y: 318, s: 150, pal: 'orange', r: 3, fs: 50 }).replace('width:150px', 'width:220px')
      + BL.plank({ text: '9930 4451', x: 90, y: 506, cls: 'navy', r: -1.5, fs: 56 })
      + BL.plank({ text: '8888 3351', x: 470, y: 512, cls: 'navy', r: 1.5, fs: 56 })
      + C.cap(BEATS[4].cap),
  ],
};

export const LOOKS = { a: A, b: B, c: C };
