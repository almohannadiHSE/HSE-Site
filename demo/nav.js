/* Back button and scroll lock (lite, 1 Dec 2026): same behavior - an open menu, search,
   viewer or dialog takes one history entry, so Back closes it first - but explicit hooks
   (clicks, keys, hash changes) instead of any MutationObserver, which caused scroll jank
   on mid-range phones (Ali, 1 Dec). */
(function () {
  var pushed = false, pushHash = '', ignoring = false, SEL = '.menu.open, .srch:not([hidden]), .lb, .vid-modal, .inst-pop, [role=dialog], body > div[style*="99999"]';
  var root = document.documentElement, base = location.pathname + location.search;
  function open() { return [].slice.call(document.querySelectorAll(SEL)).filter(function (el) { return !(el.id === 'srch' && !el.querySelector('#srch-res a, #srch-res p')); }); }
  function closeAll() {
    var b = document.getElementById('burger'), m = document.getElementById('menu'), s = document.getElementById('srch'), sb = document.getElementById('srch-btn');
    if (m && m.classList.contains('open') && b) b.click();
    if (s && !s.hidden && sb) sb.click();
    open().forEach(function (el) {
      var v = el.querySelector('video'); if (v) try { v.pause(); } catch (e) {}
      var c = [].slice.call(el.querySelectorAll('button')).filter(function (x) { return /close|\u0625\u063a\u0644\u0627\u0642|\u092c\u0902\u0926|\u09ac\u09a8\u09cd\u09a7|\u00d7|\u2715/i.test((x.getAttribute('aria-label') || '') + x.textContent); })[0];
      if (c) c.click();
      if (document.contains(el)) el.remove();
    });
  }
  function sync() {
    var n = open().length;
    root.classList.toggle('ov-lock', n > 0); document.body.classList.toggle('ov-lock', n > 0);
    if (n > 0 && !pushed) { history.pushState({ ov: 1 }, '', location.href); pushed = true; pushHash = location.hash; }
    else if (n === 0 && pushed) { pushed = false; if (location.hash === pushHash) { ignoring = true; history.back(); } }
  }
  /* explicit hooks: any tap or key that can open/close a menu, search or popup re-checks state once, shortly after */
  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(sync, 50); }
  document.addEventListener('click', soon, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') soon(); }, true);
  window.addEventListener('hashchange', soon);
  window.addEventListener('popstate', function () {
    if (ignoring) { ignoring = false; return; }
    if (pushed) { pushed = false; closeAll(); sync(); }
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#/"]');
    if (!a || !pushed) return;
    e.preventDefault(); pushed = false;
    history.replaceState({ hse: 1 }, '', base + a.getAttribute('href'));
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }, true);
  if (!history.state) {
    var h = location.hash;
    if (h && h !== '#' && h !== '#/') { history.replaceState({ hse: 1 }, '', base + '#/'); history.pushState({ hse: 1 }, '', base + h); }
    else history.replaceState({ hse: 1 }, '');
  }
  /* Overscroll gesture (v170): with the menu open, scroll to its end, settle, then one more deliberate pull closes the menu and goes Home. */
  (function () {
    var menu = document.getElementById('menu'); if (!menu) return;
    var rest = false, armed = false, y0 = 0, pulled = 0, timer = null;
    function overlay() { return menu.classList.contains('open') && getComputedStyle(menu).position === 'absolute'; }
    function atBottom() { return menu.scrollHeight - menu.scrollTop - menu.clientHeight < 4; }
    function armCheck() {
      rest = false; clearTimeout(timer);
      timer = setTimeout(function () { rest = overlay() && atBottom(); }, 220);
    }
    function goHome() {
      var b = document.getElementById('burger');
      pushed = false;
      menu.classList.remove('open');
      if (b) b.setAttribute('aria-expanded', 'false');
      history.replaceState({ hse: 1 }, '', base + '#/');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#burger, #menu a, #home-btn')) armCheck(); }, true);
    menu.addEventListener('scroll', armCheck, { passive: true });
    menu.addEventListener('touchstart', function (e) {
      if (!overlay()) { armed = false; return; }
      armed = rest && atBottom();
      y0 = e.touches[0].clientY; pulled = 0;
    }, { passive: true });
    menu.addEventListener('touchmove', function (e) {
      if (!armed) return;
      if (!atBottom()) { armed = false; return; }
      var dy = y0 - e.touches[0].clientY;
      if (dy > 0) pulled = Math.max(pulled, dy);
      if (pulled > 70) { armed = false; rest = false; goHome(); }
    }, { passive: true });
    menu.addEventListener('touchend', function () { armed = false; armCheck(); }, { passive: true });
  })();
})();
