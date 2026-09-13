/* SiRIUS Lab site: progressive enhancement only.
   Everything below is optional; the page reads and navigates fully without it. */
(function () {
  'use strict';

  /* Footer year ---------------------------------------------------------- */
  var yearEl = document.getElementById('y');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* Mobile navigation ---------------------------------------------------- */
  var toggle = document.getElementById('navToggle');
  var navList = document.getElementById('navLinks');

  function setMenu(open) {
    if (!toggle || !navList) { return; }
    navList.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.lastChild.textContent = open ? ' Close' : ' Menu';
  }

  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    navList.addEventListener('click', function (event) {
      if (event.target.closest('a')) { setMenu(false); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (toggle.getAttribute('aria-expanded') === 'true' &&
          !navList.contains(event.target) && !toggle.contains(event.target)) {
        setMenu(false);
      }
    });
  }

  /* Deep links into collapsed research areas ----------------------------- */
  function revealHashTarget() {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) { return; }
    var target;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { target = null; }
    if (!target) { return; }

    // The masthead is sticky, so a hash to the page top must scroll explicitly.
    if (target.id === 'top') {
      window.scrollTo({ top: 0 });
      return;
    }

    // Open any <details> that contains (or is) the target.
    var node = target;
    while (node && node !== document.body) {
      if (node.tagName === 'DETAILS' && !node.open) { node.open = true; }
      node = node.parentElement;
    }

    // If a publication filter hides the target, clear the filter first.
    if (target.closest('.pub, .pub-year') && typeof clearPubFilters === 'function' && filtersActive()) {
      clearPubFilters();
    }

    // Re-scroll after layout changes so the target is actually in view.
    window.requestAnimationFrame(function () {
      target.scrollIntoView({ block: 'start' });
    });
  }

  /* Publication search and year filter ----------------------------------- */
  var tools = document.getElementById('pubTools');
  var searchInput = document.getElementById('pubSearch');
  var countEl = document.getElementById('pubCount');
  var resetBtn = document.getElementById('pubReset');
  var chips = tools ? Array.prototype.slice.call(tools.querySelectorAll('.chip')) : [];
  var pubs = Array.prototype.slice.call(document.querySelectorAll('.pub'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.pub-year'));
  var activeYear = 'all';
  var total = pubs.length;

  function normalize(text) {
    return (text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function filtersActive() {
    return activeYear !== 'all' || (searchInput && searchInput.value.trim() !== '');
  }

  function applyPubFilters() {
    if (!tools) { return; }
    var query = normalize(searchInput ? searchInput.value.trim() : '');
    var shown = 0;

    pubs.forEach(function (pub) {
      var yearOk = activeYear === 'all' || pub.getAttribute('data-year') === activeYear;
      var textOk = !query || normalize(pub.textContent).indexOf(query) !== -1;
      var visible = yearOk && textOk;
      pub.hidden = !visible;
      if (visible) { shown += 1; }
    });

    groups.forEach(function (group) {
      var anyVisible = group.querySelector('.pub:not([hidden])') !== null;
      group.hidden = !anyVisible;
    });

    if (countEl) {
      countEl.textContent = shown === 0
        ? 'No publications match. Try another term or clear the filters.'
        : 'Showing ' + shown + ' of ' + total + ' publications';
    }
    if (resetBtn) { resetBtn.hidden = !filtersActive(); }
  }

  function setYear(year) {
    activeYear = year;
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-year') === year ? 'true' : 'false');
    });
    applyPubFilters();
  }

  function clearPubFilters() {
    if (searchInput) { searchInput.value = ''; }
    setYear('all');
  }

  if (tools && pubs.length) {
    tools.hidden = false;
    if (searchInput) { searchInput.addEventListener('input', applyPubFilters); }
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () { setYear(chip.getAttribute('data-year')); });
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        clearPubFilters();
        if (searchInput) { searchInput.focus(); }
      });
    }
    applyPubFilters();
  }

  /* Any in-page link to a hidden or collapsed target should reveal it. ---- */
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) { return; }
    var id = link.getAttribute('href').slice(1);
    if (!id) { return; }
    var target = document.getElementById(id);
    if (!target) { return; }
    // Let the browser update the hash, then reveal.
    window.setTimeout(revealHashTarget, 0);
  });

  window.addEventListener('hashchange', revealHashTarget);
  revealHashTarget();
})();
