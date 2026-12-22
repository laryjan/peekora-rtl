/**
 * Peekora – Analytics Overview dashboard charts (ApexCharts)
 * Charts re-theme automatically when the customizer changes
 * (dark mode, font, border thickness).
 */
(function () {
  'use strict';

  if (!window.ApexCharts) return;

  var css = window.Peekora.css;
  var charts = [];

  function theme() {
    return {
      ink: css('--pk-ink'),
      soft: css('--pk-ink-soft'),
      line: css('--pk-line'),
      lineSoft: css('--pk-line-soft'),
      surface: css('--pk-surface'),
      human: css('--pk-human'),
      agent: css('--pk-agent'),
      bot: css('--pk-bot'),
      font: css('--pk-font-body'),
      bw: parseFloat(css('--pk-bw')) || 2,
      dark: document.documentElement.getAttribute('data-bs-theme') === 'dark'
    };
  }

  // Demo data
  var days = {
    7: ['Dec 3', 'Dec 4', 'Dec 5', 'Dec 6', 'Dec 7', 'Dec 8', 'Dec 9'],
    14: [], 30: []
  };
  function makeLabels(n) {
    var out = [];
    var d = new Date();
    for (var i = n - 1; i >= 0; i--) {
      var x = new Date(d);
      x.setDate(d.getDate() - i);
      out.push(x.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }
    return out;
  }
  days[14] = makeLabels(14);
  days[30] = makeLabels(30);

  function series(n, base, spread, seed) {
    var out = [];
    for (var i = 0; i < n; i++) {
      var v = Math.sin((i + seed) * 1.3) * spread + Math.cos((i + seed) * .7) * spread * .5;
      out.push(Math.max(1, Math.round(base + v + i * (base / 60))));
    }
    return out;
  }
  var data = {
    7:  { human: [118, 134, 127, 146, 112, 129, 136], agent: [31, 36, 39, 44, 37, 47, 53], bot: [15, 12, 16, 13, 11, 14, 14] },
    14: { human: series(14, 122, 14, 1), agent: series(14, 33, 8, 3), bot: series(14, 13, 3, 5) },
    30: { human: series(30, 118, 16, 2), agent: series(30, 29, 9, 4), bot: series(30, 13, 4, 6) }
  };

  // ---------- Traffic overview (stacked columns) ----------
  function trafficOptions(range) {
    var t = theme();
    var d = data[range];
    return {
      chart: { type: 'bar', height: 320, stacked: true, toolbar: { show: false }, fontFamily: t.font, foreColor: t.soft, animations: { speed: 400 } },
      series: [
        { name: 'Human', data: d.human },
        { name: 'Agent', data: d.agent },
        { name: 'Bot', data: d.bot }
      ],
      colors: [t.human, t.agent, t.bot],
      plotOptions: { bar: { columnWidth: range > 14 ? '62%' : '48%', borderRadius: 5, borderRadiusApplication: 'end', borderRadiusWhenStacked: 'last' } },
      stroke: { show: true, width: Math.max(1, t.bw - .5), colors: [t.line] },
      dataLabels: { enabled: false },
      legend: { show: false },
      grid: { borderColor: t.lineSoft, strokeDashArray: 5, padding: { left: 4, right: 8 } },
      xaxis: { categories: days[range], axisBorder: { show: false }, axisTicks: { show: false }, labels: { rotate: 0, hideOverlappingLabels: true } },
      yaxis: { labels: { formatter: function (v) { return Math.round(v); } } },
      tooltip: { shared: true, intersect: false, theme: t.dark ? 'dark' : 'light' },
      states: { hover: { filter: { type: 'darken', value: .9 } } }
    };
  }

  var trafficEl = document.querySelector('#chart-traffic');
  var currentRange = 7;
  if (trafficEl) {
    var traffic = new ApexCharts(trafficEl, trafficOptions(currentRange));
    traffic.render();
    charts.push({ chart: traffic, build: function () { return trafficOptions(currentRange); } });

    document.querySelectorAll('[data-range]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentRange = parseInt(btn.getAttribute('data-range'), 10);
        traffic.updateOptions(trafficOptions(currentRange));
      });
    });
  }

  // ---------- Traffic split (donut) ----------
  function splitOptions() {
    var t = theme();
    return {
      chart: { type: 'donut', height: 240, fontFamily: t.font },
      series: [902, 287, 95],
      labels: ['Human', 'AI Agent', 'Bot'],
      colors: [t.human, t.agent, t.bot],
      stroke: { width: t.bw + 1, colors: [t.line] },
      dataLabels: { enabled: false },
      legend: { show: false },
      plotOptions: { pie: { expandOnClick: false, donut: { size: '68%' } } },
      tooltip: { theme: t.dark ? 'dark' : 'light' }
    };
  }
  var splitEl = document.querySelector('#chart-split');
  if (splitEl) {
    var split = new ApexCharts(splitEl, splitOptions());
    split.render();
    charts.push({ chart: split, build: splitOptions });
  }

  // ---------- Sparklines ----------
  var sparks = [
    { id: '#spark-visits', color: 'ink', data: [142, 151, 148, 166, 158, 171, 180, 174, 197] },
    { id: '#spark-checkouts', color: 'agent', data: [2, 3, 3, 5, 4, 6, 7, 7, 9] },
    { id: '#spark-takeovers', color: 'human', data: [5, 6, 8, 7, 9, 8, 10, 9, 11] },
    { id: '#spark-accuracy', color: 'bot', data: [91.2, 91.8, 92.1, 92.0, 92.6, 93.0, 92.8, 93.3, 93.6] }
  ];
  sparks.forEach(function (s) {
    var el = document.querySelector(s.id);
    if (!el) return;
    var build = function () {
      var t = theme();
      var c = t[s.color];
      return {
        chart: { type: 'area', height: 52, sparkline: { enabled: true }, animations: { enabled: false } },
        series: [{ name: 'Sessions', data: s.data }],
        colors: [c],
        stroke: { curve: 'smooth', width: 2.5 },
        fill: { type: 'gradient', gradient: { shadeIntensity: 0, opacityFrom: .35, opacityTo: 0, stops: [0, 100] } },
        tooltip: { enabled: false }
      };
    };
    var ch = new ApexCharts(el, build());
    ch.render();
    charts.push({ chart: ch, build: build });
  });

  // ---------- Agent activity heatmap ----------
  var hours = ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'];
  var weekdays = ['Sun', 'Sat', 'Fri', 'Thu', 'Wed', 'Tue', 'Mon'];
  var heat = weekdays.map(function (day, di) {
    return {
      name: day,
      data: hours.map(function (h, hi) {
        var peak = Math.exp(-Math.pow(hi - 7, 2) / 6) * 9 + Math.exp(-Math.pow(hi - 10, 2) / 3) * 6;
        var weekend = di < 2 ? .6 : 1;
        return { x: h + ':00', y: Math.max(0, Math.round((peak + ((hi * 7 + di * 3) % 4)) * weekend)) };
      })
    };
  });

  function heatOptions() {
    var t = theme();
    return {
      chart: { type: 'heatmap', height: 300, toolbar: { show: false }, fontFamily: t.font, foreColor: t.soft },
      series: heat,
      dataLabels: { enabled: false },
      stroke: { width: 3, colors: [t.surface] },
      plotOptions: {
        heatmap: {
          radius: 6,
          enableShades: false,
          colorScale: {
            ranges: [
              { from: 0, to: 2, color: t.dark ? '#2a2540' : '#EEEAFB', name: 'Low' },
              { from: 3, to: 6, color: t.dark ? '#3e3470' : '#CFC5FF', name: 'Medium' },
              { from: 7, to: 10, color: t.dark ? '#5b4bb0' : '#A898FF', name: 'High' },
              { from: 11, to: 99, color: t.agent, name: 'Peak' }
            ]
          }
        }
      },
      legend: { position: 'top', horizontalAlign: 'right', markers: { size: 6, strokeWidth: 0 } },
      xaxis: { axisBorder: { show: false }, axisTicks: { show: false } },
      grid: { padding: { right: 0 } },
      tooltip: { theme: t.dark ? 'dark' : 'light', y: { formatter: function (v) { return v + ' agent sessions'; } } }
    };
  }
  var heatEl = document.querySelector('#chart-heatmap');
  if (heatEl) {
    var hm = new ApexCharts(heatEl, heatOptions());
    hm.render();
    charts.push({ chart: hm, build: heatOptions });
  }

  // ---------- Re-theme on customizer change ----------
  document.addEventListener('pk:settings', function () {
    // wait one frame so new CSS variables are applied
    requestAnimationFrame(function () {
      charts.forEach(function (c) { c.chart.updateOptions(c.build(), false, false); });
    });
  });
})();
