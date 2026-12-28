/* In-app PDF viewer (v288). A .pdf link is the phone's decision: installed app (PWA), in-app browsers and some
   phones download it instead of showing it. This opens the file inside the site, so a permit is read, not saved.
   pdf.js is loaded the first time a document is opened, never on page load. Every open button keeps its href,
   so if this cannot run the file still opens the old way. Download buttons are left alone. */
(function () {
  var M = {
    en: { cl: 'Close', ld: 'Opening the file...', pg: 'Page', of: 'of', br: 'Open in browser', dl: 'Download', er: 'Could not show the file here. Opening it in the browser...', doc: 'Document' },
    ar: { cl: 'إغلاق', ld: 'جارٍ فتح الملف...', pg: 'صفحة', of: 'من', br: 'فتح في المتصفح', dl: 'تحميل', er: 'تعذر عرض الملف هنا. سيتم فتحه في المتصفح...', doc: 'مستند' }
  };
  function L() { return M[document.documentElement.lang] || M.en; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var lib = null;
  function loadLib() {
    if (lib) return lib;
    lib = new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = 'assets/pdfjs/pdf.min.js';
      s.onload = function () {
        try {
          if (!window.pdfjsLib) return no(new Error('no lib'));
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdfjs/pdf.worker.min.js';
          ok(window.pdfjsLib);
        } catch (e) { no(e); }
      };
      s.onerror = function () { no(new Error('load failed')); };
      document.head.appendChild(s);
    });
    return lib;
  }

  var root = null;
  function close() {
    if (root) root.remove();
    root = null;
    document.documentElement.classList.remove('pdfv-on');
  }
  function build(title, url) {
    var t = L();
    if (root) root.remove();
    root = document.createElement('div');
    root.id = 'pdfv';
    root.setAttribute('dir', document.documentElement.lang === 'ar' ? 'rtl' : 'ltr');
    root.innerHTML = '<div class="pdfv-bar"><span class="pdfv-t">' + esc(title || t.doc) + '</span><button type="button" class="pdfv-x" aria-label="' + esc(t.cl) + '">\u2715</button></div>' +
      '<div class="pdfv-sub"><span class="pdfv-n">' + esc(t.ld) + '</span><a class="pdfv-br" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(t.br) + '</a><a class="pdfv-dl" href="' + esc(url) + '" download>' + esc(t.dl) + '</a></div>' +
      '<div class="pdfv-body"><p class="pdfv-msg">' + esc(t.ld) + '</p></div>';
    document.body.appendChild(root);
    document.documentElement.classList.add('pdfv-on');
    root.querySelector('.pdfv-x').addEventListener('click', close);
    return root;
  }
  document.addEventListener('keydown', function (e) { if ((e.key === 'Escape' || e.keyCode === 27) && root) close(); });

  function fail(url) {
    var t = L();
    if (root) {
      var b = root.querySelector('.pdfv-body');
      if (b) b.innerHTML = '<p class="pdfv-msg">' + esc(t.er) + '</p>';
    }
    setTimeout(function () { location.href = url; }, 600);
  }

  function render(lx, url, box) {
    return lx.getDocument({ url: url, isEvalSupported: false, disableRange: true, disableStream: true }).promise.then(function (doc) {
      var n = doc.numPages, cnt = root && root.querySelector('.pdfv-n');
      box.innerHTML = '';
      function page(k) {
        if (!root || k > n) return Promise.resolve();
        if (cnt) cnt.textContent = L().pg + ' ' + k + ' ' + L().of + ' ' + n;
        return doc.getPage(k).then(function (p) {
          var v0 = p.getViewport({ scale: 1 });
          var w = Math.min((box.clientWidth || 360) - 4, 1000);
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          var v = p.getViewport({ scale: (w * dpr) / v0.width });
          var c = document.createElement('canvas');
          c.className = 'pdfv-c';
          c.width = Math.round(v.width); c.height = Math.round(v.height);
          var wrap = document.createElement('div');
          wrap.className = 'pdfv-p';
          wrap.appendChild(c);
          box.appendChild(wrap);
          return p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () { return page(k + 1); });
        });
      }
      return page(1);
    });
  }

  function open(url, title) {
    var r = build(title, url), box = r.querySelector('.pdfv-body');
    loadLib().then(function (lx) { return render(lx, url, box); }).catch(function () { fail(url); });
  }

  /* Every same-site PDF link opens here, except the download buttons and the share button. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('download') || a.hasAttribute('data-share') || a.hasAttribute('data-nov')) return;
    var h = a.getAttribute('href') || '';
    if (!/\.pdf$/i.test(h.split('#')[0].split('?')[0])) return;
    if (a.host && a.host !== location.host) return;
    e.preventDefault();
    var card = a.closest('.ro-doc'), ti = '';
    if (card) { var h3 = card.querySelector('h3'); ti = h3 ? h3.textContent.replace(/\s+/g, ' ').trim() : ''; }
    open(new URL(h, location.href).href, ti);
  }, true);
})();
