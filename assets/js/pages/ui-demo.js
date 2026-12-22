/**
 * Peekora – component demo cards: Preview / Code tabs + copy button.
 */
(function () {
  'use strict';

  document.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-demo-tab]');
    if (tab) {
      var card = tab.closest('.pk-demo');
      var mode = tab.getAttribute('data-demo-tab');
      card.querySelectorAll('[data-demo-tab]').forEach(function (b) { b.classList.toggle('active', b === tab); });
      card.querySelector('.pk-demo__preview').hidden = mode !== 'preview';
      card.querySelector('.pk-demo__code').hidden = mode !== 'code';
      return;
    }

    var copy = e.target.closest('[data-demo-copy]');
    if (copy) {
      var text = copy.parentElement.querySelector('code').textContent;
      var done = function () {
        var old = copy.innerHTML;
        copy.textContent = 'Copied!';
        setTimeout(function () { copy.innerHTML = old; }, 1400);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
      } else { fallback(text); done(); }
    }
  });

  function fallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (err) { /* ignore */ }
    ta.remove();
  }
  window.PeekoraCopy = fallback;
})();
