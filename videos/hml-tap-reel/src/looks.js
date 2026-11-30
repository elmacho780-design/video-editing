// Three candidate looks for the December-enrolment Reel ("how do you fix this tap?"), shown on four beats of the real take
// (style frames for Batu to choose from). The take is a selfie, so it is flipped back (the "Shapes" poster reads the right way).
// Beats: 0 the hook (the tap question), 1 "I know nothing about this", 2 what she does know (English level, olympiads),
// 3 the December enrolment and the phone numbers.
// Safe zones: key text stays out of the top 220 px, the bottom 380 px and the right 140 px, and off her face (about x 330-790,
// y 600-1050 once she is at the camera). All Mongolian here is Claude's reading of Batu's transcript, for Batu to check.

export const BEATS = [
  { frame: 62, cap: 'Хүмүүс *надаас асуудаг*' },
  { frame: 204, cap: 'юу ч *мэдэхгүй*' },
  { frame: 375, cap: '*олон улсын олимпиадад*' },
  { frame: 744, cap: 'доорх *утасны дугаараар*' },
];
const kw = (s) => s.replace(/\*([^*]+)\*/g, '<b>$1</b>');
const NAVY = '#14295a', ORANGE = '#f2581f', AMBER = '#ffb02e';

// line icons (drawn here, ours): a gooseneck tap with a drip, a screwdriver, a tick, a magnifier, a phone
const ICON = {
  tap: (c = '#fff', w = 8) => `<svg viewBox="0 0 200 220" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M40 205h70M75 205v-70"/><path d="M60 135h30"/><path d="M75 135V70a45 45 0 0 1 90 0v28"/><path d="M155 98h20v14h-20z"/>
    <path d="M75 118l-44-14"/><circle cx="27" cy="103" r="7"/><path d="M165 132c-6 10-8 15-8 19a8 8 0 0 0 16 0c0-4-2-9-8-19z" fill="${c}" stroke="none"/></svg>`,
  driver: (c = '#fff', w = 8) => `<svg viewBox="0 0 240 60" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M10 30h70"/><path d="M80 14h40l14 6v20l-14 6H80z"/><path d="M134 30h80"/><path d="M214 22l16 8-16 8"/><path d="M92 22v16M106 22v16"/></svg>`,
  tick: (c = '#fff', w = 14) => `<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="M18 52l22 22 44-48"/></svg>`,
  cross: (c = '#fff', w = 14) => `<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><path d="M24 24l52 52M76 24L24 76"/></svg>`,
  mag: (c = ORANGE, w = 10) => `<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><circle cx="42" cy="42" r="26"/><path d="M62 62l22 22"/></svg>`,
  phone: (c = '#fff', w = 8) => `<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M30 14l14 22-9 9c4 10 11 17 21 21l9-9 22 14-6 14c-30 2-63-31-61-61z"/></svg>`,
};
const ic = (svg, x, y, w, h, extra = '') => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">${svg}</div>`;

// ---------------------------------------------------------------- A · Fix-it kit: blueprint cards, kraft work tags, a rubber stamp, amber hazard tape
const A = {
  name: 'A · Fix-it kit',
  css: `
  .bp { position: absolute; border-radius: 14px; color: #fff; background-color: #1a3570;
    background-image: linear-gradient(rgba(255,255,255,.13) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.13) 2px, transparent 2px),
      linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
    background-size: 80px 80px, 80px 80px, 20px 20px, 20px 20px; box-shadow: 0 0 0 4px #fff inset, 0 14px 26px rgba(10,20,50,.45); }
  .bp .t { font: 900 58px/1.06 Montserrat; letter-spacing: -.5px; }
  .bp .k { font: 800 26px/1 Manrope; letter-spacing: 3px; color: ${AMBER}; }
  .hz { position: absolute; height: 34px; background: repeating-linear-gradient(-45deg, ${AMBER} 0 26px, ${NAVY} 26px 52px); box-shadow: 0 6px 12px rgba(10,20,50,.35); }
  .tag { position: absolute; padding: 22px 34px 24px 74px; color: ${NAVY}; background: #f1dcae; font: 800 44px/1.12 Manrope; white-space: nowrap;
    clip-path: polygon(34px 0, 100% 0, 100% 100%, 34px 100%, 0 50%); box-shadow: 0 10px 18px rgba(10,20,50,.35);
    background-image: linear-gradient(90deg, rgba(160,110,40,.12), transparent 40%), linear-gradient(#f6e6c2, #ecd29c); }
  .tag::before { content: ''; position: absolute; left: 34px; top: 50%; width: 22px; height: 22px; margin-top: -11px; border-radius: 50%; background: #2b2b2b;
    box-shadow: 0 0 0 6px #d9b877; }
  .tag b { color: ${ORANGE}; font-weight: 900; }
  .stamp { position: absolute; padding: 10px 30px 14px; border: 9px solid #e23b16; border-radius: 14px; color: #e23b16; font: 900 96px/1 Montserrat; letter-spacing: 4px;
    background: rgba(255,248,232,.94); box-shadow: inset 0 0 0 4px #e23b16, 0 14px 24px rgba(10,20,50,.4); }
  .stamp span { filter: url(#ink); }
  .tag .ck { position: absolute; left: 78px; top: 50%; width: 46px; height: 46px; margin-top: -23px; border-radius: 50%; background: ${ORANGE}; padding: 7px; box-sizing: border-box; }
  .acap { position: absolute; left: 0; right: 0; margin: 0 auto; width: fit-content; max-width: 820px; padding: 16px 34px 20px; border-radius: 12px; text-align: center;
    background: ${NAVY}; color: #fff; font: 800 52px/1.15 Manrope; box-shadow: inset 0 0 0 3px rgba(255,255,255,.55), 0 10px 0 #0a1636, 0 18px 24px rgba(10,20,50,.4);
    outline: 3px dashed rgba(255,255,255,.35); outline-offset: -14px; }
  .acap b { color: ${AMBER}; }`,
  defs: `<svg width="0" height="0" style="position:absolute"><filter id="ink"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/>
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6"/><feComposite in="SourceGraphic" operator="in"/></filter></svg>`,
  cap: (s, y = 1190) => `<div class="acap" style="top:${y}px">${kw(s)}</div>`,
  beats: [
    () => A.defs + `<div class="bp" style="left:80px;top:250px;width:760px;height:430px;transform:rotate(-1.5deg)">
        <div class="k abs" style="left:44px;top:42px">ХҮМҮҮС НАДААС АСУУДАГ:</div>
        <div class="t abs" style="left:44px;top:92px;width:470px">Энэ кранийг яаж янзалдаг вэ?</div>
        ${ic(ICON.tap('#fff', 7), 520, 70, 200, 220)}
        <div class="abs" style="left:520px;top:300px;font:700 22px Manrope;color:rgba(255,255,255,.7);letter-spacing:2px">ЗУРАГ 1 · КРАН</div></div>`
      + `<div class="hz" style="left:-20px;top:700px;width:560px;transform:rotate(-4deg)"></div>`
      + A.cap(BEATS[0].cap),
    () => A.defs + `<div class="bp" style="left:80px;top:250px;width:760px;height:300px;transform:rotate(-1.5deg)">
        <div class="t abs" style="left:44px;top:56px;width:470px;font-size:50px">Энэ кранийг яаж янзалдаг вэ?</div>
        ${ic(ICON.tap('#fff', 7), 560, 40, 170, 190)}</div>`
      + `<div class="stamp" style="left:150px;top:430px;transform:rotate(-8deg)"><span>МЭДЭХГҮЙ</span></div>`
      + A.cap(BEATS[1].cap),
    () => `<div class="hz" style="left:-20px;top:236px;width:1120px;transform:rotate(-1deg)"></div>`
      + `<div class="tag" style="left:60px;top:300px;padding-left:142px;font-size:48px;transform:rotate(-2deg)"><div class="ck">${ICON.tick('#fff', 16)}</div>Англи хэлний <b>түвшин</b> ахиулах</div>`
      + `<div class="tag" style="left:90px;top:440px;padding-left:142px;font-size:48px;transform:rotate(1.5deg)"><div class="ck">${ICON.tick('#fff', 16)}</div>Олон улсын <b>олимпиадад</b> бэлдэх</div>`
      + A.cap(BEATS[2].cap),
    () => `<div class="bp" style="left:70px;top:240px;width:860px;height:220px;transform:rotate(-1deg)">
        <div class="k abs" style="left:40px;top:34px">АЖЛЫН ЗАХИАЛГА № 12</div>
        <div class="t abs" style="left:40px;top:76px;font-size:56px;white-space:nowrap">12-р сарын шинэ элсэлт</div>
        <div class="abs" style="left:40px;top:150px;font:700 32px Manrope;color:#cfe0ff">англи хэлний бүх ангиуд</div></div>`
      + `<div class="tag" style="left:60px;top:482px;font-size:50px;padding:16px 28px 18px 70px;transform:rotate(-2deg)">9930 4451</div>`
      + `<div class="tag" style="left:500px;top:488px;font-size:50px;padding:16px 28px 18px 70px;transform:rotate(1.5deg)">8888 3351</div>`
      + A.cap(BEATS[3].cap),
  ],
};

// ---------------------------------------------------------------- B · The search bar: parents' questions typed into a search bar; the tap finds nothing, English finds HML
const B = {
  name: 'B · Search bar',
  css: `
  .sb { position: absolute; left: 70px; width: 860px; min-height: 112px; padding-top: 18px !important; padding-bottom: 18px !important; border-radius: 56px; background: #fff; box-shadow: 0 0 0 6px ${NAVY}, 0 16px 30px rgba(10,20,50,.4);
    display: flex; align-items: center; padding: 0 36px 0 104px; box-sizing: border-box; font: 800 44px/1.12 Manrope; color: ${NAVY}; }
  .sb .mg { position: absolute; left: 30px; top: 26px; width: 60px; height: 60px; }
  .sb .caret { display: inline-block; width: 5px; height: 46px; margin-left: 4px; background: ${ORANGE}; vertical-align: middle; }
  .kick { position: absolute; left: 96px; padding: 10px 22px 12px; border-radius: 12px 12px 0 0; background: ${NAVY}; color: ${AMBER}; font: 800 34px/1 Manrope; letter-spacing: 1px; }
  .res { position: absolute; left: 70px; width: 860px; border-radius: 28px; background: #fff; box-shadow: 0 0 0 6px ${NAVY}, 0 16px 30px rgba(10,20,50,.4); overflow: hidden; color: ${NAVY}; }
  .res .row { display: flex; align-items: center; gap: 22px; padding: 18px 34px; border-top: 3px solid #e6ebf5; font: 800 42px/1.15 Manrope; }
  .res .row:first-child { border-top: 0; }
  .res .ok { flex: none; width: 58px; height: 58px; border-radius: 50%; background: ${ORANGE}; padding: 8px; box-sizing: border-box; }
  .res .no { flex: none; width: 58px; height: 58px; border-radius: 50%; background: #c9d1e2; padding: 10px; box-sizing: border-box; }
  .res small { display: block; font: 700 30px/1.2 Manrope; color: #6a7896; }
  .chip { display: inline-block; padding: 8px 18px 10px; border-radius: 30px; background: ${NAVY}; color: #fff; font: 800 30px/1 Manrope; }
  .acap { position: absolute; left: 0; right: 0; margin: 0 auto; width: fit-content; max-width: 820px; padding: 14px 32px 18px; border-radius: 40px; text-align: center;
    background: #fff; color: ${NAVY}; font: 800 52px/1.15 Manrope; box-shadow: 0 0 0 5px ${NAVY}, 0 14px 22px rgba(10,20,50,.4); }
  .acap b { color: ${ORANGE}; }`,
  bar: (y, text, caret = true) => `<div class="sb" style="top:${y}px">${ic(ICON.mag(ORANGE, 11), 30, 26, 60, 60)}<span>${text}${caret ? '<span class="caret"></span>' : ''}</span></div>`,
  cap: (s, y = 1190) => `<div class="acap" style="top:${y}px">${kw(s)}</div>`,
  beats: [
    () => `<div class="kick" style="top:254px">Хүмүүс надаас асуудаг:</div>` + B.bar(306, 'энэ кранийг яаж янзалдаг вэ?')
      + ic(ICON.tap(NAVY, 8), 760, 470, 150, 165, 'background:#fff;border-radius:24px;padding:14px;box-shadow:0 0 0 5px ' + NAVY + ',0 12px 20px rgba(10,20,50,.35)')
      + B.cap(BEATS[0].cap),
    () => B.bar(260, 'энэ кранийг яаж янзалдаг вэ?', false)
      + `<div class="res" style="top:396px"><div class="row"><div class="no">${ICON.cross('#fff', 16)}</div><div>0 илэрц<small>Би энэ талаар юу ч мэдэхгүй</small></div></div></div>`
      + B.cap(BEATS[1].cap),
    () => B.bar(240, 'олон улсын олимпиадад яаж бэлдэх вэ?')
      + `<div class="res" style="top:428px">
          <div class="row"><div class="ok">${ICON.tick('#fff', 16)}</div><div>Англи хэлний түвшин ахиулах<small>HML Academy</small></div></div>
          <div class="row"><div class="ok">${ICON.tick('#fff', 16)}</div><div>Олон улсын олимпиадад бэлдэх<small>HML Academy</small></div></div></div>`
      + B.cap(BEATS[2].cap),
    () => B.bar(240, 'HML Academy', false)
      + `<div class="res" style="top:376px">
          <div class="row" style="background:${NAVY};color:#fff;font-size:46px">12-р сарын шинэ элсэлт<span class="chip" style="background:${ORANGE};margin-left:auto">ОДОО</span></div>
          <div class="row" style="gap:16px"><div class="ok">${ICON.phone('#fff', 9)}</div><div style="font-size:46px;font-weight:900">9930 4451</div>
            <div class="ok" style="margin-left:auto">${ICON.phone('#fff', 9)}</div><div style="font-size:46px;font-weight:900">8888 3351</div></div></div>`
      + B.cap(BEATS[3].cap),
  ],
};

// ---------------------------------------------------------------- C · ABC blocks: the house look (wooden toy blocks and painted planks)
const plankNavy = 'background:linear-gradient(#1d3a78,#14295a);box-shadow:inset 0 5px 0 rgba(255,255,255,.18),0 10px 0 #0a1636,0 20px 24px rgba(10,20,50,.45)';
const C = {
  name: 'C · ABC blocks',
  css: `
  .blk { position: absolute; display: flex; align-items: center; justify-content: center; border-radius: 16px; font: 900 78px/1 Montserrat; color: ${NAVY};
    box-shadow: inset 0 6px 0 rgba(255,255,255,.45), inset 0 -8px 0 rgba(0,0,0,.12), 0 12px 0 var(--side, #c47a14), 0 22px 26px rgba(10,20,50,.45); }
  .blk i { position: absolute; inset: 9px; border: 4px solid rgba(20,41,90,.18); border-radius: 10px; }
  .blk svg { position: relative; width: 62%; height: 62%; }
  .plank { position: absolute; padding: 18px 34px 22px; border-radius: 18px; font: 900 56px/1.08 Montserrat; color: #fff; letter-spacing: -.5px; white-space: nowrap;
    background: linear-gradient(#ff7a3d, #f2581f); box-shadow: inset 0 5px 0 rgba(255,255,255,.3), 0 10px 0 #b8420f, 0 20px 24px rgba(10,20,50,.45); }
  .acap { position: absolute; left: 0; right: 0; margin: 0 auto; width: fit-content; max-width: 800px; padding: 14px 30px 18px; border-radius: 16px; text-align: center;
    background: #fff8e8; color: ${NAVY}; font: 800 52px/1.15 Manrope; box-shadow: 0 8px 0 #e5d3ad, 0 16px 22px rgba(10,20,50,.4); }
  .acap b { color: ${ORANGE}; }
  .tagw { position: absolute; padding: 10px 22px 12px; border-radius: 12px; background: ${NAVY}; color: ${AMBER}; font: 900 34px/1 Montserrat; letter-spacing: 1px;
    box-shadow: 0 8px 0 #0a1636, 0 14px 18px rgba(10,20,50,.4); }`,
  block: (ch, x, y, s = 120, c = AMBER, side = '#c47a14', r = 0, fs = 78) =>
    `<div class="blk" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${c};--side:${side};transform:rotate(${r}deg);font-size:${fs}px"><i></i>${ch}</div>`,
  cap: (s, y = 1190) => `<div class="acap" style="top:${y}px">${kw(s)}</div>`,
  beats: [
    () => `<div class="tagw" style="left:96px;top:246px;transform:rotate(-2deg)">ХҮМҮҮС НАДААС АСУУДАГ:</div>`
      + `<div class="plank" style="left:90px;top:318px;transform:rotate(-1.5deg)">Энэ кранийг</div>`
      + `<div class="plank" style="left:140px;top:436px;transform:rotate(1deg);${plankNavy}">яаж янзалдаг вэ?</div>`
      + C.block(ICON.tap(NAVY, 12), 730, 300, 150, AMBER, '#c47a14', 6) + C.block('?', 780, 470, 110, '#f6eedc', '#cdbb94', -8, 76)
      + C.cap(BEATS[0].cap),
    () => `<div class="plank" style="left:90px;top:290px;transform:rotate(-1.5deg);opacity:.55">Энэ кранийг яаж…</div>`
      + C.block(ICON.cross('#fff', 18), 110, 420, 150, '#e23b16', '#9c2408', -7)
      + `<div class="plank" style="left:290px;top:440px;transform:rotate(2deg);${plankNavy};font-size:64px">МЭДЭХГҮЙ</div>`
      + C.cap(BEATS[1].cap),
    () => C.block(ICON.tick(NAVY, 18), 80, 300, 110, AMBER, '#c47a14', -6) + `<div class="plank" style="left:212px;top:308px;font-size:46px;transform:rotate(-1deg)">Англи хэлний түвшин</div>`
      + C.block(ICON.tick(NAVY, 18), 80, 450, 110, '#f6eedc', '#cdbb94', 5) + `<div class="plank" style="left:212px;top:458px;font-size:46px;transform:rotate(1deg);${plankNavy}">Олимпиадад бэлдэх</div>`
      + C.cap(BEATS[2].cap),
    () => C.block('12', 80, 260, 150, AMBER, '#c47a14', -6, 84) + `<div class="plank" style="left:252px;top:270px;font-size:50px;transform:rotate(-1deg)">САРЫН ШИНЭ ЭЛСЭЛТ</div>`
      + `<div class="plank" style="left:80px;top:446px;font-size:54px;transform:rotate(-1deg);${plankNavy}">9930 4451</div><div class="plank" style="left:500px;top:452px;font-size:54px;transform:rotate(1.5deg)">8888 3351</div>`
      + C.cap(BEATS[3].cap),
  ],
};

export const LOOKS = { a: A, b: B, c: C };
