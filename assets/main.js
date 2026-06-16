/* Spira — light interactions only. No dependencies. */
(function () {
  'use strict';

  /* Sticky nav hairline on scroll */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  var burger = document.getElementById('burger');
  var navMobile = document.getElementById('navMobile');
  burger.addEventListener('click', function () {
    var open = navMobile.hasAttribute('hidden');
    if (open) { navMobile.removeAttribute('hidden'); }
    else { navMobile.setAttribute('hidden', ''); }
    burger.setAttribute('aria-expanded', String(open));
  });
  navMobile.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      navMobile.setAttribute('hidden', '');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  /* Pricing billing toggle */
  var tabs = document.querySelectorAll('.ptab');
  var setBilling = function (mode) {
    document.querySelectorAll('.price, .price__per').forEach(function (el) {
      var val = el.getAttribute('data-' + mode);
      if (val) { el.innerHTML = val; }
    });
  };
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      setBilling(tab.getAttribute('data-bill'));
    });
  });

  /* FAQ accordion — keep only one open */
  var faqRows = document.querySelectorAll('.faq__row');
  faqRows.forEach(function (row) {
    row.addEventListener('toggle', function () {
      if (row.open) {
        faqRows.forEach(function (other) {
          if (other !== row) { other.removeAttribute('open'); }
        });
      }
    });
  });

  /* Scroll reveal */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll(
    '.section__title, .section__lead, .icp, .spotlight, .process__step, .pcard, .quote, .case, .cta__inner, .guarantee'
  );
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
