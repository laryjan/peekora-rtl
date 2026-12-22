/**
 * Peekora – table helpers: select-all checkboxes and summary tabs.
 */
(function () {
  'use strict';

  document.querySelectorAll('table').forEach(function (table) {
    var all = table.querySelector('thead input[type="checkbox"]');
    if (!all) return;
    var rows = function () { return table.querySelectorAll('tbody input[type="checkbox"]'); };

    all.addEventListener('change', function () {
      rows().forEach(function (cb) { cb.checked = all.checked; });
    });
    table.addEventListener('change', function (e) {
      if (!e.target.matches('tbody input[type="checkbox"]')) return;
      var list = Array.prototype.slice.call(rows());
      var checked = list.filter(function (cb) { return cb.checked; }).length;
      all.checked = checked === list.length;
      all.indeterminate = checked > 0 && checked < list.length;
    });
  });

  document.querySelectorAll('.pk-tabs').forEach(function (tabs) {
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      tabs.querySelectorAll('button').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
    });
  });
})();
