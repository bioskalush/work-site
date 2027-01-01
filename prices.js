/* ЦІНИ НА САЙТІ. Усе в євро. Змініть число, збережіть файл, і ціна оновиться всюди: у послугах і в калькуляторі, трьома мовами.
   from / to  - від і до;  days - робочі дні, від і до.
   Без to ціна показується як «від ...».  talk: true - «після розмови».
   Кількість рядків у sizes не міняйте без правки назв розмірів у src/texts.mjs. */
window.PRICES = {
  services: {
    landing:     { sizes: [ { from: 150, to: 190, days: [5, 7] },   { from: 190, to: 240, days: [7, 10] },  { from: 240, to: 290, days: [10, 14] } ] },
    company:     { sizes: [ { from: 350, to: 450, days: [10, 14] }, { from: 450, to: 570, days: [14, 20] }, { from: 570, to: 700, days: [20, 30] } ] },
    store:       { sizes: [ { from: 550, to: 700, days: [14, 20] }, { from: 700, to: 900, days: [20, 30] }, { from: 900, to: 1100, days: [30, 45] } ] },
    virus:       { sizes: [ { from: 50, days: [1, 2] } ] },
    speed:       { sizes: [ { from: 60, days: [2, 4] } ] },
    tgbot:       { sizes: [ { from: 100, to: 140, days: [4, 6] },   { from: 140, to: 190, days: [6, 10] },  { from: 190, to: 250, days: [10, 15] } ] },
    tgapp:       { sizes: [ { from: 300, to: 420, days: [14, 20] }, { from: 420, to: 550, days: [20, 30] }, { from: 550, to: 700, days: [30, 45] } ] },
    android:     { talk: true, sizes: [ { from: 1200 } ] },
    desktop:     { talk: true },
    chrome:      { talk: true },
    assistant:   { sizes: [ { from: 250, to: 320, days: [10, 14] }, { from: 320, to: 400, days: [14, 18] }, { from: 400, to: 500, days: [18, 25] } ] },
    integration: { sizes: [ { from: 60, days: [2, 4] }, { from: 300, days: [10, 15] } ] },
    data:        { sizes: [ { from: 150, to: 220, days: [5, 8] },   { from: 220, to: 300, days: [8, 12] },  { from: 300, to: 400, days: [12, 18] } ] },
    dashboard:   { talk: true }
  },
  /* Доплати: додаються до ціни вибраної послуги. days - скільки днів додає. */
  extras: {
    lang2:  { price: 50,  days: 1 },
    lang3:  { price: 50,  days: 1 },
    edit:   { price: 80,  days: 1 },
    notify: { price: 40,  days: 1 },
    pay:    { price: 80,  days: 1 },
    seo:    { price: 50,  days: 1 },
    panel:  { price: 120, days: 1 },
    host:   { price: 30,  days: 1 }
  }
};
