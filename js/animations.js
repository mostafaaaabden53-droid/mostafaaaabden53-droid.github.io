/* ==========================================================================
   animations.js: scroll reveal and KPI count-up counters.
   Lightweight, no dependencies. Respects prefers-reduced-motion.
   The final numbers are already in the HTML, so they read correctly
   without JavaScript; this script only animates towards them.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* ---------------- Scroll reveal ---------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  // Stagger siblings that share a grid (cards, timeline items)
  ['.about-grid', '.skills-grid', '.timeline'].forEach(function (sel) {
    var group = document.querySelector(sel);
    if (!group) return;
    Array.prototype.forEach.call(group.querySelectorAll('.reveal'), function (el, i) {
      el.style.setProperty('--reveal-delay', (i * 90) + 'ms');
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('.dots'), function (d) {
    Array.prototype.forEach.call(d.children, function (s, i) { s.style.setProperty('--i', i); });
  });

  if (reduceMotion || !hasIO) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------------- Count-up counters ---------------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-counter]'));
  if (!counters.length) return;

  var DURATION = 2000; // ms
  var easeOutExpo = function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); };

  function format(el, value) {
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var str = value.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return (el.getAttribute('data-prefix') || '') + str + (el.getAttribute('data-suffix') || '');
  }

  function finalText(el) { return format(el, parseFloat(el.getAttribute('data-to'))); }

  function run(el) {
    var to = parseFloat(el.getAttribute('data-to'));
    var start = null;
    el.classList.remove('is-done');
    el.textContent = format(el, 0);

    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / DURATION, 1);
      el.textContent = format(el, to * easeOutExpo(p));
      if (p < 1) requestAnimationFrame(frame);
      else { el.textContent = finalText(el); el.classList.add('is-done'); }
    }
    requestAnimationFrame(frame);
  }

  // Counters use tabular figures and are left-aligned, so changing digits never shifts the layout.
  if (reduceMotion || !hasIO) return; // keep the final values as-is

  var statsBlock = document.getElementById('stats');
  counters.forEach(function (el) { el.textContent = format(el, 0); });

  var played = false;
  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !played) {
        played = true;
        counters.forEach(run);
      }
    });
  }, { threshold: 0.35 });
  counterObserver.observe(statsBlock || counters[0]);

  // Replay only when the visitor explicitly navigates back to Home.
  document.addEventListener('portfolio:navigate', function (e) {
    if (e.detail && e.detail.id === 'home' && played) {
      setTimeout(function () { counters.forEach(run); }, 450);
    }
  });
})();
