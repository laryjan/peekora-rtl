/**
 * Peekora – Session Replay demo player
 * A lightweight fake player: moves a cursor over a mock page,
 * shows clicks, switches the actor badge at the hand-off and keeps
 * the event log in sync. Replace EVENTS with real recording data.
 */
(function () {
  'use strict';

  var root = document.getElementById('pkPlayer');
  if (!root) return;

  var DURATION = 151; // seconds
  var HANDOFF = 66;

  // x / y are percentages of the stage
  var EVENTS = [
    { t: 0,   x: 50, y: 50, actor: 'system', icon: 'log-in',        text: 'Session started', sub: 'Landed on /products/mellow-hoodie', url: '/products/mellow-hoodie' },
    { t: 5,   x: 30, y: 45, actor: 'agent',  icon: 'cpu',           text: 'Browser Assistant became active', sub: 'Extension helper appeared on page' },
    { t: 11,  x: 66, y: 30, actor: 'agent',  icon: 'eye',           text: 'Read product title and price' },
    { t: 18,  x: 66, y: 55, actor: 'agent',  icon: 'mouse-pointer', text: 'Selected size M', click: true, size: 1 },
    { t: 28,  x: 70, y: 68, actor: 'agent',  icon: 'type',          text: 'Typed email address', sub: 'alex@…', click: true, input: 'alex@example.com' },
    { t: 41,  x: 72, y: 82, actor: 'agent',  icon: 'shopping-cart', text: 'Clicked “Add to cart”', click: true, cart: 1 },
    { t: 52,  x: 88, y: 9,  actor: 'agent',  icon: 'external-link', text: 'Opened the cart', url: '/cart', click: true },
    { t: 66,  x: 60, y: 40, actor: 'system', icon: 'repeat',        text: 'Hand-off: customer took control', sub: 'Assistant stopped 2s earlier' },
    { t: 72,  x: 78, y: 55, actor: 'human',  icon: 'mouse-pointer', text: 'Changed size to L', click: true, size: 2 },
    { t: 86,  x: 72, y: 82, actor: 'human',  icon: 'shopping-cart', text: 'Updated cart', click: true },
    { t: 101, x: 88, y: 9,  actor: 'human',  icon: 'credit-card',   text: 'Went to checkout', url: '/cart/checkout', click: true },
    { t: 122, x: 70, y: 68, actor: 'human',  icon: 'edit-3',        text: 'Entered shipping address', click: true },
    { t: 140, x: 72, y: 82, actor: 'human',  icon: 'check-circle',  text: 'Placed order · $64.00', url: '/order/thank-you', click: true },
    { t: 151, x: 72, y: 82, actor: 'system', icon: 'log-out',       text: 'Session ended' }
  ];

  var $ = function (sel) { return root.querySelector(sel); };
  var stage = $('[data-player-stage]');
  var cursor = $('[data-player-cursor]');
  var actorBadge = $('[data-player-actor]');
  var timeEl = $('[data-player-time]');
  var urlEl = $('[data-player-url]');
  var cartEl = $('[data-player-cart]');
  var inputEl = $('[data-player-input]');
  var sizes = root.querySelectorAll('[data-player-sizes] span');
  var handoff = $('[data-player-handoff]');
  var scrub = $('[data-player-scrub]');
  var knob = $('[data-player-knob]');
  var played = root.querySelector('.pk-scrub__played');
  var toggle = $('[data-player-toggle]');
  var log = document.querySelector('[data-player-events]');

  var t = 0;
  var speed = 1;
  var playing = false;
  var last = 0;
  var lastEventIndex = -1;

  function fmt(s) {
    s = Math.max(0, Math.floor(s));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  // ----- Build event log + scrub marks -----
  var marks = $('[data-player-marks]');
  EVENTS.forEach(function (e, i) {
    var li = document.createElement('li');
    var cls = e.actor === 'system' ? 'is-system' : 'is-' + e.actor;
    li.innerHTML = '<span class="pk-events__time">' + fmt(e.t) + '</span>' +
      '<span class="pk-events__ico ' + cls + '"><i data-feather="' + e.icon + '"></i></span>' +
      '<div><p>' + e.text + '</p>' + (e.sub ? '<small>' + e.sub + '</small>' : '') + '</div>';
    li.addEventListener('click', function () { seek(e.t); });
    if (log) log.appendChild(li);

    if (e.t > 0 && e.t < DURATION) {
      var m = document.createElement('span');
      m.className = 'pk-scrub__mark' + (e.t === HANDOFF ? ' is-handoff' : '');
      m.style.left = (e.t / DURATION * 100) + '%';
      marks.appendChild(m);
    }
  });
  if (window.feather) window.feather.replace({ 'stroke-width': 2.4 });
  var logItems = log ? log.querySelectorAll('li') : [];

  // ----- State at time t -----
  function stateAt(time) {
    var s = { url: EVENTS[0].url, cart: 0, size: -1, input: null, actor: 'agent' };
    var prev = EVENTS[0];
    var next = EVENTS[EVENTS.length - 1];
    var idx = 0;
    for (var i = 0; i < EVENTS.length; i++) {
      var e = EVENTS[i];
      if (e.t <= time) {
        prev = e;
        idx = i;
        if (e.url) s.url = e.url;
        if (e.cart) s.cart = e.cart;
        if (typeof e.size === 'number') s.size = e.size;
        if (e.input) s.input = e.input;
      } else { next = e; break; }
    }
    var span = Math.max(1, next.t - prev.t);
    var k = Math.min(1, (time - prev.t) / span);
    k = k * k * (3 - 2 * k); // ease
    s.x = prev.x + (next.x - prev.x) * k;
    s.y = prev.y + (next.y - prev.y) * k;
    s.actor = time >= HANDOFF ? 'human' : 'agent';
    s.index = idx;
    return s;
  }

  function ripple(x, y, actor) {
    var r = document.createElement('span');
    r.className = 'pk-ripple' + (actor === 'human' ? ' is-human' : '');
    r.style.left = x + '%';
    r.style.top = y + '%';
    stage.appendChild(r);
    setTimeout(function () { r.remove(); }, 650);
  }

  function render(fromSeek) {
    var s = stateAt(t);
    var w = stage.clientWidth;
    var h = stage.clientHeight;
    cursor.style.transition = fromSeek ? 'none' : '';
    cursor.style.transform = 'translate(' + (s.x / 100 * w) + 'px,' + (s.y / 100 * h) + 'px)';
    cursor.classList.toggle('is-human', s.actor === 'human');
    actorBadge.textContent = s.actor === 'human' ? 'Customer' : 'Assistant';

    urlEl.textContent = 'acme-store.test' + s.url;
    cartEl.textContent = s.cart;
    inputEl.textContent = s.input || 'Email for receipt';
    inputEl.style.color = s.input ? 'var(--pk-ink)' : '';
    sizes.forEach(function (el, i) { el.classList.toggle('is-on', i === s.size); });
    handoff.classList.toggle('is-show', t >= HANDOFF && t < HANDOFF + 6);

    var pct = (t / DURATION * 100);
    knob.style.left = pct + '%';
    played.style.setProperty('--p', pct + '%');
    scrub.setAttribute('aria-valuenow', Math.round(t));
    timeEl.textContent = fmt(t);

    logItems.forEach(function (li, i) {
      li.classList.toggle('is-active', i === s.index);
      li.classList.toggle('is-past', i < s.index);
    });

    if (!fromSeek && s.index !== lastEventIndex) {
      var e = EVENTS[s.index];
      if (e.click && lastEventIndex !== -1) ripple(e.x, e.y, e.actor === 'human' ? 'human' : 'agent');
    }
    lastEventIndex = s.index;
  }

  function setIcon(name) {
    toggle.innerHTML = '<i data-feather="' + name + '"></i>';
    toggle.setAttribute('aria-label', name === 'play' ? 'Play' : 'Pause');
    if (window.feather) window.feather.replace({ 'stroke-width': 2.4 });
  }

  function loop(now) {
    if (!playing) return;
    var dt = (now - last) / 1000;
    last = now;
    t = Math.min(DURATION, t + dt * speed);
    render(false);
    if (t >= DURATION) { pause(); return; }
    requestAnimationFrame(loop);
  }

  function play() {
    if (t >= DURATION) t = 0;
    playing = true;
    last = performance.now();
    setIcon('pause');
    requestAnimationFrame(loop);
  }
  function pause() { playing = false; setIcon('play'); }

  function seek(time) {
    t = Math.max(0, Math.min(DURATION, time));
    lastEventIndex = stateAt(t).index;
    render(true);
  }

  toggle.addEventListener('click', function () { playing ? pause() : play(); });

  root.querySelectorAll('[data-player-speed]').forEach(function (b) {
    b.addEventListener('click', function () { speed = parseFloat(b.getAttribute('data-player-speed')); });
  });

  root.querySelectorAll('[data-player-jump]').forEach(function (b) {
    b.addEventListener('click', function () { seek(parseFloat(b.getAttribute('data-player-jump')) - 2); play(); });
  });

  // Scrubbing with mouse / touch
  function fromPointer(e) {
    var r = scrub.getBoundingClientRect();
    var x = Math.min(Math.max(0, e.clientX - r.left), r.width);
    seek(x / r.width * DURATION);
  }
  scrub.addEventListener('pointerdown', function (e) {
    scrub.setPointerCapture(e.pointerId);
    fromPointer(e);
    var move = function (ev) { fromPointer(ev); };
    var up = function () { scrub.removeEventListener('pointermove', move); scrub.removeEventListener('pointerup', up); };
    scrub.addEventListener('pointermove', move);
    scrub.addEventListener('pointerup', up);
  });
  scrub.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { seek(t + 5); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { seek(t - 5); e.preventDefault(); }
    if (e.key === ' ') { playing ? pause() : play(); e.preventDefault(); }
  });

  window.addEventListener('resize', function () { render(true); });
  seek(0);
})();
