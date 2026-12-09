(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.add('js');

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
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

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
