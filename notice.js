(function () {
  function lang() { try { return localStorage.getItem('hse-lang') || 'en'; } catch (e) { return 'en'; } }
  var box, cfg;
  function render() {
    if (!cfg || !cfg.on) return;
    var l = lang(), tx = (cfg.text && (cfg.text[l] || cfg.text.en)) || '';
    if (!tx) return;
    if (!box) {
      box = document.createElement('div'); box.id = 'notice'; box.setAttribute('role', 'status');
      var st = document.querySelector('.stick'); st.parentNode.insertBefore(box, st);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { box.classList.toggle('paused', !es[0].isIntersecting); }, { threshold: 0 }).observe(box);
      box.addEventListener('click', function () {
      box.classList.toggle('paused');
      if (cfg.link) window.open(cfg.link, '_blank', 'noopener');
    });
    if (cfg.link) { box.style.cursor = 'pointer'; box.setAttribute('role', 'link'); box.title = tx; }
    }
    box.innerHTML = '<span class="nt-track"></span>';
    var tr = box.firstChild; tr.textContent = tx; tr.dir = /[\u0600-\u06FF]/.test(tx) ? 'rtl' : 'ltr';
    var w = tr.scrollWidth + box.clientWidth;
    tr.style.animationDuration = Math.max(8, Math.round(w / 55)) + 's';
  }
  fetch('notice.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (c) {
    cfg = c; render();
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.lang')) setTimeout(render, 50); });
  }).catch(function () {});
})();
