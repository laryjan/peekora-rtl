/**
 * Peekora – small helpers for Base UI demo pages.
 */
(function () {
  'use strict';
  if (!window.bootstrap) return;

  // Buttons that open a Bootstrap toast: data-toast-show="#id"
  document.querySelectorAll('[data-toast-show]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var el = document.querySelector(btn.getAttribute('data-toast-show'));
      if (el) bootstrap.Toast.getOrCreateInstance(el).show();
    });
  });
})();
