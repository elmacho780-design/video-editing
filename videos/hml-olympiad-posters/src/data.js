// The three olympiads: what each poster says, and its colours. All Mongolian here is Claude's wording, for Batu to check.
// Sources (checked 9 Dec 2026): hippo.mn (via search: registration 2026.11.15-2027.02.01, the 15th edition, the first 2 rounds
// in Mongolia on paper, regional final July 2027 Indonesia, play-off August 2027 England, world final October 2027 Italy);
// assuacademy.com, KGL Contest Mongolia (2026 round: stage 1 in February/March, stage 2 in March, Ulaanbaatar, paper; ages 9-17,
// levels Pre-A1 to B2; prize up to $500, medal, certificate) and kglcontest.org (Global Finals 30 Sep - 2 Oct 2027);
// silverzone.org (iOEL = International Olympiad of English Language; Level 3 for schools outside India is held in Dubai).
// No Mongolian dates were found for SilverZone or for the 2027 KGL rounds: those rows say so and are flagged in the README.
export const HML = {
  name: 'HML Academy',
  cls: 'Олимпиадын бэлтгэл анги',
  call: 'ЭЛСЭЛТ АВЧ БАЙНА',
  times: [['Ажлын өдөр', '17:00 · 18:30'], ['Амралтын өдөр', '13:00 · 14:30']],
  phones: ['9930 4451', '8888 3351'],
  ig: '@hml_english',
};

export const OLY = {
  hippo: {
    key: 'hippo', logo: 'assets/ext/hippo.png', lw: 327, lh: 235,
    short: 'HIPPO', year: '2027', code: 'HIP',
    kind: 'Олон улсын англи хэлний олимпиад',
    tag: '15 дахь удаагийн',
    c: { dark: '#0f2f52', main: '#17a3df', light: '#e4f5fc', ink: '#0f2f52', ribbon: ['#17a3df', '#ffffff', '#0f2f52'] },
    reg: { label: 'Бүртгэл', big: '11.15 → 02.01', text: '2026.11.15 – 2027.02.01', short: '11.15 – 02.01', pill: 'Бүртгэл: 2026.11.15 – 2027.02.01' },
    fields: [['Оролцогч', 'Таны хүүхэд'], ['Бүртгэл', '11.15 – 02.01'], ['Удаа', '15 дахь']],
    stages: [
      { name: '1–2-р шат', when: '2027 хавар', where: 'Монголд, цаасаар' },
      { name: 'Бүсийн шигшээ', when: '2027.07', where: 'Индонез' },
      { name: 'Плей-офф', when: '2027.08', where: 'Англи' },
      { name: 'Дэлхийн финал', when: '2027.10', where: 'Итали' },
    ],
    route: ['ulaanbaatar', 'indonesia', 'england', 'italy'],
    city: { ulaanbaatar: 'Улаанбаатар', indonesia: 'Индонез', england: 'Англи', italy: 'Итали' },
    dest: { code: 'ITA', name: 'Итали · финал' },
    extra: null,
  },
  kgl: {
    key: 'kgl', logo: 'assets/ext/kgl.jpg', lw: 447, lh: 447,
    short: 'KGL', year: '2027', code: 'KGL',
    kind: 'Олон улсын англи хэлний олимпиад',
    tag: '9–17 насны хүүхдэд',
    c: { dark: '#14306e', main: '#2f6fc4', light: '#e6eefa', ink: '#14306e', ribbon: ['#e63b2e', '#f6c21c', '#2a9d4b', '#2f6fc4'] },
    reg: { label: 'Бүртгэл', big: '9–17', bigSub: 'нас · Pre-A1 – B2', text: 'Бүртгэл нээлттэй', short: 'Нээлттэй', pill: 'Бүртгэл нээлттэй · 9–17 нас · Pre-A1 – B2' },
    fields: [['Оролцогч', '9–17 нас'], ['Бүртгэл', 'Нээлттэй'], ['Түвшин', 'Pre-A1 – B2']],
    stages: [
      { name: '1-р шат', when: '2027.02', where: 'Улаанбаатар' },
      { name: '2-р шат', when: '2027.03', where: 'Улаанбаатар' },
      { name: 'Дэлхийн финал', when: '2027.09.30 – 10.02', where: 'Гадаадад' },
    ],
    route: ['ulaanbaatar', 'westEdge'],
    city: { ulaanbaatar: 'Улаанбаатар', westEdge: 'Дэлхийн финал' },
    dest: { code: 'ДЭЛХИЙ', name: 'Дэлхийн финал' },
    extra: '$500 хүртэл шагнал · медаль · сертификат',
  },
  silverzone: {
    key: 'silverzone', logo: 'assets/ext/silverzone.jpg', lw: 447, lh: 447,
    short: 'SILVERZONE', year: 'iOEL', code: 'SZ',
    kind: 'Олон улсын англи хэлний олимпиад',
    tag: '1–12-р ангийн сурагчдад',
    c: { dark: '#5c0a10', main: '#c4161c', light: '#fbecea', ink: '#5c0a10', ribbon: ['#c4161c', '#e9b23c', '#5c0a10'] },
    reg: { label: 'Бүртгэл', big: '1–12', bigSub: '-р ангийн сурагчид', text: 'Бүртгэл эхэллээ', short: 'Эхэллээ', pill: 'iOEL · 1–12-р ангийн сурагчдад' },
    fields: [['Оролцогч', '1–12-р анги'], ['Бүртгэл', 'Эхэллээ'], ['Төрөл', 'Англи хэл']],
    stages: [
      { name: '1-р шат', when: 'Огноо удахгүй', where: 'Монголд' },
      { name: 'Олон улсын шат', when: 'Level 3', where: 'Дубай' },
    ],
    route: ['ulaanbaatar', 'dubai'],
    city: { ulaanbaatar: 'Улаанбаатар', dubai: 'Дубай' },
    dest: { code: 'DXB', name: 'Дубай' },
    extra: 'Медаль · цом · олон улсын сертификат',
  },
};
