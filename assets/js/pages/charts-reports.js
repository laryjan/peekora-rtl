/**
 * Peekora – charts for AI Traffic, Conversions, Reports and Websites pages.
 * Every chart is optional: it renders only when its container exists.
 */
(function () {
  'use strict';

  var P = window.Peekora;
  if (!P || !P.chart) return;
  var days = P.days, wave = P.wave;
  var bar = function (t) { return { show: true, width: Math.max(1, t.bw - .5), colors: [t.line] }; };

  // ---------- AI Traffic ----------
  P.chart('#chart-ai-share', function (t) {
    return {
      chart: { type: 'area', height: 300 },
      series: [
        { name: 'Agent share %', data: wave(30, 18, 3, 1).map(function (v, i) { return Math.min(40, v + i * .15); }) },
        { name: 'Last period', data: wave(30, 14, 2, 4) }
      ],
      colors: [t.agent, t.bot],
      stroke: { curve: 'smooth', width: [3, 2], dashArray: [0, 5] },
      fill: { type: ['gradient', 'solid'], opacity: [1, 0], gradient: { shadeIntensity: 0, opacityFrom: .35, opacityTo: 0 } },
      xaxis: { categories: days(30), labels: { rotate: 0 } },
      yaxis: { labels: { formatter: function (v) { return Math.round(v) + '%'; } } },
      tooltip: { shared: true, intersect: false }
    };
  });

  P.chart('#chart-ai-donut', function (t) {
    return {
      chart: { type: 'donut', height: 300 },
      series: [384, 312, 201, 129, 82, 38],
      labels: ['Chat Assistant', 'Browser Assistant', 'Unnamed', 'Research Agent', 'Shopping Agent', 'Other'],
      colors: [t.agent, t.human, t.bot, t.primary, t.yellow, t.lineSoft],
      stroke: { width: t.bw, colors: [t.line] },
      legend: { show: true, position: 'bottom' },
      plotOptions: { pie: { donut: { size: '62%', labels: { show: true, total: { show: true, label: 'Sessions', color: t.soft, fontWeight: 600 }, value: { color: t.ink, fontWeight: 800, fontSize: '26px' } } } } }
    };
  });

  P.chart('#chart-ai-compare', function (t) {
    return {
      chart: { type: 'bar', height: 300 },
      series: [{ name: 'Humans', data: [34, 3.2, 41, 38] }, { name: 'Agents', data: [12, 5.6, 9, 4] }],
      colors: [t.human, t.agent],
      stroke: bar(t),
      plotOptions: { bar: { columnWidth: '58%', borderRadius: 5, borderRadiusApplication: 'end' } },
      xaxis: { categories: ['Bounce', 'Conversion', 'Return visits', 'On mobile'] },
      yaxis: { labels: { formatter: function (v) { return Math.round(v) + '%'; } } },
      tooltip: { shared: true, intersect: false }
    };
  });

  // ---------- Conversions ----------
  P.chart('#chart-conv-revenue', function (t) {
    return {
      chart: { type: 'line', height: 320, stacked: true },
      series: [
        { name: 'Human', type: 'column', data: [3.1, 3.4, 2.9, 3.8, 4.2, 3.9, 4.6, 4.1, 4.8, 5.2, 4.9, 5.6] },
        { name: 'Agent-assisted', type: 'column', data: [.4, .5, .6, .7, .9, 1, 1.2, 1.3, 1.5, 1.8, 2, 2.3] },
        { name: 'Conv. rate', type: 'line', data: [2.9, 3, 2.8, 3.1, 3.3, 3.2, 3.4, 3.3, 3.5, 3.6, 3.5, 3.7] }
      ],
      colors: [t.human, t.agent, t.primary],
      stroke: { width: [Math.max(1, t.bw - .5), Math.max(1, t.bw - .5), 3], colors: [t.line, t.line, t.primary], curve: 'smooth' },
      plotOptions: { bar: { columnWidth: '52%', borderRadius: 4, borderRadiusApplication: 'end', borderRadiusWhenStacked: 'last' } },
      xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
      yaxis: [
        { seriesName: 'Human', labels: { formatter: function (v) { return '$' + v.toFixed(1) + 'k'; } } },
        { seriesName: 'Human', show: false },
        { seriesName: 'Conv. rate', opposite: true, labels: { formatter: function (v) { return v.toFixed(1) + '%'; } } }
      ],
      tooltip: { shared: true, intersect: false }
    };
  });

  P.chart('#chart-conv-sources', function (t) {
    return {
      chart: { type: 'radialBar', height: 330 },
      series: [64, 52, 38, 27],
      labels: ['Email', 'AI assistants', 'Search', 'Social'],
      colors: [t.yellow, t.agent, t.human, t.primary],
      legend: { show: true, position: 'bottom' },
      plotOptions: { radialBar: { hollow: { size: '28%' }, track: { background: t.bg2, strokeWidth: '100%' }, dataLabels: { name: { color: t.ink, fontWeight: 700 }, value: { color: t.ink, fontWeight: 800 }, total: { show: true, label: 'Avg', color: t.soft, formatter: function () { return '45%'; } } } } }
    };
  });

  // ---------- Top pages ----------
  P.chart('#chart-pages-top', function (t) {
    return {
      chart: { type: 'bar', height: 320, stacked: true },
      series: [
        { name: 'Human', data: [2966, 2159, 1216, 907, 925, 832] },
        { name: 'Agent', data: [742, 956, 906, 739, 322, 261] },
        { name: 'Bot', data: [412, 425, 88, 34, 155, 95] }
      ],
      colors: [t.human, t.agent, t.bot],
      stroke: bar(t),
      plotOptions: { bar: { horizontal: true, barHeight: '58%', borderRadius: 4, borderRadiusApplication: 'end', borderRadiusWhenStacked: 'last' } },
      xaxis: { categories: ['/', '/products', '/products/mellow-hoodie', '/cart/checkout', '/pricing', '/collections/winter'] },
      tooltip: { shared: true, intersect: false }
    };
  });

  // ---------- Sources ----------
  P.chart('#chart-sources-donut', function (t) {
    return {
      chart: { type: 'donut', height: 320 },
      series: [4210, 3870, 2140, 1460, 980, 760],
      labels: ['Direct', 'Search', 'AI assistants', 'Social', 'Referral', 'Email'],
      colors: [t.bot, t.human, t.agent, t.primary, t.green, t.yellow],
      stroke: { width: t.bw, colors: [t.line] },
      legend: { show: true, position: 'bottom' },
      plotOptions: { pie: { donut: { size: '60%' } } }
    };
  });
  P.chart('#chart-sources-trend', function (t) {
    return {
      chart: { type: 'line', height: 340 },
      series: [
        { name: 'Direct', data: wave(14, 300, 30, 1) }, { name: 'Search', data: wave(14, 270, 25, 3) },
        { name: 'AI assistants', data: wave(14, 120, 15, 5).map(function (v, i) { return v + i * 9; }) }, { name: 'Social', data: wave(14, 100, 20, 7) }
      ],
      colors: [t.bot, t.human, t.agent, t.primary],
      stroke: { curve: 'smooth', width: 3 },
      legend: { show: true, position: 'top', horizontalAlign: 'left' },
      xaxis: { categories: days(14), labels: { rotate: 0 } },
      tooltip: { shared: true, intersect: false }
    };
  });

  // ---------- Devices ----------
  function pie(sel, labels, data, colors) {
    P.chart(sel, function (t) {
      return {
        chart: { type: 'pie', height: 300 },
        series: data, labels: labels,
        colors: colors.map(function (c) { return t[c] || c; }),
        stroke: { width: t.bw, colors: [t.line] },
        legend: { show: true, position: 'bottom' },
        dataLabels: { enabled: true, style: { fontWeight: 800, colors: ['#2A1E17'] }, dropShadow: { enabled: false } }
      };
    });
  }
  pie('#chart-devices-type', ['Desktop', 'Mobile', 'Tablet'], [58, 36, 6], ['human', 'primary', 'yellow']);
  pie('#chart-devices-os', ['Windows', 'macOS', 'Android', 'iOS', 'Linux'], [34, 24, 18, 17, 7], ['human', 'agent', 'green', 'primary', 'bot']);
  P.chart('#chart-devices-browser', function (t) {
    return {
      chart: { type: 'bar', height: 300 },
      series: [{ name: 'Sessions', data: [6210, 3120, 1240, 980, 640, 312] }],
      colors: [t.human],
      stroke: bar(t),
      plotOptions: { bar: { horizontal: true, barHeight: '55%', borderRadius: 4, distributed: true } },
      colors: [t.human, t.primary, t.yellow, t.green, t.agent, t.bot],
      xaxis: { categories: ['Chromium', 'Safari', 'Firefox', 'Edge', 'Headless', 'Other'] }
    };
  });

  // ---------- Funnel drop-off ----------
  P.chart('#chart-funnel-drop', function (t) {
    return {
      chart: { type: 'bar', height: 300 },
      series: [{ name: 'Humans', data: [80, 62, 24, 22] }, { name: 'Agents', data: [76, 58, 41, 15] }],
      colors: [t.human, t.agent],
      stroke: bar(t),
      plotOptions: { bar: { columnWidth: '55%', borderRadius: 5, borderRadiusApplication: 'end' } },
      xaxis: { categories: ['View → Cart', 'Cart → Checkout', 'Checkout → Shipping', 'Shipping → Paid'] },
      yaxis: { labels: { formatter: function (v) { return v + '%'; } } },
      tooltip: { shared: true, intersect: false }
    };
  });

  // ---------- Goals ----------
  P.chart('#chart-goals', function (t) {
    return {
      chart: { type: 'area', height: 320 },
      series: [{ name: 'Orders', data: wave(30, 26, 6, 1) }, { name: 'Sign-ups', data: wave(30, 40, 8, 3) }, { name: 'Newsletter', data: wave(30, 20, 5, 6) }],
      colors: [t.primary, t.human, t.agent],
      stroke: { curve: 'smooth', width: 3 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 0, opacityFrom: .25, opacityTo: 0 } },
      xaxis: { categories: days(30), labels: { rotate: 0 } },
      tooltip: { shared: true, intersect: false }
    };
  });

  // ---------- Report builder ----------
  var builderType = 'bar';
  var builder = P.chart('#chart-builder', function (t) {
    return {
      chart: { type: builderType, height: 320, stacked: false },
      series: [{ name: 'United States', data: [96, 84, 61, 33, 21] }, { name: 'India', data: [71, 52, 44, 28, 12] }, { name: 'Germany', data: [48, 39, 26, 19, 9] }],
      colors: [t.human, t.agent, t.primary],
      stroke: builderType === 'bar' ? bar(t) : { curve: 'smooth', width: 3 },
      fill: builderType === 'area' ? { type: 'gradient', gradient: { shadeIntensity: 0, opacityFrom: .3, opacityTo: 0 } } : { opacity: 1 },
      plotOptions: { bar: { columnWidth: '60%', borderRadius: 4, borderRadiusApplication: 'end' } },
      xaxis: { categories: ['Chat Assistant', 'Browser Assistant', 'Unnamed', 'Research Agent', 'Shopping Agent'] },
      tooltip: { shared: true, intersect: false }
    };
  });
  var typeSel = document.querySelector('[data-builder-type]');
  if (typeSel && builder) {
    typeSel.addEventListener('change', function () {
      builderType = typeSel.value;
      document.dispatchEvent(new CustomEvent('pk:settings'));
    });
  }
  if (window.Sortable) {
    ['builderFields', 'builderRows', 'builderCols', 'builderVals'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) new Sortable(el, { group: 'builder', animation: 150 });
    });
  }

  // ---------- Small sparklines (data-spark="1,2,3") ----------
  document.querySelectorAll('[data-spark]').forEach(function (el) {
    var data = el.getAttribute('data-spark').split(',').map(Number);
    P.chart(el, function (t) {
      return {
        chart: { type: 'area', height: 50, sparkline: { enabled: true }, animations: { enabled: false } },
        series: [{ name: 'Visits', data: data }],
        colors: [t.human],
        stroke: { curve: 'smooth', width: 2.5 },
        fill: { type: 'gradient', gradient: { shadeIntensity: 0, opacityFrom: .3, opacityTo: 0 } },
        tooltip: { enabled: false }
      };
    });
  });
})();
