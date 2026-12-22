/**
 * Peekora – icon browser: renders an icon set with search, paging and
 * click-to-copy. Icon names come from assets/js/data/icons-*.js
 */
(function () {
  'use strict';

  var grid = document.querySelector('[data-icon-grid]');
  if (!grid || !window.PK_ICONS) return;

  var set = grid.getAttribute('data-icon-grid');
  var all = window.PK_ICONS[set] || [];
  var search = document.querySelector('[data-icon-search]');
  var count = document.querySelector('[data-icon-count]');
  var more = document.querySelector('[data-icon-more]');
  var PAGE = 240;
  var shown = PAGE;
  var list = all;

  var kebab = function (s) { return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').replace(/([a-zA-Z])(\d)/g, '$1-$2').toLowerCase(); };

  function markup(name) {
    switch (set) {
      case 'feather': return '<i data-feather="' + name + '"></i>';
      case 'lucide': return '<i data-lucide="' + kebab(name) + '"></i>';
      case 'bootstrap': return '<i class="bi bi-' + name + '"></i>';
      case 'remix': return '<i class="ri-' + name + '"></i>';
      case 'tabler': return '<i class="ti ti-' + name + '"></i>';
      case 'phosphor': return '<i class="ph ph-' + name + '"></i>';
      case 'fontawesome': return '<i class="' + name + '"></i>';
      case 'flags': return '<span class="fi fi-' + name + '"></span>';
    }
    return '';
  }

  function label(name) {
    if (set === 'lucide') return kebab(name);
    if (set === 'fontawesome') return name.replace('fa-solid fa-', '').replace('fa-regular fa-', 'regular ').replace('fa-brands fa-', 'brand ');
    return name;
  }

  function render() {
    var frag = document.createDocumentFragment();
    list.slice(0, shown).forEach(function (name) {
      var b = document.createElement('button');
      b.type = 'button';
      b.title = 'Copy ' + label(name);
      if (set === 'lucide') {
        var icon = window.lucide && lucide.icons[name] ? lucide.createElement(lucide.icons[name]) : null;
        if (icon) b.appendChild(icon);
      } else {
        b.innerHTML = markup(name);
      }
      var s = document.createElement('span');
      s.textContent = label(name);
      b.appendChild(s);
      b.addEventListener('click', function () { copy(markup(name), b); });
      frag.appendChild(b);
    });
    grid.innerHTML = '';
    grid.appendChild(frag);
    if (set === 'feather' && window.feather) feather.replace({ 'stroke-width': 2 });
    count.textContent = list.length.toLocaleString();
    more.hidden = shown >= list.length;
  }

  function copy(text, btn) {
    var done = function () {
      btn.classList.add('is-copied');
      var s = btn.querySelector('span');
      var old = s.textContent;
      s.textContent = 'Copied!';
      setTimeout(function () { btn.classList.remove('is-copied'); s.textContent = old; }, 1100);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    else { fallback(text); done(); }
  }
  function fallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    ta.remove();
  }

  var timer;
  search.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var q = search.value.trim().toLowerCase();
      list = q ? all.filter(function (n) { return label(n).indexOf(q) > -1; }) : all;
      shown = PAGE;
      render();
    }, 150);
  });
  more.addEventListener('click', function () { shown += PAGE; render(); });

  render();
})();
