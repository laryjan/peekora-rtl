/**
 * Peekora – auth & utility pages: validation, password toggle/strength,
 * OTP inputs and countdown.
 */
(function () {
  'use strict';

  // Bootstrap-style validation (demo: no real submit)
  document.querySelectorAll('[data-auth-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.add('was-validated');
      if (form.checkValidity()) {
        var btn = form.querySelector('[type="submit"]');
        if (btn) {
          btn.disabled = true;
          btn.innerHTML = '<span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Please wait…';
          setTimeout(function () { window.location.href = 'index-2.html'; }, 900);
        }
      }
    });
  });

  // Show / hide password
  document.querySelectorAll('[data-pass-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = btn.parentElement.querySelector('input');
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      btn.innerHTML = '<i data-feather="' + (show ? 'eye-off' : 'eye') + '"></i>';
      if (window.feather) feather.replace({ 'stroke-width': 2.2 });
    });
  });

  // Password strength meter
  document.querySelectorAll('[data-strength]').forEach(function (input) {
    var bar = input.closest('form').querySelector('[data-strength-bar]');
    if (!bar) return;
    input.addEventListener('input', function () {
      var v = input.value, s = 0;
      if (v.length >= 8) s++;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
      if (/\d/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v)) s++;
      bar.setAttribute('data-level', v ? Math.max(1, s) : 0);
    });
  });

  // OTP: auto-advance + paste
  document.querySelectorAll('[data-otp]').forEach(function (wrap) {
    var inputs = wrap.querySelectorAll('input');
    inputs.forEach(function (inp, i) {
      inp.addEventListener('input', function () {
        inp.value = inp.value.replace(/\D/g, '').slice(0, 1);
        if (inp.value && inputs[i + 1]) inputs[i + 1].focus();
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !inp.value && inputs[i - 1]) inputs[i - 1].focus();
      });
      inp.addEventListener('paste', function (e) {
        var text = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
        if (!text) return;
        e.preventDefault();
        inputs.forEach(function (x, j) { x.value = text[j] || ''; });
        (inputs[Math.min(text.length, inputs.length) - 1] || inp).focus();
      });
    });
  });

  // Countdown
  var cd = document.querySelector('[data-countdown]');
  if (cd) {
    var end = new Date(cd.getAttribute('data-countdown')).getTime();
    var set = function (k, v) { var el = cd.querySelector('[data-cd="' + k + '"]'); if (el) el.textContent = String(v).padStart(2, '0'); };
    var tick = function () {
      var diff = Math.max(0, end - Date.now());
      set('d', Math.floor(diff / 864e5));
      set('h', Math.floor(diff / 36e5) % 24);
      set('m', Math.floor(diff / 6e4) % 60);
      set('s', Math.floor(diff / 1e3) % 60);
    };
    tick();
    setInterval(tick, 1000);
  }

  // Notify form
  var notify = document.querySelector('[data-notify-form]');
  if (notify) {
    notify.addEventListener('submit', function (e) {
      e.preventDefault();
      notify.innerHTML = '<div class="alert alert-success w-100 mb-0"><i data-feather="check-circle"></i> Thanks! We will email you at launch.</div>';
      if (window.feather) feather.replace({ 'stroke-width': 2.2 });
    });
  }
})();
