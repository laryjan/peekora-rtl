/**
 * Peekora – form plugins: Select2, Flatpickr, Pickr, IMask, Tagify,
 * Dropzone, CKEditor 5, Quill, wizard, validation and small helpers.
 * Every block checks for its library first, so one file serves all form pages.
 */
(function () {
  'use strict';

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var refreshIcons = function () { if (window.feather) feather.replace({ 'stroke-width': 2.2 }); };
  var rtl = document.documentElement.getAttribute('dir') === 'rtl';

  // ---------- Validation ----------
  $$('[data-validate]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.add('was-validated');
      if (form.checkValidity() && window.Swal) Swal.fire({ icon: 'success', title: 'Looks good!', buttonsStyling: false, customClass: { confirmButton: 'btn btn-primary' } });
    });
  });

  // ---------- Select2 ----------
  if (window.jQuery && jQuery.fn.select2) {
    var $ = jQuery;
    var fmtImg = function (opt) {
      if (!opt.id) return opt.text;
      var $s = $('<span class="pk-s2-img"><img alt=""> <span></span></span>');
      $s.find('img').attr('src', 'assets/images/mascots/' + opt.id + '.svg');
      $s.find('span').text(opt.text);
      return $s;
    };
    $('.pk-select2').each(function () {
      var $el = $(this);
      var opts = { width: '100%', dir: rtl ? 'rtl' : 'ltr', placeholder: $el.data('placeholder') || '', allowClear: !$el.prop('multiple') && !!$el.data('placeholder') };
      if ($el.data('tags')) opts.tags = true;
      if ($el.data('max')) opts.maximumSelectionLength = $el.data('max');
      if ($el.data('images')) { opts.templateResult = fmtImg; opts.templateSelection = fmtImg; }
      if ($el.data('ajax-demo')) {
        var all = ['4f8a0b2 · Lisbon', 'c27e5d9 · Toronto', '91b6c4e · Sydney', 'e03d7f1 · Unknown', '5ad9e83 · Osaka', 'a93f01d · Berlin', '7b5d9c2 · Pune'];
        opts.minimumInputLength = 2;
        opts.ajax = {
          delay: 250,
          transport: function (params, success) {
            var term = (params.data.term || '').toLowerCase();
            var t = setTimeout(function () {
              success({ results: all.filter(function (x) { return x.toLowerCase().indexOf(term) > -1; }).map(function (x, i) { return { id: i, text: x }; }) });
            }, 400);
            return { abort: function () { clearTimeout(t); } };
          }
        };
      }
      $el.select2(opts);
    });
  }

  // ---------- Flatpickr ----------
  if (window.flatpickr) {
    var fp = {
      date: { dateFormat: 'M j, Y' },
      range: { mode: 'range', dateFormat: 'M j', defaultDate: [new Date(Date.now() - 6 * 864e5), new Date()] },
      datetime: { enableTime: true, dateFormat: 'M j, Y H:i', time_24hr: true },
      time: { enableTime: true, noCalendar: true, dateFormat: 'H:i', time_24hr: true, defaultDate: '09:00' },
      multiple: { mode: 'multiple', dateFormat: 'M j', disable: [function (d) { return d.getDay() === 0 || d.getDay() === 6; }] },
      inline: { inline: true }
    };
    $$('[data-flat]').forEach(function (el) { flatpickr(el, Object.assign({ disableMobile: true }, fp[el.getAttribute('data-flat')] || {})); });
  }

  // ---------- Pickr ----------
  var pickrEl = document.querySelector('[data-pickr]');
  if (pickrEl && window.Pickr) {
    var out = document.querySelector('[data-pickr-value]');
    var p = Pickr.create({
      el: pickrEl, theme: 'nano', default: '#F26A3D',
      swatches: ['#F26A3D', '#FF5C8A', '#FFD45C', '#14A38B', '#7B61FF', '#2A1E17'],
      components: { preview: true, opacity: true, hue: true, interaction: { hex: true, rgba: true, input: true, save: true } }
    });
    p.on('save', function (c) { if (c && out) out.textContent = c.toHEXA().toString(); p.hide(); });
  }

  // ---------- IMask ----------
  if (window.IMask) {
    var masks = {
      phone: { mask: '+00 (000) 000-0000' },
      card: { mask: '0000 0000 0000 0000' },
      date: { mask: Date, pattern: 'd/`m/`Y', lazy: false, blocks: { d: { mask: IMask.MaskedRange, from: 1, to: 31, maxLength: 2 }, m: { mask: IMask.MaskedRange, from: 1, to: 12, maxLength: 2 }, Y: { mask: IMask.MaskedRange, from: 1900, to: 2099 } },
        format: function (d) { return [String(d.getDate()).padStart(2, '0'), String(d.getMonth() + 1).padStart(2, '0'), d.getFullYear()].join('/'); },
        parse: function (s) { var p = s.split('/'); return new Date(p[2], p[1] - 1, p[0]); } },
      money: { mask: '$num', blocks: { num: { mask: Number, thousandsSeparator: ',', scale: 2, radix: '.', normalizeZeros: true, padFractionalZeros: true } } },
      ip: { mask: '0[00].0[00].0[00].0[00]' },
      percent: { mask: 'num%', lazy: false, blocks: { num: { mask: Number, min: 0, max: 100 } } }
    };
    $$('[data-mask]').forEach(function (el) { var m = masks[el.getAttribute('data-mask')]; if (m) IMask(el, m); });
  }

  // ---------- Tagify ----------
  if (window.Tagify) {
    $$('[data-tagify]').forEach(function (el) {
      var opts = {};
      if (el.getAttribute('data-tagify') === 'suggest') {
        opts = { whitelist: ['Chat Assistant', 'Browser Assistant', 'Research Agent', 'Shopping Agent', 'Test Runner', 'Unnamed'], enforceWhitelist: true, dropdown: { enabled: 1, maxItems: 8 } };
      }
      new Tagify(el, opts);
    });
  }

  // ---------- Dropzone ----------
  if (window.Dropzone) {
    Dropzone.autoDiscover = false;
    var fake = function (file, done) { done(); };
    var dz1 = document.getElementById('dz1');
    if (dz1) new Dropzone(dz1, { url: '#', autoProcessQueue: false, addRemoveLinks: true, accept: fake });
    var dz2 = document.getElementById('dz2');
    if (dz2) new Dropzone(dz2, { url: '#', autoProcessQueue: false, addRemoveLinks: true, maxFiles: 3, acceptedFiles: 'image/*', accept: fake });
  }

  // ---------- CKEditor 5 ----------
  var ckEl = document.getElementById('ck-editor');
  if (ckEl && window.CKEDITOR) {
    var CK = window.CKEDITOR;
    CK.ClassicEditor.create(ckEl, {
      licenseKey: 'GPL',
      plugins: [CK.Essentials, CK.Paragraph, CK.Heading, CK.Bold, CK.Italic, CK.Underline, CK.Link, CK.List, CK.BlockQuote, CK.Table, CK.TableToolbar, CK.Undo],
      toolbar: ['heading', '|', 'bold', 'italic', 'underline', 'link', '|', 'bulletedList', 'numberedList', 'blockQuote', 'insertTable', '|', 'undo', 'redo'],
      language: rtl ? { ui: 'en', content: 'ar' } : 'en'
    }).catch(function (err) { console.warn('CKEditor:', err && err.message); });
  }

  // ---------- Quill ----------
  if (window.Quill) {
    if (document.getElementById('quill-snow')) {
      new Quill('#quill-snow', { theme: 'snow', placeholder: 'Write something…', modules: { toolbar: [[{ header: [2, 3, false] }], ['bold', 'italic', 'underline', 'link'], [{ list: 'ordered' }, { list: 'bullet' }], ['blockquote', 'code-block'], ['clean']] } });
    }
    if (document.getElementById('quill-bubble')) {
      new Quill('#quill-bubble', { theme: 'bubble', placeholder: 'Select text to format…' });
    }
  }

  // ---------- Wizard ----------
  $$('[data-wizard]').forEach(function (form) {
    var panes = $$('.pk-step-pane', form);
    var tabs = $$('[data-step-to]', form);
    var prev = form.querySelector('[data-step-prev]');
    var next = form.querySelector('[data-step-next]');
    var i = 0;
    var show = function (n) {
      i = Math.max(0, Math.min(panes.length - 1, n));
      panes.forEach(function (p, k) { p.classList.toggle('active', k === i); });
      tabs.forEach(function (t, k) { t.classList.toggle('active', k === i); t.classList.toggle('is-done', k < i); });
      prev.style.visibility = i === 0 ? 'hidden' : 'visible';
      next.innerHTML = i === panes.length - 1 ? 'Go to dashboard <i data-feather="arrow-right"></i>' : 'Next <i data-feather="arrow-right"></i>';
      refreshIcons();
    };
    var valid = function () {
      var bad = $$('input[required], select[required]', panes[i]).filter(function (x) { return !x.checkValidity(); });
      panes[i].classList.toggle('was-validated', bad.length > 0);
      if (bad.length) bad[0].focus();
      return !bad.length;
    };
    next.addEventListener('click', function () {
      if (i === panes.length - 1) { window.location.href = 'index-2.html'; return; }
      if (valid()) show(i + 1);
    });
    prev.addEventListener('click', function () { show(i - 1); });
    tabs.forEach(function (t) { t.addEventListener('click', function () { var n = +t.getAttribute('data-step-to'); if (n <= i || valid()) show(n); }); });
    show(0);
  });

  // ---------- Dual list ----------
  $$('[data-dual]').forEach(function (wrap) {
    var sel = $$('select', wrap);
    $$('[data-dual-move]', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        var from = b.getAttribute('data-dual-move') === 'right' ? sel[0] : sel[1];
        var to = from === sel[0] ? sel[1] : sel[0];
        $$('option:checked', from).forEach(function (o) { o.selected = false; to.appendChild(o); });
      });
    });
  });

  // ---------- Counter + autosize ----------
  $$('[data-count]').forEach(function (ta) {
    var out = document.querySelector('[data-count-for="' + ta.id + '"]');
    var upd = function () {
      if (out) out.textContent = ta.value.length;
      if (ta.hasAttribute('data-autosize')) { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 4 + 'px'; }
    };
    ta.addEventListener('input', upd); upd();
  });

  // ---------- Touch spin ----------
  $$('[data-spin]').forEach(function (g) {
    var inp = g.querySelector('input');
    var step = function (d) { var v = (+inp.value || 0) + d; v = Math.max(+inp.min || -Infinity, Math.min(+inp.max || Infinity, v)); inp.value = v; };
    g.querySelector('[data-spin-dec]').addEventListener('click', function () { step(-1); });
    g.querySelector('[data-spin-inc]').addEventListener('click', function () { step(1); });
  });

  // ---------- Image preview ----------
  $$('[data-preview-target]').forEach(function (inp) {
    inp.addEventListener('change', function () {
      var img = document.querySelector(inp.getAttribute('data-preview-target'));
      var f = inp.files && inp.files[0];
      if (!img || !f) return;
      img.src = URL.createObjectURL(f);
      img.style.display = 'block';
    });
  });
})();
