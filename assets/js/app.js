/**
 * Peekora – app.js
 * Global UI: preloader, sidebar, active menu, header actions,
 * theme customizer, tooltips and Feather icons.
 * Requires: theme-init.js (in <head>), bootstrap.bundle, feather.
 */
(function () {
  'use strict';

  var T = window.Peekora.theme;
  var html = document.documentElement;
  var body = document.body;
  var settings = T.read();

  function emit() {
    document.dispatchEvent(new CustomEvent('pk:settings', { detail: settings }));
  }

  function update(key, value) {
    settings[key] = value;
    T.save(settings);
    T.apply(settings);
    syncCustomizer();
    emit();
  }

  // ---------- Preloader ----------
  window.addEventListener('load', function () {
    var pre = document.querySelector('.pk-preloader');
    if (pre) {
      pre.classList.add('is-hidden');
      setTimeout(function () { pre.remove(); }, 400);
    }
  });

  // ---------- Feather icons ----------
  if (window.feather) window.feather.replace({ 'stroke-width': 2.2 });

  // ---------- Sidebar ----------
  var isDesktop = function () { return window.matchMedia('(min-width: 1200px)').matches; };

  document.querySelectorAll('[data-pk-toggle="sidebar"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (isDesktop()) {
        update('sidebarSize', settings.sidebarSize === 'compact' ? 'full' : 'compact');
      } else {
        body.classList.toggle('pk-sidebar-open');
      }
    });
  });

  var backdrop = document.querySelector('.pk-backdrop');
  if (backdrop) backdrop.addEventListener('click', function () { body.classList.remove('pk-sidebar-open'); });

  // Active menu link from current file name
  var current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.pk-nav a[href]').forEach(function (a) {
    var href = (a.getAttribute('href') || '').toLowerCase();
    if (href === current) {
      a.classList.add('active');
      var sub = a.closest('.collapse');
      if (sub) {
        sub.classList.add('show');
        var trigger = document.querySelector('[href="#' + sub.id + '"]');
        if (trigger) {
          trigger.setAttribute('aria-expanded', 'true');
          trigger.classList.add('active');
        }
      }
    }
  });

  // ---------- Header actions ----------
  document.querySelectorAll('[data-pk-toggle="theme"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      update('theme', settings.theme === 'dark' ? 'light' : 'dark');
    });
  });

  document.querySelectorAll('[data-pk-toggle="fullscreen"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    });
  });

  // Ctrl/Cmd + K focuses search
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      var s = document.querySelector('.pk-header .pk-search input');
      if (s) { e.preventDefault(); s.focus(); }
    }
  });

  // ---------- Theme customizer ----------
  var cz = document.getElementById('pkCustomizer');

  function syncCustomizer() {
    if (!cz) return;
    cz.querySelectorAll('input[type="radio"][data-setting]').forEach(function (input) {
      input.checked = settings[input.getAttribute('data-setting')] === input.value;
    });
  }

  if (cz) {
    // Load every font pair for the preview tiles only when the panel opens
    cz.addEventListener('show.bs.offcanvas', function () {
      Object.keys(T.FONTS).forEach(T.loadFont);
    });

    cz.addEventListener('change', function (e) {
      var input = e.target;
      if (input.matches('input[data-setting]')) update(input.getAttribute('data-setting'), input.value);
    });

    var reset = cz.querySelector('[data-pk-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        settings = Object.assign({}, T.DEFAULTS);
        T.save(settings);
        T.apply(settings);
        syncCustomizer();
        emit();
      });
    }

    syncCustomizer();
  }

  // ---------- Bootstrap tooltips & popovers ----------
  if (window.bootstrap) {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) { new bootstrap.Tooltip(el); });
    document.querySelectorAll('[data-bs-toggle="popover"]').forEach(function (el) { new bootstrap.Popover(el); });
  }

  // Segmented controls (visual toggle)
  document.querySelectorAll('.pk-segmented').forEach(function (group) {
    group.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      group.querySelectorAll('button').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
    });
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Public helpers for page scripts
  window.Peekora.css = function (name) {
    return getComputedStyle(html).getPropertyValue(name).trim();
  };
  window.Peekora.settings = function () { return settings; };
})();
