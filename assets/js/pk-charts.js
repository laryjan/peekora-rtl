/**
 * Peekora – small ApexCharts helper.
 * Peekora.chart('#el', function (t) { return options; })
 * The builder receives theme colours (t) and is called again whenever the
 * Theme Customizer changes, so every chart follows light/dark mode and fonts.
 */
(function () {
  'use strict';

  var list = [];
  var css = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };

  function theme() {
    return {
      ink: css('--pk-ink'), soft: css('--pk-ink-soft'), line: css('--pk-line'), lineSoft: css('--pk-line-soft'),
      surface: css('--pk-surface'), bg2: css('--pk-bg-2'),
      human: css('--pk-human'), agent: css('--pk-agent'), bot: css('--pk-bot'),
      primary: css('--pk-primary'), yellow: css('--pk-yellow'), green: '#2FAE6A', red: '#E5484D',
      sky: css('--pk-sky'), lilac: css('--pk-lilac'), mint: css('--pk-mint'), peach: css('--pk-peach'),
      font: css('--pk-font-body'), bw: parseFloat(css('--pk-bw')) || 2,
      dark: document.documentElement.getAttribute('data-bs-theme') === 'dark'
    };
  }

  function defaults(t) {
    return {
      chart: { toolbar: { show: false }, fontFamily: t.font, foreColor: t.soft, animations: { speed: 400 }, parentHeightOffset: 0 },
      grid: { borderColor: t.lineSoft, strokeDashArray: 5, padding: { left: 4, right: 8 } },
      dataLabels: { enabled: false },
      legend: { show: false, fontWeight: 600, labels: { colors: t.ink }, markers: { size: 6, strokeWidth: 0 } },
      tooltip: { theme: t.dark ? 'dark' : 'light' },
      xaxis: { axisBorder: { show: false }, axisTicks: { show: false }, labels: { hideOverlappingLabels: true } }
    };
  }

  function merge(a, b) {
    var out = Array.isArray(a) ? a.slice() : Object.assign({}, a);
    Object.keys(b || {}).forEach(function (k) {
      var v = b[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && a && typeof a[k] === 'object' && !Array.isArray(a[k])) out[k] = merge(a[k], v);
      else out[k] = v;
    });
    return out;
  }

  function chart(selector, build) {
    if (!window.ApexCharts) return null;
    var el = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (!el) return null;
    var make = function () { var t = theme(); return merge(defaults(t), build(t)); };
    var c = new ApexCharts(el, make());
    c.render();
    list.push({ c: c, make: make });
    return c;
  }

  function days(n) {
    var out = [];
    for (var i = n - 1; i >= 0; i--) {
      var d = new Date();
      d.setDate(d.getDate() - i);
      out.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }
    return out;
  }

  function wave(n, base, amp, seed) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(Math.max(0, Math.round(base + Math.sin((i + seed) * 1.1) * amp + Math.cos((i + seed) * .6) * amp * .6 + i * base / 80)));
    return out;
  }

  document.addEventListener('pk:settings', function () {
    requestAnimationFrame(function () { list.forEach(function (x) { x.c.updateOptions(x.make(), false, false); }); });
  });

  window.Peekora = window.Peekora || {};
  window.Peekora.chart = chart;
  window.Peekora.theme_colors = theme;
  window.Peekora.days = days;
  window.Peekora.wave = wave;
})();
