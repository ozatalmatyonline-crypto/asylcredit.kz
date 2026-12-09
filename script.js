(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.add('js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language switch (RU / KZ) ---------- */
  var i18nNodes = doc.querySelectorAll('[data-kz]');
  var phNodes = doc.querySelectorAll('[data-kz-ph]');
  var titles = {
    ru: 'ASYL Credit — демонстрационный проект',
    kz: 'ASYL Credit — демонстрациялық жоба'
  };

  i18nNodes.forEach(function (el) { el.dataset.ru = el.innerHTML; });
  phNodes.forEach(function (el) { el.dataset.ruPh = el.getAttribute('placeholder'); });

  function setLang(lang) {
    i18nNodes.forEach(function (el) {
      el.innerHTML = lang === 'kz' ? el.dataset.kz : el.dataset.ru;
    });
    phNodes.forEach(function (el) {
      el.setAttribute('placeholder', lang === 'kz' ? el.dataset.kzPh : el.dataset.ruPh);
    });
    doc.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
    doc.title = titles[lang];
    doc.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.lang === lang);
    });
    try { localStorage.setItem('asyl-lang', lang); } catch (e) {}
  }

  doc.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  var saved = null;
  try { saved = localStorage.getItem('asyl-lang'); } catch (e) {}
  if (saved === 'kz') setLang('kz');

  /* ---------- mobile menu ---------- */
  var burger = doc.getElementById('burger');
  var nav = doc.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var items = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 90 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- scroll: progress, scrollspy, process line ---------- */
  var bar = doc.getElementById('progress');
  var links = doc.querySelectorAll('.rl');
  var sections = [];
  links.forEach(function (a) {
    var s = doc.querySelector(a.getAttribute('href'));
    if (s) sections.push({ a: a, s: s });
  });
  var vsteps = doc.getElementById('vsteps');
  var vitems = doc.querySelectorAll('.vstep');
  var ticking = false;

  function onScroll() {
    var h = doc.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';

    var mid = window.innerHeight * 0.4, current = null;
    sections.forEach(function (o) {
      var r = o.s.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) current = o.a;
    });
    links.forEach(function (a) { a.classList.toggle('active', a === current); });

    if (vsteps) {
      var r2 = vsteps.getBoundingClientRect();
      var vh = window.innerHeight;
      var fill = Math.max(0, Math.min(1, (vh * 0.62 - r2.top) / r2.height));
      vsteps.style.setProperty('--tp', fill.toFixed(3));
      vitems.forEach(function (it) {
        var ir = it.getBoundingClientRect();
        it.classList.toggle('lit', ir.top < vh * 0.62);
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- hero ring parallax ---------- */
  var ring = doc.getElementById('ring');
  var hero = doc.getElementById('top');
  if (ring && hero && !reduce) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var dx = ((e.clientX - r.left) / r.width - 0.5) * 30;
      var dy = ((e.clientY - r.top) / r.height - 0.5) * 24;
      ring.style.transform = 'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + dy + 'px))';
    });
  }

  /* ---------- expanding value panels ---------- */
  var panels = doc.querySelectorAll('.panel');
  function activate(p) {
    panels.forEach(function (x) { x.classList.toggle('active', x === p); });
  }
  panels.forEach(function (p) {
    p.addEventListener('mouseenter', function () {
      if (window.innerWidth > 900) activate(p);
    });
    p.addEventListener('click', function () { activate(p); });
    p.addEventListener('focus', function () { activate(p); });
  });

  /* ---------- card spotlight ---------- */
  doc.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- demo form: nothing is sent or stored ---------- */
  var form = doc.getElementById('demo-form');
  var note = doc.getElementById('form-note');
  if (form && note) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var kz = doc.documentElement.lang === 'kk';
      note.classList.add('ok');
      note.textContent = kz
        ? 'Рақмет! Бұл демо — хабарлама ешқайда жіберілген жоқ.'
        : 'Спасибо! Это демо — сообщение никуда не отправлено.';
      form.reset();
    });
  }
})();
