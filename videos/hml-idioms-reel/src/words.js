// Her words, timed (source seconds = output seconds; the take is uncut), from the forced alignment edit/words.json (tools/align.py).
// One entry per idiom: w the food word, mn its Mongolian (for ice, which she does not translate, 0.45 s after "ice"), id the idiom,
// m the words of its meaning as they appear on screen with the time she says each, end the end of its last word.
export const IDI = [
  { w: 0.16, mn: 0.86, id: 2.04, m: [['нөлөө', 3.06], ['бүхий', 3.44], ['чухал', 4.04], ['хүн', 4.48]], end: 4.62 },
  { w: 5.7, mn: 6.4, id: 7.18, m: [['муу', 8.66], ['санаатай,', 8.86], ['таагүй', 9.5], ['хүн', 10.08]], end: 10.22 },
  { w: 11.38, mn: 12.59, id: 13.77, m: [['харахад', 15.47], ['үнэхээр', 15.99], ['сэтгэл', 16.33], ['татам,', 16.75], ['царайлаг', 17.25], ['хүн', 17.79], ['эсвэл', 18.01], ['гоё', 18.61], ['зүйл', 18.91]], end: 19.17 },
  { w: 20.45, mn: 21.11, id: 22.23, m: [['ухаалаг,', 23.23], ['сэргэлэн', 24.15], ['хүн', 24.73]], end: 24.89 },
  { w: 25.39, mn: 26.51, id: 27.57, m: [['удирдлагаа', 29.11], ['алдах', 29.67], ['эсвэл', 30.31], ['догдлох,', 31.15], ['баярлах', 31.87]], end: 32.45 },
  { w: 32.75, mn: 34.13, id: 35.49, m: [['юмаа', 36.66], ['алдаж', 37.12], ['унагаад', 37.48], ['байдаг,', 37.88], ['салан', 38.44], ['баавгай', 38.88]], end: 39.26 },
  { w: 40.12, mn: 40.88, id: 41.86, m: [['амьжиргааны', 43.86], ['гол', 44.5], ['эх', 44.72], ['үүсвэр,', 44.9], ['үндсэн', 45.4], ['орлого', 45.76]], end: 46.58 },
  { w: 48.26, mn: 48.71, id: 49.44, m: [], end: 50.4 },
];
// the quiz: "Ямар утгатай үгс вэ?" and "Доорх комментод үлдээгээрэй", and her last word's end
export const Q = { yamar: 50.98, doorh: 52.36, komment: 52.74, last: 53.74 };
