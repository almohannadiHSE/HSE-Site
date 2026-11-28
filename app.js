(function () {
  var S = window.SITE, app = document.getElementById('app'), menu = document.getElementById('menu');
  var lang = localStorage.getItem('hse-lang') || 'en';
  var inside = sessionStorage.getItem('hse-in') === '1';
  var sections = function (t) { return t.sections; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function route() { var h = location.hash.replace(/^#/, '') || '/'; return h; }
  function sha(s) { var b = new TextEncoder().encode(s); return crypto.subtle.digest('SHA-256', b).then(function (d) { return Array.from(new Uint8Array(d)).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }

  function head(t) {
    return '<div class="logos"><img class="l2" src="assets/logo.png" alt="' + esc(t.logoAlt) + '"><img class="l1" src="assets/mrtc.png" alt="' + esc(t.logoAlt2) + '"></div>' +
      '<div class="head"><h1>' + esc(t.title) + '</h1><p class="fact">' + esc(t.fact) + '</p><p>' + esc(t.intro) + '</p></div>';
  }
  function about(t) {
    return '<section class="blk"><p class="label">' + esc(t.aboutLabel) + '</p><h2>' + esc(t.aboutHeading) + '</h2>' +
      t.about.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      '<h3>' + esc(t.visionTitle) + '</h3><p>' + esc(t.vision) + '</p><h3>' + esc(t.missionTitle) + '</h3><p>' + esc(t.mission) + '</p>' +
      '<h3>' + esc(t.servicesHeading) + '</h3><ul>' + t.services.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<h3>' + esc(t.certHeading) + '</h3><ul>' + t.certs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<p class="label">' + esc(t.sourceNote) + ' <a href="https://mlp-qa.com/about-us/" target="_blank" rel="noopener">' + esc(t.srcAbout) + '</a> &middot; <a href="https://mlp-qa.com/services/" target="_blank" rel="noopener">' + esc(t.srcServices) + '</a></p></section>';
  }
  function report(t) {
    return '<section class="blk"><p class="label">' + esc(t.reportLabel) + '</p><h2>' + esc(t.reportHeading) + '</h2>' +
      t.others.map(function (o) { return '<p dir="auto">' + esc(o) + '</p>'; }).join('') +
      '<p>' + esc(t.reportBody) + '</p><a class="btn" href="' + esc(S.reportUrl) + '" target="_blank" rel="noopener">' + esc(t.reportBtn) + '</a></section>';
  }
  function contact(t) {
    return '<section class="blk"><p class="label">' + esc(t.contactLabel) + '</p><h2>' + esc(t.contactHeading) + '</h2><p>' + esc(t.contactBody) + '</p><div class="note"><b>' + esc(t.placeholder) + '</b>' + esc(t.contactPh) + '<br>' + esc(t.contactPh2) + '</div></section>';
  }
  function login(t) {
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(t.loginHeading) + '</h2>' +
      '<form id="lf"><div class="field"><label for="sid">' + esc(t.staff) + '</label><input id="sid" inputmode="numeric" autocomplete="off"></div><button class="btn" type="submit">' + esc(t.signIn) + '</button></form>' +
      '<div id="lerr"></div><div class="note"><b>' + esc(t.draft) + '</b>' + esc(t.loginNote) + '</div></section>';
  }
  function section(t, s) {
    var url = S.links[s[0]];
    var btn = url ? '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(s[0] === '/observations' ? t.formBtn : s[0] === '/policies' ? t.openFolder : t.openLink) + '</a>' : '<div class="note"><b>' + esc(t.placeholder) + '</b>' + esc(t.linkSoon) + '</div>';
    var warn = s[0] === '/observations' ? '<div class="note"><b>' + esc(t.formNoteTitle) + '</b>' + esc(t.formNote) + '</div>' : '';
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + btn + warn + '</section>';
  }
  function tbt(t, s) {
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(t.tbtIntro) + '</p>' +
      S.tbt.map(function (x) { var ti = lang === 'ar' ? x.ar : x.en; return '<div class="tbt"><p class="label">' + esc(t.tbtSheet) + ' ' + x.id + '</p><h3 style="text-transform:none;font-size:18px;color:var(--navy)">' + esc(ti) + '</h3><img src="' + x.src + '" alt="' + esc(ti) + '" data-zoom="' + x.src + '"><p class="cap">' + esc(t.tbtTap) + ' <a class="dl" href="' + x.src + '" download>' + esc(t.dl) + '</a></p></div>'; }).join('') +
      '<div class="note"><b>' + esc(t.placeholder) + '</b>' + esc(s[2]) + '</div></section>';
  }
  function render() {
    var t = S.T[lang], r = route();
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('brand-text').textContent = t.brand;
    document.getElementById('burger-label').textContent = t.menu;
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
    var items = [['/', t.navAbout, false], ['/report', t.navReportShort, false]].concat(t.sections.map(function (s) { return [s[0], s[1], true]; }), [['/contact', t.navContact, false]]);
    menu.setAttribute('aria-label', t.navLabel);
    menu.innerHTML = items.map(function (i) { return '<a href="#' + i[0] + '"' + (i[0] === r ? ' class="cur"' : '') + '>' + esc(i[1]) + (i[2] ? ' <small>(' + esc(t.staffTag) + ')</small>' : '') + '</a>'; }).join('');
    var body, sec = t.sections.filter(function (s) { return s[0] === r; })[0];
    if (r === '/report') body = report(t);
    else if (r === '/contact') body = contact(t);
    else if (sec) body = inside ? (r === '/tbt' ? tbt(t, sec) : section(t, sec)) : login(t);
    else body = about(t);
    app.innerHTML = head(t) + body;
    document.getElementById('foot').textContent = t.closing;
    var lf = document.getElementById('lf');
    if (lf) lf.addEventListener('submit', function (e) {
      e.preventDefault();
      sha('hse:' + document.getElementById('sid').value.trim()).then(function (h) {
        if (h === S.hash) { inside = true; sessionStorage.setItem('hse-in', '1'); render(); }
        else document.getElementById('lerr').innerHTML = '<div class="note danger"><b>' + esc(t.badTitle) + '</b>' + esc(t.bad) + '</div>';
      });
    });
    app.querySelectorAll('img[data-zoom]').forEach(function (im) { im.addEventListener('click', function () {
      var lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = '<img src="' + im.dataset.zoom + '" alt="' + esc(im.alt) + '"><button type="button">' + esc(t.close) + '</button>';
      lb.addEventListener('click', function () { lb.remove(); }); document.body.appendChild(lb);
    }); });
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { lang = b.dataset.lang; localStorage.setItem('hse-lang', lang); render(); }); });
  document.getElementById('burger').addEventListener('click', function () { var o = menu.classList.toggle('open'); this.setAttribute('aria-expanded', o); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.classList.remove('open'); });
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });
  render();
})();
