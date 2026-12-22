/**
 * Peekora – documentation: highlight current section in the side nav.
 */
(function () {
  'use strict';
  var links = Array.prototype.slice.call(document.querySelectorAll('.pk-docs-nav .nav-link'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  links.forEach(function (l) { var t = document.querySelector(l.getAttribute('href')); if (t) io.observe(t); });
})();
