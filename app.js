(function () {
  var S = window.SITE, app = document.getElementById('app'), menu = document.getElementById('menu');
  var lang = localStorage.getItem('hse-lang') || 'en';
  var inside = true;
  var sections = function (t) { return t.sections; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function route() { var h = location.hash.replace(/^#/, '') || '/'; return h; }
  function sha(s) { var b = new TextEncoder().encode(s); return crypto.subtle.digest('SHA-256', b).then(function (d) { return Array.from(new Uint8Array(d)).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }

  function head(t) {
    return '<section class="hero" style="background-image:linear-gradient(rgba(10,30,60,.35),rgba(10,30,60,.78)),url(assets/photo-4.jpg?v=26)"><div class="hero-in"><h1>' + esc(t.title) + '</h1><p>' + esc(t.heroTag) + '</p></div></section>' +
      '<div class="head"><p class="fact">' + esc(t.fact) + '</p><p>' + esc(t.intro) + '</p></div>';
  }
  function home(t) {
    return '<section class="blk"><div class="tiles">' + t.sections.map(function (s) { return '<a class="btn" href="#' + s[0] + '">' + esc(s[1]) + '</a>'; }).join('') +
      '<a class="btn" href="#/report">' + esc(t.navReportShort) + '</a><a class="btn" href="#/contact">' + esc(t.navContact) + '</a><a class="btn alt" href="' + esc(S.linkedinUrl) + '" target="_blank" rel="noopener">' + esc(t.linkedin) + '</a></div></section>';
  }
  function report(t) {
    return '<section class="blk"><p class="label">' + esc(t.reportLabel) + '</p><h2>' + esc(t.reportHeading) + '</h2>' +
      t.others.map(function (o) { return '<p dir="auto">' + esc(o) + '</p>'; }).join('') +
      '<p>' + esc(t.reportBody) + '</p><a class="btn" href="' + esc(S.reportUrl) + '" target="_blank" rel="noopener">' + esc(t.reportBtn) + '</a></section>';
  }
  function contact(t) {
    return '<section class="blk"><p class="label">' + esc(t.contactLabel) + '</p><h2>' + esc(t.contactHeading) + '</h2><p>' + esc(t.contactBody) + '</p><div class="note"><b>' + esc(t.placeholder) + '</b>' + esc(t.contactPh) + '<br>' + esc(t.contactPh2) + '</div><p><a class="btn" href="' + esc(S.linkedinUrl) + '" target="_blank" rel="noopener">' + esc(t.linkedin) + '</a></p></section>';
  }
  function section(t, s) {
    var url = S.links[s[0]];
    var btn = url ? '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(s[0] === '/observations' ? t.formBtn : s[0] === '/policies' ? t.openFolder : t.openLink) + '</a>' : '<div class="note"><b>' + esc(t.placeholder) + '</b>' + esc(t.linkSoon) + '</div>';
    if (s[0] === '/permits') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2>' + docCard(t, 'Internal Permit to Work', 'internal-permit-to-work.pdf') + '<div class="note" style="margin-top:18px"><b>' + esc(t.placeholder) + '</b>' + esc(s[2]) + '</div></section>';
    var warn = s[0] === '/observations' ? '<div class="note"><b>' + esc(t.formNoteTitle) + '</b>' + esc(t.formNote) + '</div>' : '';
    if (s[0] === '/ro') {
      var docs = [['853657', '31', '22-Nov-2026', '30-Nov-2026'], ['847651', '38, 39', '21-Oct-2026', '14-Dec-2026'], ['852274', '60, 61, 63, 65, 66', '15-Nov-2026', '14-Jan-2027']];
      return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + docs.map(function (d) {
        var f = 'assets/ro-permit-' + d[0] + '.pdf';
        return '<div class="ro-doc"><h3>' + esc(t.roNo) + ' ' + d[0] + '</h3>' +
          '<a class="btn" href="' + f + '" target="_blank" rel="noopener">' + esc(t.roView) + '</a> <a class="btn alt" href="' + f + '" download>' + esc(t.roDl) + '</a>' +
          '<dl class="ro-det"><div><dt>' + esc(t.roZone) + '</dt><dd>' + d[1] + '</dd></div><div><dt>' + esc(t.roNo) + '</dt><dd>' + d[0] + '</dd></div><div><dt>' + esc(t.roStart) + '</dt><dd>' + d[2] + '</dd></div><div><dt>' + esc(t.roEnd) + '</dt><dd>' + d[3] + '</dd></div></dl></div>';
      }).join('') + '</section>';
    }
    if (s[0] === '/photos') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(t.photosIntro) + '</p><div class="gal">' +
      [1, 2, 3, 4, 5, 6, 7].map(function (n) { return '<img src="assets/photo-' + n + '.jpg?v=26" alt="' + esc(t.photoAlt) + ' ' + n + '" loading="lazy" data-zoom="assets/photo-' + n + '.jpg?v=26">'; }).join('') + '</div></section>';
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + btn + warn + '</section>';
  }
  function docCard(t, title, file) {
    return '<div class="ro-doc"><h3>' + esc(title) + '</h3><a class="btn" href="assets/' + file + '" target="_blank" rel="noopener">' + esc(t.docOpen) + '</a> <a class="btn alt" href="assets/' + file + '" download>' + esc(t.docDl) + '</a></div>';
  }
  function tbt(t, s) {
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(t.tbtIntro) + '</p>' +
      S.tbt.map(function (x) { var ti = x[lang] || x.en; return '<div class="tbt"><p class="label">' + esc(t.tbtSheet) + ' ' + x.id + '</p><h3 style="text-transform:none;font-size:18px;color:var(--navy)">' + esc(ti) + '</h3><img src="' + x.src + '" alt="' + esc(ti) + '" data-zoom="' + x.src + '"><p class="cap">' + esc(t.tbtTap) + ' <a class="dl" href="' + x.src + '" download>' + esc(t.dl) + '</a></p></div>'; }).join('') + docCard(t, 'STARRT Talk (Safety Task Analysis Risk Reduction Talk)', 'starrt-talk.pdf') + docCard(t, 'Tool Box Talk sheet (RF002)', 'tool-box-talk.pdf') +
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
    menu.innerHTML = items.map(function (i) { return '<a href="#' + i[0] + '"' + (i[0] === r ? ' class="cur"' : '') + '>' + esc(i[1]) + '</a>'; }).join('');
    var body, sec = t.sections.filter(function (s) { return s[0] === r; })[0];
    if (r === '/report') body = report(t);
    else if (r === '/contact') body = contact(t);
    else if (sec) body = (r === '/tbt' ? tbt(t, sec) : section(t, sec));
    else body = home(t);
    app.innerHTML = ((r === '/report' || r === '/contact' || sec) ? '' : head(t)) + body;
    document.getElementById('foot').textContent = t.closing;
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
