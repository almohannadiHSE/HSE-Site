(function () {
  var DB = 'https://hse-rf002-site-default-rtdb.firebaseio.com', V = '?v=186';
  var UI = {
    en: { signAlt: 'Safety sign', err: 'Could not save. Check your connection and try again.', title: 'Test Your Safety Knowledge', intro: 'Choose a level. Each round has 10 questions.', lv: { E: 'Easy', M: 'Medium', H: 'Hard' }, hint: 'Hint', next: 'Next', fin: 'See result', ok: 'Correct', no: 'Wrong. Correct answer:', score: 'Your score', again: 'Retake quiz', change: 'Change level', top: 'Top 10', board: 'Leaderboard', nm: 'Add your name to the leaderboard (optional)', save: 'Save', saved: 'Saved', none: 'No scores yet.', off: 'Leaderboard is not available now.', q: 'Question', sec: 'sec', left: 'left', msg: ['Keep learning, you will get there.', 'Good effort.', 'Very good.', 'Excellent. Stay safe.'] },
    ar: { err: 'تعذر الحفظ. تحقق من الاتصال وحاول مرة أخرى.', signAlt: 'لافتة سلامة', title: '\u0627\u062e\u062a\u0628\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u0643', intro: '\u0627\u062e\u062a\u0631 \u0627\u0644\u0645\u0633\u062a\u0648\u0649. \u0643\u0644 \u062c\u0648\u0644\u0629 \u0641\u064a\u0647\u0627 10 \u0623\u0633\u0626\u0644\u0629.', lv: { E: '\u0633\u0647\u0644', M: '\u0645\u062a\u0648\u0633\u0637', H: '\u0635\u0639\u0628' }, hint: '\u062a\u0644\u0645\u064a\u062d', next: '\u0627\u0644\u062a\u0627\u0644\u064a', fin: '\u0639\u0631\u0636 \u0627\u0644\u0646\u062a\u064a\u062c\u0629', ok: '\u0625\u062c\u0627\u0628\u0629 \u0635\u062d\u064a\u062d\u0629', no: '\u062e\u0637\u0623. \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0635\u062d\u064a\u062d\u0629:', score: '\u0646\u062a\u064a\u062c\u062a\u0643', again: '\u0623\u0639\u062f \u0627\u0644\u0627\u062e\u062a\u0628\u0627\u0631', change: '\u062a\u063a\u064a\u064a\u0631 \u0627\u0644\u0645\u0633\u062a\u0648\u0649', top: '\u0623\u0641\u0636\u0644 10', board: '\u0644\u0648\u062d\u0629 \u0627\u0644\u0645\u062a\u0635\u062f\u0631\u064a\u0646', nm: '\u0623\u0636\u0641 \u0627\u0633\u0645\u0643 \u0625\u0644\u0649 \u0644\u0648\u062d\u0629 \u0627\u0644\u0645\u062a\u0635\u062f\u0631\u064a\u0646 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)', save: '\u062d\u0641\u0638', saved: '\u062a\u0645 \u0627\u0644\u062d\u0641\u0638', none: '\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c \u0628\u0639\u062f.', off: '\u0644\u0648\u062d\u0629 \u0627\u0644\u0645\u062a\u0635\u062f\u0631\u064a\u0646 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d\u0629 \u062d\u0627\u0644\u064a\u0627\u064b.', q: '\u0627\u0644\u0633\u0624\u0627\u0644', sec: '\u062b', left: '\u0645\u062a\u0628\u0642\u064a', msg: ['\u0648\u0627\u0635\u0644 \u0627\u0644\u062a\u0639\u0644\u0645\u060c \u0633\u062a\u0635\u0644.', '\u0645\u062d\u0627\u0648\u0644\u0629 \u062c\u064a\u062f\u0629.', '\u062c\u064a\u062f \u062c\u062f\u0627\u064b.', '\u0645\u0645\u062a\u0627\u0632. \u0627\u0628\u0642\u064e \u0622\u0645\u0646\u0627\u064b.'] },
    hi: { err: 'सेव नहीं हो सका। कनेक्शन जांचें और फिर कोशिश करें।', signAlt: 'सुरक्षा चिह्न', title: '\u0905\u092a\u0928\u0940 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u092a\u0930\u0916\u0947\u0902', intro: '\u0932\u0947\u0935\u0932 \u091a\u0941\u0928\u0947\u0902\u0964 \u0939\u0930 \u0930\u093e\u0909\u0902\u0921 \u092e\u0947\u0902 10 \u0938\u0935\u093e\u0932 \u0939\u094b\u0924\u0947 \u0939\u0948\u0902\u0964', lv: { E: '\u0906\u0938\u093e\u0928', M: '\u092e\u0927\u094d\u092f\u092e', H: '\u0915\u0920\u093f\u0928' }, hint: '\u0938\u0902\u0915\u0947\u0924', next: '\u0905\u0917\u0932\u093e', fin: '\u0928\u0924\u0940\u091c\u093e \u0926\u0947\u0916\u0947\u0902', ok: '\u0938\u0939\u0940', no: '\u0917\u0932\u0924\u0964 \u0938\u0939\u0940 \u0909\u0924\u094d\u0924\u0930:', score: '\u0906\u092a\u0915\u093e \u0938\u094d\u0915\u094b\u0930', again: '\u0915\u094d\u0935\u093f\u091c\u093c \u0926\u094b\u092c\u093e\u0930\u093e \u0926\u0947\u0902', change: '\u0932\u0947\u0935\u0932 \u092c\u0926\u0932\u0947\u0902', top: '\u091f\u0949\u092a 10', board: '\u0932\u0940\u0921\u0930\u092c\u094b\u0930\u094d\u0921', nm: '\u0932\u0940\u0921\u0930\u092c\u094b\u0930\u094d\u0921 \u092e\u0947\u0902 \u0905\u092a\u0928\u093e \u0928\u093e\u092e \u091c\u094b\u0921\u093c\u0947\u0902 (\u0935\u0948\u0915\u0932\u094d\u092a\u093f\u0915)', save: '\u0938\u0939\u0947\u091c\u0947\u0902', saved: '\u0938\u0939\u0947\u091c\u093e \u0917\u092f\u093e', none: '\u0905\u092d\u0940 \u0915\u094b\u0908 \u0938\u094d\u0915\u094b\u0930 \u0928\u0939\u0940\u0902\u0964', off: '\u0932\u0940\u0921\u0930\u092c\u094b\u0930\u094d\u0921 \u0905\u092d\u0940 \u0909\u092a\u0932\u092c\u094d\u0927 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964', q: '\u092a\u094d\u0930\u0936\u094d\u0928', sec: '\u0938\u0947', left: '\u092c\u091a\u0947', msg: ['\u0938\u0940\u0916\u0924\u0947 \u0930\u0939\u0947\u0902\u0964', '\u0905\u091a\u094d\u091b\u0940 \u0915\u094b\u0936\u093f\u0936\u0964', '\u092c\u0939\u0941\u0924 \u0905\u091a\u094d\u091b\u093e\u0964', '\u0936\u093e\u0928\u0926\u093e\u0930\u0964 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0930\u0939\u0947\u0902\u0964'] },
    bn: { err: 'সেভ করা যায়নি। সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।', signAlt: 'সেফটি সাইন', title: 'আপনার নিরাপত্তা জ্ঞান যাচাই করুন', intro: 'একটি লেভেল বেছে নিন। প্রতি রাউন্ডে ১০টি প্রশ্ন।', lv: { E: 'সহজ', M: 'মাঝারি', H: 'কঠিন' }, hint: 'ইঙ্গিত', next: 'পরবর্তী', fin: 'ফলাফল দেখুন', ok: 'সঠিক', no: 'ভুল। সঠিক উত্তর:', score: 'আপনার স্কোর', again: 'কুইজ আবার দিন', change: 'লেভেল বদলান', top: 'শীর্ষ ১০', board: 'লিডারবোর্ড', nm: 'লিডারবোর্ডে নাম দিন (ঐচ্ছিক)', save: 'সংরক্ষণ', saved: 'সংরক্ষিত', none: 'এখনও কোনো স্কোর নেই।', off: 'লিডারবোর্ড এখন পাওয়া যাচ্ছে না।', q: 'প্রশ্ন', sec: 'সে.', left: 'বাকি', msg: ['শিখতে থাকুন।', 'ভালো চেষ্টা।', 'খুব ভালো।', 'চমৎকার। নিরাপদ থাকুন।'] }
  };
  UI.ur = {"signAlt": "حفاظتی سائن", "err": "محفوظ نہیں ہو سکا۔ کنیکشن چیک کریں اور دوبارہ کوشش کریں۔", "title": "اپنے حفاظتی علم کی جانچ کریں", "intro": "لیول منتخب کریں۔ ہر راؤنڈ میں 10 سوالات ہوتے ہیں۔", "lv": {"E": "آسان", "M": "درمیانہ", "H": "مشکل"}, "hint": "اشارہ", "next": "اگلا", "fin": "نتیجہ دیکھیں", "ok": "درست", "no": "غلط۔ درست جواب:", "score": "آپ کا اسکور", "again": "کوئز دوبارہ دیں", "change": "لیول بدلیں", "top": "ٹاپ 10", "board": "لیڈر بورڈ", "nm": "لیڈر بورڈ میں اپنا نام شامل کریں (اختیاری)", "save": "محفوظ کریں", "saved": "محفوظ ہو گیا", "none": "ابھی کوئی اسکور نہیں۔", "off": "لیڈر بورڈ ابھی دستیاب نہیں۔", "q": "سوال", "sec": "سیکنڈ", "left": "باقی", "msg": ["سیکھتے رہیں، آپ پہنچ جائیں گے۔", "اچھی کوشش۔", "بہت اچھا۔", "شاندار۔ محفوظ رہیں۔"]}
  var AL = { en: ['A', 'B', 'C', 'D'], ar: ['\u0623', '\u0628', '\u062c', '\u062f'], hi: ['A', 'B', 'C', 'D'], bn: ['A', 'B', 'C', 'D'] };
  AL.ur = ['\u0623', '\u0628', '\u062c', '\u062f'];
  var SG = {
    tri: '<svg viewBox="0 0 120 108" width="150" role="img" aria-label="sign"><path d="M60 8L112 98H8z" fill="#fff" stroke="#d62828" stroke-width="9" stroke-linejoin="round"/><path d="M60 40v28" stroke="#111" stroke-width="9" stroke-linecap="round"/><circle cx="60" cy="82" r="5" fill="#111"/></svg>',
    circ: '<svg viewBox="0 0 120 120" width="130" role="img" aria-label="sign"><circle cx="60" cy="60" r="52" fill="#1565c0"/><path d="M60 88V36M42 54l18-18 18 18" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var root, lang = 'en', HMAX = 3, st = { hu: {}, scr: 'start', lv: null, qs: [], i: 0, sc: 0, ans: null, hint: false, t0: 0, dur: 0, saved: false, lb: {} };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function U() { return UI[lang] || UI.en; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function start(lv) {
    var pool = window.HSEQUIZ.Q.filter(function (q) { return q.l === lv; });
    st.qs = shuf(pool).slice(0, 10).map(function (q) { var idx = shuf([0, 1, 2, 3]); return { q: q, ord: idx }; });
    st.lv = lv; st.i = 0; st.sc = 0; st.ans = null; st.hint = false; st.hu = {}; st.t0 = Date.now(); st.saved = false; st.saveErr = false; st.saving = false; st.scr = 'q';
  }
  function tr(q) { var T = (window.HSEQUIZ.T[lang] || {})[q.id]; return T && T.q ? { q: T.q, o: T.o || q.o, h: T.h || q.h, own: true } : { q: q.q, o: q.o, h: q.h, own: lang === 'en' }; }
  function media(q) {
    if (!q.im) return '';
    if (SG[q.im]) return '<div class="qz-im qz-svg">' + SG[q.im] + '</div>';
    return '<div class="qz-im"><img src="assets/quiz-' + q.im + '.jpg' + V + '" alt="' + esc(U().signAlt || 'Safety sign') + '" loading="lazy"' + (q.im === 'delin' ? '' : ' class="qz-tall"') + '></div>';
  }
  function fmt(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function draw() {
    var u = U(), h = '';
    if (st.scr === 'start') {
      h = '<p class="qz-in">' + esc(u.intro) + '</p><div class="qz-lv">' + ['E', 'M', 'H'].map(function (l) { return '<button type="button" class="qz-btn" data-lv="' + l + '">' + esc(u.lv[l]) + '</button>'; }).join('') + '</div><div class="qz-sub">' + esc(u.board) + '</div>' + ['E', 'M', 'H'].map(function (l) { return '<div class="qz-bd" id="qz-b' + l + '"></div>'; }).join('');
    } else if (st.scr === 'q') {
      var hl = HMAX - Object.keys(st.hu).length, it = st.qs[st.i], t = tr(it.q), L = t.own ? (AL[lang] || AL.en) : AL.en, d = st.ans !== null;
      h = '<div class="qz-top"><span dir="ltr">' + (st.i + 1) + ' / ' + st.qs.length + '</span><span>' + esc(u.lv[st.lv]) + '</span></div><div class="qz-bar"><i style="width:' + (st.i / st.qs.length * 100) + '%"></i></div>' +
        '<h2 class="qz-q"' + (t.own ? '' : ' dir="ltr"') + '>' + esc(t.q) + '</h2>' + media(it.q) +
        '<div class="qz-os"' + (t.own ? '' : ' dir="ltr"') + '>' + it.ord.map(function (oi, k) {
          var c = 'qz-o'; if (d) { if (oi === it.q.a) c += ' good'; else if (oi === st.ans) c += ' bad'; }
          return '<button type="button" class="' + c + '" data-o="' + oi + '"' + (d ? ' disabled' : '') + '><b>' + L[k] + '.</b> ' + esc(t.o[oi]) + '</button>';
        }).join('') + '</div>' +
        (d ? '<div class="qz-fb ' + (st.ans === it.q.a ? 'g' : 'b') + '" role="status">' + (st.ans === it.q.a ? esc(u.ok) : esc(u.no) + ' ' + esc(t.o[it.q.a])) + '</div>' : '') +
        '<button type="button" class="qz-hint' + (st.hint ? ' on' : '') + '" data-hint="1"' + '' + ' aria-expanded="' + st.hint + '">' + esc(u.hint) + '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>' +
        (st.hint ? '<div class="qz-hb"' + (t.own ? '' : ' dir="ltr"') + '><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/></svg><span>' + esc(t.h) + '</span></div>' : '') +
        (d ? '<button type="button" class="qz-next" data-next="1">' + esc(st.i + 1 === st.qs.length ? u.fin : u.next) + '</button>' : '');
    } else {
      var p = st.sc, mi = p <= 4 ? 0 : p <= 6 ? 1 : p <= 8 ? 2 : 3;
      h = '<div class="qz-res"><div class="qz-sub">' + esc(u.score) + ' · ' + esc(u.lv[st.lv]) + '</div><div class="qz-big" dir="ltr">' + p + ' / ' + st.qs.length + '</div><div class="qz-time">' + fmt(st.dur) + '</div><p class="qz-in">' + esc(u.msg[mi]) + '</p></div>' +
        (st.saved ? '<div class="qz-fb g" role="status">' + esc(u.saved) + '</div>' : '<div class="qz-nm"><label for="qz-name">' + esc(u.nm) + '</label><div class="qz-row"><input id="qz-name" maxlength="20" autocomplete="off"><button type="button" class="qz-btn sm" data-save="1">' + esc(u.save) + '</button></div></div>' + (st.saveErr ? '<div class="qz-fb b" role="status">' + esc(u.err) + '</div>' : '')) +
        '<div class="qz-sub">' + esc(u.top) + ' · ' + esc(u.lv[st.lv]) + '</div><div class="qz-bd" id="qz-b' + st.lv + '"></div>' +
        '<div class="qz-lv"><button type="button" class="qz-btn" data-again="1">' + esc(u.again) + '</button><button type="button" class="qz-btn alt" data-change="1">' + esc(u.change) + '</button></div>';
    }
    root.innerHTML = '<div class="qz">' + h + '</div>';
    if (st.scr === 'start') ['E', 'M', 'H'].forEach(loadLb); else if (st.scr === 'res') loadLb(st.lv);
  }
  function lbHtml(l, rows) {
    var u = U();
    if (rows === undefined) return '';
    if (rows === null) return '<div class="qz-none">' + esc(u.off) + '</div>';
    if (!rows.length) return '<div class="qz-none">' + esc(u.none) + '</div>';
    return '<ol class="qz-lb">' + rows.map(function (r) { return '<li><span>' + esc(r.n) + '</span><span>' + r.p + '/10 · ' + fmt(r.d) + '</span></li>'; }).join('') + '</ol>';
  }
  function showLb(l) { var e = root.querySelector('#qz-b' + l); if (!e) return; e.innerHTML = (st.scr === 'start' ? '<div class="qz-lbh">' + esc(U().lv[l]) + '</div>' : '') + lbHtml(l, st.lb[l]); }
  function loadLb(l) {
    showLb(l);
    fetch(DB + '/quiz/' + l + '.json?orderBy=%22k%22&limitToLast=10').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) {
      var rows = Object.keys(o || {}).map(function (k) { return o[k]; }).filter(function (r) { return r && typeof r.n === 'string' && typeof r.p === 'number'; }).sort(function (a, b) { return b.k - a.k; });
      st.lb[l] = rows; showLb(l);
    }).catch(function () { st.lb[l] = null; showLb(l); });
  }
  function save() {
    var inp = root.querySelector('#qz-name'), n = (inp.value || '').replace(/[<>]/g, '').trim().slice(0, 20); if (!n) { inp.focus(); return; }
    var d = Math.min(st.dur, 9999), body = { n: n, p: st.sc, d: d, k: st.sc * 10000 + (9999 - d), t: Date.now() };
    if (st.saving) return; st.saving = true; st.saved = false; st.saveErr = false;
    fetch(DB + '/quiz/' + st.lv + '.json', { method: 'POST', body: JSON.stringify(body) }).then(function (r) { st.saving = false; if (r.ok) { st.saved = true; } else { st.saveErr = true; } draw(); }).catch(function () { st.saving = false; st.saveErr = true; draw(); });
  }
  function click(e) {
    var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    if (b.dataset.lv) { start(b.dataset.lv); draw(); window.scrollTo(0, 0); }
    else if (b.dataset.o !== undefined && st.ans === null) { st.ans = +b.dataset.o; if (st.ans === st.qs[st.i].q.a) st.sc++; draw(); var n = root.querySelector('.qz-fb'); if (n && n.scrollIntoView) n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    else if (b.dataset.hint) { if (!st.hu[st.i]) { st.hu[st.i] = 1; st.hint = true; } else st.hint = !st.hint; draw(); }
    else if (b.dataset.next) { if (st.i + 1 === st.qs.length) { st.dur = Math.round((Date.now() - st.t0) / 1000); st.scr = 'res'; st.lb[st.lv] = undefined; } else { st.i++; st.ans = null; st.hint = false; } draw(); window.scrollTo(0, 0); }
    else if (b.dataset.save) save();
    else if (b.dataset.again) { start(st.lv); draw(); window.scrollTo(0, 0); }
    else if (b.dataset.change) { st.scr = 'start'; draw(); window.scrollTo(0, 0); }
  }
  window.HSEQuiz = {
    __ui: UI, __al: AL,
    title: function (l) { return (UI[l] || UI.en).title; },
    page: function (l) { var u = UI[l] || UI.en; return '<section class="sec"><h1>' + esc(u.title) + '</h1><div id="qz-root"></div></section>'; },
    mount: function (l) { lang = l; root = document.getElementById('qz-root'); if (!root) return; root.onclick = click; draw(); }
  };
})();
