/* In-app PDF viewer (v290). A .pdf link is the phone's decision: the installed app (PWA), in-app browsers and
   some phones download it instead of showing it. This opens the file inside the site, so a permit is read, not saved.
   pdf.js is loaded the first time a document is opened, never on page load. Pages are drawn as they scroll into
   view, so a long scan opens at page one instead of waiting for the whole file. Every open button keeps its href,
   so if this cannot run the file still opens the old way. Download buttons are left alone. */
(function () {
  var M = {
    en: { cl: 'Close', ld: 'Opening the file', pg: 'Page', of: 'of', br: 'Open in browser', dl: 'Download', er: 'Could not show the file here. Opening it in the browser...', doc: 'Document' },
    ar: { cl: 'إغلاق', ld: 'جارٍ فتح الملف', pg: 'صفحة', of: 'من', br: 'فتح في المتصفح', dl: 'تحميل', er: 'تعذر عرض الملف هنا. سيتم فتحه في المتصفح...', doc: 'مستند' }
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
      '<div class="pdfv-body"><p class="pdfv-msg">' + esc(t.ld) + '...</p></div>';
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
    setTimeout(function () { location.href = url; }, 700);
  }

  function getDoc(lx, url, onPct) {
    var o = { url: url, isEvalSupported: false };
    if (onPct) o.onProgress = onPct;
    return lx.getDocument(o).promise.catch(function () {
      return lx.getDocument({ url: url, isEvalSupported: false, disableRange: true, disableStream: true }).promise;
    });
  }

  function render(lx, url, box) {
    var pct = 0, msg = box.querySelector('.pdfv-msg');
    function onPct(p) {
      if (!msg || !p || !p.total) return;
      var v = Math.round(p.loaded * 100 / p.total);
      if (v > pct + 4 && v < 100) { pct = v; msg.textContent = L().ld + ' ' + v + '%'; }
    }
    return getDoc(lx, url, onPct).then(function (doc) {
      if (!root) return;
      var n = doc.numPages, cnt = root.querySelector('.pdfv-n');
      var W = Math.max(280, Math.min((box.clientWidth || 360) - 6, 1000));
      var px = Math.min(W * Math.min(window.devicePixelRatio || 1, 2), 1400);
      box.innerHTML = '';
      return doc.getPage(1).then(function (p1) {
        var v1 = p1.getViewport({ scale: 1 }), ar = v1.height / v1.width, held = [];
        for (var i = 1; i <= n; i++) {
          var d = document.createElement('div');
          d.className = 'pdfv-p';
          d.dataset.p = i;
          d.style.height = Math.round(W * ar) + 'px';
          box.appendChild(d);
          held.push(d);
        }
        function upd() {
          if (!cnt || !root) return;
          var bt = box.getBoundingClientRect().top, k = 1;
          for (var i = 0; i < held.length; i++) { if (held[i].getBoundingClientRect().top - bt <= 60) k = i + 1; else break; }
          cnt.textContent = L().pg + ' ' + k + ' ' + L().of + ' ' + n;
        }
        var tmr = null;
        box.addEventListener('scroll', function () { if (tmr) return; tmr = setTimeout(function () { tmr = null; upd(); }, 120); }, { passive: true });
        function paint(d) {
          if (!d || d.dataset.done || !root) return;
          d.dataset.done = '1';
          doc.getPage(+d.dataset.p).then(function (p) {
            var v = p.getViewport({ scale: px / v1.width });
            var c = document.createElement('canvas');
            c.className = 'pdfv-c';
            c.width = Math.round(v.width); c.height = Math.round(v.height);
            return p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () {
              d.style.height = '';
              d.innerHTML = '';
              d.appendChild(c);
              upd();
            });
          }).catch(function () { d.dataset.done = ''; });
        }
        if (window.IntersectionObserver) {
          var io = new IntersectionObserver(function (es) {
            for (var k = 0; k < es.length; k++) if (es[k].isIntersecting) paint(es[k].target);
          }, { root: box, rootMargin: '700px 0px' });
          for (var j = 0; j < held.length; j++) io.observe(held[j]);
        } else {
          for (var m = 0; m < held.length; m++) paint(held[m]);
        }
        paint(held[0]);
      });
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
