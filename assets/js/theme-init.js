/**
 * Peekora – theme-init.js
 * Load this in <head> right after the stylesheet (not deferred).
 * It applies saved Theme Customizer settings before the page paints,
 * so there is no flash of the wrong theme, font or direction.
 */
(function () {
  'use strict';

  var KEY = 'peekora-settings';

  var DEFAULTS = {
    theme: 'light',       // light | dark
    dir: 'rtl',           // ltr | rtl
    font: 'bricolage',    // see FONTS
    fontSize: '15',       // 14 | 15 | 16
    primary: 'orange',    // see COLORS
    border: '2',          // 1 | 2 | 3
    shadow: 'on',         // on | off
    radius: 'round',      // sharp | soft | round
    sidebar: 'light',     // light | dark
    sidebarSize: 'full',  // full | compact
    layout: 'fluid'       // fluid | boxed
  };

  // Font pairs: heading + body (Google Fonts)
  var FONTS = {
    bricolage: { label: 'Bricolage', heading: 'Bricolage Grotesque', body: 'DM Sans', q: 'Bricolage+Grotesque:wght@600;700;800&family=DM+Sans:wght@400;500;600;700' },
    outfit:    { label: 'Outfit',    heading: 'Outfit',              body: 'Inter',   q: 'Outfit:wght@600;700;800&family=Inter:wght@400;500;600;700' },
    poppins:   { label: 'Poppins',   heading: 'Poppins',             body: 'Poppins', q: 'Poppins:wght@400;500;600;700;800' },
    nunito:    { label: 'Nunito',    heading: 'Nunito',              body: 'Nunito',  q: 'Nunito:wght@400;500;600;700;800' },
    fredoka:   { label: 'Fredoka',   heading: 'Fredoka',             body: 'Nunito',  q: 'Fredoka:wght@500;600;700&family=Nunito:wght@400;500;600;700' },
    space:     { label: 'Space',     heading: 'Space Grotesk',       body: 'DM Sans', q: 'Space+Grotesk:wght@500;600;700&family=DM+Sans:wght@400;500;600;700' }
  };

  // Primary colors: [hex, "r, g, b"]
  var COLORS = {
    pink:   ['#FF5C8A', '255, 92, 138'],
    orange: ['#F26A3D', '242, 106, 61'],
    yellow: ['#FFC83D', '255, 200, 61'],
    green:  ['#3CC57A', '60, 197, 122'],
    blue:   ['#5B8FF0', '91, 143, 240'],
    purple: ['#A57CFF', '165, 124, 255']
  };

  function loadFont(key) {
    var f = FONTS[key] || FONTS.bricolage;
    var id = 'pk-font-' + key;
    if (!document.getElementById(id)) {
      var l = document.createElement('link');
      l.id = id;
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=' + f.q + '&display=swap';
      document.head.appendChild(l);
    }
    return f;
  }

  function apply(s) {
    var html = document.documentElement;
    html.setAttribute('data-bs-theme', s.theme);
    html.setAttribute('dir', s.dir);
    html.setAttribute('data-sidebar', s.sidebar);
    html.setAttribute('data-sidebar-size', s.sidebarSize);
    html.setAttribute('data-layout', s.layout);
    html.setAttribute('data-shadow', s.shadow);
    html.setAttribute('data-radius', s.radius);
    html.setAttribute('data-border', s.border);

    var f = loadFont(s.font);
    html.style.setProperty('--pk-font-heading', "'" + f.heading + "', system-ui, sans-serif");
    html.style.setProperty('--pk-font-body', "'" + f.body + "', system-ui, sans-serif");
    html.style.setProperty('--pk-fs', s.fontSize + 'px');

    var c = COLORS[s.primary] || COLORS.pink;
    html.style.setProperty('--pk-primary', c[0]);
    html.style.setProperty('--pk-primary-rgb', c[1]);

    var link = document.getElementById('pk-style');
    if (link) {
      var want = s.dir === 'rtl' ? link.getAttribute('data-rtl') : link.getAttribute('data-ltr');
      if (want && link.getAttribute('href') !== want) link.setAttribute('href', want);
    }
  }

  function read() {
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
    return Object.assign({}, DEFAULTS, saved);
  }

  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* storage blocked */ }
  }

  window.Peekora = window.Peekora || {};
  window.Peekora.theme = { KEY: KEY, DEFAULTS: DEFAULTS, FONTS: FONTS, COLORS: COLORS, apply: apply, read: read, save: save, loadFont: loadFont };

  apply(read());
})();
