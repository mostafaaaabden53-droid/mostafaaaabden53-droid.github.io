/* ==========================================================================
   main.js: theme toggle, screenshot lightbox, copy-to-clipboard, footer year.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------------- Theme toggle (dark default, remembered) ---------------- */
  var themeBtn = document.querySelector('[data-theme-toggle]');
  var themeMeta = document.querySelectorAll('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    var color = theme === 'dark' ? '#07090f' : '#f7f8fb';
    Array.prototype.forEach.call(themeMeta, function (m) { m.setAttribute('content', color); });
  }

  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------------- Screenshot lightbox ---------------- */
  var dialog = document.getElementById('lightbox');
  var supportsDialog = dialog && typeof dialog.showModal === 'function';

  if (dialog) {
    var dImg = dialog.querySelector('img');
    var dCap = dialog.querySelector('.lightbox-caption');
    var lastTrigger = null;

    document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var img = btn.querySelector('img');
        if (!img) return;
        if (!supportsDialog) { window.open(img.currentSrc || img.src, '_blank', 'noopener'); return; }
        lastTrigger = btn;
        dImg.src = img.currentSrc || img.src;
        dImg.alt = img.alt;
        dCap.textContent = img.alt;
        dialog.showModal();
      });
    });

    var close = function () { if (dialog.open) dialog.close(); };
    dialog.querySelector('[data-lightbox-close]').addEventListener('click', close);
    // Click on the backdrop closes the dialog
    dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); });
    dialog.addEventListener('close', function () {
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    });
    dialog.addEventListener('cancel', function () { document.body.style.overflow = ''; });
    new MutationObserver(function () {
      document.body.style.overflow = dialog.open ? 'hidden' : '';
    }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }

  /* ---------------- Copy email ---------------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.querySelector('.copy-label');
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.textContent = 'Copy';
        }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text) && done(); });
      } else if (fallbackCopy(text)) {
        done();
      }
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  /* ---------------- Footer year ---------------- */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  window.__portfolioReady = true;
})();
