(function () {
  document.documentElement.classList.add('js');

  /* Old single-page anchors (/#insights, /#contact…) now point to the new pages */
  var old = { '#expertise': 'about/', '#experience': 'about/experience/', '#pm': 'about/delivery/', '#research': 'research/', '#insights': 'research/articles/', '#contact': 'contact/' };
  if (document.body.classList.contains('home') && old[location.hash]) { location.replace(old[location.hash]); }

  var menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  if (menu && nav) {
    menu.addEventListener('click', function () {
      menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
    });
  }

  /* Submenus: arrow button for touch and keyboard, hover on desktop */
  var subs = document.querySelectorAll('.has-sub');
  function setSub(li, open) { li.classList.toggle('open', open); li.querySelector('.sub-toggle').setAttribute('aria-expanded', String(open)); }
  subs.forEach(function (li) {
    li.querySelector('.sub-toggle').addEventListener('click', function () {
      var open = !li.classList.contains('open');
      subs.forEach(function (o) { setSub(o, false); });
      li.classList.remove('closed'); setSub(li, open);
    });
    li.addEventListener('mouseleave', function () { li.classList.remove('closed'); if (window.innerWidth > 1100) setSub(li, false); });
    li.addEventListener('focusout', function (e) { if (window.innerWidth > 1100 && !li.contains(e.relatedTarget)) { li.classList.remove('closed'); setSub(li, false); } });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    subs.forEach(function (li) { if (li.matches(':hover, :focus-within, .open')) { setSub(li, false); li.classList.add('closed'); } });
  });

  /* Local preview (files opened from disk): point folder links to index.html */
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!/^[a-z]+:|^#/i.test(h)) a.setAttribute('href', h.replace(/^([^?#]*\/)(?=[?#]|$)/, '$1index.html'));
    });
  }

  /* Language switch keeps the current section */
  document.querySelectorAll('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () { if (location.hash) a.href = a.href.split('#')[0] + location.hash; });
  });

  /* Term explanations: hover, keyboard focus, click or tap; Escape closes */
  var terms = document.querySelectorAll('.term');
  function set(t, open) { t.classList.toggle('open', open); var tip = t.querySelector('.term-tip'); tip.style.transform = ''; if (open) { var over = tip.getBoundingClientRect().right - document.documentElement.clientWidth + 12; if (over > 0) tip.style.transform = 'translateX(-' + over + 'px)'; } t.querySelector('button').setAttribute('aria-expanded', String(open)); }
  function closeAll(except) { terms.forEach(function (t) { if (t !== except) set(t, false); }); }
  terms.forEach(function (t) {
    var b = t.querySelector('button');
    function show() { closeAll(t); set(t, true); }
    b.addEventListener('click', show);
    b.addEventListener('focus', show);
    b.addEventListener('blur', function () { set(t, false); });
    t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(); });
    t.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') set(t, false); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.term')) closeAll(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeAll();
    if (nav && nav.classList.contains('open')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.focus(); }
  });

  var form = document.getElementById('contact-form');
  if (form) {
    var topic = new URLSearchParams(location.search).get('topic');
    if (['professional', 'consulting', 'training', 'research'].indexOf(topic) > -1) form.elements.topic.value = topic;
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      status.textContent = form.dataset.sending;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); status.textContent = form.dataset.ok; })
        .catch(function () { status.textContent = form.dataset.error; });
    });
  }
})();
