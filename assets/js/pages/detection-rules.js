/**
 * Peekora – Detection Rules: toggles, sensitivity slider, add-rule modal.
 */
(function () {
  'use strict';

  // Dim a rule when switched off
  document.addEventListener('change', function (e) {
    if (e.target.matches('[data-rule-toggle]')) {
      var row = e.target.closest('.pk-rule');
      if (row) row.classList.toggle('is-off', !e.target.checked);
    }
  });

  // Sensitivity slider
  var sense = document.querySelector('[data-sense]');
  var label = document.querySelector('[data-sense-value]');
  var help = document.querySelector('[data-sense-help]');
  var LEVELS = {
    1: ['Relaxed', 'Fewer agent labels. Only very clear automation is flagged.'],
    2: ['Balanced', 'Good for most stores. Agents are labelled when at least two signals agree.'],
    3: ['Strict', 'Flags anything unusual. Expect more sessions to review by hand.']
  };
  if (sense) {
    sense.addEventListener('input', function () {
      var l = LEVELS[sense.value];
      label.textContent = l[0];
      help.textContent = l[1];
    });
  }

  // Add rule (demo: appends a new row)
  var form = document.querySelector('[data-rule-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#ruleName').value.trim() || 'New rule';
      var signal = form.querySelector('#ruleSignal').value;
      var action = form.querySelector('#ruleAction').value;
      var on = form.querySelector('#ruleOn').checked;
      var list = document.querySelector('.pk-rule').parentElement;

      var row = document.createElement('div');
      row.className = 'pk-rule' + (on ? '' : ' is-off');
      row.innerHTML =
        '<span class="pk-rule__grip"><i data-feather="menu"></i></span>' +
        '<span class="pk-rule__ico bg-yellow"><i data-feather="star"></i></span>' +
        '<div class="pk-rule__body"><b></b><small>Custom rule using ' + signal.toLowerCase() + '.</small><div class="pk-rule__meta"><span class="pk-chip pk-chip--sm">Custom</span><span class="pk-chip pk-chip--sm">' + signal + '</span></div></div>' +
        '<span class="pk-rule__action pk-chip pk-chip--outline pk-chip--sm">' + action + '</span>' +
        '<div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" role="switch" data-rule-toggle' + (on ? ' checked' : '') + '></div>';
      row.querySelector('b').textContent = name; // safe text
      row.querySelector('[data-rule-toggle]').setAttribute('aria-label', 'Enable ' + name);
      list.appendChild(row);
      if (window.feather) window.feather.replace({ 'stroke-width': 2.2 });

      form.reset();
      var modal = window.bootstrap && bootstrap.Modal.getInstance(document.getElementById('ruleModal'));
      if (modal) modal.hide();
    });
  }
})();
