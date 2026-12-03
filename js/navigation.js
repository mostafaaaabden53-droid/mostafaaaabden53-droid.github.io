/* ==========================================================================
   navigation.js: sticky header state, mobile menu, active-section
   highlighting and smooth in-page scrolling.
   ========================================================================== */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var menu = document.getElementById('nav-links');
  var toggle = document.querySelector('.menu-toggle');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var mobileQuery = window.matchMedia('(max-width: 860px)');

  /* ---- Header background once the page is scrolled ---- */
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile menu ---- */
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-locked', open);
  }

  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    setMenu(open);
    if (open) {
      var first = menu.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
  });

  // Close on Escape and return focus to the toggle
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close when a link inside the menu is chosen
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });

  // Close if the viewport grows past the mobile breakpoint
  var onBreakpoint = function (e) { if (!e.matches) setMenu(false); };
  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', onBreakpoint);
  else if (mobileQuery.addListener) mobileQuery.addListener(onBreakpoint);

  // Keep keyboard focus inside the open mobile menu (header area)
  document.addEventListener('focusin', function (e) {
    if (menu.classList.contains('is-open') && !header.contains(e.target)) {
      setMenu(false);
    }
  });

  /* ---- Active link based on the section in view ---- */
  var sections = links
    .map(function (l) { return document.querySelector(l.getAttribute('href')); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (l) {
      var on = l.getAttribute('href') === '#' + id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'location');
      else l.removeAttribute('aria-current');
    });
  }

  function updateActive() {
    // The active section is the last one whose top has passed 40% of the viewport.
    var line = window.innerHeight * 0.4;
    var current = sections[0] && sections[0].id;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) current = sections[i].id;
    }
    // At the very bottom, highlight the last section.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { updateActive(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener('resize', updateActive);
  updateActive();

  /* ---- In-page links: move focus to the target for keyboard/screen-reader users ---- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (history.pushState) history.pushState(null, '', id);

    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });

    document.dispatchEvent(new CustomEvent('portfolio:navigate', { detail: { id: id.slice(1) } }));
  });
})();
