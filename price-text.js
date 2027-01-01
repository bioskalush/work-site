/* Як показувати ціни. Самі числа у prices.js. */
window.money = function (lang, a, b) {
  if (lang === 'en') return b ? '€' + a + '–' + b : '€' + a;
  return (b ? a + '–' + b : a) + '\u00a0€';
};
window.priceText = function (p, t, lang) {
  var z = p.sizes || [];
  if (!z.length) return t.talk;
  if (z[0].to) return money(lang, z[0].from, z[z.length - 1].to);
  var s = t.from.replace('{n}', money(lang, z[0].from));
  if (z.length > 1) s += ', ' + t.complex.replace('{n}', money(lang, z[z.length - 1].from));
  return s;
};
