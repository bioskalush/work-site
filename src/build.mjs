// Збірка: node src/build.mjs  ->  index.html, en.html, ru.html, sitemap.xml
import { readFileSync, writeFileSync } from 'node:fs';
import { LANGS, FILES, UI, WORKS, BOTS, GROUPS, SERVICES, EXTRAS, APP } from './texts.mjs';
const root = new URL('../', import.meta.url);
globalThis.window = globalThis; (0, eval)(readFileSync(new URL('prices.js', root), 'utf8'));
(0, eval)(readFileSync(new URL('price-text.js', root), 'utf8'));
const P = window.PRICES, priceText = window.priceText;
const SITE = 'https://work.dutchak.site/';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const art = {
  sites: `<svg viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" rx="18" fill="#f58a3c"/><rect x="34" y="34" width="224" height="152" rx="10" fill="#15181c"/><circle cx="50" cy="48" r="4" fill="#f58a3c"/><circle cx="63" cy="48" r="4" fill="#ffc83d"/><rect x="34" y="62" width="224" height="124" fill="#fff"/><rect x="48" y="78" width="92" height="12" rx="3" fill="#15181c"/><rect x="48" y="97" width="74" height="7" rx="3" fill="#b9bec6"/><rect x="48" y="110" width="44" height="16" rx="5" fill="#f58a3c"/><rect x="156" y="76" width="88" height="54" rx="6" fill="#ffc83d"/><path d="M156 130l28-28 18 16 14-12 28 24z" fill="#e5533d"/><rect x="48" y="142" width="58" height="32" rx="5" fill="#e4e7eb"/><rect x="117" y="142" width="58" height="32" rx="5" fill="#e4e7eb"/><rect x="186" y="142" width="58" height="32" rx="5" fill="#e4e7eb"/><rect x="232" y="92" width="62" height="110" rx="11" fill="#15181c"/><rect x="238" y="100" width="50" height="94" rx="5" fill="#fff"/><rect x="244" y="107" width="38" height="28" rx="4" fill="#ffc83d"/><rect x="244" y="142" width="32" height="6" rx="3" fill="#15181c"/><rect x="244" y="153" width="24" height="5" rx="2.5" fill="#b9bec6"/><rect x="244" y="170" width="38" height="14" rx="5" fill="#f58a3c"/></svg>`,
  telegram: `<svg viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" rx="18" fill="#0f6b52"/><rect x="28" y="30" width="170" height="52" rx="14" fill="#fff"/><rect x="44" y="46" width="112" height="8" rx="4" fill="#15181c"/><rect x="44" y="61" width="76" height="7" rx="3.500" fill="#b9bec6"/><rect x="118" y="96" width="174" height="44" rx="14" fill="#ffc83d"/><rect x="134" y="114" width="118" height="8" rx="4" fill="#15181c"/><rect x="28" y="154" width="82" height="36" rx="10" fill="#f58a3c"/><rect x="120" y="154" width="82" height="36" rx="10" fill="#f58a3c"/><rect x="212" y="154" width="80" height="36" rx="10" fill="#f58a3c"/><rect x="48" y="169" width="42" height="7" rx="3.500" fill="#15181c"/><rect x="140" y="169" width="42" height="7" rx="3.500" fill="#15181c"/><rect x="232" y="169" width="40" height="7" rx="3.500" fill="#15181c"/></svg>`,
  apps: `<svg viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" rx="18" fill="#e5533d"/><rect x="36" y="34" width="204" height="130" rx="10" fill="#15181c"/><rect x="46" y="44" width="184" height="110" rx="4" fill="#23282f"/><rect x="46" y="44" width="44" height="110" fill="#343a41"/><rect x="100" y="54" width="120" height="46" rx="5" fill="#ffc83d"/><path d="M152 66v22l20-11z" fill="#15181c"/><rect x="100" y="110" width="70" height="10" rx="3" fill="#f58a3c"/><rect x="174" y="110" width="46" height="10" rx="3" fill="#8fd6b5"/><rect x="100" y="126" width="40" height="10" rx="3" fill="#8fd6b5"/><rect x="144" y="126" width="76" height="10" rx="3" fill="#f58a3c"/><path d="M118 164h40l6 22h-52z" fill="#15181c"/><rect x="218" y="78" width="70" height="120" rx="12" fill="#15181c"/><rect x="224" y="86" width="58" height="104" rx="6" fill="#fff"/><g fill="#f58a3c"><rect x="231" y="95" width="19" height="19" rx="5"/><rect x="256" y="120" width="19" height="19" rx="5"/></g><g fill="#0f6b52"><rect x="256" y="95" width="19" height="19" rx="5"/></g><rect x="231" y="120" width="19" height="19" rx="5" fill="#ffc83d"/><rect x="231" y="166" width="44" height="14" rx="5" fill="#15181c"/></svg>`,
  auto: `<svg viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" rx="18" fill="#ffc83d"/><path d="M92 56h40c18 0 18 54 36 54M92 110h76M92 164h40c18 0 18-54 36-54" fill="none" stroke="#15181c" stroke-width="5"/><rect x="28" y="34" width="68" height="44" rx="10" fill="#15181c"/><rect x="28" y="88" width="68" height="44" rx="10" fill="#e5533d"/><rect x="28" y="142" width="68" height="44" rx="10" fill="#0f6b52"/><rect x="42" y="52" width="40" height="8" rx="4" fill="#fff"/><rect x="42" y="106" width="40" height="8" rx="4" fill="#fff"/><rect x="42" y="160" width="40" height="8" rx="4" fill="#fff"/><rect x="166" y="42" width="126" height="136" rx="12" fill="#fff"/><rect x="166" y="42" width="126" height="28" rx="12" fill="#15181c"/><rect x="166" y="58" width="126" height="12" fill="#15181c"/><g fill="#d5d9df"><rect x="178" y="84" width="44" height="8" rx="4"/><rect x="178" y="106" width="36" height="8" rx="4"/><rect x="178" y="128" width="48" height="8" rx="4"/><rect x="178" y="150" width="32" height="8" rx="4"/></g><g fill="#f58a3c"><rect x="238" y="84" width="42" height="8" rx="4"/><rect x="238" y="106" width="30" height="8" rx="4"/><rect x="238" y="128" width="36" height="8" rx="4"/><rect x="238" y="150" width="42" height="8" rx="4"/></g></svg>`,
};
const arrow = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12L12 4M5.500 4H12v6.500" fill="none" stroke="#f7a062" stroke-width="1.800"/></svg>';
const mag = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.500" cy="8.500" r="5.500" fill="none" stroke="#15181c" stroke-width="2.200"/><path d="M12.800 12.800L18 18" stroke="#15181c" stroke-width="2.200"/></svg>';

function page(L) {
  const u = Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, esc(v[L])]));
  const x = v => esc(typeof v === 'string' ? v : v[L]);
  const app = Object.fromEntries(Object.entries(APP).map(([k, v]) => [k, v[L]]));
  const links = ls => ls.length ? `<p class="links">${ls.map(([h, n]) => `<a href="${h}" target="_blank" rel="noopener">${x(n)}${arrow}</a>`).join('')}</p>` : '';
  const dl = w => `<dl><div><dt>${u.task}</dt><dd>${x(w.task)}</dd></div><div><dt>${u.done}</dt><dd>${x(w.done)}</dd></div></dl><p class="stack">${w.stack}</p>`;
  const img = (n, alt, w, h, cls = '', eager) => `<img class="${cls}" src="img/${n}.webp" alt="${alt}" width="${w}" height="${h}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  const W = WORKS;
  const head = w => `<h3>${x(w.name)}${w.badge ? ` <span class="badge">${x(w.badge)}</span>` : ''}</h3><p class="what">${x(w.what)}</p>`;

  const botArt = b => b.msgs
    ? `<div class="bars">${['web-01', 'db-01', 'mail-01'].map((n, i) => `<div><span>${n}</span><i${i ? '' : ' class="hit"'}></i></div>`).join('')}</div>${b.msgs.map(m => `<div class="msg"><b>${x(m[0])}</b><span>${x(m[1])}</span><time>${m[2]}</time></div>`).join('')}`
    : b.search
      ? `<div class="q">${mag}<span>${x(b.search[0])}</span></div><div class="res"><small>${x(b.search[1])}</small><b>${x(b.search[2])}</b><i></i></div><div class="ghost"><i></i><i></i></div><div class="ghost"><i></i><i></i></div>`
      : b.coins.map((c, i) => `<div class="msg coin${i === 1 ? ' out' : ''}"><b>${L === 'en' ? c[0] : c[0].replace('.', ',')}</b><span>${x(c[1])}</span><time>${c[2]}</time></div>`).join('');

  const services = GROUPS.map(g => `
<div class="group" id="s-${g.id}"><div class="ghead">${art[g.id]}<h3>${x(g.name)}</h3></div><ul class="rows">${g.items.map(id => {
    const s = SERVICES[id];
    const sm = s.samples ? `<p class="sm">${u.sample} ${s.samples.map(([a, n]) => a ? `<a href="#${a}">${x(n)}</a>` : x(n)).join(', ')}</p>`
      : s.own ? `<p class="sm">${u.sample} ${x(s.own)}</p>` : s.noSample ? '' : `<p class="sm">${u.forYou}</p>`;
    return `<li><div class="rt"><h4>${x(s.name)}</h4><p>${x(s.text)}</p>${sm}</div><p class="pr" data-price="${id}">${esc(priceText(P.services[id], app, L))}</p><a class="pick" href="#calc" data-pick="${id}" aria-label="${u.count}: ${x(s.name)}">${u.count}</a></li>`;
  }).join('')}</ul></div>`).join('');

  const appData = {
    lang: L, t: app, groups: GROUPS.map(g => [g.name[L], g.items]),
    services: Object.fromEntries(Object.entries(SERVICES).map(([k, s]) => [k, { name: s.name[L], sizes: s.sizes.map(z => z[L]), extras: s.extras }])),
    extras: Object.fromEntries(Object.entries(EXTRAS).map(([k, v]) => [k, v[L]])),
  };
  const lang = `<nav class="lang" aria-label="${u.langLabel}">${LANGS.map(l => `<a href="${FILES[l] || './'}" hreflang="${l}" lang="${l}" data-lang${l === L ? ' aria-current="true"' : ''}>${{ uk: 'УКР', en: 'ENG', ru: 'РУС' }[l]}</a>`).join('')}</nav>`;
  const nav = [['work', u.navWork], ['services', u.navServices], ['calc', u.navCalc], ['contact', u.navContact]].map(([a, n]) => `<a href="#${a}">${n}</a>`).join('');
  const url = SITE + FILES[L];
  const srv = BOTS[0].msgs[1];

  return `<!doctype html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${u.title}</title>
<meta name="description" content="${u.desc}">
<meta name="theme-color" content="#15181c">
<link rel="canonical" href="${url}">
${LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE + FILES[l]}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:title" content="${u.title}">
<meta property="og:description" content="${u.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}img/og-${L}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.ico" sizes="32x32">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="fonts/onest-${L === 'en' ? 'latin' : 'cyrillic'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script src="prices.js" defer></script>
<script src="price-text.js" defer></script>
<script src="app.js" defer></script>
</head>
<body>
<div id="app">
<a class="skip" href="#work">${u.skip}</a>
<header class="top" id="top"><a class="me" href="#top">${u.name}</a><nav class="menu" aria-label="${u.navLabel}">${nav}</nav>${lang}</header>
<main>
<section class="hero" data-k="hero">
<div class="ht"><h1>${u.h1}</h1><p class="lead">${u.lead}</p><p class="cta"><a class="btn" href="#calc">${u.ctaCalc}</a><a class="btn line" href="#work">${u.ctaWork}</a></p></div>
<div class="hp">${img('adm-tools', x(W.adm.alt), 1389, 779, 'desk', 1)}${img('movnyk-phrases', u.altPhrases, 666, 1137, 'ph', 1)}<div class="msg pop" aria-hidden="true"><b>${x(srv[0])}</b><span>${x(srv[1])}</span><time>${srv[2]}</time></div></div>
</section>

<section class="works" id="work" data-k="work">
<div class="sh"><h2>${u.workH}</h2><p>${u.workP}</p></div>

<article class="case wide" id="movnyk" data-k="movnyk"><div class="pic mint">${img('movnyk', u.altMovnyk, 1389, 867, 'desk')}${img('movnyk-phrases', u.altPhrases, 666, 1137, 'ph a')}${img('movnyk-lessons', u.altLessons, 666, 1137, 'ph b')}</div>
<div class="tx"><div>${head(W.movnyk)}${links(W.movnyk.links)}</div><div>${dl(W.movnyk)}</div></div></article>

<article class="case side" id="adm" data-k="adm"><div class="pic yellow">${img('adm-tools', x(W.adm.alt), 1389, 779)}</div><div class="tx">${head(W.adm)}${dl(W.adm)}${links(W.adm.links)}</div></article>

<article class="case bots" id="bots" data-k="bots"><div class="bh">${head(W.bots)}</div><div class="b3">${BOTS.map(b => `<section class="bot ${b.id}"><div class="ba" aria-hidden="true">${botArt(b)}</div><h4>${x(b.name)}</h4><p>${x(b.text)}</p><p class="stack">${b.stack}</p>${b.link ? links([b.link]) : `<p class="links"><span>${x(b.note)}</span></p>`}</section>`).join('')}</div></article>

<article class="case side flip" id="vdent" data-k="vdent"><div class="pic sand">${img('vdent', x(W.vdent.alt), 1910, 900)}</div><div class="tx">${head(W.vdent)}${dl(W.vdent)}</div></article>

<div class="pair">
<article class="case" id="nadiia" data-k="nadiia"><div class="pic mauve">${img('nadiia', x(W.nadiia.alt), 1100, 688)}</div><div class="tx">${head(W.nadiia)}${dl(W.nadiia)}${links(W.nadiia.links)}</div></article>
<article class="case" id="farbalak" data-k="farbalak"><div class="pic red">${img('farbalak', x(W.farbalak.alt), 1389, 840)}</div><div class="tx">${head(W.farbalak)}${dl(W.farbalak)}${links(W.farbalak.links)}</div></article>
</div>
</section>

<section class="services" id="services" data-k="services"><div class="in">
<div class="sh"><h2>${u.servicesH}</h2><p>${u.servicesP}</p></div>${services}
</div></section>

<section class="calc" id="calc" data-k="calc"><div class="in">
<div class="sh"><h2>${u.calcH}</h2><p>${u.calcP}</p></div>
<div id="calculator"><p class="nojs">${u.noJs}</p></div>
</div></section>

<section class="contact" id="contact" data-k="contact">
<h2>${u.contactH}</h2><div><p class="lead">${u.contactP}</p><p class="cta"><a class="btn" href="https://t.me/in_tern" target="_blank" rel="noopener">${u.tgBtn}</a></p>
<dl class="ct"><div><dt>Telegram</dt><dd><a href="https://t.me/in_tern" target="_blank" rel="noopener">@in_tern</a></dd></div><div><dt>${u.mail}</dt><dd><a href="mailto:pro.andri.it@gmail.com">pro.andri.it@gmail.com</a></dd></div><div><dt>${u.resume}</dt><dd><a href="https://dutchak.site/">${u.resumeText}</a></dd></div></dl></div>
</section>
</main>
<footer><span>${u.name}</span><nav class="fm" aria-label="${u.navLabel}">${nav}</nav><a href="#top">${u.toTop}</a></footer>
<script type="application/json" id="data">${JSON.stringify({ ...appData, steps: [UI.step1[L], UI.step2[L], UI.step3[L], UI.step4[L]] }).replace(/</g, '\\u003c')}</script>
</div>
</body>
</html>
`;
}
for (const L of LANGS) writeFileSync(new URL(FILES[L] || 'index.html', root), page(L));
writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${LANGS.map(l => `<url><loc>${SITE + FILES[l]}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('robots.txt', root), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log('ok');
