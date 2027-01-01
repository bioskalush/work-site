(function () {
  'use strict';
  var state = { service: 'landing', size: 0, extras: {} };
  var D, P = window.PRICES, money = window.money;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var r10 = function (n) { return Math.round(n / 10) * 10; };

  function result() {
    var s = D.services[state.service], p = P.services[state.service], t = D.t;
    var z = (p.sizes || [])[state.size] || (p.sizes || [])[0];
    var add = 0, more = 0, names = [];
    s.extras.forEach(function (k) {
      if (state.extras[k] && P.extras[k]) { add += P.extras[k].price; more += P.extras[k].days; names.push(D.extras[k]); }
    });
    var price = t.talkTotal, plain = null;
    if (z) {
      price = z.to ? money(D.lang, r10(z.from + add), r10(z.to + add)) : t.from.replace('{n}', money(D.lang, r10(z.from + add)));
      plain = price;
    }
    var hi = z && z.days ? z.days[1] + more : 0, teen = hi % 100 > 10 && hi % 100 < 20, e = hi % 10;
    var word = !teen && e === 1 ? t.days1 : !teen && e > 1 && e < 5 ? t.days2 : t.days;
    var days = hi ? word.replace('{d}', (z.days[0] + more) + '–' + hi) : t.daysTalk;
    var size = s.sizes[state.size];
    var msg = [t.msgHi.replace('{x}', s.name)];
    if (size) msg.push(t.msgSize.replace('{x}', size));
    if (names.length) msg.push(t.msgExtra.replace('{x}', names.join(', ')));
    if (plain) msg.push(t.msgTotal.replace('{x}', plain + (z.days ? ', ' + days : '')));
    return { s: s, z: z, size: size, names: names, price: price, talk: !z, days: days, msg: msg.join('\n') };
  }

  function step(n, title, body) {
    return '<fieldset><legend><b class="lg"><span>' + n + '</span>' + esc(title) + '</b></legend>' + body + '</fieldset>';
  }
  function opt(type, name, val, on, label, extra) {
    return '<label class="o"><input type="' + type + '" name="' + name + '" value="' + val + '"' + (on ? ' checked' : '') + '><span>' + esc(label) + (extra ? '<em>' + esc(extra) + '</em>' : '') + '</span></label>';
  }

  function sizesHtml() {
    var s = D.services[state.service], z = P.services[state.service].sizes || [];
    if (!s.sizes.length) return '<p class="hint">' + esc(D.t.noSize) + '</p>';
    return '<div class="os">' + s.sizes.map(function (n, i) {
      var p = z[i]; if (!p) return '';
      return opt('radio', 'size', i, i === state.size, n, p.to ? money(D.lang, p.from, p.to) : D.t.from.replace('{n}', money(D.lang, p.from)));
    }).join('') + '</div>';
  }
  function extrasHtml() {
    var s = D.services[state.service];
    if (!s.extras.length) return '<p class="hint">' + esc(D.t.noExtras) + '</p>';
    return '<div class="os">' + s.extras.map(function (k) {
      return P.extras[k] ? opt('checkbox', 'extra', k, state.extras[k], D.extras[k], '+' + money(D.lang, P.extras[k].price)) : '';
    }).join('') + '</div>';
  }

  function draw() {
    var box = $('#calculator'); if (!box) return;
    var what = D.groups.map(function (g) {
      return '<div class="og"><p>' + esc(g[0]) + '</p><div class="os">' + g[1].map(function (id) {
        return opt('radio', 'service', id, id === state.service, D.services[id].name);
      }).join('') + '</div></div>';
    }).join('');
    box.innerHTML = '<form class="cf">' + step(1, D.steps[0], what) + step(2, D.steps[1], '<div id="c-size"></div>') + step(3, D.steps[2], '<div id="c-extra"></div>') +
      '<a class="mini" href="#sum"><b></b><span>' + esc(D.t.mTotal) + '</span></a></form>' +
      '<aside id="sum" aria-live="polite"></aside>';
    $('.cf', box).addEventListener('submit', function (e) { e.preventDefault(); });
    $('.cf', box).addEventListener('change', function (e) {
      var i = e.target;
      if (i.name === 'service') { state.service = i.value; state.size = 0; part(); }
      if (i.name === 'size') state.size = +i.value;
      if (i.name === 'extra') state.extras[i.value] = i.checked;
      total();
    });
    part(); total();
  }
  function part() { $('#c-size').innerHTML = sizesHtml(); $('#c-extra').innerHTML = extrasHtml(); }

  function total() {
    var r = result(), t = D.t;
    var z = r.z, rows = '<li><span>' + esc(r.s.name) + '</span><i>' + esc(z ? (z.to ? money(D.lang, z.from, z.to) : t.from.replace('{n}', money(D.lang, z.from))) : t.talk) + '</i></li>';
    if (r.size) rows += '<li class="sub"><span>' + esc(r.size) + '</span></li>';
    r.s.extras.forEach(function (k) { if (state.extras[k] && P.extras[k]) rows += '<li><span>' + esc(D.extras[k]) + '</span><i>+' + esc(money(D.lang, P.extras[k].price)) + '</i></li>'; });
    $('#sum').innerHTML = '<h3><span>4</span>' + esc(D.steps[3]) + '</h3><ul>' + rows + '</ul>' +
      '<p class="sumn' + (r.talk ? ' talk' : '') + '">' + esc(r.price) + '</p><p class="sumd">' + esc(r.days) + '</p>' +
      '<a class="btn" id="send" target="_blank" rel="noopener" href="https://t.me/in_tern?text=' + encodeURIComponent(r.msg) + '">' + esc(t.send) + '</a>' +
      '<button class="copy" type="button">' + esc(t.copy) + '</button><p class="hint">' + esc(t.hint) + '</p><p class="hint">' + esc(t.note) + '</p>';
    $('.mini b').textContent = r.talk ? t.talk : r.price;
    $('#sum .copy').addEventListener('click', function () {
      var b = this, say = function (x) { b.textContent = x; setTimeout(function () { b.textContent = t.copy; }, 2200); };
      if (!navigator.clipboard) return say(t.copyFail);
      navigator.clipboard.writeText(r.msg).then(function () { say(t.copied); }, function () { say(t.copyFail); });
    });
  }

  // Мова: міняє текст на місці, щоб людина лишилася там, де читала
  function place() {
    var all = $$('[data-k]'), best = all[0];
    all.forEach(function (e) { if (e.getBoundingClientRect().top <= 120) best = e; });
    var b = best.getBoundingClientRect();
    return { k: best.getAttribute('data-k'), part: (120 - b.top) / (b.height || 1) };
  }
  function goto(pl) {
    var e = $('[data-k="' + pl.k + '"]'); if (!e) return;
    var b = e.getBoundingClientRect();
    window.scrollTo({ top: window.pageYOffset + b.top + pl.part * b.height - 120, behavior: 'instant' });
  }
  function swap(href, push) {
    var pl = place(), atTop = window.pageYOffset < 5;
    return fetch(href).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), n = d.getElementById('app');
      if (!n) throw 0;
      $('#app').innerHTML = n.innerHTML;
      document.documentElement.lang = d.documentElement.lang;
      document.title = d.title;
      if (push) history.pushState({}, '', href);
      init();
      if (atTop) window.scrollTo(0, 0); else goto(pl);
      var cur = $('.lang [aria-current]'); if (cur) cur.focus({ preventScroll: true });
    });
  }

  function init() {
    D = JSON.parse($('#data').textContent);
    $$('[data-price]').forEach(function (e) { var p = P.services[e.getAttribute('data-price')]; if (p) e.textContent = window.priceText(p, D.t, D.lang); });
    draw();
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    if (a.hasAttribute('data-lang')) {
      if (!window.fetch || !window.DOMParser) return;
      e.preventDefault();
      swap(a.href, true).catch(function () { location.href = a.href; });
    } else if (a.hasAttribute('data-pick')) {
      state.service = a.getAttribute('data-pick'); state.size = 0; draw();
    }
  });
  window.addEventListener('popstate', function () {
    var l = /\/(en|ru)\.html$/.exec(location.pathname); l = l ? l[1] : 'uk';
    if (l !== document.documentElement.lang) location.reload();
  });
  if (P) init();
})();
