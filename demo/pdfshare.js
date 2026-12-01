/* Share a PDF as a file where the device allows it, else its link. */
(function () {
  var M = { en: ['Link copied', 'Could not share'], ar: ['\u062a\u0645 \u0646\u0633\u062e \u0627\u0644\u0631\u0627\u0628\u0637', '\u062a\u0639\u0630\u0631\u062a \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629'], hi: ['\u0932\u093f\u0902\u0915 \u0915\u0949\u092a\u0940 \u0939\u0941\u0906', '\u0936\u0947\u092f\u0930 \u0928\u0939\u0940\u0902 \u0939\u094b \u0938\u0915\u093e'], bn: ['\u09b2\u09bf\u0982\u0995 \u0995\u09aa\u09bf \u09b9\u09af\u09bc\u09c7\u099b\u09c7', '\u09b6\u09c7\u09af\u09bc\u09be\u09b0 \u0995\u09b0\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf'] };
  M.ur = ['لنک کاپی ہو گیا', 'شیئر نہیں ہو سکا'];
  function L() { return M[document.documentElement.lang] || M.en; }
  function toast(m) { var o = document.getElementById('shr-toast'); if (o) o.remove(); var d = document.createElement('div'); d.id = 'shr-toast'; d.setAttribute('role', 'status'); d.textContent = m; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2200); }
  function copy(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
    return new Promise(function (ok, no) { var x = document.createElement('textarea'); x.value = t; x.style.position = 'fixed'; x.style.opacity = '0'; document.body.appendChild(x); x.select(); var r = false; try { r = document.execCommand('copy'); } catch (e) {} x.remove(); r ? ok() : no(); });
  }
  function link(url, title) {
    if (navigator.share) return navigator.share({ title: title, url: url }).catch(function (e) { if (e && e.name !== 'AbortError') toast(L()[1]); });
    return copy(url).then(function () { toast(L()[0]); }, function () { toast(url); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-share]'); if (!b || b.disabled) return;
    e.preventDefault();
    var url = new URL(b.dataset.share, location.href).href, title = b.dataset.t || 'HSE', name = url.split('/').pop().split('?')[0];
    if (!(navigator.canShare && navigator.share && window.File)) { link(url, title); return; }
    b.disabled = true;
    fetch(url).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (bl) {
      var f = new File([bl], name, { type: 'application/pdf' });
      if (!navigator.canShare({ files: [f] })) throw 1;
      return navigator.share({ files: [f], title: title }).catch(function (er) { if (er && er.name === 'AbortError') return; throw er; });
    }).catch(function () { return link(url, title); }).then(function () { b.disabled = false; }, function () { b.disabled = false; });
  });
})();
