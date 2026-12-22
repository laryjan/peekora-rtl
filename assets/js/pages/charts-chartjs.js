/**
 * Peekora – Chart.js showcase page (re-themes on customizer change).
 */
(function () {
  'use strict';
  if (!window.Chart) return;

  var css = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };
  var charts = [];
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var wave = function (n, b, a, s) { var o = []; for (var i = 0; i < n; i++) o.push(Math.round(b + Math.sin((i + s) * 1.1) * a + i * b / 60)); return o; };

  function t() {
    return { ink: css('--pk-ink'), soft: css('--pk-ink-soft'), line: css('--pk-line'), lineSoft: css('--pk-line-soft'), human: css('--pk-human'), agent: css('--pk-agent'), bot: css('--pk-bot'), primary: css('--pk-primary'), yellow: css('--pk-yellow'), surface: css('--pk-surface'), font: css('--pk-font-body'), bw: parseFloat(css('--pk-bw')) || 2 };
  }
  function alpha(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function applyDefaults(c) {
    Chart.defaults.font.family = c.font;
    Chart.defaults.font.weight = 600;
    Chart.defaults.color = c.soft;
    Chart.defaults.borderColor = c.lineSoft;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.color = c.ink;
    Chart.defaults.plugins.tooltip.backgroundColor = c.ink;
    Chart.defaults.plugins.tooltip.titleColor = c.surface;
    Chart.defaults.plugins.tooltip.bodyColor = c.surface;
    Chart.defaults.plugins.tooltip.cornerRadius = 10;
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.maintainAspectRatio = false;
  }

  var defs = {
    line: function (c) { return { type: 'line', data: { labels: months, datasets: [{ label: 'Humans', data: wave(12, 60, 10, 1), borderColor: c.human, backgroundColor: c.human, tension: .4, borderWidth: 3, pointRadius: 3 }, { label: 'Agents', data: wave(12, 20, 6, 3), borderColor: c.agent, backgroundColor: c.agent, tension: .4, borderWidth: 3, pointRadius: 3 }] } }; },
    bar: function (c) { return { type: 'bar', data: { labels: months.slice(0, 6), datasets: [{ label: 'Humans', data: wave(6, 50, 10, 1), backgroundColor: c.human, borderColor: c.line, borderWidth: c.bw - .5, borderRadius: 6 }, { label: 'Agents', data: wave(6, 20, 6, 4), backgroundColor: c.agent, borderColor: c.line, borderWidth: c.bw - .5, borderRadius: 6 }] } }; },
    stacked: function (c) { return { type: 'bar', data: { labels: months.slice(0, 6), datasets: [{ label: 'Humans', data: wave(6, 50, 10, 2), backgroundColor: c.human }, { label: 'Agents', data: wave(6, 20, 6, 5), backgroundColor: c.agent }, { label: 'Bots', data: wave(6, 10, 3, 7), backgroundColor: c.bot }].map(function (d) { d.borderColor = c.line; d.borderWidth = c.bw - .5; return d; }) }, options: { scales: { x: { stacked: true }, y: { stacked: true } } } }; },
    hbar: function (c) { return { type: 'bar', data: { labels: ['Chat', 'Browser', 'Unnamed', 'Research', 'Shopping'], datasets: [{ label: 'Sessions', data: [84, 71, 52, 33, 21], backgroundColor: [c.agent, c.human, c.bot, c.primary, c.yellow], borderColor: c.line, borderWidth: c.bw - .5, borderRadius: 6 }] }, options: { indexAxis: 'y', plugins: { legend: { display: false } } } }; },
    doughnut: function (c) { return { type: 'doughnut', data: { labels: ['Humans', 'Agents', 'Bots'], datasets: [{ data: [70, 22, 8], backgroundColor: [c.human, c.agent, c.bot], borderColor: c.line, borderWidth: c.bw }] }, options: { cutout: '62%', plugins: { legend: { position: 'bottom' } } } }; },
    pie: function (c) { return { type: 'pie', data: { labels: ['Direct', 'Search', 'AI', 'Social'], datasets: [{ data: [44, 28, 18, 10], backgroundColor: [c.bot, c.human, c.agent, c.primary], borderColor: c.line, borderWidth: c.bw }] }, options: { plugins: { legend: { position: 'bottom' } } } }; },
    radar: function (c) { return { type: 'radar', data: { labels: ['Scroll', 'Speed', 'Precision', 'Forms', 'Reading', 'Checkout'], datasets: [{ label: 'Humans', data: [80, 50, 30, 40, 100, 20], borderColor: c.human, backgroundColor: alpha(c.human, .2), borderWidth: 2 }, { label: 'Agents', data: [20, 90, 80, 70, 30, 80], borderColor: c.agent, backgroundColor: alpha(c.agent, .2), borderWidth: 2 }] }, options: { scales: { r: { angleLines: { color: c.lineSoft }, grid: { color: c.lineSoft }, pointLabels: { color: c.ink }, ticks: { display: false } } } } }; },
    polar: function (c) { return { type: 'polarArea', data: { labels: ['Desktop', 'Mobile', 'Tablet', 'Other'], datasets: [{ data: [42, 31, 12, 6], backgroundColor: [alpha(c.human, .8), alpha(c.primary, .8), alpha(c.agent, .8), alpha(c.bot, .8)], borderColor: c.line, borderWidth: c.bw - .5 }] }, options: { scales: { r: { grid: { color: c.lineSoft }, ticks: { display: false } } }, plugins: { legend: { position: 'bottom' } } } }; },
    bubble: function (c) { var b = function (s) { var o = []; for (var i = 0; i < 8; i++) o.push({ x: 10 + i * 10, y: Math.round(30 + Math.sin(i + s) * 20), r: Math.round(6 + Math.abs(Math.cos(i * s)) * 14) }); return o; }; return { type: 'bubble', data: { datasets: [{ label: 'Humans', data: b(1), backgroundColor: alpha(c.human, .7), borderColor: c.line, borderWidth: 1.5 }, { label: 'Agents', data: b(3), backgroundColor: alpha(c.agent, .7), borderColor: c.line, borderWidth: 1.5 }] } }; },
    scatter: function (c) { var p = function (x, y) { var o = []; for (var i = 0; i < 30; i++) o.push({ x: +(x + Math.sin(i * 1.7) * 3).toFixed(1), y: +(y + Math.cos(i * 1.3) * 2).toFixed(1) }); return o; }; return { type: 'scatter', data: { datasets: [{ label: 'Humans', data: p(6, 3), backgroundColor: c.human, borderColor: c.line, pointRadius: 6 }, { label: 'Agents', data: p(2, 7), backgroundColor: c.agent, borderColor: c.line, pointRadius: 6 }] } }; }
  };

  function build() {
    var c = t();
    applyDefaults(c);
    charts.forEach(function (ch) { ch.destroy(); });
    charts = [];
    Object.keys(defs).forEach(function (k) {
      var el = document.getElementById('cj-' + k);
      if (el) charts.push(new Chart(el, defs[k](c)));
    });
  }
  build();
  document.addEventListener('pk:settings', function () { requestAnimationFrame(build); });
})();
