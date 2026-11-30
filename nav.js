/* Back button and scroll lock: an open menu, search, viewer or dialog takes one history entry, so Back closes it first. */
(function () {
  var pushed = false, pushHash = '', ignoring = false, SEL = '.menu.open, .srch:not([hidden]), .lb, .vid-modal, .inst-pop, [role=dialog], body > div[style*="99999"]';
  var root = document.documentElement, base = location.pathname + location.search;
  function open() { return [].slice.call(document.querySelectorAll(SEL)); }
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
  new MutationObserver(sync).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden'] });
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
})();
