// What the Reel says. The take: the same English sentence five times, the stress on a different word each time, then one Mongolian
// line from Batu's colleague. All Mongolian here is Claude's wording (except her own line, as said), for Batu to check.
export const WORDS = ['You', 'should', 'have', 'told', 'me', 'earlier'];
// for each of the five sayings: the stressed word, and what that stress means (Mongolian; the key word in <b>)
export const SAYS = [
  { k: 0, mn: 'Өөр хүн биш, <b>ЧИ</b> л хэлэх ёстой байсан' },
  { k: 1, mn: 'Хэлэх <b>ЁСТОЙ</b> байсан, гэтэл хэлээгүй' },
  { k: 3, mn: 'Нуух биш, <b>ХЭЛЭХ</b> ёстой байсан' },
  { k: 4, mn: 'Өөр хүнд биш, <b>НАДАД</b> хэлэх ёстой байсан' },
  { k: 5, mn: 'Одоо биш, <b>ЭРТ</b> хэлэх ёстой байсан' },
];
export const HOOK = '1 өгүүлбэр · 5 утга';
// her closing line, as said (Batu's transcript, in Cyrillic)
// her closing line, as two one-line captions timed to her voice (times set from the alignment in the edit)
export const OUTRO = [
  'Юм ярьж байхад <b>өргөлтөө</b> хаана өгч байгаагаас',
  'шалтгаалаад утга нь <b>өөр өөр</b> байж болдог шүү',
];
