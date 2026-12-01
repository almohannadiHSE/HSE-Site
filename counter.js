/* Visitor counter (Firebase Realtime Database, plain REST - no SDK for visitors). Records only; nothing is shown to visitors. Failure never affects the page. The owner stats panel (?stats=) still loads the SDK for live updates. */
(function () {
  var DB = 'https://hse-rf002-site-default-rtdb.firebaseio.com', HASH = '711b50b8d078d7a71682430514555a8f2f9be33d42a5e74107aa85bedaf90e68', V = '10.12.2';
  var qs = new URLSearchParams(location.search), sk = qs.get('stats');
  function load(cb) {
    var n = 0, f = function () { if (++n === 2) cb(); };
    ['firebase-app-compat.js', 'firebase-database-compat.js'].forEach(function (s) {
      var e = document.createElement('script'); e.src = 'https://www.gstatic.com/firebasejs/' + V + '/' + s; e.async = true; e.onload = f; e.onerror = function () {}; document.head.appendChild(e);
    });
  }
  function db() { if (!firebase.apps.length) firebase.initializeApp({ databaseURL: DB }); return firebase.database(); }
  function device() {
    var u = navigator.userAgent || '';
    if (/Android/i.test(u)) return 'android';
    if (/iPhone|iPad|iPod/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Windows|Macintosh|Linux|CrOS/i.test(u)) return 'desktop';
    return 'other';
  }
  function mode() { return ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true) ? 'app' : 'browser'; }
  function lang() { var l = 'en'; try { l = localStorage.getItem('hse-lang') || 'en'; } catch (e) {} return /^(en|ar|hi|bn)$/.test(l) ? l : 'other'; }
  function put(path, val) { return fetch(DB + path + '.json', { method: 'PUT', body: JSON.stringify(val) }); }
  function bump(path, tries) {
    return fetch(DB + path + '.json', { headers: { 'X-Firebase-ETag': 'true' } }).then(function (r) {
      var et = r.headers.get('ETag');
      return r.json().then(function (v) {
        return fetch(DB + path + '.json', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'If-Match': et || '"-"' }, body: JSON.stringify((typeof v === 'number' ? v : 0) + 1) }).then(function (r2) {
          if (r2.status === 412 && (tries || 0) < 2) return bump(path, (tries || 0) + 1);
        });
      });
    });
  }
  function track() {
    try { if (localStorage.getItem('hse-owner')) return; } catch (e) {}
    if (navigator.webdriver) return; /* never count automated browsers (Ali, 1 Dec 2026) */
    try {
      var seen = false;
      try { seen = sessionStorage.getItem('hse-cnt') === '1'; } catch (e) {}
      if (!seen) {
        try { sessionStorage.setItem('hse-cnt', '1'); } catch (e) {}
        bump('/stats/total');
        bump('/stats/daily/' + new Date(Date.now() + 10800000).toISOString().slice(0, 10));
        put('/stats/last', { '.sv': 'timestamp' });
        bump('/stats/breakdown/device/' + device());
        bump('/stats/breakdown/mode/' + mode());
        bump('/stats/breakdown/lang/' + lang());
      }
      var id = 'v' + Date.now().toString(36), a = new Uint8Array(12);
      if ((window.crypto || {}).getRandomValues) { crypto.getRandomValues(a); for (var i = 0; i < a.length; i++) id += ('0' + (a[i] % 36).toString(36)).slice(-1); }
      var pulse = function () {
        fetch(DB + '/stats/online/' + id + '.json', { method: 'PUT', body: '{".sv":"timestamp"}' }).then(function (r) {
          if (r.status === 401 || r.status === 412) fetch(DB + '/stats/online/' + id + '.json', { method: 'PUT', body: 'true' }).catch(function () {});
        }).catch(function () {});
      };
      pulse();
      var pulseT = setInterval(pulse, 60000);
      window.addEventListener('pagehide', function () { try { clearInterval(pulseT); fetch(DB + '/stats/online/' + id + '.json', { method: 'DELETE', keepalive: true }); } catch (e) {} });
    } catch (e) {}
  }
  var T = {
    en: { lastv: 'Last visit', perday: 'Visits per day (Qatar time)', nodays: 'Daily counts started on 30 Nov 2026. Earlier visits are only in the total.', t: 'Site statistics', total: 'Total visits (once per session)', live: 'Online now', dev: 'Device', mode: 'Opened as', lang: 'Language', android: 'Android', ios: 'iPhone / iPad', desktop: 'Computer', other: 'Other', app: 'Installed app', browser: 'Browser', en: 'English', ar: 'Arabic', hi: 'Hindi', bn: "Bengali", note: 'Approximate numbers. Visits from your own phone are not counted.', close: 'Close' },
    ar: { lastv: 'آخر زيارة', perday: 'الزيارات لكل يوم (بتوقيت قطر)', nodays: 'بدأ العد اليومي في 30 نوفمبر 2026. الزيارات السابقة داخل الإجمالي فقط.', t: 'إحصائيات الموقع', total: 'إجمالي الزيارات (مرة لكل جلسة)', live: 'متصل الآن', dev: 'الجهاز', mode: 'طريقة الفتح', lang: 'اللغة', android: 'أندرويد', ios: 'آيفون / آيباد', desktop: 'كمبيوتر', other: 'أخرى', app: 'تطبيق مثبّت', browser: 'متصفح', en: 'الإنجليزية', ar: 'العربية', hi: 'الهندية', bn: "البنغالية", note: 'الأرقام تقريبية. زياراتك من هاتفك لا تُحسب.', close: 'إغلاق' },
    hi: { t: 'साइट आँकड़े', total: 'कुल विज़िट (प्रति सत्र एक बार)', live: 'अभी ऑनलाइन', dev: 'डिवाइस', mode: 'कैसे खोला', lang: 'भाषा', android: 'एंड्रॉइड', ios: 'iPhone / iPad', desktop: 'कंप्यूटर', other: 'अन्य', app: 'इंस्टॉल किया ऐप', browser: 'ब्राउज़र', en: 'अंग्रेज़ी', ar: 'अरबी', hi: 'हिंदी', bn: 'बांग्ला', note: 'आँकड़े लगभग हैं। आपके फ़ोन की विज़िट नहीं गिनी जातीं।', close: 'बंद करें' }, bn: {t: "সাইটের পরিসংখ্যান", total: "মোট ভিজিট (প্রতি সেশনে একবার)", live: "এখন অনলাইনে", dev: "ডিভাইস", mode: "কীভাবে খোলা হয়েছে", lang: "ভাষা", android: "অ্যান্ড্রয়েড", ios: "iPhone / iPad", desktop: "কম্পিউটার", other: "অন্যান্য", app: "ইনস্টল করা অ্যাপ", browser: "ব্রাউজার", en: "ইংরেজি", ar: "আরবি", hi: "হিন্দি", bn: "বাংলা", note: "সংখ্যাগুলো আনুমানিক। আপনার নিজের ফোন থেকে করা ভিজিট গোনা হয় না।", close: "বন্ধ করুন"}
  };
  function panel() {
    try { localStorage.setItem('hse-owner', sk); } catch (e) {}
    var l = 'en'; try { l = localStorage.getItem('hse-lang') || 'en'; } catch (e) {} if (!T[l]) l = 'en'; var t = T[l];
    var el = document.createElement('div'); el.id = 'stats-panel'; el.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    el.style.cssText = 'position:fixed;inset:0;z-index:99999;overflow:auto;background:#f4f6f9;color:#1a2433;font:16px/1.5 system-ui,sans-serif;padding:16px';
    el.innerHTML = '<div style="max-width:560px;margin:0 auto"><h2 style="margin:4px 0 14px">' + t.t + '</h2><div id="st-body">...</div><p style="font-size:13px;opacity:.7">' + t.note + '</p><a href="' + location.pathname + '" style="display:inline-block;margin-top:8px;padding:10px 18px;border-radius:10px;background:#1a3a6b;color:#fff;text-decoration:none">' + t.close + '</a></div>';
    document.body.appendChild(el);
    var xe = function (v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
    var card = function (a, b) { return '<div style="background:#fff;border-radius:12px;padding:12px 14px;margin:0 0 10px;box-shadow:0 1px 3px rgba(0,0,0,.1);display:flex;justify-content:space-between;gap:10px"><span>' + a + '</span><b>' + b + '</b></div>'; };
    var data = { total: null, online: null, br: {}, daily: {}, last: null };
    function draw() {
      var h = card(t.total, xe(data.total == null ? 0 : data.total)) + card(t.live, xe(data.online == null ? 0 : data.online));
      var E = T.en, loc = l === 'ar' ? 'ar-QA-u-nu-latn' : 'en-GB';
      h += card(t.lastv || E.lastv, data.last ? '<bdi dir="' + (l === 'ar' ? 'rtl' : 'ltr') + '">' + new Date(data.last).toLocaleString(loc, { timeZone: 'Asia/Qatar', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }) + '</bdi>' : '-');
      var dk = Object.keys(data.daily || {}).sort().reverse();
      h += '<h3 style="margin:16px 0 8px;font-size:15px">' + (t.perday || E.perday) + '</h3>' + (dk.length ? dk.map(function (k) { var p = k.split('-'), dd = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); return card('<bdi dir="ltr">' + dd.toLocaleDateString(loc, { timeZone: 'UTC', weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }) + '</bdi>', data.daily[k]); }).join('') : '') + '<p style="font-size:13px;opacity:.7;margin:0 0 8px">' + (t.nodays || E.nodays) + '</p>';
      [['device', t.dev], ['mode', t.mode], ['lang', t.lang]].forEach(function (g) {
        var o = data.br[g[0]] || {}, ks = Object.keys(o); if (!ks.length) return;
        h += '<h3 style="margin:16px 0 8px;font-size:15px">' + g[1] + '</h3>' + ks.sort(function (x, y) { return o[y] - o[x]; }).map(function (k) { return card(xe(t[k] || k), xe(o[k])); }).join('');
      });
      document.getElementById('st-body').innerHTML = h;
    }
    load(function () {
      try {
        var d = db();
        d.ref('stats/total').on('value', function (s) { data.total = s.val(); draw(); });
        d.ref('stats/online').on('value', function (s) { var v = s.val() || {}, nw = Date.now(), c = 0; for (var k in v) { if (typeof v[k] === 'number' && v[k] > nw - 300000) c++; } data.online = c; draw(); });
        d.ref('stats/daily').on('value', function (s) { data.daily = s.val() || {}; draw(); });
        d.ref('stats/last').on('value', function (s) { data.last = s.val(); draw(); });
        d.ref('stats/breakdown').on('value', function (s) { data.br = s.val() || {}; draw(); });
      } catch (e) { document.getElementById('st-body').textContent = 'Error'; }
    });
  }
  function ownerBtn() {
    var k = ''; try { k = localStorage.getItem('hse-owner') || ''; } catch (e) {}
    if (k.length < 6 || sk) return;
    var a = document.createElement('a'); a.id = 'stats-btn'; a.href = location.pathname + '?stats=' + encodeURIComponent(k); a.setAttribute('aria-label', 'Statistics');
    a.style.cssText = 'position:fixed;inset-inline-start:8px;bottom:calc(6px + env(safe-area-inset-bottom));width:36px;height:36px;border-radius:50%;background:#1a3a6b;color:#fff;display:flex;align-items:center;justify-content:center;z-index:56;opacity:.85;box-shadow:0 2px 8px rgba(0,0,0,.3)';
    a.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>';
    document.body.appendChild(a);
  }
  function start() {
    ownerBtn();
    if (sk && window.crypto && crypto.subtle) {
      crypto.subtle.digest('SHA-256', new TextEncoder().encode(sk)).then(function (b) {
        var h = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
        if (h === HASH) panel(); else track();
      }, track);
    } else track();
  }
  if (document.readyState === 'complete') setTimeout(start, 800); else window.addEventListener('load', function () { setTimeout(start, 800); });
})();
