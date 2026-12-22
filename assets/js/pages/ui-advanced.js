/**
 * Peekora – Advanced UI & AI UI demos.
 * Each block only runs when its library and markup are on the page.
 */
(function () {
  'use strict';

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var refreshIcons = function () { if (window.feather) feather.replace({ 'stroke-width': 2.2 }); };
  var rtl = function () { return document.documentElement.getAttribute('dir') === 'rtl'; };

  // ======================= SweetAlert2 =======================
  if (window.Swal) {
    var Pk = Swal.mixin({
      buttonsStyling: false,
      customClass: { confirmButton: 'btn btn-primary', cancelButton: 'btn btn-light', denyButton: 'btn btn-dark' }
    });
    var demos = {
      basic: function () { Pk.fire('Tracking is live on your site.'); },
      title: function () { Pk.fire({ title: 'Nice work!', text: 'Your first agent session was recorded.' }); },
      footer: function () { Pk.fire({ icon: 'info', title: 'Need help?', text: 'Read the setup guide.', footer: '<a href="documentation.html">Open documentation</a>' }); },
      success: function () { Pk.fire({ icon: 'success', title: 'Saved', text: 'Detection rules updated.' }); },
      error: function () { Pk.fire({ icon: 'error', title: 'Oops', text: 'We could not reach your website.' }); },
      warning: function () { Pk.fire({ icon: 'warning', title: 'Almost full', text: 'You used 90% of your monthly visits.' }); },
      info: function () { Pk.fire({ icon: 'info', title: 'Did you know?', text: '1 in 5 visits had an AI helper this week.' }); },
      question: function () { Pk.fire({ icon: 'question', title: 'Agent or human?', text: 'Open the replay to find out.' }); },
      confirm: function () {
        Pk.fire({ icon: 'warning', title: 'Delete this website?', text: 'All replays and reports will be removed.', showCancelButton: true, confirmButtonText: 'Yes, delete', reverseButtons: true })
          .then(function (r) { if (r.isConfirmed) Pk.fire({ icon: 'success', title: 'Deleted', timer: 1500, showConfirmButton: false }); });
      },
      deny: function () {
        Pk.fire({ title: 'Save changes to this report?', showDenyButton: true, showCancelButton: true, confirmButtonText: 'Save', denyButtonText: "Don't save" })
          .then(function (r) {
            if (r.isConfirmed) Pk.fire({ icon: 'success', title: 'Saved', timer: 1200, showConfirmButton: false });
            else if (r.isDenied) Pk.fire({ icon: 'info', title: 'Changes discarded', timer: 1200, showConfirmButton: false });
          });
      },
      timer: function () {
        var t;
        Pk.fire({ title: 'Generating report…', html: 'Closes in <b></b> ms.', timer: 2500, timerProgressBar: true,
          didOpen: function () { Swal.showLoading(); var b = Swal.getHtmlContainer().querySelector('b'); t = setInterval(function () { b.textContent = Swal.getTimerLeft(); }, 100); },
          willClose: function () { clearInterval(t); } });
      },
      toast: function () { Pk.fire({ toast: true, position: 'top-end', icon: 'success', title: 'Copied to clipboard', showConfirmButton: false, timer: 2200, timerProgressBar: true }); },
      input: function () {
        Pk.fire({ title: 'Share this replay', input: 'email', inputLabel: 'Teammate email', inputPlaceholder: 'name@company.com', showCancelButton: true, confirmButtonText: 'Send' })
          .then(function (r) { if (r.value) Pk.fire({ icon: 'success', title: 'Sent', text: 'Replay shared with ' + r.value }); });
      },
      select: function () {
        Pk.fire({ title: 'Pick a date range', input: 'select', inputOptions: { 7: 'Last 7 days', 30: 'Last 30 days', 90: 'Last 90 days' }, inputValue: 30, showCancelButton: true });
      },
      html: function () { Pk.fire({ title: '<b>Custom</b> content', html: 'You can use <b>bold text</b>, <a href="#">links</a> and other HTML.', showCloseButton: true }); },
      image: function () { Pk.fire({ title: 'Meet Chat Assistant', text: 'Your top agent this week.', imageUrl: 'assets/images/mascots/chat-assistant.svg', imageWidth: 110, imageHeight: 100, imageAlt: 'Chat Assistant mascot' }); },
      ajax: function () {
        Pk.fire({ title: 'Check a website', input: 'text', inputValue: 'acme-store.test', showCancelButton: true, confirmButtonText: 'Check', showLoaderOnConfirm: true,
          preConfirm: function (v) { return new Promise(function (res) { setTimeout(function () { res(v); }, 1200); }); },
          allowOutsideClick: function () { return !Swal.isLoading(); } })
          .then(function (r) { if (r.isConfirmed) Pk.fire({ icon: 'success', title: r.value + ' is tracking' }); });
      }
    };
    $$('[data-swal]').forEach(function (b) { b.addEventListener('click', function () { var f = demos[b.getAttribute('data-swal')]; if (f) f(); }); });
  }

  // ======================= Toastify =======================
  if (window.Toastify) {
    var toast = function (text, opts) {
      Toastify(Object.assign({ text: text, duration: 3000, gravity: 'top', position: rtl() ? 'left' : 'right', stopOnFocus: true, style: { background: '' } }, opts)).showToast();
    };
    var tdemos = {
      'default': function () { toast('Report exported'); },
      success: function () { toast('Tracking is live ✓', { className: 'is-success' }); },
      danger: function () { toast('Could not reach your website', { className: 'is-danger' }); },
      warning: function () { toast('90% of visits used', { className: 'is-warning' }); },
      agent: function () { toast('New agent on checkout', { className: 'is-agent' }); },
      dark: function () { toast('Dark toast', { className: 'is-dark' }); },
      tl: function () { toast('Top left', { position: 'left' }); },
      tc: function () { toast('Top center', { position: 'center' }); },
      bl: function () { toast('Bottom left', { gravity: 'bottom', position: 'left' }); },
      br: function () { toast('Bottom right', { gravity: 'bottom', position: 'right' }); },
      close: function () { toast('You can close me', { close: true }); },
      sticky: function () { toast('I stay until you close me', { duration: -1, close: true, className: 'is-warning' }); },
      'long': function () { toast('I stay for 8 seconds', { duration: 8000 }); }
    };
    $$('[data-toastify]').forEach(function (b) { b.addEventListener('click', function () { tdemos[b.getAttribute('data-toastify')](); }); });
  }

  // ======================= Swiper =======================
  if (window.Swiper) {
    var q = function (el, s) { return el.querySelector(s) || el.parentElement.querySelector(s); };
    var nav = function (el) { return { nextEl: q(el, '.swiper-button-next'), prevEl: q(el, '.swiper-button-prev') }; };
    var pag = function (el, extra) { return Object.assign({ el: q(el, '.swiper-pagination'), clickable: true }, extra || {}); };
    var conf = {
      'default': function () { return { spaceBetween: 16 }; },
      navigation: function (el) { return { spaceBetween: 16, navigation: nav(el) }; },
      pagination: function (el) { return { spaceBetween: 16, pagination: pag(el) }; },
      dynamic: function (el) { return { spaceBetween: 16, pagination: pag(el, { dynamicBullets: true }) }; },
      progress: function (el) { return { spaceBetween: 16, pagination: pag(el, { type: 'progressbar' }), navigation: nav(el) }; },
      fraction: function (el) { return { spaceBetween: 16, pagination: pag(el, { type: 'fraction' }), navigation: nav(el) }; },
      scrollbar: function (el) { return { spaceBetween: 16, scrollbar: { el: q(el, '.swiper-scrollbar'), draggable: true } }; },
      vertical: function (el) { return { direction: 'vertical', spaceBetween: 16, pagination: pag(el) }; },
      perview: function (el) { return { slidesPerView: 3, spaceBetween: 16, pagination: pag(el) }; },
      responsive: function (el) { return { slidesPerView: 1, spaceBetween: 12, pagination: pag(el), breakpoints: { 576: { slidesPerView: 2, spaceBetween: 16 }, 1200: { slidesPerView: 4, spaceBetween: 20 } } }; },
      centered: function (el) { return { slidesPerView: 1.4, centeredSlides: true, loop: true, spaceBetween: 16, pagination: pag(el), breakpoints: { 768: { slidesPerView: 3 } } }; },
      autoplay: function (el) { return { spaceBetween: 16, loop: true, autoplay: { delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }, pagination: pag(el) }; },
      autoheight: function (el) { return { autoHeight: true, spaceBetween: 16, pagination: pag(el), navigation: nav(el) }; },
      fade: function (el) { return { effect: 'fade', fadeEffect: { crossFade: true }, pagination: pag(el), navigation: nav(el) }; },
      cube: function (el) { return { effect: 'cube', grabCursor: true, cubeEffect: { shadow: false, slideShadows: false }, pagination: pag(el) }; },
      coverflow: function (el) { return { effect: 'coverflow', grabCursor: true, centeredSlides: true, slidesPerView: 'auto', loop: true, coverflowEffect: { rotate: 40, stretch: 0, depth: 120, modifier: 1, slideShadows: false }, pagination: pag(el) }; },
      flip: function (el) { return { effect: 'flip', grabCursor: true, flipEffect: { slideShadows: false }, navigation: nav(el) }; },
      cards: function () { return { effect: 'cards', grabCursor: true, cardsEffect: { slideShadows: false } }; },
      creative: function (el) { return { effect: 'creative', grabCursor: true, creativeEffect: { prev: { translate: ['-120%', 0, -500], rotate: [0, 0, -15] }, next: { translate: ['120%', 0, -500], rotate: [0, 0, 15] } }, pagination: pag(el) }; },
      grid: function (el) { return { slidesPerView: 2, grid: { rows: 2, fill: 'row' }, spaceBetween: 12, pagination: pag(el), breakpoints: { 768: { slidesPerView: 4 } } }; },
      parallax: function (el) { return { parallax: true, speed: 700, pagination: pag(el) }; },
      mousewheel: function (el) { return { spaceBetween: 16, mousewheel: true, keyboard: { enabled: true }, pagination: pag(el) }; },
      zoom: function (el) { return { zoom: true, spaceBetween: 16, pagination: pag(el), navigation: nav(el) }; },
      rtl: function (el) { return { spaceBetween: 16, pagination: pag(el), navigation: nav(el) }; },
      'nested-outer': function (el) { return { spaceBetween: 16, navigation: nav(el), nested: false }; },
      'nested-inner': function (el) { return { direction: 'vertical', nested: true, spaceBetween: 16, pagination: { el: el.querySelector('.swiper-pagination'), clickable: true }, style: '' }; }
    };

    // Zoom effect needs .swiper-zoom-container wrappers
    $$('[data-swiper="zoom"] .swiper-slide').forEach(function (s) { s.innerHTML = '<div class="swiper-zoom-container">' + s.innerHTML + '</div>'; });
    $$('[data-swiper="nested-inner"]').forEach(function (el) { el.style.height = '220px'; });

    var thumbs = $$('[data-swiper="thumbs"]')[0];
    var thumbsSwiper = thumbs ? new Swiper(thumbs, { spaceBetween: 10, slidesPerView: 3, freeMode: true, watchSlidesProgress: true, breakpoints: { 768: { slidesPerView: 4 } } }) : null;

    $$('[data-swiper]').forEach(function (el) {
      var key = el.getAttribute('data-swiper');
      if (key === 'thumbs') return;
      if (key === 'thumbs-main') { new Swiper(el, { spaceBetween: 10, navigation: nav(el), thumbs: { swiper: thumbsSwiper } }); return; }
      if (conf[key]) new Swiper(el, conf[key](el));
    });
  }

  // ======================= GLightbox =======================
  if (window.GLightbox) GLightbox({ selector: '.glightbox', touchNavigation: true, loop: true });

  // ======================= noUiSlider =======================
  if (window.noUiSlider) {
    var mk = function (sel, opts) { var el = document.querySelector('[data-range="' + sel + '"]'); if (el) { noUiSlider.create(el, Object.assign({ direction: rtl() ? 'rtl' : 'ltr' }, opts)); } return el; };
    var fmt = { to: function (v) { return Math.round(v); }, from: Number };
    mk('basic', { start: 40, connect: [true, false], range: { min: 0, max: 100 } });
    mk('tooltips', { start: [20, 70], connect: true, tooltips: [fmt, fmt], range: { min: 0, max: 100 } });
    mk('pips', { start: 50, connect: [true, false], step: 10, range: { min: 0, max: 100 }, pips: { mode: 'steps', density: 10 } });
    var linked = mk('inputs', { start: [200, 800], connect: true, step: 10, range: { min: 0, max: 1000 } });
    if (linked) {
      var mn = document.getElementById('rmin'), mx = document.getElementById('rmax');
      linked.noUiSlider.on('update', function (v) { mn.value = Math.round(v[0]); mx.value = Math.round(v[1]); });
      mn.addEventListener('change', function () { linked.noUiSlider.set([mn.value, null]); });
      mx.addEventListener('change', function () { linked.noUiSlider.set([null, mx.value]); });
    }
    mk('human', { start: 70, connect: [true, false], range: { min: 0, max: 100 } });
    mk('agent', { start: 22, connect: [true, false], range: { min: 0, max: 100 } });
    mk('vertical', { start: 60, connect: [true, false], orientation: 'vertical', direction: 'rtl', range: { min: 0, max: 100 } });
    mk('disabled', { start: 30, connect: [true, false], range: { min: 0, max: 100 } });
  }

  // ======================= Rating =======================
  $$('[data-rating-value]').forEach(function (out) {
    var name = out.getAttribute('data-rating-value');
    $$('input[name="' + name + '"]').forEach(function (r) { r.addEventListener('change', function () { out.textContent = r.value + ' / 5'; }); });
  });
  $$('[data-emoji-rate]').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', g).forEach(function (x) { x.classList.toggle('active', x === b); });
    });
  });

  // ======================= Driver.js tour =======================
  var drv = window.driver && window.driver.js && window.driver.js.driver;
  if (drv) {
    var start = document.querySelector('[data-tour-start]');
    if (start) start.addEventListener('click', function () {
      drv({ showProgress: true, steps: [
        { element: '#tour-1', popover: { title: 'Visitors', description: 'Everyone who came to your site this week.' } },
        { element: '#tour-2', popover: { title: 'AI agents', description: 'Visits where an assistant acted for a person.' } },
        { element: '#tour-3', popover: { title: 'Bots', description: 'Scripts and crawlers running on their own.' } },
        { element: '.pk-cz-toggle', popover: { title: 'Make it yours', description: 'Change fonts, colors and layout here.' } }
      ] }).drive();
    });
    var one = document.querySelector('[data-tour-one]');
    if (one) one.addEventListener('click', function () { drv().highlight({ element: '#tour-2', popover: { title: 'Just this one', description: 'Highlight any single element.' } }); });
  }

  // ======================= Sortable =======================
  if (window.Sortable) {
    $$('[data-sortable]').forEach(function (el) {
      var mode = el.getAttribute('data-sortable');
      var opts = { animation: 160 };
      if (mode === 'shared') opts.group = 'shared';
      if (mode === 'handle') opts.handle = '.pk-handle';
      new Sortable(el, opts);
    });
  }

  // ======================= Tree view =======================
  $$('[data-tree]').forEach(function (tree) {
    tree.addEventListener('click', function (e) {
      if (e.target.matches('input')) return;
      var item = e.target.closest('.pk-tree__item'); if (!item) return;
      var li = item.parentElement;
      if (li.querySelector(':scope > ul')) li.classList.toggle('is-closed');
      $$('.pk-tree__item', tree).forEach(function (x) { x.classList.remove('is-active'); });
      item.classList.add('is-active');
    });
    tree.addEventListener('change', function (e) {
      if (!e.target.matches('[data-tree-check]')) return;
      var li = e.target.closest('li');
      $$('[data-tree-check]', li).forEach(function (c) { c.checked = e.target.checked; c.indeterminate = false; });
      // update parents
      var p = li.parentElement.closest('li');
      while (p) {
        var own = p.querySelector(':scope > .pk-tree__item [data-tree-check]');
        var kids = $$(':scope > ul > li > .pk-tree__item [data-tree-check]', p);
        var n = kids.filter(function (k) { return k.checked; }).length;
        own.checked = n === kids.length;
        own.indeterminate = n > 0 && n < kids.length;
        p = p.parentElement.closest('li');
      }
    });
  });

  // ======================= Clipboard =======================
  $$('[data-clip-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var el = document.querySelector(btn.getAttribute('data-clip-target'));
      if (!el) return;
      var text = 'value' in el && el.tagName !== 'PRE' ? el.value : el.textContent;
      var done = function () { var old = btn.innerHTML; btn.innerHTML = '<i data-feather="check"></i> Copied'; refreshIcons(); setTimeout(function () { btn.innerHTML = old; refreshIcons(); }, 1400); };
      var fallback = function () { if (window.PeekoraCopy) window.PeekoraCopy(text); done(); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
      if (btn.getAttribute('data-clip-action') === 'cut' && 'value' in el) el.value = '';
    });
  });

  // ======================= Reveal on scroll =======================
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }); }, { threshold: .2 });
    $$('.pk-reveal').forEach(function (el) { io.observe(el); });
  } else { $$('.pk-reveal').forEach(function (el) { el.classList.add('is-in'); }); }

  // ======================= Cropper =======================
  var img = document.getElementById('cropImg');
  if (img && window.Cropper) {
    var cropper = new Cropper(img, { checkOrientation: false, aspectRatio: 16 / 9, viewMode: 1, autoCropArea: .7, preview: '[data-crop-preview]', background: false });
    $$('[data-crop]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.getAttribute('data-crop');
        if (a === 'zoom-in') cropper.zoom(.1);
        if (a === 'zoom-out') cropper.zoom(-.1);
        if (a === 'rotate-l') cropper.rotate(-45);
        if (a === 'rotate-r') cropper.rotate(45);
        if (a === 'get') {
          var out = document.querySelector('[data-crop-result]');
          out.src = cropper.getCroppedCanvas({ maxWidth: 800 }).toDataURL('image/png');
          out.style.display = 'block';
        }
      });
    });
    $$('[data-crop-ratio]').forEach(function (b) { b.addEventListener('click', function () { cropper.setAspectRatio(parseFloat(b.getAttribute('data-crop-ratio'))); }); });
  }

  // ======================= AI: streaming text =======================
  function stream(el) {
    var text = el.getAttribute('data-stream');
    el.textContent = '';
    el.classList.add('pk-stream');
    var i = 0;
    clearInterval(el._t);
    el._t = setInterval(function () {
      el.textContent = text.slice(0, ++i);
      if (i >= text.length) { clearInterval(el._t); el.classList.remove('pk-stream'); }
    }, 28);
  }
  $$('[data-stream]').forEach(stream);
  $$('[data-stream-replay]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-stream]').forEach(stream); }); });

  // ======================= AI: chat demo =======================
  var form = document.querySelector('[data-chat-form]');
  var log = document.querySelector('[data-chat-log]');
  if (form && log) {
    var body = log.closest('.pk-chat-app__body');
    var scroll = function () { body.scrollTop = body.scrollHeight; };
    var ta = form.querySelector('textarea');
    var reply = function (q) {
      var map = {
        'which agent converts best?': 'Shopping Agent converts best at 48%, then Chat Assistant at 37%.',
        'summarise this week': 'Visits are up 9.8%. Agent traffic grew 38%. 58 sessions were handed from an agent to a human, and 46 agent-assisted orders were placed.'
      };
      return map[q.toLowerCase()] || 'Good question! In this demo I only know a few answers, but in your app this is where the real response would stream in.';
    };
    var add = function (who, html) {
      var row = document.createElement('div');
      row.className = 'pk-chat__msg' + (who === 'user' ? ' is-user' : '');
      row.innerHTML = who === 'user'
        ? '<span class="pk-avatar pk-avatar--sm bg-yellow">AM</span><div><div class="pk-chat__bubble"></div></div>'
        : '<span class="pk-ai-avatar"><img src="assets/images/mascots/chat-assistant.svg" alt=""></span><div><div class="pk-chat__bubble"></div></div>';
      row.querySelector('.pk-chat__bubble').textContent = html;
      log.appendChild(row);
      scroll();
      return row;
    };
    var send = function (text) {
      text = text.trim(); if (!text) return;
      add('user', text);
      ta.value = '';
      var typing = document.createElement('div');
      typing.className = 'pk-chat__msg';
      typing.innerHTML = '<span class="pk-ai-avatar"><img src="assets/images/mascots/chat-assistant.svg" alt=""></span><div class="pk-typing" role="status" aria-label="Assistant is typing"><span></span><span></span><span></span></div>';
      log.appendChild(typing); scroll();
      setTimeout(function () {
        typing.remove();
        var row = add('ai', '');
        var p = row.querySelector('.pk-chat__bubble');
        p.setAttribute('data-stream', reply(text));
        stream(p);
        var t = setInterval(scroll, 60); setTimeout(function () { clearInterval(t); }, 4000);
      }, 900);
    };
    form.addEventListener('submit', function (e) { e.preventDefault(); send(ta.value); });
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(ta.value); } });
    $$('[data-chat-suggest]').forEach(function (b) { b.addEventListener('click', function () { send(b.getAttribute('data-chat-suggest')); }); });
    scroll();
  }
})();
