/* Aptus Logic site behaviour */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Nav: scrolled state ---------- */
  var nav = document.querySelector('.site-nav');
  function onScroll() { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Nav: mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) setMenu(false);
    });
    window.matchMedia('(min-width: 761px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  /* ---------- Nav: highlight current section ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { reveal.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');
  var submit = form.querySelector('button[type="submit"]');
  var endpoint = (form.getAttribute('data-endpoint') || '').trim();
  var fallbackEmail = form.getAttribute('data-email') || '';

  function setError(field, msg) {
    var wrap = field.closest('.field');
    var err = wrap && wrap.querySelector('.field-error');
    if (wrap) wrap.classList.toggle('has-error', !!msg);
    if (err) err.textContent = msg || '';
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate() {
    var ok = true, first = null;
    form.querySelectorAll('[required]').forEach(function (field) {
      var msg = '';
      var v = field.value.trim();
      if (!v) msg = 'This field is required.';
      else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'Please enter a valid email address.';
      setError(field, msg);
      if (msg) { ok = false; if (!first) first = field; }
    });
    if (first) first.focus();
    return ok;
  }

  form.querySelectorAll('input, textarea').forEach(function (field) {
    field.addEventListener('input', function () {
      if (field.closest('.field.has-error')) setError(field, '');
    });
  });

  function showStatus(kind, html) {
    status.className = 'form-status is-' + kind;
    status.innerHTML = html;
  }

  function mailtoFallback(data) {
    var body = 'Name: ' + data.get('name') + '\n' +
      'Email: ' + data.get('email') + '\n' +
      'Company: ' + (data.get('company') || '-') + '\n' +
      'Enquiry type: ' + (data.get('type') || '-') + '\n\n' +
      data.get('message');
    var href = 'mailto:' + fallbackEmail +
      '?subject=' + encodeURIComponent('Website enquiry from ' + data.get('name')) +
      '&body=' + encodeURIComponent(body);
    window.location.href = href;
    showStatus('success', 'Your email app should now open with your message ready to send. ' +
      'If it doesn’t, email us directly at <a href="mailto:' + fallbackEmail + '">' + fallbackEmail + '</a>.');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form-status';
    if (!validate()) return;

    var data = new FormData(form);
    if (data.get('_gotcha')) return; // honeypot filled in, so drop it silently

    if (!endpoint) { mailtoFallback(data); return; }

    submit.disabled = true;
    var label = submit.textContent;
    submit.textContent = 'Sending…';

    fetch(endpoint, {
      method: 'POST',
      body: new URLSearchParams(data).toString(),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        showStatus('success', 'Thanks, we’ve received your message and will be in touch soon.');
        submit.hidden = true;
      })
      .catch(function () {
        showStatus('error', 'Sorry, your message didn’t send. Please try again or email us at ' +
          '<a href="mailto:' + fallbackEmail + '">' + fallbackEmail + '</a>.');
      })
      .then(function () {
        submit.disabled = false;
        submit.textContent = label;
      });
  });
})();
