/**
 * Peekora – Live Visitors demo: fake real-time updates.
 * Swap the random generator for your WebSocket / SSE stream.
 */
(function () {
  'use strict';

  var feed = document.querySelector('[data-live-feed]');
  var count = document.querySelector('[data-live-count]');
  var toggle = document.querySelector('[data-live-toggle]');
  if (!feed) return;

  var EVENTS = [
    ['agent', 'cpu', '<b>Chat Assistant</b> compared two jackets'],
    ['human', 'user', '<b>Visitor from Osaka</b> added a scarf to the cart'],
    ['agent', 'cpu', '<b>Browser Assistant</b> filled the shipping form'],
    ['bot', 'shield', '<b>Unknown script</b> was blocked on /api/products'],
    ['human', 'repeat', '<b>Customer in Lisbon</b> took over from their assistant'],
    ['human', 'user', '<b>New visitor</b> opened /collections/winter'],
    ['agent', 'cpu', '<b>Research Agent</b> read the returns policy']
  ];

  var running = true;
  var i = 0;
  var current = 12;

  function tick() {
    if (!running) return;
    var e = EVENTS[i++ % EVENTS.length];
    var li = document.createElement('li');
    li.className = 'is-new';
    li.innerHTML = '<span class="pk-feed__ico is-' + e[0] + '"><i data-feather="' + e[1] + '"></i></span><div><p>' + e[2] + '</p><small>just now</small></div>';
    feed.prepend(li);
    while (feed.children.length > 6) feed.lastElementChild.remove();
    feed.querySelectorAll('li small').forEach(function (s, idx) { if (idx > 0) s.textContent = (idx * 5) + ' sec ago'; });
    if (window.feather) window.feather.replace({ 'stroke-width': 2.2 });

    current = Math.max(6, Math.min(18, current + Math.round(Math.random() * 4 - 2)));
    if (count) count.textContent = current;
    if (window.PeekoraLiveChart) window.PeekoraLiveChart.push(current);
  }

  var timer = setInterval(tick, 5000);

  if (toggle) {
    toggle.addEventListener('click', function () {
      running = !running;
      toggle.innerHTML = running ? '<i data-feather="pause"></i> Pause' : '<i data-feather="play"></i> Resume';
      if (window.feather) window.feather.replace({ 'stroke-width': 2.2 });
      if (running) { tick(); }
    });
  }

  window.addEventListener('beforeunload', function () { clearInterval(timer); });
})();
