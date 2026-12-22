/**
 * Peekora – maps: jsVectorMap (countries) and Leaflet (live locations).
 */
(function () {
  'use strict';

  var css = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };

  var VISITORS = { US: 4280, IN: 2640, DE: 1810, GB: 1470, BR: 1120, JP: 960, CA: 890, AU: 720, FR: 680, PT: 410, ES: 380, IT: 350, NL: 300, MX: 290, SG: 240, ZA: 160, SE: 150, PL: 140, KR: 130, AR: 110 };

  function buckets() {
    var out = {};
    Object.keys(VISITORS).forEach(function (k) {
      var v = VISITORS[k];
      out[k] = v >= 1000 ? '1,000+' : v >= 500 ? '500–999' : v >= 200 ? '200–499' : 'Under 200';
    });
    return out;
  }

  // ---------- Vector maps ----------
  var vmaps = [];
  function buildVector(el) {
    if (!window.jsVectorMap) return;
    el.innerHTML = '';
    var map = new jsVectorMap({
      selector: el,
      map: 'world',
      zoomButtons: true,
      zoomOnScroll: false,
      regionStyle: {
        initial: { fill: css('--pk-bg-2'), stroke: css('--pk-line'), strokeWidth: .4, fillOpacity: 1 },
        hover: { fill: css('--pk-yellow'), cursor: 'pointer' }
      },
      series: {
        regions: [{
          attribute: 'fill',
          values: buckets(),
          scale: { '1,000+': css('--pk-human'), '500–999': '#5CC7B2', '200–499': '#9EDDD0', 'Under 200': css('--pk-human-soft') },
          legend: el.hasAttribute('data-legend') ? { title: 'Visitors', vertical: true } : undefined
        }]
      },
      markers: el.hasAttribute('data-markers') ? [
        { name: 'Lisbon', coords: [38.72, -9.14] }, { name: 'Toronto', coords: [43.65, -79.38] }, { name: 'Jaipur', coords: [26.91, 75.79] },
        { name: 'Osaka', coords: [34.69, 135.5] }, { name: 'Sydney', coords: [-33.87, 151.21] }, { name: 'Hamburg', coords: [53.55, 9.99] }
      ] : [],
      markerStyle: { initial: { fill: css('--pk-agent'), stroke: css('--pk-line'), strokeWidth: 2, r: 6 }, hover: { fill: css('--pk-primary') } },
      onRegionTooltipShow: function (event, tooltip, code) {
        var v = VISITORS[code];
        tooltip.text(tooltip.text() + (v ? ' · ' + v.toLocaleString() + ' visitors' : ''));
      }
    });
    vmaps.push(map);
  }
  var vectorEls = document.querySelectorAll('#map-countries, [data-vector-map]');
  vectorEls.forEach(buildVector);

  document.addEventListener('pk:settings', function () {
    requestAnimationFrame(function () { vectorEls.forEach(buildVector); });
  });

  // ---------- Leaflet ----------
  var leafletEl = document.getElementById('map-leaflet');
  if (leafletEl && window.L) {
    var map = L.map(leafletEl, { scrollWheelZoom: false }).setView([30, 10], 2);
    L.tileLayer('../%7bs%7d.tile.openstreetmap.org/%7bz%7d/%7bx%7d/%7by%7d.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    var pins = [
      ['Lisbon', 38.72, -9.14, 'agent', 'Browser Assistant on /cart/checkout'],
      ['Toronto', 43.65, -79.38, 'agent', 'Research Agent reading /help/shipping'],
      ['Jaipur', 26.91, 75.79, 'human', 'Returning customer on /pricing'],
      ['Osaka', 34.69, 135.5, 'human', 'New visitor on /collections/winter'],
      ['Sydney', -33.87, 151.21, 'human', 'Customer on /products/mellow-hoodie'],
      ['Hamburg', 53.55, 9.99, 'agent', 'Chat Assistant comparing products']
    ];
    var group = [];
    pins.forEach(function (p) {
      var icon = L.divIcon({ className: '', html: '<div class="pk-leaflet-pin is-' + p[3] + '"><span>' + (p[3] === 'agent' ? 'AI' : 'H') + '</span></div>', iconSize: [34, 34], iconAnchor: [17, 34], popupAnchor: [0, -30] });
      var m = L.marker([p[1], p[2]], { icon: icon }).addTo(map);
      var box = document.createElement('div');
      var b = document.createElement('b'); b.textContent = p[0];
      var s = document.createElement('div'); s.textContent = p[4];
      box.appendChild(b); box.appendChild(s);
      m.bindPopup(box);
      group.push([p[1], p[2]]);
    });

    L.circle([38.72, -9.14], { radius: 400000, color: css('--pk-agent'), weight: 2, fillOpacity: .12 }).addTo(map);

    document.querySelectorAll('[data-fly]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var c = btn.getAttribute('data-fly').split(',').map(Number);
        map.flyTo([c[0], c[1]], c[2] || 6, { duration: 1.2 });
      });
    });
    var reset = document.querySelector('[data-fly-reset]');
    if (reset) reset.addEventListener('click', function () { map.flyToBounds(group, { padding: [40, 40] }); });
  }
})();
