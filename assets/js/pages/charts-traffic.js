/**
 * Peekora – charts for Visitors, Live Visitors, AI Agents and Bot Traffic.
 * Each chart renders only if its container exists on the page and
 * re-themes when the Theme Customizer changes.
 */
(function () {
  'use strict';

  if (!window.ApexCharts) return;

  var css = window.Peekora.css;
  var charts = [];

  function t() {
    return {
      ink: css('--pk-ink'), soft: css('--pk-ink-soft'), line: css('--pk-line'), lineSoft: css('--pk-line-soft'),
      human: css('--pk-human'), agent: css('--pk-agent'), bot: css('--pk-bot'), primary: css('--pk-primary'),
      yellow: css('--pk-yellow'), font: css('--pk-font-body'), bw: parseFloat(css('--pk-bw')) || 2,
      dark: document.documentElement.getAttribute('data-bs-theme') === 'dark'
    };
  }

  function base(o, type, height) {
    return {
      chart: { type: type, height: height, toolbar: { show: false }, fontFamily: o.font, foreColor: o.soft, animations: { speed: 400 } },
      grid: { borderColor: o.lineSoft, strokeDashArray: 5, padding: { left: 4, right: 8 } },
      dataLabels: { enabled: false },
      legend: { show: false },
      tooltip: { theme: o.dark ? 'dark' : 'light' },
      xaxis: { axisBorder: { show: false }, axisTicks: { show: false } }
    };
  }

  function make(selector, build) {
    var el = document.querySelector(selector);
    if (!el) return null;
    var chart = new ApexCharts(el, build());
    chart.render();
    charts.push({ chart: chart, build: build });
    return chart;
  }

  function lastDays(n) {
    var out = [];
    for (var i = n - 1; i >= 0; i--) {
      var d = new Date();
      d.setDate(d.getDate() - i);
      out.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }
    return out;
  }

  // ---------- Visitors: new vs returning (area) ----------
  make('#chart-visitors', function () {
    var o = t();
    return Object.assign(base(o, 'area', 300), {
      series: [
        { name: 'Returning', data: [82, 91, 88, 104, 97, 112, 109, 121, 118, 126, 131, 128, 140, 137] },
        { name: 'New', data: [31, 28, 36, 34, 42, 38, 45, 41, 47, 44, 52, 49, 55, 58] }
      ],
      colors: [o.human, o.primary],
      stroke: { curve: 'smooth', width: 3 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 0, opacityFrom: .35, opacityTo: 0, stops: [0, 95] } },
      markers: { size: 0, strokeColors: o.line, strokeWidth: 2, hover: { size: 6 } },
      xaxis: { categories: lastDays(14), axisBorder: { show: false }, axisTicks: { show: false }, labels: { rotate: 0, hideOverlappingLabels: true } },
      tooltip: { shared: true, intersect: false, theme: o.dark ? 'dark' : 'light' }
    });
  });

  // ---------- Live: visitors per minute (columns) ----------
  var liveData = [5, 7, 6, 8, 9, 7, 10, 12, 9, 8, 11, 13, 12, 10, 9, 11, 14, 12, 13, 15, 12, 11, 13, 14, 12, 10, 11, 13, 12, 12];
  var liveChart = make('#chart-live', function () {
    var o = t();
    return Object.assign(base(o, 'bar', 220), {
      series: [{ name: 'Visitors', data: liveData.slice() }],
      colors: [o.human],
      stroke: { show: true, width: Math.max(1, o.bw - .5), colors: [o.line] },
      plotOptions: { bar: { columnWidth: '62%', borderRadius: 4, borderRadiusApplication: 'end' } },
      xaxis: { categories: liveData.map(function (_, i) { return (30 - i) + 'm'; }), labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { tickAmount: 3 }
    });
  });
  window.PeekoraLiveChart = {
    push: function (v) {
      if (!liveChart) return;
      liveData.shift();
      liveData.push(v);
      liveChart.updateSeries([{ name: 'Visitors', data: liveData.slice() }]);
    }
  };

  // ---------- Agents: sessions trend per agent (lines) ----------
  make('#chart-agents', function () {
    var o = t();
    return Object.assign(base(o, 'line', 300), {
      series: [
        { name: 'Chat Assistant', data: [6, 8, 9, 11, 10, 13, 12, 14, 15, 13, 16, 18, 17, 20] },
        { name: 'Browser Assistant', data: [7, 7, 8, 9, 9, 10, 11, 10, 12, 13, 12, 14, 15, 16] },
        { name: 'Research Agent', data: [2, 3, 3, 4, 3, 5, 4, 5, 6, 5, 6, 7, 6, 8] },
        { name: 'Shopping Agent', data: [1, 1, 2, 2, 3, 2, 3, 3, 4, 3, 4, 5, 5, 6] }
      ],
      colors: [o.agent, o.human, o.primary, o.yellow],
      stroke: { curve: 'smooth', width: 3 },
      markers: { size: 0, strokeColors: o.line, strokeWidth: 2, hover: { size: 6 } },
      legend: { show: true, position: 'top', horizontalAlign: 'left', fontWeight: 600, labels: { colors: o.ink }, markers: { size: 6, strokeWidth: 0 } },
      xaxis: { categories: lastDays(14), axisBorder: { show: false }, axisTicks: { show: false }, labels: { rotate: 0, hideOverlappingLabels: true } },
      tooltip: { shared: true, intersect: false, theme: o.dark ? 'dark' : 'light' }
    });
  });

  // ---------- Bots: requests by category (horizontal bars) ----------
  make('#chart-bots', function () {
    var o = t();
    return Object.assign(base(o, 'bar', 300), {
      series: [
        { name: 'Allowed', data: [412, 188, 64, 22, 9] },
        { name: 'Challenged', data: [12, 96, 71, 38, 14] },
        { name: 'Blocked', data: [0, 18, 132, 206, 88] }
      ],
      chart: { type: 'bar', height: 300, stacked: true, toolbar: { show: false }, fontFamily: o.font, foreColor: o.soft },
      colors: [o.human, o.yellow, o.bot],
      stroke: { show: true, width: Math.max(1, o.bw - .5), colors: [o.line] },
      plotOptions: { bar: { horizontal: true, barHeight: '56%', borderRadius: 4, borderRadiusApplication: 'end', borderRadiusWhenStacked: 'last' } },
      xaxis: { categories: ['Search engines', 'Link previews', 'SEO crawlers', 'Scrapers', 'Unknown scripts'], axisBorder: { show: false }, axisTicks: { show: false } },
      legend: { show: true, position: 'top', horizontalAlign: 'left', fontWeight: 600, labels: { colors: o.ink }, markers: { size: 6, strokeWidth: 0 } },
      tooltip: { shared: true, intersect: false, theme: o.dark ? 'dark' : 'light' }
    });
  });

  document.addEventListener('pk:settings', function () {
    requestAnimationFrame(function () {
      charts.forEach(function (c) { c.chart.updateOptions(c.build(), false, false); });
    });
  });
})();
