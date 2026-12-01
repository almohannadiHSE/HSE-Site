/* Offline help: banner, queued suggestions, save-PDF-for-offline buttons. */
(function () {
  var T = {
    en: { upd: 'New version available. Tap to update.', save: 'Save for offline', ing: 'Saving...', on: 'Saved offline', date: 'Saved on', rm: 'Remove', warn: 'Saved copy. Check online that this permit is still valid.', err: 'Could not save. Check your connection.', off: 'You are offline. The site and saved files still work.', q: 'No signal. Your suggestion is saved and will be sent automatically when you are online.', wait: 'waiting to send' },
    ar: { upd: 'يوجد إصدار جديد. اضغط للتحديث.', save: '\u062d\u0641\u0638 \u0644\u0644\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0628\u062f\u0648\u0646 \u0627\u0646\u062a\u0631\u0646\u062a', ing: '\u062c\u0627\u0631\u064a \u0627\u0644\u062d\u0641\u0638...', on: '\u062a\u0645 \u0627\u0644\u062d\u0641\u0638 \u0628\u062f\u0648\u0646 \u0627\u0646\u062a\u0631\u0646\u062a', date: '\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u062d\u0641\u0638', rm: '\u062d\u0630\u0641', warn: '\u0646\u0633\u062e\u0629 \u0645\u062d\u0641\u0648\u0638\u0629. \u062a\u0623\u0643\u062f \u0648\u0623\u0646\u062a \u0645\u062a\u0635\u0644 \u0623\u0646 \u0647\u0630\u0627 \u0627\u0644\u062a\u0635\u0631\u064a\u062d \u0645\u0627 \u0632\u0627\u0644 \u0633\u0627\u0631\u064a\u0627.', err: '\u062a\u0639\u0630\u0631 \u0627\u0644\u062d\u0641\u0638. \u062a\u0623\u0643\u062f \u0645\u0646 \u0627\u0644\u0627\u062a\u0635\u0627\u0644.', off: '\u0644\u0627 \u064a\u0648\u062c\u062f \u0627\u062a\u0635\u0627\u0644. \u0627\u0644\u0645\u0648\u0642\u0639 \u0648\u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0627\u0644\u0645\u062d\u0641\u0648\u0638\u0629 \u062a\u0639\u0645\u0644.', q: '\u0644\u0627 \u062a\u0648\u062c\u062f \u0625\u0634\u0627\u0631\u0629. \u062a\u0645 \u062d\u0641\u0638 \u0627\u0642\u062a\u0631\u0627\u062d\u0643 \u0648\u0633\u064a\u0631\u0633\u0644 \u062a\u0644\u0642\u0627\u0626\u064a\u0627 \u0639\u0646\u062f \u0639\u0648\u062f\u0629 \u0627\u0644\u0627\u062a\u0635\u0627\u0644.', wait: '\u0628\u0627\u0646\u062a\u0638\u0627\u0631 \u0627\u0644\u0625\u0631\u0633\u0627\u0644' },
    hi: { upd: 'नया संस्करण उपलब्ध है। अपडेट करने के लिए टैप करें।', save: '\u0911\u092b\u093c\u0932\u093e\u0907\u0928 \u0915\u0947 \u0932\u093f\u090f \u0938\u0947\u0935 \u0915\u0930\u0947\u0902', ing: '\u0938\u0947\u0935 \u0939\u094b \u0930\u0939\u093e \u0939\u0948...', on: '\u0911\u092b\u093c\u0932\u093e\u0907\u0928 \u0938\u0947\u0935 \u0939\u0948', date: '\u0938\u0947\u0935 \u0915\u0940 \u0924\u093e\u0930\u0940\u0916', rm: '\u0939\u091f\u093e\u090f\u0902', warn: '\u0938\u0947\u0935 \u0915\u0940 \u0939\u0941\u0908 \u0915\u0949\u092a\u0940\u0964 \u0911\u0928\u0932\u093e\u0907\u0928 \u0939\u094b\u0915\u0930 \u091c\u093e\u0901\u091a\u0947\u0902 \u0915\u093f \u092f\u0939 \u092a\u0930\u092e\u093f\u091f \u0905\u092d\u0940 \u092d\u0940 \u0935\u0948\u0927 \u0939\u0948\u0964', err: '\u0938\u0947\u0935 \u0928\u0939\u0940\u0902 \u0939\u094b \u0938\u0915\u093e\u0964 \u0915\u0928\u0947\u0915\u094d\u0936\u0928 \u091c\u093e\u0901\u091a\u0947\u0902\u0964', off: '\u0906\u092a \u0911\u092b\u093c\u0932\u093e\u0907\u0928 \u0939\u0948\u0902\u0964 \u0938\u093e\u0907\u091f \u0914\u0930 \u0938\u0947\u0935 \u0915\u0940 \u0917\u0908 \u092b\u093c\u093e\u0907\u0932\u0947\u0902 \u091a\u0932\u0924\u0940 \u0930\u0939\u0947\u0902\u0917\u0940\u0964', q: '\u0938\u093f\u0917\u094d\u0928\u0932 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0906\u092a\u0915\u093e \u0938\u0941\u091d\u093e\u0935 \u0938\u0947\u0935 \u0939\u094b \u0917\u092f\u093e \u0939\u0948 \u0914\u0930 \u0911\u0928\u0932\u093e\u0907\u0928 \u0939\u094b\u0928\u0947 \u092a\u0930 \u0905\u092a\u0928\u0947 \u0906\u092a \u092d\u0947\u091c \u0926\u093f\u092f\u093e \u091c\u093e\u090f\u0917\u093e\u0964', wait: '\u092d\u0947\u091c\u0928\u0947 \u0915\u0947 \u0907\u0902\u0924\u095b\u093e\u0930 \u092e\u0947\u0902' },
    bn: { upd: 'নতুন সংস্করণ এসেছে। আপডেট করতে ট্যাপ করুন।', save: '\u0985\u09ab\u09b2\u09be\u0987\u09a8\u09c7\u09b0 \u099c\u09a8\u09cd\u09af \u09b8\u09c7\u09ad \u0995\u09b0\u09c1\u09a8', ing: '\u09b8\u09c7\u09ad \u09b9\u099a\u09cd\u099b\u09c7...', on: '\u0985\u09ab\u09b2\u09be\u0987\u09a8\u09c7 \u09b8\u09c7\u09ad \u0995\u09b0\u09be \u0986\u099b\u09c7', date: '\u09b8\u09c7\u09ad\u09c7\u09b0 \u09a4\u09be\u09b0\u09bf\u0996', rm: '\u09ae\u09c1\u099b\u09c1\u09a8', warn: '\u09b8\u09c7\u09ad \u0995\u09b0\u09be \u0995\u09aa\u09bf\u0964 \u0985\u09a8\u09b2\u09be\u0987\u09a8\u09c7 \u098f\u09b8\u09c7 \u09a6\u09c7\u0996\u09c7 \u09a8\u09bf\u09a8 \u09aa\u09be\u09b0\u09ae\u09bf\u099f\u099f\u09bf \u098f\u0996\u09a8\u0993 \u09ac\u09c8\u09a7 \u0995\u09bf \u09a8\u09be\u0964', err: '\u09b8\u09c7\u09ad \u0995\u09b0\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf\u0964 \u09b8\u0982\u09af\u09cb\u0997 \u09a6\u09c7\u0996\u09c1\u09a8\u0964', off: '\u0986\u09aa\u09a8\u09bf \u0985\u09ab\u09b2\u09be\u0987\u09a8\u09c7 \u0986\u099b\u09c7\u09a8\u0964 \u09b8\u09be\u0987\u099f \u0993 \u09b8\u09c7\u09ad \u0995\u09b0\u09be \u09ab\u09be\u0987\u09b2 \u0995\u09be\u099c \u0995\u09b0\u09ac\u09c7\u0964', q: '\u09b8\u09bf\u0997\u09a8\u09cd\u09af\u09be\u09b2 \u09a8\u09c7\u0987\u0964 \u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6 \u09b8\u09c7\u09ad \u09b9\u09af\u09bc\u09c7\u099b\u09c7, \u0985\u09a8\u09b2\u09be\u0987\u09a8\u09c7 \u098f\u09b2\u09c7 \u09a8\u09bf\u099c\u09c7 \u09a5\u09c7\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a8\u09cb \u09b9\u09ac\u09c7\u0964', wait: '\u09aa\u09be\u09a0\u09be\u09a8\u09cb\u09b0 \u0985\u09aa\u09c7\u0995\u09cd\u09b7\u09be\u09af\u09bc' }
  };
  T.ur = {"upd": "نیا ورژن دستیاب ہے۔ اپڈیٹ کے لیے ٹیپ کریں۔", "save": "آف لائن کے لیے محفوظ کریں", "ing": "محفوظ ہو رہا ہے...", "on": "آف لائن محفوظ ہے", "date": "محفوظ کرنے کی تاریخ", "rm": "ہٹائیں", "warn": "محفوظ شدہ کاپی۔ آن لائن ہو کر چیک کریں کہ یہ پرمٹ ابھی بھی درست ہے۔", "err": "محفوظ نہیں ہو سکا۔ اپنا کنیکشن چیک کریں۔", "off": "آپ آف لائن ہیں۔ سائٹ اور محفوظ شدہ فائلیں چلتی رہیں گی۔", "q": "سگنل نہیں۔ آپ کی تجویز محفوظ کر لی گئی ہے اور آن لائن آنے پر خودبخود بھیج دی جائے گی۔", "wait": "بھیجنے کے انتظار میں"}
  function L() { return T[document.documentElement.lang] || T.en; }
  var KEY = 'hse-off', QK = 'hse-sgq', NTFY = 'https://ntfy.sh/hse-rf002-sug-4kvzcfzw87td28zpf0o83rxkr3x4';
  function jget(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function absUrl(f) { var u = new URL(f, location.href); return u.origin + u.pathname; }
  function relName(f) { return absUrl(f).split('/assets/').pop(); }
  function fmt(ts) { var d = new Date(ts + 3 * 3600000); return ('0' + d.getUTCDate()).slice(-2) + '/' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '/' + d.getUTCFullYear(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var hasCache = !!(window.caches && window.fetch);

  /* ---------- banner ---------- */
  function banner() {
    var b = document.getElementById('off-bar'), q = jget(QK, []), off = navigator.onLine === false;
    if (!off && !q.length) { if (b) b.remove(); document.body.classList.remove('has-off'); return; }
    if (!b) { b = document.createElement('div'); b.id = 'off-bar'; b.setAttribute('role', 'status'); document.body.appendChild(b); }
    b.textContent = (off ? L().off : '') + (q.length ? (off ? ' ' : '') + q.length + ' ' + L().wait : '');
    document.body.classList.add('has-off');
  }

  /* ---------- suggestion queue ---------- */
  var flushing = false;
  function flush() {
    if (flushing || navigator.onLine === false) return;
    var q = jget(QK, []); if (!q.length) { banner(); return; }
    flushing = true;
    (function next() {
      q = jget(QK, []);
      if (!q.length) { flushing = false; banner(); return; }
      fetch(NTFY, { method: 'POST', body: q[0].t }).then(function (r) { if (!r.ok) throw 0; q = jget(QK, []); q.shift(); jset(QK, q); banner(); next(); }).catch(function () { flushing = false; banner(); });
    })();
  }
  window.HSEOff = { queue: function (t) { var q = jget(QK, []); if (q.some(function (x) { return x.t === t; })) { banner(); return; } q.push({ t: t, at: Date.now() }); jset(QK, q); banner(); }, msg: function (k) { return L()[k]; } };

  /* ---------- saved PDFs ---------- */
  function isKeyPdf(f) { return /\.pdf$/i.test(f); }
  function critical(f) { return /^(ro-permit-|tdp-)/.test(f); }
  function render(card) {
    var a = card.querySelector('a.btn[href$=".pdf"]'); if (!a) return;
    var f = relName(a.getAttribute('href')); if (!isKeyPdf(f)) return;
    var box = card.querySelector('.off-box'), saved = jget(KEY, {})[f];
    if (!box) { box = document.createElement('div'); box.className = 'off-box'; box.dataset.f = f; card.appendChild(box); }
    var t = L();
    if (!hasCache) { box.remove(); return; }
    if (box.dataset.busy) return;
    var h = saved ? '<p class="off-ok"><b>' + esc(t.on) + '</b> \u00b7 ' + esc(t.date) + ' <bdi>' + fmt(saved) + '</bdi> <button type="button" class="off-rm" data-off="rm">' + esc(t.rm) + '</button></p>' + (critical(f) ? '<p class="off-warn">' + esc(t.warn) + '</p>' : '') : '<button type="button" class="btn alt off-save" data-off="save">' + esc(t.save) + '</button>';
    if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; }
  }
  function scan() { var cs = document.querySelectorAll('.ro-doc'); for (var i = 0; i < cs.length; i++) render(cs[i]); }
  var tmr; var _appEl = document.getElementById('app');
  new MutationObserver(function () { clearTimeout(tmr); tmr = setTimeout(function () { scan(); banner(); }, 60); }).observe(_appEl || document.body, { childList: true, subtree: true });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-off]'); if (!b) return;
    var box = b.closest('.off-box'), f = box.dataset.f, url = absUrl('assets/' + f);
    if (b.dataset.off === 'rm') { caches.open('hse-pdf').then(function (c) { return c.delete(url); }).then(function () { var s = jget(KEY, {}); delete s[f]; jset(KEY, s); box.dataset.h = ''; render(box.parentNode); }); return; }
    box.dataset.busy = '1'; b.disabled = true; b.textContent = L().ing;
    fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw 0;
      var tot = +r.headers.get('content-length') || 0, got = 0, parts = [];
      if (!r.body || !r.body.getReader) return caches.open('hse-pdf').then(function (c) { return c.put(url, r); });
      var rd = r.body.getReader();
      return (function pump() { return rd.read().then(function (x) { if (x.done) return; parts.push(x.value); got += x.value.length; b.textContent = L().ing + (tot ? ' ' + Math.min(99, Math.round(got * 100 / tot)) + '%' : ''); return pump(); }); })().then(function () { return caches.open('hse-pdf').then(function (c) { return c.put(url, new Response(new Blob(parts, { type: 'application/pdf' }), { status: 200, headers: { 'content-type': 'application/pdf' } })); }); });
    }).then(function () { var s = jget(KEY, {}); s[f] = Date.now(); jset(KEY, s); }).catch(function () { b.textContent = L().err; b.disabled = false; setTimeout(function () { if (b.isConnected) b.textContent = L().save; }, 2500); }).then(function () { delete box.dataset.busy; box.dataset.h = ''; if (box.isConnected) render(box.parentNode); });
  });

  /* ---------- clean-up: drop saved files that are expired or removed ---------- */
  function drop(f) { var s = jget(KEY, {}); delete s[f]; jset(KEY, s); return caches.open('hse-pdf').then(function (c) { return c.delete(absUrl('assets/' + f)); }); }
  function clean() {
    if (!hasCache) return;
    var s = jget(KEY, {}), R = window.__HSE_RO;
    Object.keys(s).forEach(function (f) {
      var m = /^ro-permit-(\d+)\.pdf$/.exec(f);
      if (m && R) { var d = R.list().filter(function (x) { return x[0] === m[1]; })[0]; if (!d || R.isExp(d)) { drop(f); return; } }
      if (navigator.onLine !== false) fetch(absUrl('assets/' + f), { method: 'HEAD', cache: 'no-cache' }).then(function (r) { if (r.status === 404) drop(f).then(function () { scan(); }); }).catch(function () {});
    });
    scan();
  }

  /* ---------- new-version notice ---------- */
  var MYV = (function () { var m = /offline\.js\?v=(\d+)/.exec((document.currentScript && document.currentScript.src) || ''); return m ? +m[1] : 0; })(), lastChk = 0;
  function checkVer() {
    if (!MYV || navigator.onLine === false || Date.now() - lastChk < 600000) return;
    lastChk = Date.now();
    fetch('index.html', { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (h) {
      var m = /offline\.js\?v=(\d+)/.exec(h); if (!m || +m[1] <= MYV || document.getElementById('upd-bar')) return;
      var b = document.createElement('button'); b.type = 'button'; b.id = 'upd-bar'; b.textContent = L().upd; b.addEventListener('click', function () { location.reload(); });
      document.body.appendChild(b); document.body.classList.add('has-upd');
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') checkVer(); });
  setTimeout(checkVer, 4000);

  window.addEventListener('online', function () { banner(); flush(); });
  window.addEventListener('offline', banner);
  function init() { banner(); flush(); clean(); scan(); }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-lang],.lang button')) setTimeout(function () { banner(); scan(); }, 300); });
})();
