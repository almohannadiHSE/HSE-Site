/* Group chat (demo/locked copy only; Ali, 7 Dec 2026). Firebase Realtime Database over plain REST, same database as the counter.
   Path gchat/<pushId> = { t: text (1-300), n: name (0-30, optional), ts: server time }. Anyone who gets into the app can read and write.
   Owner delete: open the site once with ?gcowner=<key>; the key is kept on that phone and shows a delete button on every message. */
(function () {
  var DB = 'https://hse-rf002-site-default-rtdb.firebaseio.com', MAX = 300, NMAX = 30, GAP = 10000, KEEP = 100, POLL = 8000;
  var L = {
    en: { title: 'Group chat', sub: 'Ask a question or share information with the team. Everyone in the app can read it.', name: 'Your name (optional)', msg: 'Write your message here...', send: 'Send', empty: 'No messages yet. Be the first to write.', wait: 'Please wait a few seconds before sending again.', fail: 'Could not send. Check your connection and try again.', load: 'Could not load messages. Retrying...', del: 'Delete this message?', anon: 'Anonymous', left: 'characters left', refresh: 'Refresh' },
    ar: { title: 'دردشة المجموعة', sub: 'اسأل أو شارك أي معلومة مع الفريق. يراها كل من يدخل البرنامج.', name: 'اسمك (اختياري)', msg: 'اكتب رسالتك هنا...', send: 'إرسال', empty: 'لا توجد رسائل بعد. كن أول من يكتب.', wait: 'انتظر بضع ثوان قبل الإرسال مرة أخرى.', fail: 'تعذر الإرسال. تحقق من الاتصال وحاول مرة أخرى.', load: 'تعذر تحميل الرسائل. جارٍ إعادة المحاولة...', del: 'حذف هذه الرسالة؟', anon: 'مجهول', left: 'حرفاً متبقياً', refresh: 'تحديث' }
  };
  var lang = 'en', timer = null, list = [], busy = false;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function T() { return L[lang] || L.en; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k) || ''; if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return ''; }
  function ownerKey() {
    try {
      var m = /[?&]gcowner=([A-Za-z0-9]+)/.exec(location.search);
      if (m) { ls('hse-gc-owner', m[1]); history.replaceState(null, '', location.pathname + location.hash); }
    } catch (e) {}
    return ls('hse-gc-owner');
  }
  function when(ts) {
    try { var d = new Date(ts); return d.toLocaleString(lang === 'ar' ? 'ar-QA' : 'en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { return ''; }
  }
  function draw() {
    var box = document.getElementById('gc-list'); if (!box) return;
    var t = T(), own = ownerKey(), near = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    box.innerHTML = list.length ? list.map(function (m) {
      return '<div class="gc-m" data-id="' + esc(m.id) + '"><div class="gc-h"><b dir="auto">' + esc(m.n || t.anon) + '</b><span dir="ltr">' + esc(when(m.ts)) + '</span>' + (own ? '<button type="button" class="gc-x" aria-label="Delete" data-del="' + esc(m.id) + '">&times;</button>' : '') + '</div><p dir="auto">' + esc(m.t) + '</p></div>';
    }).join('') : '<p class="gc-none">' + esc(t.empty) + '</p>';
    if (near || !box.dataset.done) { box.scrollTop = box.scrollHeight; box.dataset.done = '1'; }
  }
  function load() {
    if (!document.getElementById('gc-list')) return stop();
    if (document.hidden) return;
    fetch(DB + '/gchat.json?orderBy=%22%24key%22&limitToLast=' + KEEP, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      var a = []; Object.keys(d || {}).forEach(function (k) { var v = d[k]; if (v && typeof v.t === 'string') a.push({ id: k, t: v.t, n: typeof v.n === 'string' ? v.n : '', ts: v.ts || 0 }); });
      a.sort(function (x, y) { return x.id < y.id ? -1 : 1; }); list = a;
      var s = document.getElementById('gc-st'); if (s) s.textContent = ''; draw();
    }).catch(function () { var s = document.getElementById('gc-st'); if (s) s.textContent = T().load; });
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function send() {
    var ta = document.getElementById('gc-t'), nm = document.getElementById('gc-n'), s = document.getElementById('gc-st'), t = T();
    if (!ta || busy) return;
    var text = ta.value.replace(/\s+$/g, '').replace(/^\s+/g, '').slice(0, MAX), name = (nm.value || '').trim().slice(0, NMAX);
    if (!text) { ta.focus(); return; }
    var last = +ls('hse-gc-last') || 0; if (Date.now() - last < GAP) { s.textContent = t.wait; return; }
    busy = true; s.textContent = ''; ls('hse-gc-name', name);
    var body = { t: text, ts: { '.sv': 'timestamp' } }; if (name) body.n = name;
    fetch(DB + '/gchat.json', { method: 'POST', body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw 0; ls('hse-gc-last', String(Date.now())); ta.value = ''; cnt(); busy = false; load(); }).catch(function () { busy = false; s.textContent = t.fail; });
  }
  function cnt() { var ta = document.getElementById('gc-t'), c = document.getElementById('gc-c'); if (ta && c) c.textContent = (MAX - ta.value.length) + ' ' + T().left; }
  function del(id) {
    var k = ownerKey(); if (!k || !confirm(T().del)) return;
    fetch(DB + '/gchat_del/' + id + '.json', { method: 'PUT', body: JSON.stringify(k) }).then(function () { return fetch(DB + '/gchat/' + id + '.json', { method: 'DELETE' }); }).then(function () { load(); }).catch(function () {});
  }
  window.HSEChat = {
    page: function (l) {
      lang = L[l] ? l : 'en'; var t = T();
      return '<section class="sec gc"><h1>' + esc(t.title) + '</h1><p class="gc-sub">' + esc(t.sub) + '</p>' +
        '<div id="gc-list" class="gc-list" aria-live="polite"></div><p id="gc-st" class="gc-st" role="status"></p>' +
        '<form id="gc-f" class="gc-f" autocomplete="off"><input id="gc-n" type="text" maxlength="' + NMAX + '" placeholder="' + esc(t.name) + '" aria-label="' + esc(t.name) + '" value="' + esc(ls('hse-gc-name')) + '">' +
        '<textarea id="gc-t" rows="3" maxlength="' + MAX + '" placeholder="' + esc(t.msg) + '" aria-label="' + esc(t.msg) + '"></textarea>' +
        '<div class="gc-r"><span id="gc-c" class="gc-c"></span><button type="button" id="gc-b" class="gc-b">' + esc(t.send) + '</button></div></form></section>';
    },
    mount: function (l) {
      lang = L[l] ? l : 'en'; stop(); list = []; busy = false; cnt();
      var b = document.getElementById('gc-b'), ta = document.getElementById('gc-t'), box = document.getElementById('gc-list');
      if (!b) return;
      b.addEventListener('click', send); ta.addEventListener('input', cnt);
      box.addEventListener('click', function (e) { var x = e.target.closest('[data-del]'); if (x) del(x.getAttribute('data-del')); });
      draw(); load(); timer = setInterval(load, POLL);
      document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
    }
  };
})();
