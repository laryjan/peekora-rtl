/**
 * Peekora – DataTables setup.
 */
(function () {
  'use strict';
  var el = document.getElementById('dtSessions');
  if (!el || !window.DataTable) return;

  new DataTable(el, {
    pageLength: 10,
    lengthMenu: [5, 10, 25, 50],
    order: [[6, 'desc']],
    language: {
      search: '',
      searchPlaceholder: 'Search sessions…',
      lengthMenu: '_MENU_ per page',
      info: 'Showing _START_–_END_ of _TOTAL_',
      paginate: { previous: '‹', next: '›' }
    },
    layout: {
      topStart: 'pageLength',
      topEnd: 'search',
      bottomStart: 'info',
      bottomEnd: 'paging'
    }
  });
})();
