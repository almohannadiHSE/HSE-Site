(function () {
  /* v77 always open on Home when the page is opened or reloaded fresh */
  /* v160 a link that names a known section opens it; reloads, other hashes and plain opens still go to Home */
  var DEEP = /^#\/(ro|tdp|report|reporting|documents|equipment|permits|observations|photos|maps|tbt|quiz|ppe|contact|suggest|articles(\/[a-z0-9-]+)?)$/;
  var navT = ''; try { navT = performance.getEntriesByType('navigation')[0].type; } catch (e) {}
  if (location.hash && location.hash !== "#/" && !(navT === 'navigate' && DEEP.test(location.hash))) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { location.hash = "#/"; } }
  var S = window.SITE, app = document.getElementById('app'), menu = document.getElementById('menu');
  var lang = localStorage.getItem('hse-lang') || 'en';
  var inside = true;
  var sections = function (t) { return t.sections; };
  function capOf(src) { var c = S.captions && S.captions[src]; return c && typeof c === 'object' ? (c[lang] || c.en) : c; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function route() { var h = location.hash.replace(/^#/, '') || '/'; return h; }
  function sha(s) { var b = new TextEncoder().encode(s); return crypto.subtle.digest('SHA-256', b).then(function (d) { return Array.from(new Uint8Array(d)).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }

  function head(t) {
    return '<section class="hero" style="background-image:linear-gradient(rgba(10,30,60,.35),rgba(10,30,60,.78)),url(assets/photo-million-manhours.jpg?v=208)"><div class="hero-in"><h1>' + esc(t.title) + '</h1><p>' + esc(t.heroTag) + '</p></div></section>' +
      '<div class="head"><p class="fact">' + esc(t.fact) + '</p><p>' + esc(t.intro) + '</p></div>';
  }
  var slideTimer = null;
  function welcomeSlide() { var W = { en: ['Welcome to the HSE Department website \u2013 MRTC AKTOR JV', 'Project No. RF002', 'ltr'], ar: ['\u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0643\u0645 \u0641\u064a \u0645\u0648\u0642\u0639 \u0642\u0633\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0648\u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0628\u064a\u0626\u0629 \u2013 MRTC AKTOR JV', '\u0645\u0634\u0631\u0648\u0639 \u0631\u0642\u0645 RF002', 'rtl'], hi: ['HSE \u0935\u093f\u092d\u093e\u0917 \u0915\u0940 \u0935\u0947\u092c\u0938\u093e\u0907\u091f \u092e\u0947\u0902 \u0906\u092a\u0915\u093e \u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948 \u2013 MRTC AKTOR JV', '\u092a\u094d\u0930\u094b\u091c\u0947\u0915\u094d\u091f \u0928\u0902. RF002', 'ltr'], bn: ["HSE বিভাগের ওয়েবসাইটে স্বাগতম – MRTC AKTOR JV", "প্রকল্প নং RF002", "ltr"] }[lang] || null; W = W || ['Welcome to the HSE Department website \u2013 MRTC AKTOR JV', 'Project No. RF002', 'ltr']; return '<div class="sl on sl-welcome" dir="' + W[2] + '" lang="' + lang + '"><div class="wel-in"><span class="wel-bar"></span><h2 class="wel-h">' + W[0] + '</h2><p class="wel-s">' + W[1] + '</p></div></div>'; }
  function home(t) {
    var HE = window.__homeExtra(lang);
    return HE.hero + /* icon grid removed (Ali, 1 Dec 2026): hamburger menu is the navigation */ '<section class="show" aria-roledescription="carousel" aria-label="' + esc(t.title) + '"><h1 class="show-title">' + esc(({ en: 'HSE \u2013 Safety First, Everyone\u2019s Responsibility', ar: 'HSE \u2013 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0623\u0648\u0644\u0627\u064b\u060c \u0645\u0633\u0624\u0648\u0644\u064a\u0629 \u0627\u0644\u062c\u0645\u064a\u0639', hi: 'HSE \u2013 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u092a\u0939\u0932\u0947, \u0939\u0930 \u0915\u093f\u0938\u0940 \u0915\u0940 \u091c\u093c\u093f\u092e\u094d\u092e\u0947\u0926\u093e\u0930\u0940', ur: 'HSE \u2013 \u062d\u0641\u0627\u0638\u062a \u0627\u0648\u0644\u0627\u064b\u060c \u06c1\u0631 \u0627\u06cc\u06a9 \u06a9\u06cc \u0630\u0645\u06c1 \u062f\u0627\u0631\u06cc', bn: "HSE – আগে নিরাপত্তা, প্রত্যেকের দায়িত্ব" })[lang] || ({ en: 'HSE \u2013 Safety First, Everyone\u2019s Responsibility' }).en) + '</h1><div class="show-box" id="show-box">' +
      S.slides.map(function (src, n) { return '<div class="sl" style="--bg:url(' + src.replace('assets/', 'assets/blur/') + ')"><img decoding="async" ' + (n ? 'data-src="' : 'src="') + src + '" alt="' + esc(capOf(src) || (t.photoAlt + ' ' + (n + 1))) + '"></div>'; }).join('') +
      '</div><p class="show-cap" id="show-cap">' + '' + '</p>' + (S.slides.length > 1 ? '<div class="show-dots" id="show-dots">' + (function () { var dn = Math.min(S.slides.length, 7), out = ''; for (var i = 0; i < dn; i++) { var n = Math.floor(i * S.slides.length / dn); out += '<button type="button" data-n="' + n + '" aria-label="' + (i + 1) + ' / ' + dn + '"' + (i ? '' : ' class="on"') + '></button>'; } return out; })() + '</div>' : '') + '</section>' + HE.rest;
  }
  function startShow() {
    if (slideTimer) { clearInterval(slideTimer); slideTimer = null; }
    var box = document.getElementById('show-box'); if (!box) return;
    var imgs = box.querySelectorAll('.sl'), dots = document.querySelectorAll('#show-dots button'), cur = 0, x0 = null;
    var dn = Math.min(imgs.length, 7); function go(n) { cur = (n + imgs.length) % imgs.length; imgs.forEach(function (im, k) { im.classList.toggle('on', k === cur); if (k === cur || k === (cur + 1) % imgs.length) { var f = im.firstChild; if (f.getAttribute('data-src')) { f.src = f.getAttribute('data-src'); f.removeAttribute('data-src'); } } }); var di = Math.min(dn - 1, Math.floor(cur * dn / imgs.length)); dots.forEach(function (d, k) { d.classList.toggle('on', k === di); }); var cp = document.getElementById('show-cap'); if (cp) cp.textContent = capOf(S.slides[cur]) || ''; }
    function restart() { clearInterval(slideTimer); if (imgs.length < 2) return; if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; slideTimer = setInterval(function () { go(cur + 1); }, 8000); }
    dots.forEach(function (d) { d.addEventListener('click', function () { go(+d.dataset.n); restart(); }); });
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); restart(); } });
    go(0); restart();
  }
  /* v80 photo viewer: swipe, arrows, keyboard, counter, download */
  var VL = { en: ['Previous', 'Next', 'Download'], ar: ['\u0627\u0644\u0633\u0627\u0628\u0642', '\u0627\u0644\u062a\u0627\u0644\u064a', '\u062a\u062d\u0645\u064a\u0644'], hi: ['\u092a\u093f\u091b\u0932\u093e', '\u0905\u0917\u0932\u093e', '\u0921\u093e\u0909\u0928\u0932\u094b\u0921'], bn: ["আগেরটি", "পরেরটি", "ডাউনলোড"] };
  VL.ur = ["پچھلا", "اگلا", "ڈاؤن لوڈ"];
  function openViewer(t, list, i) {
    var L = VL[lang] || VL.en, rtl = document.documentElement.getAttribute('dir') === 'rtl', cur = i, x0 = null;
    var lb = document.createElement('div'); lb.className = 'lb lbv'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    var arrow = function (d) { return '<path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'; };
    lb.innerHTML = '<div class="lbv-top"><span class="lbv-n" dir="ltr"></span></div><div class="lbv-stage"><img alt=""></div>' +
      '<button type="button" class="lbv-nav lbv-l" aria-label="' + esc(rtl ? L[1] : L[0]) + '"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">' + arrow(-1) + '</svg></button>' +
      '<button type="button" class="lbv-nav lbv-r" aria-label="' + esc(rtl ? L[0] : L[1]) + '"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">' + arrow(1) + '</svg></button>' +
      '<div class="lbv-bar"><a class="lbv-dl" download>' + esc(L[2]) + '</a><button type="button" class="lbv-x">' + esc(t.close) + '</button></div>';
    var img = lb.querySelector('img'), num = lb.querySelector('.lbv-n'), dl = lb.querySelector('.lbv-dl');
    function show(n) {
      cur = (n + list.length) % list.length; var u = list[cur].dataset.zoom;
      img.src = u; img.alt = list[cur].alt || ''; num.textContent = (cur + 1) + ' / ' + list.length;
      dl.href = u; dl.setAttribute('download', u.split('?')[0].split('/').pop());
      [cur + 1, cur - 1].forEach(function (k) { var p = new Image(); p.src = list[(k + list.length) % list.length].dataset.zoom; });
    }
    function step(d) { show(cur + d); }
    function close() { document.removeEventListener('keydown', key); lb.remove(); }
    function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') step(rtl ? -1 : 1); else if (e.key === 'ArrowLeft') step(rtl ? 1 : -1); }
    lb.querySelector('.lbv-l').addEventListener('click', function () { step(rtl ? 1 : -1); });
    lb.querySelector('.lbv-r').addEventListener('click', function () { step(rtl ? -1 : 1); });
    lb.querySelector('.lbv-x').addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lbv-stage') || e.target.classList.contains('lbv-top')) close(); });
    lb.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) step((dx < 0 ? 1 : -1) * (rtl ? -1 : 1)); });
    document.addEventListener('keydown', key); document.body.appendChild(lb); show(i);
  }
  var SGT = {"en": ["Your Suggestions", "Have an idea to make our work safer? Write it below, in any language.", "Type your suggestion here...", "Send on WhatsApp", "This opens WhatsApp with your message ready to send to the HSE officer. Your WhatsApp number will be visible to him.", "Please write your suggestion first."], "ar": ["\u0631\u0623\u064a\u0643 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0643", "\u0647\u0644 \u0644\u062f\u064a\u0643 \u0641\u0643\u0631\u0629 \u062a\u062c\u0639\u0644 \u0627\u0644\u0639\u0645\u0644 \u0623\u0643\u062b\u0631 \u0623\u0645\u0627\u0646\u064b\u0627\u061f \u0627\u0643\u062a\u0628\u0647\u0627 \u0647\u0646\u0627 \u0628\u0623\u064a \u0644\u063a\u0629 \u062a\u0641\u0636\u0644\u0647\u0627.", "\u0627\u0643\u062a\u0628 \u0627\u0642\u062a\u0631\u0627\u062d\u0643 \u0647\u0646\u0627...", "\u0625\u0631\u0633\u0627\u0644 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628", "\u0633\u064a\u0641\u062a\u062d \u0648\u0627\u062a\u0633\u0627\u0628 \u0648\u0631\u0633\u0627\u0644\u062a\u0643 \u062c\u0627\u0647\u0632\u0629 \u0644\u0644\u0625\u0631\u0633\u0627\u0644 \u0625\u0644\u0649 \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0633\u0644\u0627\u0645\u0629. \u0633\u064a\u0638\u0647\u0631 \u0631\u0642\u0645 \u0648\u0627\u062a\u0633\u0627\u0628 \u0627\u0644\u062e\u0627\u0635 \u0628\u0643 \u0644\u0647.", "\u0627\u0643\u062a\u0628 \u0627\u0642\u062a\u0631\u0627\u062d\u0643 \u0623\u0648\u0644\u064b\u0627."], "hi": ["\u0906\u092a\u0915\u0947 \u0938\u0941\u091d\u093e\u0935", "\u0915\u093e\u092e \u0915\u094b \u0914\u0930 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u092c\u0928\u093e\u0928\u0947 \u0915\u093e \u0915\u094b\u0908 \u0935\u093f\u091a\u093e\u0930 \u0939\u0948? \u0909\u0938\u0947 \u092f\u0939\u093e\u0901 \u0915\u093f\u0938\u0940 \u092d\u0940 \u092d\u093e\u0937\u093e \u092e\u0947\u0902 \u0932\u093f\u0916\u0947\u0902\u0964", "\u0905\u092a\u0928\u093e \u0938\u0941\u091d\u093e\u0935 \u092f\u0939\u093e\u0901 \u0932\u093f\u0916\u0947\u0902...", "WhatsApp \u092a\u0930 \u092d\u0947\u091c\u0947\u0902", "\u0907\u0938\u0938\u0947 WhatsApp \u0916\u0941\u0932\u0947\u0917\u093e \u0914\u0930 \u0906\u092a\u0915\u093e \u0938\u0902\u0926\u0947\u0936 HSE \u0905\u0927\u093f\u0915\u093e\u0930\u0940 \u0915\u094b \u092d\u0947\u091c\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0924\u0948\u092f\u093e\u0930 \u0939\u094b\u0917\u093e\u0964 \u0906\u092a\u0915\u093e WhatsApp \u0928\u0902\u092c\u0930 \u0909\u0928\u094d\u0939\u0947\u0902 \u0926\u093f\u0916\u093e\u0908 \u0926\u0947\u0917\u093e\u0964", "\u092a\u0939\u0932\u0947 \u0905\u092a\u0928\u093e \u0938\u0941\u091d\u093e\u0935 \u0932\u093f\u0916\u0947\u0902\u0964"], "bn": ["আপনার পরামর্শ", "কাজ আরও নিরাপদ করার কোনো ভাবনা আছে? নিচে যেকোনো ভাষায় লিখুন।", "এখানে আপনার পরামর্শ লিখুন...", "WhatsApp-এ পাঠান", "এতে WhatsApp খুলবে এবং আপনার বার্তা HSE অফিসারের কাছে পাঠানোর জন্য তৈরি থাকবে। আপনার WhatsApp নম্বর তিনি দেখতে পাবেন।", "আগে আপনার পরামর্শ লিখুন।"]};
  SGT.ur = ["آپ کی تجاویز", "کام کو مزید محفوظ بنانے کا کوئی آئیڈیا ہے؟ نیچے کسی بھی زبان میں لکھیں۔", "اپنی تجویز یہاں لکھیں...", "WhatsApp پر بھیجیں", "اس سے WhatsApp کھلتا ہے اور آپ کا پیغام HSE افسر کو بھیجنے کے لیے تیار ہو جاتا ہے۔ آپ کا WhatsApp نمبر اسے نظر آئے گا۔", "پہلے اپنی تجویز لکھیں۔"];
  var SGD = {"en": ["Send", "Thank you! Your suggestion was sent.", "Sorry, it could not be sent right now. Please try again in a moment.", "Sending..."], "ar": ["\u0625\u0631\u0633\u0627\u0644", "\u0634\u0643\u0631\u064b\u0627 \u0644\u0643! \u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0642\u062a\u0631\u0627\u062d\u0643.", "\u0639\u0630\u0631\u064b\u0627\u060c \u062a\u0639\u0630\u0631 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0622\u0646. \u064a\u0631\u062c\u0649 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649 \u0628\u0639\u062f \u0642\u0644\u064a\u0644.", "\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644..."], "hi": ["\u092d\u0947\u091c\u0947\u0902", "\u0927\u0928\u094d\u092f\u0935\u093e\u0926! \u0906\u092a\u0915\u093e \u0938\u0941\u091d\u093e\u0935 \u092d\u0947\u091c \u0926\u093f\u092f\u093e \u0917\u092f\u093e\u0964", "\u0915\u094d\u0937\u092e\u093e \u0915\u0930\u0947\u0902, \u0905\u092d\u0940 \u092d\u0947\u091c\u093e \u0928\u0939\u0940\u0902 \u091c\u093e \u0938\u0915\u093e\u0964 \u0915\u0943\u092a\u092f\u093e \u0925\u094b\u0921\u093c\u0940 \u0926\u0947\u0930 \u092c\u093e\u0926 \u092b\u093f\u0930 \u0915\u094b\u0936\u093f\u0936 \u0915\u0930\u0947\u0902\u0964", "\u092d\u0947\u091c\u093e \u091c\u093e \u0930\u0939\u093e \u0939\u0948..."], "bn": ["পাঠান", "ধন্যবাদ! আপনার পরামর্শ পাঠানো হয়েছে।", "দুঃখিত, এখন পাঠানো যায়নি। অনুগ্রহ করে কিছুক্ষণ পরে আবার চেষ্টা করুন।", "পাঠানো হচ্ছে..."]};
  function suggestPage(t) {
    var G = SGT[lang] || SGT.en;
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(G[0]) + '</h2><p>' + esc(G[1]) + '</p>' +
      '<textarea id="sg-text" class="sg-text" dir="auto" rows="6" maxlength="1500" placeholder="' + esc(G[2]) + '" aria-label="' + esc(G[0]) + '"></textarea>' +
      '<p><button type="button" class="btn" id="sg-direct" data-empty="' + esc(G[5]) + '" data-ok="' + esc((SGD[lang] || SGD.en)[1]) + '" data-err="' + esc((SGD[lang] || SGD.en)[2]) + '" data-busy="' + esc((SGD[lang] || SGD.en)[3]) + '">' + esc((SGD[lang] || SGD.en)[0]) + '</button></p><p class="sg-msg" id="sg-msg" role="status" aria-live="polite"></p></section>';
  }

  var MAPS = [[[1,"Al Jasra"],[4,"Mushaireb"],[5,"AL Najda"],[5,"Fereej Al Asmakh"],[5,"Baraha Al Jufairi"],[6,"Old Al Ghanim"],[7,"Al Souq"],[14,"Fereej Abdel Aziz"],[15,"Al Doha Al Jadeeda"],[16,"Old Al Ghanim"],[17,"Al Rufaa"],[17,"Al Hitmi"],[18,"Al Mirqab"],[18,"Slata"],[19,"Doha Port"],[24,"Rawdat Al Khail"],[25,"Al Mansoura"],[25,"Ferrej Bin Derhem"],[26,"Najma"],[27,"Umm Ghuwailina"],[28,"Ras Bu Abboud"],[28,"Al Khulaifat"],[29,"Ras Bu Abboud"],[40,"New Slata"],[41,"Nuaija"],[42,"Al Hilal"],[43,"Al Maamoura , Nuaija"],[44,"Nuaija"],[45,"Old Airport"],[46,"Al Thumama"],[47,"Al Thumama"],[48,"Doha International Airport"],[49,"Hammad International Airport"],[50,"Al Thumama"],[56,"Al Maamoura"],[56,"Mesimeer"]],[[2,"Al Bidda"],[3,"Mushaireb"],[12,"Al Bidda"],[12,"Wadi Al Sail"],[12,"Rumaila"],[13,"Mushaireb"],[20,"Wadi Al Sail"],[21,"Rumaila"],[22,"Fereej Bin Mahmoud"],[23,"Fereej Bin Mahmoud"],[30,"Duhail"],[31,"Umm Lekhba"],[32,"Madinat Khlaifa North"],[32,"Dahl Al Haman"],[33,"Al Mharkiya"],[34,"Madinat Khlaifa South"],[35,"Fereej Kulaib"],[36,"Al Messila"],[37,"Ferrej Bin Omran"],[37,"New Al Hitmi"],[37,"Hamad medical City"],[38,"Al Sadd"],[39,"Al Sadd"],[39,"Fereej Al Nasr"],[39,"Al Mirqab Al jadeed"],[51,"Al Gharrafa"],[52,"Al Luqta"],[52,"Lebday"],[54,"Fereej Al Amir"],[54,"Fereej Al Soudan"],[55,"Fereej Al Soudan"],[60,"Al Dafna"],[61,"Al Dafna"],[61,"Al Gassar"],[62,"Lekhwair"],[63,"Onaiza"],[64,"Lejbailat"],[65,"Onaiza"],[66,"Al Gassar"],[66,"Leqtaifiya"],[66,"Onaiza"],[67,"Hazm Al Markiya"],[68,"Al Tarfa"],[68,"Jelaih"],[68,"Jeryan Nejaima"],[69,"Al Egla"]],[[70,"Al Kheesa, Al Ebb, Sakhama, Umm garn, Jeryan Jenihat, Al Daayen, Semaisma, Rawdat Hamama"],[74,"Al Khor, Dhakira, Oqda, Raqwdat Al Bakheela, Rashheda, Asma"],[75,"Ras Laffa, Route 77, Industrial Area, Dhakira, Ras Mualiji, Umm Birka, Simsima, Madina Kaaban"],[77,"Al Fuwairat, Al Gaariya"],[79,"Al Ruwais, Madinat Al Shamal"]],[[51,"Al Gharrafa, Old Al Rayyan, Bani Hajer, Nega Al Salah, Rawdat Egdaim"],[71,"Umm Salal, Umm Al Amad, Khartiyat, Izgawa, Luqata"],[72,"Jemailiya Road, Attoriya Road, Khawzan Road"],[73,"Jemailya village, Bu Sidara, Al Ghuwairiya road"],[76,"Al Ghuwaira village, Al Zubara"],[78,"Al Areesh, Al Ruwais, Umm Jasim"],[80,"Al Sheehaniya, Camel Race, Attoriya Road"]]], MAPCOL = ['#c0505f', '#2a9fd6', '#d9d400', '#5cbf3a'], MAPL = {"title": {"en": "Project maps and zones", "ar": "\u062e\u0631\u0627\u0626\u0637 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0648\u0627\u0644\u0645\u0646\u0627\u0637\u0642", "hi": "\u092a\u094d\u0930\u094b\u091c\u0947\u0915\u094d\u091f \u092e\u093e\u0928\u091a\u093f\u0924\u094d\u0930 \u0914\u0930 \u091c\u093c\u094b\u0928", "bn": "প্রকল্পের মানচিত্র ও জোন"}, "intro": {"en": "Ashghal North Section, Areas 1 to 4: zone numbers and districts. Tap a map to enlarge it.", "ar": "\u0623\u0634\u063a\u0627\u0644\u060c \u0627\u0644\u0642\u0637\u0627\u0639 \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u060c \u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0645\u0646 1 \u0625\u0644\u0649 4: \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0648\u0627\u0644\u0623\u062d\u064a\u0627\u0621. \u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629 \u0644\u062a\u0643\u0628\u064a\u0631\u0647\u0627.", "hi": "\u0905\u0936\u0917\u093c\u093e\u0932 \u0928\u0949\u0930\u094d\u0925 \u0938\u0947\u0915\u094d\u0936\u0928, \u090f\u0930\u093f\u092f\u093e 1 \u0938\u0947 4: \u091c\u093c\u094b\u0928 \u0928\u0902\u092c\u0930 \u0914\u0930 \u0907\u0932\u093e\u0915\u0947\u0964 \u0928\u0915\u094d\u0936\u0947 \u0915\u094b \u092c\u0921\u093c\u093e \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0909\u0938 \u092a\u0930 \u091f\u0948\u092a \u0915\u0930\u0947\u0902\u0964", "bn": "Ashghal নর্থ সেকশন, এরিয়া 1 থেকে 4: জোন নম্বর ও এলাকা। মানচিত্র বড় করে দেখতে সেটিতে ট্যাপ করুন।"}, "area": {"en": "North Section - Area", "ar": "\u0627\u0644\u0642\u0637\u0627\u0639 \u0627\u0644\u0634\u0645\u0627\u0644\u064a - \u0627\u0644\u0645\u0646\u0637\u0642\u0629", "hi": "\u0928\u0949\u0930\u094d\u0925 \u0938\u0947\u0915\u094d\u0936\u0928 - \u090f\u0930\u093f\u092f\u093e", "bn": "নর্থ সেকশন - এরিয়া"}, "zone": {"en": "Zone No.", "ar": "\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629", "hi": "\u091c\u093c\u094b\u0928 \u0928\u0902\u092c\u0930", "bn": "জোন নম্বর"}, "dist": {"en": "District / Area", "ar": "\u0627\u0644\u062d\u064a / \u0627\u0644\u0645\u0646\u0637\u0642\u0629", "hi": "\u0907\u0932\u093e\u0915\u093e", "bn": "এলাকা"}, "note": {"en": "District names are written as printed on the Ashghal posters.", "ar": "\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0644\u0644\u0623\u062d\u064a\u0627\u0621 \u062a\u0631\u062c\u0645\u0629 \u0645\u0646 \u0627\u0644\u0641\u0631\u064a\u0642\u060c \u0648\u0645\u0627 \u0628\u0642\u064a \u0628\u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629 \u0641\u0647\u0648 \u0643\u0645\u0627 \u0647\u0648 \u0645\u0637\u0628\u0648\u0639 \u0639\u0644\u0649 \u0644\u0648\u062d\u0627\u062a \u0623\u0634\u063a\u0627\u0644.", "hi": "\u0907\u0932\u093e\u0915\u094b\u0902 \u0915\u0947 \u0928\u093e\u092e \u0905\u0936\u0917\u093c\u093e\u0932 \u0915\u0947 \u092a\u094b\u0938\u094d\u091f\u0930\u094b\u0902 \u092a\u0930 \u091b\u092a\u0947 \u0905\u0928\u0941\u0938\u093e\u0930 \u0932\u093f\u0916\u0947 \u0939\u0948\u0902\u0964", "bn": "এলাকার নামগুলো Ashghal-এর পোস্টারে ছাপা অনুযায়ী লেখা হয়েছে।"}, "short": {"en": "Area", "ar": "\u0627\u0644\u0645\u0646\u0637\u0642\u0629", "hi": "\u090f\u0930\u093f\u092f\u093e", "bn": "এরিয়া"}, "alt": {"en": "Map", "ar": "\u062e\u0631\u064a\u0637\u0629", "hi": "\u0928\u0915\u094d\u0936\u093e", "bn": "মানচিত্র"}};
  var MAPAR = {"Al Jasra":"\u0627\u0644\u062c\u0633\u0631\u0629","Mushaireb":"\u0645\u0634\u064a\u0631\u0628","AL Najda":"\u0627\u0644\u0646\u062c\u062f\u0629","Fereej Al Asmakh":"\u0641\u0631\u064a\u062c \u0627\u0644\u0623\u0633\u0645\u062e","Baraha Al Jufairi":"\u0628\u0631\u0627\u062d\u0629 \u0627\u0644\u062c\u0641\u064a\u0631\u064a","Old Al Ghanim":"\u0627\u0644\u063a\u0627\u0646\u0645 \u0627\u0644\u0642\u062f\u064a\u0645","Al Souq":"\u0627\u0644\u0633\u0648\u0642","Fereej Abdel Aziz":"\u0641\u0631\u064a\u062c \u0639\u0628\u062f\u0627\u0644\u0639\u0632\u064a\u0632","Al Doha Al Jadeeda":"\u0627\u0644\u062f\u0648\u062d\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629","Al Rufaa":"\u0627\u0644\u0631\u0641\u0627\u0639","Al Hitmi":"\u0627\u0644\u0647\u062a\u0645\u064a","Al Mirqab":"\u0627\u0644\u0645\u0631\u0642\u0627\u0628","Slata":"\u0627\u0644\u0633\u0644\u0627\u0637\u0629","Doha Port":"\u0645\u064a\u0646\u0627\u0621 \u0627\u0644\u062f\u0648\u062d\u0629","Rawdat Al Khail":"\u0631\u0648\u0636\u0629 \u0627\u0644\u062e\u064a\u0644","Al Mansoura":"\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629","Ferrej Bin Derhem":"\u0641\u0631\u064a\u062c \u0628\u0646 \u062f\u0631\u0647\u0645","Najma":"\u0646\u062c\u0645\u0629","Umm Ghuwailina":"\u0623\u0645 \u063a\u0648\u064a\u0644\u064a\u0646\u0629","Ras Bu Abboud":"\u0631\u0623\u0633 \u0623\u0628\u0648 \u0639\u0628\u0648\u062f","Al Khulaifat":"\u0627\u0644\u062e\u0644\u064a\u0641\u0627\u062a","New Slata":"\u0627\u0644\u0633\u0644\u0627\u0637\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629","Nuaija":"\u0627\u0644\u0646\u0639\u064a\u062c\u0629","Al Hilal":"\u0627\u0644\u0647\u0644\u0627\u0644","Al Maamoura":"\u0627\u0644\u0645\u0639\u0645\u0648\u0631\u0629","Old Airport":"\u0627\u0644\u0645\u0637\u0627\u0631 \u0627\u0644\u0642\u062f\u064a\u0645","Al Thumama":"\u0627\u0644\u062b\u0645\u0627\u0645\u0629","Doha International Airport":"\u0645\u0637\u0627\u0631 \u0627\u0644\u062f\u0648\u062d\u0629 \u0627\u0644\u062f\u0648\u0644\u064a","Hammad International Airport":"\u0645\u0637\u0627\u0631 \u062d\u0645\u062f \u0627\u0644\u062f\u0648\u0644\u064a","Mesimeer":"\u0645\u0633\u064a\u0645\u064a\u0631","Al Bidda":"\u0627\u0644\u0628\u062f\u0639","Wadi Al Sail":"\u0648\u0627\u062f\u064a \u0627\u0644\u0633\u064a\u0644","Rumaila":"\u0627\u0644\u0631\u0645\u064a\u0644\u0629","Fereej Bin Mahmoud":"\u0641\u0631\u064a\u062c \u0628\u0646 \u0645\u062d\u0645\u0648\u062f","Duhail":"\u0627\u0644\u062f\u062d\u064a\u0644","Umm Lekhba":"\u0623\u0645 \u0644\u062e\u0628\u0627","Madinat Khlaifa North":"\u0645\u062f\u064a\u0646\u0629 \u062e\u0644\u064a\u0641\u0629 \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u0629","Dahl Al Haman":"\u062f\u062d\u0644 \u0627\u0644\u062d\u0645\u0627\u0645","Madinat Khlaifa South":"\u0645\u062f\u064a\u0646\u0629 \u062e\u0644\u064a\u0641\u0629 \u0627\u0644\u062c\u0646\u0648\u0628\u064a\u0629","Fereej Kulaib":"\u0641\u0631\u064a\u062c \u0643\u0644\u064a\u0628","Al Messila":"\u0627\u0644\u0645\u0633\u064a\u0644\u0629","Ferrej Bin Omran":"\u0641\u0631\u064a\u062c \u0628\u0646 \u0639\u0645\u0631\u0627\u0646","New Al Hitmi":"\u0627\u0644\u0647\u062a\u0645\u064a \u0627\u0644\u062c\u062f\u064a\u062f","Hamad medical City":"\u0645\u062f\u064a\u0646\u0629 \u062d\u0645\u062f \u0627\u0644\u0637\u0628\u064a\u0629","Al Sadd":"\u0627\u0644\u0633\u062f","Fereej Al Nasr":"\u0641\u0631\u064a\u062c \u0627\u0644\u0646\u0635\u0631","Al Mirqab Al jadeed":"\u0627\u0644\u0645\u0631\u0642\u0627\u0628 \u0627\u0644\u062c\u062f\u064a\u062f","Al Gharrafa":"\u0627\u0644\u063a\u0631\u0627\u0641\u0629","Al Luqta":"\u0627\u0644\u0644\u0642\u0637\u0629","Fereej Al Amir":"\u0641\u0631\u064a\u062c \u0627\u0644\u0623\u0645\u064a\u0631","Fereej Al Soudan":"\u0641\u0631\u064a\u062c \u0627\u0644\u0633\u0648\u062f\u0627\u0646","Al Dafna":"\u0627\u0644\u062f\u0641\u0646\u0629","Al Gassar":"\u0627\u0644\u0642\u0635\u0627\u0631","Onaiza":"\u0639\u0646\u064a\u0632\u0629","Leqtaifiya":"\u0644\u0642\u0637\u064a\u0641\u064a\u0629","Hazm Al Markiya":"\u062d\u0632\u0645 \u0627\u0644\u0645\u0631\u062e\u064a\u0629","Jeryan Nejaima":"\u062c\u0631\u064a\u0627\u0646 \u0646\u062c\u064a\u0645\u0629","Al Kheesa":"\u0627\u0644\u062e\u064a\u0633\u0629","Al Ebb":"\u0627\u0644\u0639\u0628","Sakhama":"\u0633\u062e\u0627\u0645\u0629","Jeryan Jenihat":"\u062c\u0631\u064a\u0627\u0646 \u062c\u0646\u064a\u0647\u0627\u062a","Al Daayen":"\u0627\u0644\u062f\u0639\u0627\u064a\u0646","Semaisma":"\u0633\u0645\u064a\u0633\u0645\u0629","Rawdat Hamama":"\u0631\u0648\u0636\u0629 \u062d\u0645\u0627\u0645\u0629","Al Khor":"\u0627\u0644\u062e\u0648\u0631","Dhakira":"\u0627\u0644\u0630\u062e\u064a\u0631\u0629","Route 77":"\u0637\u0631\u064a\u0642 77","Industrial Area":"\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u064a\u0629","Umm Birka":"\u0623\u0645 \u0628\u0631\u0643\u0629","Al Fuwairat":"\u0627\u0644\u0641\u0648\u064a\u0631\u0637","Al Ruwais":"\u0627\u0644\u0631\u0648\u064a\u0633","Madinat Al Shamal":"\u0645\u062f\u064a\u0646\u0629 \u0627\u0644\u0634\u0645\u0627\u0644","Old Al Rayyan":"\u0627\u0644\u0631\u064a\u0627\u0646 \u0627\u0644\u0642\u062f\u064a\u0645","Bani Hajer":"\u0628\u0646\u064a \u0647\u0627\u062c\u0631","Umm Salal":"\u0623\u0645 \u0635\u0644\u0627\u0644","Khartiyat":"\u062e\u0631\u0627\u064a\u0637\u064a\u0627\u062a","Jemailiya Road":"\u0637\u0631\u064a\u0642 \u0627\u0644\u062c\u0645\u064a\u0644\u064a\u0629","Jemailya village":"\u0642\u0631\u064a\u0629 \u0627\u0644\u062c\u0645\u064a\u0644\u064a\u0629","Bu Sidara":"\u0628\u0648 \u0633\u062f\u0631\u0629","Al Ghuwairiya road":"\u0637\u0631\u064a\u0642 \u0627\u0644\u063a\u0648\u064a\u0631\u064a\u0629","Al Ghuwaira village":"\u0642\u0631\u064a\u0629 \u0627\u0644\u063a\u0648\u064a\u0631\u064a\u0629","Al Zubara":"\u0627\u0644\u0632\u0628\u0627\u0631\u0629","Al Areesh":"\u0627\u0644\u0639\u0631\u064a\u0634","Al Sheehaniya":"\u0627\u0644\u0634\u062d\u0627\u0646\u064a\u0629","Camel Race":"\u0633\u0628\u0627\u0642 \u0627\u0644\u0647\u062c\u0646"};
  function mapName(n) { if (lang !== 'ar') return n; return n.split(/\s*,\s*/).map(function (p) { return MAPAR[p] || p; }).join('\u060c '); }
  var ART = [{"id": "struck-by-road-work-zones", "title": {"en": "Struck-by hazards in road work zones: how to stay out of the way", "ar": "مخاطر الدهس والاصطدام في مواقع أعمال الطرق: كيف تبقى بعيدًا عن الخطر", "hi": "सड़क वर्क ज़ोन में Struck-by खतरे: खुद को खतरे से दूर कैसे रखें", "bn": "সড়ক ওয়ার্ক জোনে Struck-by ঝুঁকি: কীভাবে নিরাপদে দূরে থাকবেন"}, "body": {"en": [["p", "Most people think the danger on a road site is the traffic passing outside the cones. It is, but there is a second danger inside the work area: our own trucks, loaders, rollers and excavators. Safety researchers in the US reviewed 75 fatality investigations at road work zones. In more than half (55%), the vehicle or machine involved was working inside the work zone."], ["h", "What \"struck-by\" means"], ["p", "A worker is hit by a moving vehicle or equipment, or hit by something that falls or is thrown. Run-over and backing incidents are the most common type on road works."], ["h", "Five rules that prevent it"], ["l", "Know the plan. Before you start, find out where vehicles move and where people walk. Keep them apart. The traffic management plan protects you from outside traffic. A separate internal plan controls our own machines."], ["l", "Stay out of the blind spot. If you cannot see the driver's mirrors, the driver cannot see you. Never walk behind a reversing machine or truck."], ["l", "Use a banksman. Reversing in a work area needs a trained banksman, with clear hand signals agreed with the driver."], ["l", "Be seen. Wear the orange coverall, high-visibility vest and helmet, and keep them clean. At night, check reflectors and lights."], ["l", "Stop and speak up. If a barrier is missing, a sign is blown over or a driver is not following the plan, stop and tell your supervisor. Report it on the Hazard report page."], ["h", "For supervisors"], ["p", "Brief the team on vehicle routes every morning. Keep walkways and machine paths separate. Check the lights, alarms and mirrors on every machine before use. Use the toolbox talk to repeat the plan whenever the work area changes."], ["h", "What the numbers say"], ["p", "In the US between 2011 and 2022, 1,462 workers died at road construction sites. Forty-four percent of them were struck by a vehicle inside a work zone (NIOSH). The details differ in Qatar, but the way these accidents happen is the same."]], "ar": [["p", "يظن كثيرون أن الخطر في موقع الطرق هو السيارات التي تمر خارج المخاريط. هذا صحيح، لكن هناك خطرًا ثانيًا داخل منطقة العمل: شاحناتنا ومعداتنا، مثل الشاحنات واللودرات والحدّادات والحفارات. راجع باحثو السلامة في أمريكا 75 تحقيقًا في حوادث وفاة في مناطق أعمال الطرق، وفي أكثر من نصفها (55%) كانت المركبة أو الآلة تعمل داخل منطقة العمل نفسها."], ["h", "ماذا يعني \"الدهس والاصطدام\"؟"], ["p", "أن يُصاب العامل بمركبة أو معدة متحركة، أو بجسم يسقط أو يُقذف. وأكثر أنواعه شيوعًا في أعمال الطرق الدهس أثناء الرجوع للخلف."], ["h", "خمس قواعد تمنع الحادث"], ["l", "اعرف الخطة. قبل البدء اعرف أين تتحرك المركبات وأين يمشي العمال، وأبقِ كل طرف بعيدًا عن الآخر. خطة المرور تحميك من السيارات الخارجية، وخطة داخلية منفصلة تنظّم حركة معداتنا."], ["l", "ابتعد عن المنطقة العمياء. إذا لم تر مرآة السائق فهو لا يراك. لا تمشِ أبدًا خلف آلة أو شاحنة ترجع للخلف."], ["l", "استخدم المرشد (Banksman). الرجوع للخلف داخل منطقة العمل يحتاج مرشدًا مدرّبًا وإشارات يد متفق عليها مع السائق."], ["l", "اجعل الجميع يراك. البس الأفرول البرتقالي والسترة العاكسة والخوذة، وحافظ عليها نظيفة. وفي الليل افحص العاكسات والإضاءة."], ["l", "توقف وتكلم. إذا غاب حاجز، أو سقطت لوحة، أو خالف سائق الخطة، توقف وأبلغ المشرف، وسجّل ذلك في صفحة الإبلاغ عن الخطر."], ["h", "للمشرفين"], ["p", "اشرح مسارات المركبات للفريق كل صباح، وافصل بين ممرات المشاة ومسارات الآلات، وافحص الأنوار والإنذارات والمرايا في كل آلة قبل التشغيل، وكرر الخطة في حديث السلامة كلما تغيّرت منطقة العمل."], ["h", "ماذا تقول الأرقام؟"], ["p", "في أمريكا بين 2011 و2022 مات 1,462 عاملًا في مواقع إنشاء الطرق، وكان 44% منهم قد دُهسوا بمركبة داخل منطقة العمل (NIOSH). التفاصيل في قطر قد تختلف، لكن طريقة وقوع هذه الحوادث واحدة."]], "hi": [["p", "ज़्यादातर लोग सोचते हैं कि सड़क साइट पर खतरा कोनों के बाहर से गुजरने वाला ट्रैफ़िक है। यह सही है, लेकिन वर्क एरिया के अंदर एक दूसरा खतरा भी है: हमारे अपने ट्रक, लोडर, रोलर और एक्सकेवेटर। अमेरिका के सुरक्षा शोधकर्ताओं ने सड़क वर्क ज़ोन में 75 मौतों की जाँच की। आधे से ज़्यादा (55%) मामलों में घातक वाहन या मशीन वर्क ज़ोन के अंदर काम कर रही थी।"], ["h", "Struck-by का मतलब क्या है"], ["p", "Struck-by का मतलब है कोई मजदूर चलते वाहन या मशीन से टकराए, या गिरती या उछली हुई चीज़ से लगे। सड़क के कामों में सबसे आम हादसा वाहन के नीचे आना और पीछे हटते वाहन से टकराना है।"], ["h", "पांच नियम जो इसे रोकते हैं"], ["l", "प्लान जानें। काम शुरू करने से पहले पता करें कि वाहन कहाँ चलते हैं और लोग कहाँ चलते हैं। दोनों को अलग रखें। ट्रैफ़िक मैनेजमेंट प्लान आपको बाहरी ट्रैफ़िक से बचाता है। अपनी मशीनों के लिए एक अलग इंटरनल प्लान होता है।"], ["l", "ब्लाइंड स्पॉट से दूर रहें। अगर आप ड्राइवर का मिरर नहीं देख सकते, तो ड्राइवर भी आपको नहीं देख सकता। पीछे हटती मशीन या ट्रक के पीछे कभी न चलें।"], ["l", "Banksman का इस्तेमाल करें। वर्क एरिया में रिवर्स करने के लिए प्रशिक्षित Banksman चाहिए, और ड्राइवर के साथ पहले से तय हैंड सिग्नल होने चाहिए।"], ["l", "दिखाई दें। ऑरेंज कवरऑल, हाई-विज़िबिलिटी वेस्ट और हेलमेट पहनें और उन्हें साफ रखें। रात में रिफ्लेक्टर और लाइट जाँचें।"], ["l", "रुकें और बोलें। अगर कोई बैरियर गायब है, कोई साइन गिर गया है या ड्राइवर प्लान नहीं मान रहा, तो रुकें और अपने सुपरवाइज़र को बताएं। इसे Hazard report पेज पर दर्ज करें।"], ["h", "सुपरवाइज़र के लिए"], ["p", "हर सुबह टीम को वाहनों के रूट बताएं। पैदल रास्ते और मशीनों के रास्ते अलग रखें। इस्तेमाल से पहले हर मशीन की लाइट, अलार्म और मिरर जाँचें। जब भी वर्क एरिया बदले, Toolbox Talk में प्लान दोहराएं।"], ["h", "आंकड़े क्या कहते हैं"], ["p", "अमेरिका में 2011 से 2022 के बीच सड़क निर्माण साइटों पर 1,462 मजदूर मारे गए, और उनमें से 44% वर्क ज़ोन के अंदर वाहन से टकराए (NIOSH)। कतर में तफ़सील अलग हो सकती है, लेकिन ये हादसे जिस तरह होते हैं वह एक जैसा है।"]], "bn": [["p", "বেশিরভাগ মানুষ মনে করে সড়ক সাইটের ঝুঁকি হলো কোনের বাইরে দিয়ে চলা ট্রাফিক। তা ঠিক, কিন্তু ওয়ার্ক এরিয়ার ভেতরে আরেকটি ঝুঁকি আছে: আমাদের নিজেদের ট্রাক, লোডার, রোলার ও এক্সকাভেটর। যুক্তরাষ্ট্রের সুরক্ষা গবেষকরা সড়ক ওয়ার্ক জোনের 75টি মৃত্যুর তদন্ত পর্যালোচনা করেছেন। অর্ধেকের বেশি (55%) ক্ষেত্রে সংশ্লিষ্ট যান বা মেশিন ওয়ার্ক জোনের ভেতরে কাজ করছিল।"], ["h", "Struck-by বলতে কী বোঝায়"], ["p", "Struck-by মানে চলন্ত যান বা যন্ত্রের ধাক্কায় শ্রমিক আহত হওয়া, বা পড়ে যাওয়া বা ছুড়ে আসা কোনো বস্তুর আঘাত লাগা। সড়কের কাজে সবচেয়ে সাধারণ ঘটনা হলো যানের নিচে চাপা পড়া এবং পেছনে আসা যানের ধাক্কা।"], ["h", "পাঁচটি নিয়ম যা এটি প্রতিরোধ করে"], ["l", "প্ল্যান জানুন। কাজ শুরুর আগে জেনে নিন যানবাহন কোথায় চলে এবং মানুষ কোথায় হাঁটে। দুটোকে আলাদা রাখুন। ট্রাফিক ম্যানেজমেন্ট প্ল্যান আপনাকে বাইরের ট্রাফিক থেকে রক্ষা করে। আমাদের নিজেদের মেশিনের জন্য একটি আলাদা ইন্টারনাল প্ল্যান থাকে।"], ["l", "ব্লাইন্ড স্পট থেকে দূরে থাকুন। আপনি যদি ড্রাইভারের মিরর না দেখেন, ড্রাইভারও আপনাকে দেখতে পায় না। রিভার্স করা মেশিন বা ট্রাকের পেছনে কখনো হাঁটবেন না।"], ["l", "Banksman ব্যবহার করুন। ওয়ার্ক এরিয়ায় রিভার্স করার জন্য প্রশিক্ষিত Banksman লাগে, এবং ড্রাইভারের সঙ্গে আগে থেকে ঠিক করা হ্যান্ড সিগন্যাল থাকতে হবে।"], ["l", "দৃশ্যমান থাকুন। কমলা কভারঅল, হাই-ভিজিবিলিটি ভেস্ট ও হেলমেট পরুন এবং সেগুলো পরিষ্কার রাখুন। রাতে রিফ্লেক্টর ও লাইট পরীক্ষা করুন।"], ["l", "থামুন এবং বলুন। কোনো ব্যারিয়ার নেই, কোনো সাইন উল্টে গেছে বা ড্রাইভার প্ল্যান মানছে না — থামুন এবং আপনার সুপারভাইজারকে জানান। Hazard report পেজে তা রিপোর্ট করুন।"], ["h", "সুপারভাইজারদের জন্য"], ["p", "প্রতিদিন সকালে টিমকে যানবাহনের রুট জানান। পায়ে হাঁটার পথ ও মেশিনের পথ আলাদা রাখুন। ব্যবহারের আগে প্রতিটি মেশিনের লাইট, অ্যালার্ম ও মিরর পরীক্ষা করুন। ওয়ার্ক এরিয়া বদলালেই Toolbox Talk-এ প্ল্যানটি আবার বলুন।"], ["h", "পরিসংখ্যান কী বলে"], ["p", "যুক্তরাষ্ট্রে 2011 থেকে 2022 সালের মধ্যে সড়ক নির্মাণ সাইটে 1,462 জন শ্রমিক মারা গেছেন, এবং তাদের 44% ওয়ার্ক জোনের ভেতরে যানবাহনের ধাক্কায় মারা গেছেন (NIOSH)। কাতারে বিবরণ ভিন্ন হতে পারে, কিন্তু এই দুর্ঘটনা ঘটার ধরন একই।"]]}, "links": {"en": [["Work Zone Traffic Management Guide", "#/documents"], ["TDP plans", "#/ro"], ["Internal Permit to Work", "#/documents"], ["Report a hazard", "#/report"]], "ar": [["دليل إدارة المرور في مناطق العمل", "#/documents"], ["خطط تحويل المرور (TDP)", "#/ro"], ["تصريح العمل الداخلي", "#/documents"], ["الإبلاغ عن خطر", "#/report"]], "hi": [["वर्क ज़ोन ट्रैफ़िक प्रबंधन गाइड", "#/documents"], ["TDP प्लान", "#/ro"], ["इंटरनल परमिट टू वर्क", "#/documents"], ["खतरे की रिपोर्ट करें", "#/report"]], "bn": [["ওয়ার্ক জোন ট্রাফিক ম্যানেজমেন্ট গাইড", "#/documents"], ["TDP প্ল্যান", "#/ro"], ["ইন্টার্নাল পারমিট টু ওয়ার্ক", "#/documents"], ["ঝুঁকি রিপোর্ট করুন", "#/report"]]}, "src": [["NIOSH Science Bulletin, 10 April 2024", "https://www.cdc.gov/niosh/bulletin/2024/struck-by.html"], ["OSHA, Highway Work Zones and Signs, Signals, and Barricades", "https://www.osha.gov/highway-workzones"]]}];
  var ARTT = { en: ['Articles', 'Short, practical safety reading for the RF-002 team.', 'No articles have been published yet. New articles will appear here.', 'Read', 'Sources'], ar: ['\u0645\u0642\u0627\u0644\u0627\u062a', '\u0645\u0642\u0627\u0644\u0627\u062a \u0642\u0635\u064a\u0631\u0629 \u0648\u0639\u0645\u0644\u064a\u0629 \u0639\u0646 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0644\u0641\u0631\u064a\u0642 RF-002.', '\u0644\u0645 \u062a\u064f\u0646\u0634\u0631 \u0623\u064a \u0645\u0642\u0627\u0644\u0627\u062a \u0628\u0639\u062f. \u0633\u062a\u0638\u0647\u0631 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062a \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0647\u0646\u0627.', '\u0627\u0642\u0631\u0623', '\u0627\u0644\u0645\u0635\u0627\u062f\u0631'], hi: ['लेख', 'RF-002 टीम के लिए छोटे, व्यावहारिक सुरक्षा पठन।', 'अभी कोई लेख प्रकाशित नहीं हुआ है। नए लेख यहाँ दिखाई देंगे।', 'पढ़ें', 'स्रोत'], bn: ['নিবন্ধ', 'RF-002 টিমের জন্য সংক্ষিপ্ত, ব্যবহারিক সেফটি পড়া।', 'এখনও কোনো নিবন্ধ প্রকাশিত হয়নি। নতুন নিবন্ধ এখানে দেখা যাবে।', 'পড়ুন', 'সূত্র'] };
  ARTT.ur = ["مضامین", "RF-002 ٹیم کے لیے مختصر اور عملی حفاظتی مضامین۔", "ابھی کوئی مضمون شائع نہیں ہوا۔ نئے مضامین یہاں آئیں گے۔", "پڑھیں", "ذرائع"];
  function artBlock(x, l) {
    var bd = x.body[l] || [], out = '', ol = false;
    bd.forEach(function (it) {
      if (it[0] === 'l') { if (!ol) { out += '<ol>'; ol = true; } var m = it[1].match(/^([^.]+\.)\s*(.*)$/); out += '<li><b>' + esc(m ? m[1] : '') + '</b> ' + esc(m ? m[2] : it[1]) + '</li>'; return; }
      if (ol) { out += '</ol>'; ol = false; }
      out += it[0] === 'h' ? '<h4 class="art-h">' + esc(it[1]) + '</h4>' : '<p>' + esc(it[1]) + '</p>';
    });
    if (ol) out += '</ol>';
    var lk = (x.links && x.links[l]) || [];
    return '<div class="art-l" lang="' + l + '" dir="' + (l === 'ar' ? 'rtl' : 'ltr') + '"><h3 class="art-t">' + esc(x.title[l]) + '</h3>' + out +
      (lk.length ? '<p class="cap">' + lk.map(function (k) { return '<a href="' + k[1] + '">' + esc(k[0]) + '</a>'; }).join(' | ') + '</p>' : '') + '</div>';
  }
  function articlesPage(t) {
    var G = ARTT[lang] || ARTT.en;
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(G[0]) + '</h2><p>' + esc(G[1]) + '</p>' +
      (ART.length ? ART.map(function (x) {
        return '<div class="tbt art">' + artBlock(x, x.body[lang] ? lang : 'en') +
          '<p class="cap" dir="ltr"><b>Sources / \u0627\u0644\u0645\u0635\u0627\u062f\u0631:</b> ' + (x.src || []).map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>'; }).join('; ') + '</p></div>';
      }).join('') : '<div class="note" id="art-none"><b>' + esc(G[2]) + '</b></div>') + '</section>';
  }
  var PPE = [{"t": {"en": "Coveralls", "ar": "الأفرولات (Cover all)"}, "u": null, "r": [[{"en": "Size S", "ar": "مقاس S"}, 14], [{"en": "Size M", "ar": "مقاس M"}, 2], [{"en": "Size L", "ar": "مقاس L"}, 0], [{"en": "Size XL", "ar": "مقاس XL"}, 0], [{"en": "Size XXL", "ar": "مقاس XXL"}, 14], [{"en": "Size XXXL", "ar": "مقاس XXXL"}, 37], [{"en": "Size XXXXL (4XL)", "ar": "مقاس XXXXL (4XL)"}, 84]]}, {"t": {"en": "Labor shoes", "ar": "أحذية العمال"}, "u": null, "r": [[{"en": "Size 39", "ar": "مقاس 39"}, 11], [{"en": "Size 40", "ar": "مقاس 40"}, 0], [{"en": "Size 41", "ar": "مقاس 41"}, 0], [{"en": "Size 42", "ar": "مقاس 42"}, 0], [{"en": "Size 43", "ar": "مقاس 43"}, 11], [{"en": "Size 44", "ar": "مقاس 44"}, 26], [{"en": "Size 45", "ar": "مقاس 45"}, 0], [{"en": "Size 46", "ar": "مقاس 46"}, 25]]}, {"t": {"en": "Staff shoes", "ar": "أحذية الموظفين"}, "u": null, "r": [[{"en": "Size 39", "ar": "مقاس 39"}, 39], [{"en": "Size 40", "ar": "مقاس 40"}, 17], [{"en": "Size 41", "ar": "مقاس 41"}, 45], [{"en": "Size 42", "ar": "مقاس 42"}, 35], [{"en": "Size 43", "ar": "مقاس 43"}, 13], [{"en": "Size 44", "ar": "مقاس 44"}, 10], [{"en": "Size 45", "ar": "مقاس 45"}, 41], [{"en": "Size 46", "ar": "مقاس 46"}, 0]]}, {"t": {"en": "Eye glasses", "ar": "النظارات الواقية"}, "u": null, "r": [[{"en": "Dark", "ar": "داكنة"}, 900], [{"en": "Clear", "ar": "شفافة"}, 900]]}, {"t": {"en": "Hand gloves and ear plugs", "ar": "القفازات وسدادات الأذن"}, "u": null, "r": [[{"en": "Gloves: Normal", "ar": "قفازات عادية"}, 0], [{"en": "Gloves: Interlock", "ar": "قفازات Interlock"}, 0], [{"en": "Gloves: E.L.C", "ar": "قفازات E.L.C"}, 0], [{"en": "Ear plugs", "ar": "سدادات الأذن"}, 500]]}, {"t": {"en": "Water coolers", "ar": "مبردات المياه"}, "u": null, "r": [[{"en": "Big", "ar": "كبير"}, 24], [{"en": "Medium", "ar": "وسط"}, 8], [{"en": "Small", "ar": "صغير"}, 1]]}, {"t": {"en": "Helmets", "ar": "الخوذ"}, "u": null, "r": [[{"en": "Blue", "ar": "أزرق"}, 5], [{"en": "White", "ar": "أبيض"}, 7], [{"en": "Green", "ar": "أخضر"}, 27]]}, {"t": {"en": "Fire extinguishers: new", "ar": "طفايات الحريق: جديدة"}, "u": null, "r": [[{"en": "5 kg", "ar": "5 كجم"}, 20, {"en": "CO2", "ar": "CO2"}], [{"en": "6 kg", "ar": "6 كجم"}, 2, {"en": "Needs refilling", "ar": "تحتاج تعبئة", "hi": "रीफ़िल की ज़रूरत", "bn": "রিফিল দরকার"}], [{"en": "2 kg", "ar": "2 كجم"}, 0], [{"en": "1 kg", "ar": "1 كجم"}, 1, {"en": "ABC", "ar": "ABC"}]]}, {"t": {"en": "Fire extinguishers: low pressure", "ar": "طفايات الحريق: ضغط منخفض (Low pressure)"}, "u": null, "r": [[{"en": "6 kg", "ar": "6 كجم"}, 14], [{"en": "5 kg", "ar": "5 كجم"}, 2, {"en": "CO2", "ar": "CO2"}], [{"en": "2 kg", "ar": "2 كجم"}, 4, {"en": "ABC", "ar": "ABC"}], [{"en": "1 kg", "ar": "1 كجم"}, 1]]}, {"t": {"en": "Fire extinguishers: Al Areesh site, new", "ar": "طفايات الحريق: موقع العريش (Al Areesh)، جديدة"}, "u": null, "r": [[{"en": "6 kg", "ar": "6 كجم"}, 3], [{"en": "5 kg", "ar": "5 كجم"}, 2, {"en": "CO2", "ar": "CO2"}]]}];
  var PPET = { en: ['Personal Protective Equipment (PPE) and stock', 'Current PPE and fire extinguisher stock held by the HSE department.', 'Last updated: 05/12/2026', 'Item', 'Qty', 'Note', 'Total', 'Out of stock', 'Out of stock now', 'Nothing is out of stock.'], ar: ['\u0645\u0647\u0645\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 (PPE) \u0648\u0627\u0644\u0645\u062e\u0632\u0648\u0646', '\u0627\u0644\u0645\u062e\u0632\u0648\u0646 \u0627\u0644\u062d\u0627\u0644\u064a \u0645\u0646 \u0645\u0647\u0645\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 \u0648\u0637\u0641\u0627\u064a\u0627\u062a \u0627\u0644\u062d\u0631\u064a\u0642 \u0644\u062f\u0649 \u0642\u0633\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u0629.', '\u0622\u062e\u0631 \u062a\u062d\u062f\u064a\u062b: 05/12/2026', '\u0627\u0644\u0628\u0646\u062f', '\u0627\u0644\u0643\u0645\u064a\u0629', '\u0645\u0644\u0627\u062d\u0638\u0629', '\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a', '\u0646\u0641\u062f', '\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0627\u0644\u062a\u064a \u0646\u0641\u062f\u062a \u062d\u0627\u0644\u064a\u064b\u0627', '\u0644\u0627 \u064a\u0648\u062c\u062f \u0634\u064a\u0621 \u0646\u0627\u0641\u062f.'] };
  PPET.ur = ["ذاتی حفاظتی سامان (PPE) اور اسٹاک", "HSE ڈیپارٹمنٹ کے پاس PPE اور فائر بجھانے کے آلات کا موجودہ اسٹاک۔", "آخری اپڈیٹ: 05/12/2026", "آئٹم", "تعداد", "نوٹ", "کل", "اسٹاک ختم", "فی الحال اسٹاک سے ختم اشیاء", "کوئی چیز اسٹاک سے ختم نہیں۔"];
  function ppePage(t) {
    var G = PPET[lang] || PPET.en, L = PPET[lang] ? lang : 'en', out = [];
    var tabs = PPE.map(function (s) {
      var tot = 0;
      var rows = s.r.map(function (r) {
        tot += r[1]; var lb = r[0][L] || r[0].en, nt = r[2] ? (r[2][L] || r[2].en) : '';
        if (!r[1]) out.push((s.t[L] || s.t.en).split(' (')[0] + ' \u2013 ' + lb);
        return '<tr' + (r[1] ? '' : ' class="ppe-o"') + '><td>' + esc(lb) + '</td><td class="ppe-q"><bdi dir="ltr">' + r[1] + '</bdi></td><td>' + (r[1] ? esc(nt) : '<span class="ppe-b">' + esc(G[7]) + '</span>') + '</td></tr>';
      }).join('');
      return '<h3 class="subh">' + esc(s.t[L] || s.t.en) + '</h3><div class="ppe-w"><table class="ppe"><thead><tr><th>' + esc(G[3]) + '</th><th>' + esc(G[4]) + '</th><th>' + esc(G[5]) + '</th></tr></thead><tbody>' + rows + '<tr class="ppe-t"><td>' + esc(G[6]) + '</td><td class="ppe-q"><bdi dir="ltr">' + tot + '</bdi></td><td></td></tr></tbody></table></div>';
    }).join('');
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(G[0]) + '</h2><p>' + esc(G[1]) + '</p><p class="dmeta"><span><b>' + esc(G[2]) + '</b></span></p>' +
      '<div class="note"><b>' + esc(G[8]) + '</b><br>' + (out.length ? out.map(esc).join('<br>') : esc(G[9])) + '</div>' + tabs + '</section>';
  }
  function mapsPage(t) {
    var M = function (k) { return MAPL[k][lang] || MAPL[k].en; };
    var h = '<section class="blk mapsec"><div class="mapbar"><h2>' + esc(M('title')) + '</h2><div class="mapchips">';
    for (var a = 0; a < 4; a++) h += '<button type="button" class="mapchip" data-mapgo="' + a + '"><i style="background:' + MAPCOL[a] + '"></i>' + esc(M('short') + ' ' + (a + 1)) + '</button>';
    h += '</div></div><p class="mapintro">' + esc(M('intro')) + '</p>';
    for (a = 0; a < 4; a++) {
      h += '<div class="mapblk" id="map-a' + a + '"><h3><i style="background:' + MAPCOL[a] + '"></i>' + esc(M('area') + ' ' + (a + 1)) + '</h3>' +
        '<img class="mapimg" src="assets/map-area' + (a + 1) + '.jpg?v=208" alt="' + esc(M('alt') + ' - ' + M('area') + ' ' + (a + 1)) + '" data-zoom="assets/map-area' + (a + 1) + '.jpg?v=208">' +
        '<table class="maptbl"><thead><tr><th>' + esc(M('zone')) + '</th><th>' + esc(M('dist')) + '</th></tr></thead><tbody>' +
        MAPS[a].map(function (r) { return '<tr><td>' + r[0] + '</td><td dir="' + ((lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr') + '">' + esc(mapName(r[1])) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    }
    return h + '<p class="mapnote">' + esc(M('note')) + '</p></section>';
  }
  function reportingPage(t) {
    var RP = { en: ['Reporting', 'Daily Observations', 'Report a Hazard', 'Open the form', 'Report a Near Miss'], ar: ['\u0627\u0644\u0625\u0628\u0644\u0627\u063a', '\u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u064a\u0648\u0645\u064a\u0629', '\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062e\u0637\u0631', '\u0627\u0641\u062a\u062d \u0627\u0644\u0646\u0645\u0648\u0630\u062c', '\u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062d\u0627\u062f\u062b \u0648\u0634\u064a\u0643 (Near Miss)'], hi: ['\u0930\u093f\u092a\u094b\u0930\u094d\u091f\u093f\u0902\u0917', '\u0926\u0948\u0928\u093f\u0915 \u0928\u093f\u0930\u0940\u0915\u094d\u0937\u0923', '\u0916\u0924\u0930\u0947 \u0915\u0940 \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0915\u0930\u0947\u0902', '\u092b\u093c\u0949\u0930\u094d\u092e \u0916\u094b\u0932\u0947\u0902', '\u0928\u093f\u092f\u0930 \u092e\u093f\u0938 \u0915\u0940 \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0915\u0930\u0947\u0902'], bn: ["রিপোর্টিং", "দৈনিক পর্যবেক্ষণ", "Report a Hazard", "ফর্ম খুলুন", "Report a Near Miss"] , ur: ["رپورٹنگ", "روزانہ مشاہدات", "خطرے کی رپورٹ کریں", "فارم کھولیں", "نیئر مس (Near Miss) کی رپورٹ کریں"] }[lang] || ['Reporting', 'Daily Observations', 'Report a Hazard', 'Open the form', 'Report a Near Miss'];
    var os = t.sections.filter(function (x) { return x[0] === '/observations'; })[0];
    var card = function (h, p, btns) { return '<div class="ro-doc rep-card"><h3>' + esc(h) + '</h3>' + (p ? '<p>' + esc(p) + '</p>' : '') + btns + '</div>'; };
    var b = function (href, txt, alt) { return '<a class="btn' + (alt ? ' alt' : '') + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(txt) + '</a> '; };
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(RP[0]) + '</h2>' +
      card(RP[1], os ? os[2] : '', b(S.links['/observations'], t.formBtn)) +
      card(RP[2], t.reportBody, b(S.reportUrl, t.reportBtn)) +
      card(RP[4], '', b('https://forms.gle/7FDQyNQ9n8HnKZFW6', RP[3])) + '</section>';
  }
  function report(t) {
    return '<section class="blk"><p class="label">' + esc(t.reportLabel) + '</p><h2>' + esc(t.reportHeading) + '</h2>' +
      t.others.map(function (o) { return '<p dir="auto">' + esc(o) + '</p>'; }).join('') +
      '<p>' + esc(t.reportBody) + '</p><a class="btn" href="' + esc(S.reportUrl) + '" target="_blank" rel="noopener">' + esc(t.reportBtn) + '</a> <a class="btn alt" href="https://forms.gle/7FDQyNQ9n8HnKZFW6" target="_blank" rel="noopener">' + esc(({ en: 'Report a Near Miss', ar: '\u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062d\u0627\u062f\u062b \u0648\u0634\u064a\u0643 (Near Miss)', hi: '\u0928\u093f\u092f\u0930 \u092e\u093f\u0938 \u0915\u0940 \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0915\u0930\u0947\u0902', bn: "Report a Near Miss" })[lang] || 'Report a Near Miss') + '</a></section>';
  }
  function emergencyBlock() {
    var E = { en: ['Emergency contacts', 'Site Nurse', 'Qatar Poison Center', 'Qatar Emergency (999)'], ar: ['\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0637\u0648\u0627\u0631\u0626', '\u0645\u0645\u0631\u0636 \u0627\u0644\u0645\u0648\u0642\u0639', '\u0645\u0631\u0643\u0632 \u0642\u0637\u0631 \u0644\u0644\u0633\u0645\u0648\u0645', '\u0627\u0644\u0637\u0648\u0627\u0631\u0626 \u0641\u064a \u0642\u0637\u0631 (999)'], hi: ['\u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0938\u0902\u092a\u0930\u094d\u0915', '\u0938\u093e\u0907\u091f \u0928\u0930\u094d\u0938', '\u0915\u0924\u093e\u0930 \u092a\u0949\u0907\u091c\u093c\u0928 \u0938\u0947\u0902\u091f\u0930', '\u0915\u0924\u0930 \u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 (999)'], bn: ["জরুরি যোগাযোগ", "সাইট নার্স", "Qatar Poison Center", "Qatar Emergency (999)"] }[lang] || ['Emergency contacts', 'Site Nurse', 'Qatar Poison Center', 'Qatar Emergency (999)'];
    /* v201 (Ali, 1 Dec 2026): Safety Manager + Safety Engineer added before 999. Titles machine-translated - native review pending. */
    var MGR = { en: 'Safety Manager', ar: '\u0645\u062f\u064a\u0631 \u0627\u0644\u0633\u0644\u0627\u0645\u0629', hi: '\u0938\u0941\u0930\u0915\u094d\u0937\u093e \u092a\u094d\u0930\u092c\u0902\u0927\u0915', bn: 'Safety Manager', ur: '\u0633\u06cc\u0641\u0679\u06cc \u0645\u06cc\u0646\u06cc\u062c\u0631' }[lang] || 'Safety Manager';
    var ENGR = { en: 'Safety Engineer', ar: '\u0645\u0647\u0646\u062f\u0633 \u0627\u0644\u0633\u0644\u0627\u0645\u0629', hi: '\u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0907\u0902\u091c\u0940\u0928\u093f\u092f\u0930', bn: 'Safety Engineer', ur: '\u0633\u06cc\u0641\u0679\u06cc \u0627\u0646\u062c\u06cc\u0646\u0626\u0631' }[lang] || 'Safety Engineer';
    var N = [['3118 7452', '+97431187452'], ['4003 1111', '+97440031111'], ['3002 0345', '+97430020345'], ['7734 9517', '+97477349517'], ['999', '999']];
    var L = [E[1], E[2], MGR + ' - Mr. Yasser', ENGR + ' - Eng. Vinoth Karthik', E[3]];
    return '<div class="emg"><h3 class="emg-h">' + esc(E[0]) + '</h3>' + N.map(function (n, i) { return '<a class="emg-c' + (i === N.length - 1 ? ' red' : '') + '" href="tel:' + n[1] + '"><span>' + esc(L[i]) + '</span><b dir="ltr">' + n[0] + '</b></a>'; }).join('') + '</div>';
  }
  function contact(t) {
    return '<section class="blk"><p class="label">' + esc(t.contactLabel) + '</p><h2>' + esc(t.contactHeading) + '</h2><p>' + esc(t.contactBody) + '</p>' + emergencyBlock() + '</section>';
  }
  function section(t, s) {
    var url = S.links[s[0]];
    var btn = url ? '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(s[0] === '/observations' ? t.formBtn : s[0] === '/policies' ? t.openFolder : t.openLink) + '</a>' : '<div class="note"><b>' + esc(t.placeholder) + '</b>' + esc(t.linkSoon) + '</div>';
    if (s[0] === '/documents') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + docSearchBox() + '<div id="doc-groups">' + formsBlock(t) + lettersBlock(t) + guidesBlock(t) + chemBlock(t) + '</div><p class="srch-none" id="doc-none" hidden>' + esc(SL[lang].none) + '</p></section>';
    if (s[0] === '/policies') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + letterCards(t) + '</section>';
    if (s[0] === '/tdp') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + ({ en: 'Traffic Diversion Plan (TDP)', ar: '\u062e\u0637\u0629 \u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0627\u0644\u0645\u0631\u0648\u0631\u064a\u0629 (TDP)', hi: '\u091f\u094d\u0930\u0948\u092b\u093c\u093f\u0915 \u0921\u093e\u092f\u0935\u0930\u094d\u091c\u0928 \u092a\u094d\u0932\u093e\u0928 (TDP)', bn: "Traffic Diversion Plan (TDP)" })[lang] + '</h2>' + docCard(t, 'NEW-TDP-G39-FT-2630655', 'tdp-g39-2630655.pdf') + docCard(t, 'NEW-TDP-G38-FT-2630652', 'tdp-g38-2630652.pdf') + docCard(t, 'NEW-TDP-G39-FT-2630653', 'tdp-g39-2630653.pdf') + docCard(t, 'NEW-TDP-G63-FT-2634363', 'tdp-g63-2634363.pdf') + docCard(t, 'NEW-TDP-G51-FT-2631325', 'tdp-g51-2631325.pdf') + docCard(t, 'NEW-TDP-G51-FT-2631317', 'tdp-g51-2631317.pdf') + docCard(t, 'NEW-TDP-G51-FT-2631319', 'tdp-g51-2631319.pdf') + docCard(t, 'NEW-TDP-G80-FT-2630690', 'tdp-g80-2630690.pdf') + docCard(t, 'NEW-TDP-G80-FT-2630680', 'tdp-g80-2630680.pdf') + '</section>';
    var warn = s[0] === '/observations' ? '<div class="note"><b>' + esc(t.formNoteTitle) + '</b>' + esc(t.formNote) + '</div>' : '';
    if (s[0] === '/ro') {
      return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' +
        '<div id="ro-sec"><h3 class="subh">' + esc(ROH[lang] || ROH.en) + '</h3><label class="zsrch"><span>' + esc(ROL[lang] || ROL.en) + '</span><input type="search" id="ro-zone" inputmode="numeric" autocomplete="off" placeholder="' + esc(SL[lang].zph) + '"></label>' + roChips() + roPrintBtn() + '<div id="ro-list">' + roCards(t, '') + '</div></div>' + tdpBlock(t) + '</section>';
    }
    if (s[0] === '/equipment') {
      return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' +
        '<div id="eq-sec"><label class="zsrch"><span>' + esc(EQL[lang] || EQL.en) + '</span><input type="search" id="eq-plate" inputmode="numeric" autocomplete="off" placeholder="' + esc(EQPH[lang] || EQPH.en) + '"></label>' + eqChips() +
        '<h3 class="subh">' + esc(EQH[lang] || EQH.en) + '</h3><div id="eq-list">' + eqCards(t, '') + '</div>' + '<h3 class="subh subh-op">' + esc(OPH[lang] || OPH.en) + '</h3><label class="zsrch"><span>' + esc(OPL[lang] || OPL.en) + '</span><input type="search" id="op-q" autocomplete="off" placeholder="' + esc(OPP[lang] || OPP.en) + '"></label>' + opChips() + '<div id="op-list">' + opCards(t, '') + '</div></div></section>';
    }
    if (s[0] === '/photos') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(t.photosIntro) + '</p><div class="gal">' +
      S.slides.map(function (src, n) { return '<figure><img src="' + src + '?v=208" alt="' + esc(capOf(src) || (t.photoAlt + ' ' + (n + 1))) + '" loading="lazy" data-zoom="' + src + '?v=208">' + (capOf(src) ? '<figcaption>' + esc(capOf(src)) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div></section>';
    if (s[0] === '/permits' && !url) {
      var PN = { en: ['Note', 'The link to the saved permit copies system will be added later.'], ar: ['\u0645\u0644\u0627\u062d\u0638\u0629', '\u0633\u064a\u064f\u0636\u0627\u0641 \u0644\u0627\u062d\u0642\u0627\u064b \u0631\u0627\u0628\u0637 \u0646\u0638\u0627\u0645 \u0646\u0633\u062e \u0627\u0644\u062a\u0635\u0627\u0631\u064a\u062d \u0627\u0644\u0645\u062d\u0641\u0648\u0638\u0629.'], hi: ['\u0928\u094b\u091f', '\u0938\u0939\u0947\u091c\u0940 \u0917\u0908 \u092a\u0930\u092e\u093f\u091f \u0915\u0949\u092a\u093f\u092f\u094b\u0902 \u0935\u093e\u0932\u0947 \u0938\u093f\u0938\u094d\u091f\u092e \u0915\u093e \u0932\u093f\u0902\u0915 \u092c\u093e\u0926 \u092e\u0947\u0902 \u091c\u094b\u0921\u093c\u093e \u091c\u093e\u090f\u0917\u093e\u0964'], bn: ["নোট", "সংরক্ষিত পারমিট কপির সিস্টেমের লিংক পরে যোগ করা হবে।"] , ur: ["نوٹ", "محفوظ شدہ پرمٹ کاپیوں کے سسٹم کا لنک بعد میں شامل کیا جائے گا۔"] }[lang] || ['Note', 'The link to the saved permit copies system will be added later.'];
      return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2>' + docCard(t, IPTW[lang] || IPTW.en, 'internal-permit-to-work.pdf', undefined, IPTW.en) + '</section>';
    }
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + btn + warn + '</section>';
  }
  var ROD = [['845568', [71], '08-Dec-2026'], ['846917', [54, 55], '09-Dec-2026'], ['846927', [31, 67], '10-Dec-2026'], ['845369', [30, 68], '11-Dec-2026'], ['847651', [38, 39], '14-Dec-2026'], ['847655', [51, 52], '15-Dec-2026'], ['849819', [12, 20, 34, 35, 36, 37], '01-Jan-2027'], ['852274', [60, 61, 63, 65, 66], '14-Jan-2027']];
  function shareBtn(f, title) { return '<button type="button" class="btn alt" data-share="' + esc(f) + '" data-t="' + esc(title) + '">' + esc(({ en: 'Share', ar: '\u0645\u0634\u0627\u0631\u0643\u0629', hi: '\u0936\u0947\u092f\u0930 \u0915\u0930\u0947\u0902', bn: '\u09b6\u09c7\u09af\u09bc\u09be\u09b0' })[lang] || 'Share') + '</button>'; }
  var MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  function dMs(x) { var p = x.split('-'); return Date.UTC(+p[2], MON[p[1]], +p[0]); }
  function todayMs() { var n = window.__NOW || Date.now(); var d = new Date(n + 3 * 3600000); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); }
  function isExp(d) { return dMs(d[2]) < todayMs(); }
  window.__HSE_RO = { list: function () { return ROD; }, isExp: isExp };
  /* ROs whose PDFs were removed after expiry: [no, zones, end date]. Shown as an "expired" line until a new RO covers the zone. */
  var EXPRO = []; /* Ali, 1 Dec 2026 (2:27pm): an expired RO is removed from the site entirely - no chip count, no expired line, superseding the Nov 30 / Dec 1 8:23am orphan-zone rule. expLine machinery kept in case Ali reinstates it. Removed: 843066 (zones 13,22,23), 853657 (31), 857187 (35), all expired 30-Nov-2026. */
  var BASERO = ['845568', '846917', '846927', '845369', '847651', '847655', '849819', '852274'];
  var EXPL = { en: function (n, d) { return 'RO ' + n + ': Expired on ' + d; }, ar: function (n, d) { return 'RO ' + n + ': \u0627\u0646\u062a\u0647\u0649 \u0641\u064a ' + d; }, hi: function (n, d) { return 'RO ' + n + ': ' + d + ' \u0915\u094b \u0938\u092e\u093e\u092a\u094d\u0924'; }, bn: function (n, d) { return 'RO ' + n + ': ' + d + ' \u09a4\u09be\u09b0\u09bf\u0996\u09c7 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7' ; } };
  EXPL.ur = function (n, d) { return 'RO ' + n + ': ' + d + ' کو میعاد ختم'; };
  function expLine(d) { return '<p class="ro-exp" dir="' + ((lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr') + '">' + esc((EXPL[lang] || EXPL.en)(d[0], d[2])).replace('RO ' + d[0], '<bdi>RO ' + d[0] + '</bdi>').replace(d[2], '<bdi>' + d[2] + '</bdi>') + '</p>'; }
  var roF = 'all';
  var RFL = { en: ['All', 'Valid', 'Expiring soon', 'Expired'], ar: ['\u0627\u0644\u0643\u0644', '\u0633\u0627\u0631\u064a', '\u064a\u0646\u062a\u0647\u064a \u0642\u0631\u064a\u0628\u0627', '\u0645\u0646\u062a\u0647\u064a'], hi: ['\u0938\u092d\u0940', '\u0935\u0948\u0927', '\u091c\u0932\u094d\u0926 \u0938\u092e\u093e\u092a\u094d\u0924', '\u0938\u092e\u093e\u092a\u094d\u0924'], bn: ['\u09b8\u09ac', '\u09ac\u09c8\u09a7', '\u09b6\u09c0\u0998\u09cd\u09b0\u0987 \u09b6\u09c7\u09b7 \u09b9\u09ac\u09c7', '\u09ae\u09c7\u09af\u09bc\u09be\u09a6\u09cb\u09a4\u09cd\u09a4\u09c0\u09b0\u09cd\u09a3'] };
  RFL.ur = ["سب", "درست", "جلد ختم", "ختم شدہ"];
  function roChips() {
    var L = RFL[lang] || RFL.en, K = ['all', 'v', 's', 'x'];
    var cn = { all: 0, v: 0, s: 0, x: 0 }, seen = {};
    ROD.forEach(function (d) { seen[d[0]] = 1; var st = roSt(d); cn[st]++; if (st !== 'x') cn.all++; });
    EXPRO.forEach(function (d) { if (!seen[d[0]] && isExp(d)) cn.x++; });
    return '<div class="ro-fl" id="ro-fl" role="group">' + K.map(function (k, i) { return '<button type="button" data-rf="' + k + '" aria-pressed="' + (roF === k) + '" class="' + (roF === k ? 'on' : '') + '">' + esc(L[i]) + ' <bdi dir="ltr">' + cn[k] + '</bdi></button>'; }).join('') + '</div>';
  }
  function daysLeft(d) { return Math.round((dMs(d[2]) - todayMs()) / 86400000); }
  function roSt(d) { return isExp(d) ? 'x' : daysLeft(d) <= 7 ? 's' : 'v'; }
  function roTxt(d) {
    var st = roSt(d), n = daysLeft(d), L = RFL[lang] || RFL.en, txt;
    if (st === 'v') txt = L[1];
    else if (st === 'x') txt = L[3];
    else txt = ({
      en: n === 0 ? 'Last day' : n + (n === 1 ? ' day left' : ' days left'),
      ar: n === 0 ? '\u0622\u062e\u0631 \u064a\u0648\u0645' : n === 1 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645' : n === 2 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645\u0627\u0646' : '\u0628\u0627\u0642\u064a ' + n + ' \u0623\u064a\u0627\u0645',
      hi: n === 0 ? '\u0906\u0916\u093c\u093f\u0930\u0940 \u0926\u093f\u0928' : n + ' \u0926\u093f\u0928 \u092c\u093e\u0915\u0940',
      bn: n === 0 ? '\u09b6\u09c7\u09b7 \u09a6\u09bf\u09a8' : n + ' \u09a6\u09bf\u09a8 \u09ac\u09be\u0995\u09bf'
    })[lang] || (n === 0 ? 'Last day' : n + ' days left');
    return txt;
  }
  function roBadge(d) {
    var st = roSt(d), txt = roTxt(d);
    return '<span class="ro-bdg ' + (st === 'v' ? 'g' : st === 's' ? 'y' : 'r') + '">' + esc(txt) + '</span>';
  }

  var roTT = null;
  var PRN = { en: ['Print permit summary', 'RO permits summary - RF002', 'Printed on', 'Status'], ar: ['\u0637\u0628\u0627\u0639\u0629 \u0645\u0644\u062e\u0635 \u0627\u0644\u062a\u0635\u0627\u0631\u064a\u062d', '\u0645\u0644\u062e\u0635 \u062a\u0635\u0627\u0631\u064a\u062d \u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642 - RF002', '\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0628\u0627\u0639\u0629', '\u0627\u0644\u062d\u0627\u0644\u0629'], hi: ['\u092a\u0930\u092e\u093f\u091f \u0938\u093e\u0930\u093e\u0902\u0936 \u092a\u094d\u0930\u093f\u0902\u091f \u0915\u0930\u0947\u0902', 'RO \u092a\u0930\u092e\u093f\u091f \u0938\u093e\u0930\u093e\u0902\u0936 - RF002', '\u092a\u094d\u0930\u093f\u0902\u091f \u0915\u0940 \u0924\u093e\u0930\u0940\u0916', '\u0938\u094d\u0925\u093f\u0924\u093f'], bn: ['\u09aa\u09be\u09b0\u09ae\u09bf\u099f\u09c7\u09b0 \u09b8\u09be\u09b0\u09b8\u0982\u0995\u09cd\u09b7\u09c7\u09aa \u09aa\u09cd\u09b0\u09bf\u09a8\u09cd\u099f \u0995\u09b0\u09c1\u09a8', 'RO \u09aa\u09be\u09b0\u09ae\u09bf\u099f \u09b8\u09be\u09b0\u09b8\u0982\u0995\u09cd\u09b7\u09c7\u09aa - RF002', '\u09aa\u09cd\u09b0\u09bf\u09a8\u09cd\u099f\u09c7\u09b0 \u09a4\u09be\u09b0\u09bf\u0996', '\u0985\u09ac\u09b8\u09cd\u09a5\u09be'] };
  PRN.ur = ["پرمٹ خلاصہ پرنٹ کریں", "RO پرمٹس کا خلاصہ - RF002", "پرنٹ کی تاریخ", "حیثیت"];
  function roPrintBtn() { var P = PRN[lang] || PRN.en; return '<button type="button" class="btn alt ro-prn" id="ro-print">' + esc(P[0]) + '</button>'; }
  function roPrintBuild() {
    var P = PRN[lang] || PRN.en, t = roTT || {}, old = document.getElementById('print-sum'); if (old) old.remove();
    var seen = {}, all = ROD.concat(EXPRO).filter(function (d) { if (seen[d[0]]) return false; seen[d[0]] = 1; return true; });
    all.sort(function (a, b) { return dMs(a[2]) - dMs(b[2]); });
    var td = new Date(todayMs()), ds = ('0' + td.getUTCDate()).slice(-2) + '/' + ('0' + (td.getUTCMonth() + 1)).slice(-2) + '/' + td.getUTCFullYear();
    var el = document.createElement('div'); el.id = 'print-sum'; el.setAttribute('dir', (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr');
    el.innerHTML = '<h1>' + esc(P[1]) + '</h1><p>' + esc(P[2]) + ' <bdi dir="ltr">' + ds + '</bdi></p><table><thead><tr><th>' + esc(t.roNo || 'RO') + '</th><th>' + esc(t.roZone || 'Zone') + '</th><th>' + esc(t.roEnd || 'Expiry') + '</th><th>' + esc(P[3]) + '</th></tr></thead><tbody>' + all.map(function (d) { return '<tr class="st-' + roSt(d) + '"><td><bdi dir="ltr">' + d[0] + '</bdi></td><td><bdi dir="ltr">' + d[1].join(', ') + '</bdi></td><td><bdi dir="ltr">' + d[2] + '</bdi></td><td>' + esc(roTxt(d)) + '</td></tr>'; }).join('') + '</tbody></table>';
    document.body.appendChild(el); return el;
  }
  window.__roPrintBuild = roPrintBuild;
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('#ro-print')) return;
    roPrintBuild(); document.body.classList.add('printing-sum');
    var done = function () { document.body.classList.remove('printing-sum'); var x = document.getElementById('print-sum'); if (x) x.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done); setTimeout(function () { window.print(); }, 50);
  });
  function roCards(t, q) {
    roTT = t;
    var z = (String(q).match(/\d+/g) || []).map(Number);
    if (!z.length && roF === 'all') return '';
    var cov = function (d) { return z.every(function (n) { return d[1].indexOf(n) > -1; }); };
    var list = ROD.filter(function (d) { return cov(d) && !isExp(d) && (roF === 'all' || roSt(d) === roF); });
    var exp;
    if (roF === 'x') { var seen = {}; exp = ROD.concat(EXPRO).filter(function (d) { if (seen[d[0]] || !cov(d) || !isExp(d)) return false; seen[d[0]] = 1; return true; }); }
    else if (roF === 'all') exp = list.length ? [] : EXPRO.filter(function (d) { return cov(d) && isExp(d); });
    else exp = [];
    if (!list.length && !exp.length) return '<p class="srch-none">' + esc(SL[lang].znone) + '</p>';
    return exp.map(expLine).join('') + list.map(function (d) {
      var f = 'assets/ro-permit-' + d[0] + '.pdf';
      return '<div class="ro-doc"><h3>' + esc(t.roNo) + ' ' + d[0] + ' ' + roBadge(d) + '</h3>' +
        '<a class="btn" href="' + f + '" target="_blank" rel="noopener">' + esc(t.roView) + '</a> <a class="btn alt" href="' + f + '" download>' + esc(t.roDl) + '</a> ' + shareBtn(f, t.roNo + ' ' + d[0]) +
        '<dl class="ro-det"><div><dt>' + esc(t.roNo) + '</dt><dd>' + d[0] + '</dd></div><div><dt>' + esc(t.roEnd) + '</dt><dd>' + d[2] + '</dd></div><div class="wide"><dt>' + esc(t.roZone) + '</dt><dd>' + d[1].join(', ') + '</dd></div></dl></div>';
    }).join('');
  }
  /* Equipment certificates & licences (Ali, 1 Dec): own section, RO-style search by plate number + All/Valid/Expiring soon/Expired chips. Expired machines stay listed and their PDFs stay on site until a replacement is uploaded (equipment rule, differs from RO). Dates ISO; status = nearest expiry of the dates a machine has. */
  var EQD = [
    ['Milling WIRTGEN W200F', '79876', '2026-11-02', '2026-11-02', '2026-11-10', 'equipment-certificates.pdf'],
    ['Milling WIRTGEN W200F', '74497', '2026-08-26', '2026-09-24', '2026-05-17', 'equipment-certificates.pdf'],
    ['Mini milling WIRTGEN W50DC', '80201', '2026-12-09', '2026-12-09', '2026-12-22', 'equipment-certificates.pdf'],
    ['Paver VOGELE Super 800', '78547', '2026-01-04', '2027-01-31', '2027-02-04', 'equipment-certificates.pdf'],
    ['Paver VOGELE Super 1800-3', '73605', '2026-06-03', '2026-06-03', '2026-09-07', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80354', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80355', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80518', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80519', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Roller HAMM HD10VT', '69754', '2026-11-23', '2026-11-23', '2027-02-04', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80520', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Roller BOMAG BW161AD-4', '78823', '2027-04-21', '2027-04-14', '2027-03-10', 'equipment-certificates.pdf'],
    ['PTR BOMAG BW24RH', '79305', '2026-07-29', '2026-07-31', '2026-08-03', 'equipment-certificates.pdf'],
    ['PTR HAMM HP240', '74857', '2026-11-02', '2026-11-02', '2026-11-17', 'equipment-certificates.pdf'],
    ['Skid steer CAT 216B3', '79829', '2026-10-18', '2026-10-18', '2027-02-17', 'equipment-certificates.pdf'],
    ['Skid steer', '80322', '2027-01-07', '2027-01-07', '2027-02-17', 'equipment-certificates.pdf'],
    ['Skid steer', '79836', '2026-10-18', '2026-10-18', '2026-10-25', 'equipment-certificates.pdf'],
    ['Skid steer', '80323', '2027-01-07', '2027-01-07', '2027-02-17', 'equipment-certificates.pdf'],
    ['Skid steer', '80325', '2027-01-07', '2027-01-07', '2027-02-17', 'equipment-certificates.pdf'],
    ['Skid steer', '80324', '2027-01-07', '2027-01-07', '2027-02-17', 'equipment-certificates.pdf'],
    ['Skid steer', '80327', '2027-01-07', '2027-01-07', '2027-02-17', 'equipment-certificates.pdf'],
    ['Skid steer', '80418', '2027-01-17', '2027-01-17', '2027-02-01', 'equipment-certificates.pdf'],
    ['Backhoe CASE 570T', '80181', '2026-12-26', '2026-12-26', '2026-12-30', 'equipment-certificates.pdf'],
    ['Backhoe CASE 570V', '80170', '2026-12-26', '2026-12-26', '2027-04-06', 'equipment-certificates.pdf'],
    ['Wheeled excavator HYUNDAI R60WVS', '79784', '2026-10-05', '2026-10-07', '2026-10-11', 'equipment-certificates.pdf'],
    ['Excavator HITACHI ZX33U-5A', '80776', '2027-04-04', '2027-04-04', '2027-04-13', 'equipment-certificates.pdf'],
    ['Mini excavator HITACHI ZX33U-5A', '80777', '2027-04-04', '2027-04-04', '2027-04-12', 'equipment-certificates.pdf'],
    ['Mini excavator HITACHI ZX33U-5A', '80780', '2027-04-04', '2027-04-04', '2027-04-12', 'equipment-certificates.pdf'],
    ['Mini excavator HITACHI ZX33U-5A', '80781', '2027-04-04', '2027-04-04', '2027-04-12', 'equipment-certificates.pdf'],
    ['Mini excavator HITACHI ZX33U-5A', '80782', '2027-04-04', '2027-04-04', '2027-04-12', 'equipment-certificates.pdf'],
    ['Hand plate compactor C4', '', '', '', '2027-07-04', 'fitness-compactor-c4.pdf'],
    ['Gasoline generator C5', '', '', '', '2027-07-04', 'fitness-gen-c5.pdf'],
    ['Gasoline generator C6', '', '', '', '2027-07-04', 'fitness-gen-c6.pdf'],
    ['Gasoline generator C7', '', '', '', '2027-07-04', 'fitness-gen-c7.pdf'],
    ['Gasoline generator C8', '', '', '', '2027-07-04', 'fitness-gen-c8.pdf'],
    ['Gasoline generator C12', '', '', '', '2027-07-04', 'fitness-gen-c12.pdf'],
    ['Gasoline generator C13', '', '', '', '2027-07-04', 'fitness-gen-c13.pdf'],
    ['Milling machine (Bomag BM1000/20) C1', '', '', '', '2027-08-09', 'fitness-milling-c1.pdf'],
    ['Truck mounted attenuator (TMA), Sinotruk', '65055', '', '', '', 'inspection-tma-65055.pdf', '21-Sep-2026'],
    ['Pickup HINO', '188589', '2027-01-07', '2027-01-07', '', 'istimara-hino-188589.pdf']
  ];
  var eqF = 'all';
  var EQL = { en: 'To search for equipment, type the plate number here', ar: '\u0644\u0644\u0628\u062d\u062b \u0639\u0646 \u0645\u0639\u062f\u0629 \u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629 \u0647\u0646\u0627', hi: '\u0909\u092a\u0915\u0930\u0923 \u0916\u094b\u091c\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092f\u0939\u093e\u0901 \u092a\u094d\u0932\u0947\u091f \u0928\u0902\u092c\u0930 \u0932\u093f\u0916\u0947\u0902', bn: 'To search for equipment, type the plate number here' };
  EQL.ur = "\u0645\u0634\u06cc\u0646\u0631\u06cc \u062a\u0644\u0627\u0634 \u06a9\u0631\u0646\u06d2 \u06a9\u06d2 \u0644\u06cc\u06d2 \u06cc\u06c1\u0627\u06ba \u067e\u0644\u06cc\u0679 \u0646\u0645\u0628\u0631 \u0644\u06a9\u06be\u06cc\u06ba";
  var EQPH = { en: 'Plate number, e.g. 79876', ar: '\u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629\u060c \u0645\u062b\u0644 79876', hi: '\u092a\u094d\u0932\u0947\u091f \u0928\u0902\u092c\u0930, \u091c\u0948\u0938\u0947 79876', bn: 'Plate number, e.g. 79876' };
  EQPH.ur = "\u067e\u0644\u06cc\u0679 \u0646\u0645\u0628\u0631\u060c \u0645\u062b\u0644\u0627\u064b 79876";
  var EQH = { en: 'Equipment by plate number', ar: '\u0627\u0644\u0645\u0639\u062f\u0627\u062a \u062d\u0633\u0628 \u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629', hi: '\u092a\u094d\u0932\u0947\u091f \u0928\u0902\u092c\u0930 \u0915\u0947 \u0905\u0928\u0941\u0938\u093e\u0930 \u0909\u092a\u0915\u0930\u0923', bn: 'Equipment by plate number' };
  EQH.ur = "\u067e\u0644\u06cc\u0679 \u0646\u0645\u0628\u0631 \u06a9\u06d2 \u0645\u0637\u0627\u0628\u0642 \u0645\u0634\u06cc\u0646\u0631\u06cc";
  var EQN = { en: 'No equipment with this plate number.', ar: '\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0639\u062f\u0627\u062a \u0628\u0647\u0630\u0627 \u0627\u0644\u0631\u0642\u0645.', hi: '\u0907\u0938 \u092a\u094d\u0932\u0947\u091f \u0928\u0902\u092c\u0930 \u0915\u093e \u0915\u094b\u0908 \u0909\u092a\u0915\u0930\u0923 \u0928\u0939\u0940\u0902\u0964', bn: 'No equipment with this plate number.' };
  EQN.ur = "\u0627\u0633 \u067e\u0644\u06cc\u0679 \u0646\u0645\u0628\u0631 \u06a9\u06cc \u06a9\u0648\u0626\u06cc \u0645\u0634\u06cc\u0646\u0631\u06cc \u0646\u06c1\u06cc\u06ba\u06d4";
  var EQT = { en: ['Plate', 'Istimara', 'Insurance', 'Fitness', 'Inspection'], ar: ['\u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629', '\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0629', '\u0627\u0644\u062a\u0623\u0645\u064a\u0646', '\u0627\u0644\u0644\u064a\u0627\u0642\u0629', '\u0627\u0644\u0641\u062d\u0635'], hi: ['\u092a\u094d\u0932\u0947\u091f', '\u0907\u0938\u094d\u0924\u093f\u092e\u093e\u0930\u093e', '\u092c\u0940\u092e\u093e', '\u092b\u093f\u091f\u0928\u0947\u0938', '\u0928\u093f\u0930\u0940\u0915\u094d\u0937\u0923'], bn: ['Plate', 'Istimara', 'Insurance', 'Fitness', 'Inspection'] };
  EQT.ur = ["\u067e\u0644\u06cc\u0679 \u0646\u0645\u0628\u0631", "\u0627\u0633\u062a\u06cc\u0645\u0627\u0631\u06c1", "\u0627\u0646\u0634\u0648\u0631\u0646\u0633", "\u0641\u0679\u0646\u0633", "\u0645\u0639\u0627\u0626\u0646\u06c1"];
  function eqDates(d) { return [d[2], d[3], d[4]].filter(Boolean); }
  function eqMs(x) { return Date.parse(x + 'T00:00:00Z'); }
  function eqNear(d) { return Math.min.apply(null, eqDates(d).map(eqMs)); }
  function eqSt(d) { var ds = eqDates(d); if (!ds.length) return 'u'; return eqNear(d) < todayMs() ? 'x' : Math.round((eqNear(d) - todayMs()) / 86400000) <= 7 ? 's' : 'v'; }
  function eqTxt(d) {
    var st = eqSt(d), L = RFL[lang] || RFL.en;
    if (st === 'v') return L[1];
    if (st === 'x') return L[3];
    if (st === 'u') return '';
    var n = Math.round((eqNear(d) - todayMs()) / 86400000), txt = ({
      en: n === 0 ? 'Last day' : n + (n === 1 ? ' day left' : ' days left'),
      ar: n === 0 ? '\u0622\u062e\u0631 \u064a\u0648\u0645' : n === 1 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645' : n === 2 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645\u0627\u0646' : '\u0628\u0627\u0642\u064a ' + n + ' \u0623\u064a\u0627\u0645',
      hi: n === 0 ? '\u0906\u0916\u093c\u093f\u0930\u0940 \u0926\u093f\u0928' : n + ' \u0926\u093f\u0928 \u092c\u093e\u0915\u0940',
      bn: n === 0 ? '\u09b6\u09c7\u09b7 \u09a6\u09bf\u09a8' : n + ' \u09a6\u09bf\u09a8 \u09ac\u09be\u0995\u09bf',
      ur: n === 0 ? '\u0622\u062e\u0631\u06cc \u062f\u0646' : n + ' \u062f\u0646 \u0628\u0627\u0642\u06cc'
    })[lang] || (n === 0 ? 'Last day' : n + ' days left');
    return txt;
  }
  function eqChips() {
    var L = RFL[lang] || RFL.en, K = ['all', 'v', 's', 'x'];
    var cn = { all: 0, v: 0, s: 0, x: 0 };
    EQD.forEach(function (d) { cn.all++; var st = eqSt(d); if (st !== 'u') cn[st]++; });
    return '<div class="ro-fl" id="eq-fl" role="group">' + K.map(function (k, i) { return '<button type="button" data-ef="' + k + '" aria-pressed="' + (eqF === k) + '" class="' + (eqF === k ? 'on' : '') + '">' + esc(L[i]) + ' <bdi dir="ltr">' + cn[k] + '</bdi></button>'; }).join('') + '</div>';
  }
  function eqCards(t, q) {
    var z = String(q).replace(/\D/g, '');
    if (!z && eqF === 'all') return '';
    var list = EQD.filter(function (d) { var ok = !z || d[1].indexOf(z) > -1; return ok && (eqF === 'all' || eqSt(d) === eqF); });
    if (!list.length) return '<p class="srch-none">' + esc(EQN[lang] || EQN.en) + '</p>';
    return list.map(function (d) {
      var f = 'assets/' + d[5], st = eqSt(d), L = EQT[lang] || EQT.en;
      var badge = st === 'u' ? '' : '<span class="ro-bdg ' + (st === 'v' ? 'g' : st === 's' ? 'y' : 'r') + '">' + esc(eqTxt(d)) + '</span>';
      var rows = '', xd = function (x) { return x && eqMs(x) < todayMs() ? ' class="eq-x"' : ''; };
      if (d[1]) rows += '<div><dt>' + esc(L[0]) + '</dt><dd><bdi dir="ltr">' + d[1] + '</bdi></dd></div>';
      if (d[2]) rows += '<div><dt>' + esc(L[1]) + '</dt><dd' + xd(d[2]) + '><bdi dir="ltr">' + d[2] + '</bdi></dd></div>';
      if (d[3]) rows += '<div><dt>' + esc(L[2]) + '</dt><dd' + xd(d[3]) + '><bdi dir="ltr">' + d[3] + '</bdi></dd></div>';
      if (d[4]) rows += '<div><dt>' + esc(L[3]) + '</dt><dd' + xd(d[4]) + '><bdi dir="ltr">' + d[4] + '</bdi></dd></div>';
      if (d[6]) rows += '<div><dt>' + esc(L[4]) + '</dt><dd><bdi dir="ltr">' + d[6] + '</bdi></dd></div>';
      return '<div class="ro-doc"><h3>' + esc(d[0]) + (d[1] ? ' <bdi dir="ltr">' + d[1] + '</bdi>' : '') + ' ' + badge + '</h3>' +
        '<a class="btn" href="' + f + '" target="_blank" rel="noopener">' + esc(t.docOpen) + '</a> <a class="btn alt" href="' + f + '" download>' + esc(t.docDl) + '</a> ' + shareBtn(f, d[0] + (d[1] ? ' ' + d[1] : '')) +
        '<dl class="ro-det">' + rows + '</dl></div>';
    }).join('');
  }
  /* Operators' licences & assessments (Ali, 1 Dec): pages 34-58 of equipment-certificates.pdf. Same status logic as machines; expired stay listed (nothing deleted). Jahangir Alam has no formal assessment certificate. */
  var OPD = [
    ['Shan Deo Yadav', 'milling', '2031-01-03', '2026-05-17'],
    ['Shibji Kumar Pandit', 'milling', '2028-12-27', '2027-01-03'],
    ['Mohammad Sohag Sheikh', 'paver', '2027-02-14', '2027-05-03'],
    ['Sajib Mia Md Osman Miah', 'paver', '2031-01-03', '2026-06-29'],
    ['Mahipal Gavvala', 'roller', '2027-03-06', '2027-05-03'],
    ['Sivakumar Thangavadivel', 'roller', '2031-02-23', '2027-01-12'],
    ['Pradip Kumar Sah', 'roller', '2027-02-28', '2027-05-03'],
    ['Gurmeet Singh C. Singh', 'roller', '2029-03-12', '2027-05-03'],
    ['Mosaraf Hossan M. S. Ullah', 'roller', '2031-02-21', '2027-05-03'],
    ['Rashad Mahmud H. Hossain', 'roller', '2027-02-19', '2027-05-03'],
    ['Mohammed Mofizul Islam Abdul Kuddos', 'roller compactor', '2026-12-11', '2027-02-17'],
    ['Rohul Amin M. B. Miah', 'roller compactor', '2025-10-28', '2027-02-17'],
    ['Keshab Khatiwada', 'pneumatic tyre roller', '2027-03-27', '2026-05-17'],
    ['Amal C. K. S. Gamage', 'pneumatic tyre roller', '2029-05-18', '2026-05-17'],
    ['Narsaiah Davalla', 'pneumatic tyre roller', '2027-05-15', '2026-05-17'],
    ['Jahangir Alam N. Nobi', 'bobcat', '2027-08-15', '', 1],
    ['Abdul Auwal Musalman', 'skid steer', '2030-02-04', '2027-05-03'],
    ['Mohammad Razzak M. M. Abusama', 'skid steer', '2029-10-13', '2027-05-03'],
    ['Ain Uddin A. Miah', 'skid steer', '2030-12-06', '2027-02-17'],
    ['Mohammad Nozir', 'skid steer', '2030-01-26', '2027-02-17'],
    ['Sajjad Hossain', 'skid steer', '2030-11-30', '2027-02-17'],
    ['Forid H. A. Hossain', 'backhoe', '2026-11-15', '2027-02-17'],
    ['Mohammad Raju Ahmed', 'backhoe', '2031-05-05', '2027-03-10'],
    ['Rubel Miah J. Miah', 'excavator', '2030-12-10', '2027-02-17'],
    ['Alaudin Dhuniya', 'excavator', '2028-10-07', '2027-05-03'],
    ['Sher Bahader F. Khan', 'pickup', '2031-06-20', '', '', 'licence-sher-bahader.pdf']
  ];
  var opF = 'all';
  var OPH = { en: 'Operators', ar: '\u0627\u0644\u0645\u0634\u063a\u0644\u0648\u0646', hi: '\u0911\u092a\u0930\u0947\u091f\u0930', bn: 'Operators' };
  OPH.ur = "\u0622\u067e\u0631\u06cc\u0679\u0631\u0632";
  var OPL = { en: 'To search for an operator, type the name or machine here', ar: '\u0644\u0644\u0628\u062d\u062b \u0639\u0646 \u0645\u0634\u063a\u0644 \u0627\u0643\u062a\u0628 \u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0645\u0639\u062f\u0629 \u0647\u0646\u0627', hi: '\u0911\u092a\u0930\u0947\u091f\u0930 \u0916\u094b\u091c\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092f\u0939\u093e\u0901 \u0928\u093e\u092e \u092f\u093e \u092e\u0936\u0940\u0928 \u0932\u093f\u0916\u0947\u0902', bn: 'To search for an operator, type the name or machine here' };
  OPL.ur = "\u0622\u067e\u0631\u06cc\u0679\u0631 \u062a\u0644\u0627\u0634 \u06a9\u0631\u0646\u06d2 \u06a9\u06d2 \u0644\u06cc\u06d2 \u06cc\u06c1\u0627\u06ba \u0646\u0627\u0645 \u06cc\u0627 \u0645\u0634\u06cc\u0646 \u0644\u06a9\u06be\u06cc\u06ba";
  var OPP = { en: 'Name or machine, e.g. Shan or milling', ar: '\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0645\u0639\u062f\u0629', hi: '\u0928\u093e\u092e \u092f\u093e \u092e\u0936\u0940\u0928', bn: 'Name or machine' };
  OPP.ur = "\u0646\u0627\u0645 \u06cc\u0627 \u0645\u0634\u06cc\u0646";
  var OPN = { en: 'No operator matches this search.', ar: '\u0644\u0627 \u064a\u0648\u062c\u062f \u0645\u0634\u063a\u0644 \u0645\u0637\u0627\u0628\u0642.', hi: '\u0907\u0938 \u0916\u094b\u091c \u0938\u0947 \u0915\u094b\u0908 \u0911\u092a\u0930\u0947\u091f\u0930 \u0928\u0939\u0940\u0902 \u092e\u093f\u0932\u093e\u0964', bn: 'No operator matches this search.' };
  OPN.ur = "\u0627\u0633 \u062a\u0644\u0627\u0634 \u0633\u06d2 \u06a9\u0648\u0626\u06cc \u0622\u067e\u0631\u06cc\u0679\u0631 \u0646\u06c1\u06cc\u06ba \u0645\u0644\u0627\u06d4";
  var OPT = { en: ['Operator', 'Machine', 'Licence expiry', 'Assessment expiry'], ar: ['\u0627\u0644\u0645\u0634\u063a\u0644', '\u0627\u0644\u0645\u0639\u062f\u0629', '\u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u0631\u062e\u0635\u0629', '\u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u062a\u0642\u064a\u064a\u0645'], hi: ['\u0911\u092a\u0930\u0947\u091f\u0930', '\u092e\u0936\u0940\u0928', '\u0932\u093e\u0907\u0938\u0947\u0902\u0938 \u0938\u092e\u093e\u092a\u094d\u0924\u093f', '\u092e\u0942\u0932\u094d\u092f\u093e\u0902\u0915\u0928 \u0938\u092e\u093e\u092a\u094d\u0924\u093f'], bn: ['Operator', 'Machine', 'Licence expiry', 'Assessment expiry'] };
  OPT.ur = ["\u0622\u067e\u0631\u06cc\u0679\u0631", "\u0645\u0634\u06cc\u0646", "\u0644\u0627\u0626\u0633\u0646\u0633 \u06a9\u06cc \u0645\u06cc\u0639\u0627\u062f", "\u062a\u0634\u062e\u06cc\u0635 \u06a9\u06cc \u0645\u06cc\u0639\u0627\u062f"];
  var OPNC = { en: 'No formal certificate (handwritten inspection sheet only)', ar: '\u0644\u0627 \u064a\u0648\u062c\u062f \u062a\u0642\u064a\u064a\u0645 \u0631\u0633\u0645\u064a (\u0648\u0631\u0642\u0629 \u0641\u062d\u0635 \u0645\u0643\u062a\u0648\u0628\u0629 \u0628\u062e\u0637 \u0627\u0644\u064a\u062f \u0641\u0642\u0637)', hi: '\u0915\u094b\u0908 \u0914\u092a\u091a\u093e\u0930\u093f\u0915 \u092a\u094d\u0930\u092e\u093e\u0923\u092a\u0924\u094d\u0930 \u0928\u0939\u0940\u0902 (\u0915\u0947\u0935\u0932 \u0939\u0938\u094d\u0924\u0932\u093f\u0916\u093f\u0924 \u0928\u093f\u0930\u0940\u0915\u094d\u0937\u0923 \u0936\u0940\u091f)', bn: 'No formal certificate (handwritten inspection sheet only)' };
  OPNC.ur = "\u06a9\u0648\u0626\u06cc \u0631\u0633\u0645\u06cc \u0633\u0631\u0679\u06cc\u0641\u06a9\u06cc\u0679 \u0646\u06c1\u06cc\u06ba (\u0635\u0631\u0641 \u06c1\u0627\u062a\u06be \u0633\u06d2 \u0644\u06a9\u06be\u06cc \u0645\u0639\u0627\u0626\u0646\u06c1 \u0634\u06cc\u0679)";
  function opDates(d) { return [d[2], d[3]].filter(Boolean); }
  function opNear(d) { return Math.min.apply(null, opDates(d).map(eqMs)); }
  function opSt(d) { return opNear(d) < todayMs() ? 'x' : Math.round((opNear(d) - todayMs()) / 86400000) <= 7 ? 's' : 'v'; }
  function opTxt(d) {
    var st = opSt(d), L = RFL[lang] || RFL.en;
    if (st === 'v') return L[1];
    if (st === 'x') return L[3];
    var n = Math.round((opNear(d) - todayMs()) / 86400000), txt = ({
      en: n === 0 ? 'Last day' : n + (n === 1 ? ' day left' : ' days left'),
      ar: n === 0 ? '\u0622\u062e\u0631 \u064a\u0648\u0645' : n === 1 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645' : n === 2 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645\u0627\u0646' : '\u0628\u0627\u0642\u064a ' + n + ' \u0623\u064a\u0627\u0645',
      hi: n === 0 ? '\u0906\u0916\u093c\u093f\u0930\u0940 \u0926\u093f\u0928' : n + ' \u0926\u093f\u0928 \u092c\u093e\u0915\u0940',
      bn: n === 0 ? '\u09b6\u09c7\u09b7 \u09a6\u09bf\u09a8' : n + ' \u09a6\u09bf\u09a8 \u09ac\u09be\u0995\u09bf',
      ur: n === 0 ? '\u0622\u062e\u0631\u06cc \u062f\u0646' : n + ' \u062f\u0646 \u0628\u0627\u0642\u06cc'
    })[lang] || (n === 0 ? 'Last day' : n + ' days left');
    return txt;
  }
  function opChips() {
    var L = RFL[lang] || RFL.en, K = ['all', 'v', 's', 'x'];
    var cn = { all: 0, v: 0, s: 0, x: 0 };
    OPD.forEach(function (d) { cn.all++; cn[opSt(d)]++; });
    return '<div class="ro-fl" id="op-fl" role="group">' + K.map(function (k, i) { return '<button type="button" data-of="' + k + '" aria-pressed="' + (opF === k) + '" class="' + (opF === k ? 'on' : '') + '">' + esc(L[i]) + ' <bdi dir="ltr">' + cn[k] + '</bdi></button>'; }).join('') + '</div>';
  }
  function opCards(t, q) {
    var ws = String(q).toLowerCase().split(/\s+/).filter(Boolean);
    if (!ws.length && opF === 'all') return '';
    var list = OPD.filter(function (d) {
      var hay = (d[0] + ' ' + d[1]).toLowerCase();
      var ok = ws.every(function (w) { return hay.indexOf(w) > -1; });
      return ok && (opF === 'all' || opSt(d) === opF);
    });
    if (!list.length) return '<p class="srch-none">' + esc(OPN[lang] || OPN.en) + '</p>';
    return list.map(function (d) {
      var f = 'assets/' + (d[5] || 'equipment-certificates.pdf'), st = opSt(d), L = OPT[lang] || OPT.en;
      var badge = '<span class="ro-bdg ' + (st === 'v' ? 'g' : st === 's' ? 'y' : 'r') + '">' + esc(opTxt(d)) + '</span>';
      var rows = '<div><dt>' + esc(L[1]) + '</dt><dd>' + esc(d[1]) + '</dd></div>';
      rows += '<div><dt>' + esc(L[2]) + '</dt><dd' + (eqMs(d[2]) < todayMs() ? ' class="eq-x"' : '') + '><bdi dir="ltr">' + d[2] + '</bdi></dd></div>';
      if (d[3]) rows += '<div><dt>' + esc(L[3]) + '</dt><dd' + (eqMs(d[3]) < todayMs() ? ' class="eq-x"' : '') + '><bdi dir="ltr">' + d[3] + '</bdi></dd></div>';
      if (d[4]) rows += '<div class="wide"><dt>' + esc(L[3]) + '</dt><dd>' + esc(OPNC[lang] || OPNC.en) + '</dd></div>';
      return '<div class="ro-doc"><h3>' + esc(d[0]) + ' ' + badge + '</h3>' +
        '<a class="btn" href="' + f + '" target="_blank" rel="noopener">' + esc(t.docOpen) + '</a> <a class="btn alt" href="' + f + '" download>' + esc(t.docDl) + '</a> ' + shareBtn(f, d[0]) +
        '<dl class="ro-det">' + rows + '</dl></div>';
    }).join('');
  }
  var LETTERS = [
    ['letter-qsd-0087627.pdf', 'QSD-ROMD/0087627/2026', { en: 'Quality and Safety Department letter on the contractor safety plan, project C/2025/49', ar: 'كتاب قسم الجودة والسلامة بشأن خطة السلامة للمقاول، المشروع C/2025/49', hi: 'गुणवत्ता और सुरक्षा विभाग का पत्र: ठेकेदार की सुरक्षा योजना, प्रोजेक्ट C/2025/49', bn: "মান ও নিরাপত্তা বিভাগের চিঠি: ঠিকাদারের নিরাপত্তা পরিকল্পনা, প্রকল্প C/2025/49" }],
    ['letter-pwa-0085439.pdf', 'PWA-PVT/0085439/2026', { en: 'Submission of the Emergency Response Plan, Revision 01', ar: 'تقديم خطة الاستجابة للطوارئ، المراجعة 01', hi: 'आपातकालीन प्रतिक्रिया योजना जमा करना, संशोधन 01', bn: "জরুরি প্রতিক্রিয়া পরিকল্পনা জমা, রিভিশন 01" }],
    ['letter-pwa-0049273.pdf', 'PWA-PVT/0049273/2026', { en: 'Submission of the Hazard Identification, Assessment and Control Plan', ar: 'تقديم خطة تحديد وتقييم واحتواء المخاطر', hi: 'खतरा पहचान, मूल्यांकन और नियंत्रण योजना जमा करना', bn: "ঝুঁকি শনাক্তকরণ, মূল্যায়ন ও নিয়ন্ত্রণ পরিকল্পনা জমা" }],
    ['letter-pwa-0039606.pdf', 'PWA-PVT/0039606/2026', { en: 'Submission of the Health and Safety Management Plan', ar: 'تقديم خطة إدارة الصحة والسلامة', hi: 'स्वास्थ्य और सुरक्षा प्रबंधन योजना जमा करना', bn: "স্বাস্থ্য ও নিরাপত্তা ব্যবস্থাপনা পরিকল্পনা জমা" }]
  ];
  function letterCards(t) { return LETTERS.map(function (l) { return docCard(t, l[1] + ': ' + (l[2][lang] || l[2].en), l[0], l[1] + ' ' + l[2].en + ' ' + l[2].ar + ' ' + l[2].hi + ' ' + l[2].bn + ' letter official plan', l[1] + ': ' + l[2].ar); }).join(''); }
  var LTH = { en: 'Official letters and approved plans', ar: '\u0643\u062a\u0628 \u0631\u0633\u0645\u064a\u0629 \u0648\u062e\u0637\u0637 \u0645\u0639\u062a\u0645\u062f\u0629', hi: '\u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u092a\u0924\u094d\u0930 \u0914\u0930 \u0938\u094d\u0935\u0940\u0915\u0943\u0924 \u092f\u094b\u091c\u0928\u093e\u090f\u0901', bn: "অফিসিয়াল চিঠি ও অনুমোদিত পরিকল্পনা" };
  LTH.ur = "سرکاری خطوط اور منظور شدہ منصوبے";
  /* Safety data sheets and COSHH assessments (Ali, 7 Dec 2026). Document content is never translated; titles translated with the English original beneath, product names stay English. */
  var CHH = { en: 'Safety data sheets and COSHH assessments', ar: 'صحائف بيانات السلامة وتقييمات COSHH', hi: 'सुरक्षा डेटा शीट और COSHH मूल्यांकन', bn: 'Safety data sheets and COSHH assessments', ur: 'سیفٹی ڈیٹا شیٹس اور COSHH جائزے' };
  var CHP = { sds: { en: 'Safety Data Sheet', ar: 'صحيفة بيانات السلامة', hi: 'सुरक्षा डेटा शीट', bn: 'Safety Data Sheet', ur: 'سیفٹی ڈیٹا شیٹ' }, coshh: { en: 'COSHH Assessment', ar: 'تقييم COSHH', hi: 'COSHH मूल्यांकन', bn: 'COSHH Assessment', ur: 'COSHH جائزہ' } };
  var CHD = [['sds-qatarenergy-ulsd.pdf', 'sds', 'QatarEnergy LNG Ultra Low Sulfur Diesel', 'diesel gas oil'], ['coshh-majv-01-diesel.pdf', 'coshh', 'MAJV-COSHH-01: Diesel Fuel', 'diesel gas oil MAJV-COSHH-01'], ['sds-unleaded-91.pdf', 'sds', 'Unleaded 91', 'petrol gasoline unleaded'], ['coshh-majv-02-petrol.pdf', 'coshh', 'MAJV-COSHH-02: Petrol', 'petrol gasoline MAJV-COSHH-02'], ['sds-bitumen-asphalt.pdf', 'sds', 'Bitumen Asphalt', 'bitumen asphalt'], ['coshh-majv-03-bitumen.pdf', 'coshh', 'MAJV-COSHH-03: Bitumen Asphalt', 'bitumen asphalt MAJV-COSHH-03']];
  function chemTitle(d, l) { return (CHP[d[1]][l] || CHP[d[1]].en) + ': ' + d[2]; }
  function chemBlock(t) {
    return '<div class="dgrp"><h3 class="subh">' + esc(CHH[lang] || CHH.en) + '</h3>' + CHD.map(function (d) {
      return docCard(t, chemTitle(d, lang), d[0], d[3] + ' sds msds coshh chemical hazardous substance safety data sheet assessment ' + chemTitle(d, 'ar') + ' ' + chemTitle(d, 'hi') + ' ' + chemTitle(d, 'ur'), chemTitle(d, 'en'));
    }).join('') + '</div>';
  }
  function lettersBlock(t) { return '<div class="dgrp"><h3 class="subh">' + esc(LTH[lang] || LTH.en) + '</h3>' + letterCards(t) + '</div>'; }
  var PLANT = { en: ['Plant and equipment certificates', 'Files will be added here soon.'], ar: ['\u0634\u0647\u0627\u062f\u0627\u062a \u0627\u0644\u0645\u0639\u062f\u0627\u062a \u0648\u0627\u0644\u0622\u0644\u064a\u0627\u062a', '\u0633\u062a\u064f\u0636\u0627\u0641 \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0647\u0646\u0627 \u0642\u0631\u064a\u0628\u064b\u0627.'], hi: ['\u092a\u094d\u0932\u093e\u0902\u091f \u0914\u0930 \u0909\u092a\u0915\u0930\u0923 \u092a\u094d\u0930\u092e\u093e\u0923\u092a\u0924\u094d\u0930', '\u092b\u093c\u093e\u0907\u0932\u0947\u0902 \u091c\u0932\u094d\u0926 \u0939\u0940 \u092f\u0939\u093e\u0901 \u091c\u094b\u0921\u093c\u0940 \u091c\u093e\u090f\u0901\u0917\u0940\u0964'], bn: ["প্ল্যান্ট ও যন্ত্রপাতির সার্টিফিকেট", "ফাইল শীঘ্রই এখানে যোগ করা হবে।"] };
  PLANT.ur = ["پلانٹ اور مشینری کے سرٹیفکیٹس", "فائلیں جلد یہاں شامل کی جائیں گی۔"];
  var GENPRE = { en: 'Fitness report: Gasoline generator, certificate ', ar: '\u062a\u0642\u0631\u064a\u0631 \u0644\u064a\u0627\u0642\u0629: \u0645\u0648\u0644\u062f \u0628\u0646\u0632\u064a\u0646\u060c \u0634\u0647\u0627\u062f\u0629 \u0631\u0642\u0645 ', hi: '\u092b\u093f\u091f\u0928\u0947\u0938 \u0930\u093f\u092a\u094b\u0930\u094d\u091f: \u092a\u0947\u091f\u094d\u0930\u094b\u0932 \u091c\u0928\u0930\u0947\u091f\u0930, \u092a\u094d\u0930\u092e\u093e\u0923\u092a\u0924\u094d\u0930 ', bn: "ফিটনেস রিপোর্ট: পেট্রোল জেনারেটর, সার্টিফিকেট " };
  GENPRE.ur = "فٹنس رپورٹ: پیٹرول جنریٹر، سرٹیفکیٹ ";
  var PLANT_FILES = [
    { h: { en: 'Compactors', ar: 'المدكّات', hi: 'कॉम्पैक्टर', bn: "কম্প্যাক্টর" }, pre: { en: 'Fitness report: Hand plate compactor, certificate ', ar: 'تقرير لياقة: مدكّ لوحي يدوي، شهادة رقم ', hi: 'फिटनेस रिपोर्ट: हैंड प्लेट कॉम्पैक्टर, प्रमाणपत्र ', bn: "ফিটনেস রিপোর্ট: হ্যান্ড প্লেট কম্প্যাক্টর, সার্টিফিকেট " }, files: [['fitness-compactor-c4.pdf', 'HIM 29786-26-C4']] },
    { h: { en: 'Generators', ar: 'المولدات', hi: 'जनरेटर', bn: "জেনারেটর" }, pre: GENPRE, files: [['fitness-gen-c5.pdf', 'HIM 29786-26-C5'], ['fitness-gen-c6.pdf', 'HIM 29786-26-C6'], ['fitness-gen-c7.pdf', 'HIM 29786-26-C7'], ['fitness-gen-c8.pdf', 'HIM 29786-26-C8'], ['fitness-gen-c12.pdf', 'HIM 29786-26-C12'], ['fitness-gen-c13.pdf', 'HIM 29786-26-C13']] },
    { h: { en: 'Equipment', ar: 'المعدات', hi: 'उपकरण', bn: "যন্ত্রপাতি" }, files: [['equipment-certificates.pdf', { en: 'Equipment certificates', ar: 'شهادات المعدات', hi: 'उपकरण प्रमाणपत्र', bn: "যন্ত্রপাতির সার্টিফিকেট" }], ['fitness-milling-c1.pdf', { en: 'Fitness report: Milling machine (Bomag BM1000/20), certificate HIM 30184-26-C1', ar: 'تقرير لياقة: آلة كشط الأسفلت (بوماج BM1000/20)، شهادة رقم HIM 30184-26-C1', hi: 'फिटनेस रिपोर्ट: मिलिंग मशीन (Bomag BM1000/20), प्रमाणपत्र HIM 30184-26-C1', bn: 'ফিটনেস রিপোর্ট: মিলিং মেশিন (Bomag BM1000/20), সার্টিফিকেট HIM 30184-26-C1' }], ['inspection-tma-65055.pdf', { en: 'Inspection report: Truck mounted attenuator (TMA), Sinotruk, reg. 65055, report TRG33C2026-3003', ar: 'تقرير فحص: ماصّ صدمات مركّب على شاحنة (TMA)، سينوتروك، رقم التسجيل 65055، تقرير TRG33C2026-3003', hi: 'निरीक्षण रिपोर्ट: ट्रक माउंटेड एटेन्युएटर (TMA), Sinotruk, पंजीकरण 65055, रिपोर्ट TRG33C2026-3003', bn: 'ইন্সপেকশন রিপোর্ট: ট্রাক মাউন্টেড অ্যাটেনুয়েটর (TMA), Sinotruk, রেজি. 65055, রিপোর্ট TRG33C2026-3003' }]] }
  ];
  var PLANT_KW = { Compactors: 'Husqvarna LFV100 hand plate compactor', Generators: 'Honda EZ 6500CXS gasoline petrol generator', Equipment: 'mini excavator istimara insurance milling machine bomag truck mounted attenuator TMA sinotruk fitness inspection report' };
  function guidesBlock(t) {
    var kw = ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return GUIDES[l] + ' ' + WZ[l]; }).join(' ');
    return '<div class="dgrp"><h3 class="subh">' + esc(GUIDES[lang] || GUIDES.en) + '</h3>' + docCard(t, WZ[lang] || WZ.en, 'work-zone-traffic-management-guide.pdf', kw + ' guide manual traffic management temporary traffic TTM AECOM signs pdf', WZ.en) + docCard(t, TRN.fire[lang] || TRN.fire.en, 'training-fire-prevention.pdf', 'training awareness fire prevention slides presentation pdf') + docCard(t, TRN.exc[lang] || TRN.exc.en, 'training-excavation-safety.pdf', 'training awareness excavation safety trench slides presentation pdf') + '</div>';
  }
  function plantBlock(t) {
    var p = PLANT[lang] || PLANT.en, top = ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return PLANT[l][0]; }).join(' ');
    return '<div class="dgrp dgrp-top"><h3 class="subh">' + esc(p[0]) + '</h3>' + PLANT_FILES.map(function (g) {
      var gh = ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return g.h[l]; }).join(' ');
      return '<div class="dgrp"><h4 class="subh2">' + esc(g.h[lang] || g.h.en) + '</h4>' + g.files.map(function (f) {
        var ti = g.pre ? (g.pre[lang] || g.pre.en) + f[1] : (f[1][lang] || f[1].en);
        var all = ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return g.pre ? g.pre[l] + f[1] : f[1][l]; }).join(' ');
        return docCard(t, ti, f[0], top + ' ' + gh + ' ' + all + ' ' + (g.pre ? f[1] : '') + ' ' + (PLANT_KW[g.h.en] || ''), g.pre ? g.pre.en + f[1] : f[1].en);
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  var TDPS = [['NEW-TDP-G38-FT-2630652', 'tdp-g38-2630652', [38]], ['NEW-TDP-G39-FT-2630655', 'tdp-g39-2630655', [39]], ['NEW-TDP-G39-FT-2630653', 'tdp-g39-2630653', [39]], ['NEW-TDP-G51-FT-2631325', 'tdp-g51-2631325', [51]], ['NEW-TDP-G51-FT-2631317', 'tdp-g51-2631317', [51]], ['NEW-TDP-G51-FT-2631319', 'tdp-g51-2631319', [51]], ['NEW-TDP-G63-FT-2634363', 'tdp-g63-2634363', [63, 65, 66]], ['NEW-TDP-G71-FT-2636218', 'tdp-g71-2636218', [71]], ['NEW-TDP-G71-FT-2631706', 'tdp-g71-2631706', [71]], ['NEW-TDP-G71-FT-2631708', 'tdp-g71-2631708', [71]], ['NEW-TDP-G80-FT-2630690', 'tdp-g80-2630690', [80]], ['NEW-TDP-G80-FT-2630680', 'tdp-g80-2630680', [80]], ['NEW-TDP-G80-FT-2630679', 'tdp-g80-2630679', [80]]];
  var TDPH = { en: 'TDP applications', ar: '\u0637\u0644\u0628\u0627\u062a TDP', hi: 'TDP applications', bn: 'TDP applications' };
  TDPH.ur = 'TDP applications';
  var TDPC = { en: function (n) { return n + ' TDP applications on file'; }, ar: function (n) { return n + ' \u0637\u0644\u0628\u0627\u062a TDP \u0641\u064a \u0627\u0644\u0645\u0644\u0641'; } };
  var ROH = { en: 'RO permits', ar: '\u062a\u0635\u0627\u0631\u064a\u062d RO (\u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642)', hi: 'RO permits', bn: 'RO permits' };
  ROH.ur = 'RO permits';
  var TZF = { en: ['To search for a TDP, type the zone number here', 'Zone number, e.g. 51', 'No TDP for this zone.', 'Type a zone number above to see the TDP for that zone.'], ar: ['\u0644\u0644\u0628\u062d\u062b \u0639\u0646 TDP \u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0647\u0646\u0627', '\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629\u060c \u0645\u062b\u0644 51', '\u0644\u0627 \u062a\u0648\u062c\u062f TDP \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0646\u0637\u0642\u0629.', '\u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0645\u0646\u0637\u0642\u0629 \u0623\u0639\u0644\u0627\u0647 \u0644\u062a\u0638\u0647\u0631 \u0627\u0644\u0640 TDP \u0627\u0644\u062e\u0627\u0635\u0629 \u0628\u0647\u0627.'], hi: ['TDP \u0916\u094b\u091c\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092f\u0939\u093e\u0901 \u091c\u093c\u094b\u0928 \u0928\u0902\u092c\u0930 \u0932\u093f\u0916\u0947\u0902', '\u091c\u093c\u094b\u0928 \u0928\u0902\u092c\u0930, \u091c\u0948\u0938\u0947 51', '\u0907\u0938 \u091c\u093c\u094b\u0928 \u0915\u093e \u0915\u094b\u0908 TDP \u0928\u0939\u0940\u0902\u0964', '\u0909\u0938 \u091c\u093c\u094b\u0928 \u0915\u093e TDP \u0926\u0947\u0916\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u090a\u092a\u0930 \u091c\u093c\u094b\u0928 \u0928\u0902\u092c\u0930 \u0932\u093f\u0916\u0947\u0902\u0964'], bn: ['To search for a TDP, type the zone number here', 'Zone number, e.g. 51', 'No TDP for this zone.', 'Type a zone number above to see the TDP for that zone.'] };
  TZF.ur = ["TDP تلاش کرنے کے لیے یہاں زون نمبر لکھیں", "زون نمبر، مثلاً 51", "اس زون کا کوئی TDP نہیں۔", "اس زون کا TDP دیکھنے کے لیے اوپر زون نمبر لکھیں۔"];
  var ROL = { en: 'To search for an RO, type the zone number here', ar: '\u0644\u0644\u0628\u062d\u062b \u0639\u0646 RO \u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0647\u0646\u0627', hi: 'RO \u0916\u094b\u091c\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092f\u0939\u093e\u0901 \u091c\u093c\u094b\u0928 \u0928\u0902\u092c\u0930 \u0932\u093f\u0916\u0947\u0902', bn: 'To search for an RO, type the zone number here' };
  ROL.ur = "RO تلاش کرنے کے لیے یہاں زون نمبر لکھیں";
  function tdpCards(t, q) {
    var z = (String(q).match(/\d+/g) || []).map(Number), F = TZF[lang] || TZF.en;
    if (!z.length) return '';
    var zs = []; TDPS.forEach(function (d) { d[2].forEach(function (n) { if (zs.indexOf(n) < 0 && z.every(function (x) { return x === n; })) zs.push(n); }); }); zs.sort(function (a, b) { return a - b; });
    if (!zs.length) return '<p class="srch-none">' + esc(F[2]) + '</p>';
    return zs.map(function (n) {
      return '<div class="tdp-zg" data-z="' + n + '"><h4 class="subh2">' + esc(t.roZone) + ' ' + n + '</h4>' +
        TDPS.filter(function (d) { return d[2].indexOf(n) > -1; }).map(function (d) { return docCard(t, d[0], d[1] + '.pdf', 'zone ' + d[2].join(' ')).replace('</h3>', '</h3><p class="tdp-z">' + esc(t.roZone) + ': ' + d[2].join(', ') + '</p>').replace(/<\/div>$/, ' ' + shareBtn('assets/' + d[1] + '.pdf', 'TDP ' + d[0]) + '</div>'); }).join('') + '</div>';
    }).join('');
  }
  function tdpBlock(t) {
    var F = TZF[lang] || TZF.en;
    return '<div class="tdp-sec"><h3 class="subh">' + esc(TDPH[lang] || TDPH.en) + '</h3>' +
      '<p class="dmeta">' + esc((TDPC[lang] || TDPC.en)(TDPS.length)) + '</p>' +
      '<label class="zsrch"><span>' + esc(F[0]) + '</span><input type="search" id="tdp-zone" inputmode="numeric" autocomplete="off" placeholder="' + esc(F[1]) + '"></label>' +
      '<div id="tdp-list">' + tdpCards(t, '') + '</div></div>';
  }

  var DOC_META = { 'internal-permit-to-work.pdf': { rev: '00', updated: '10-DEC-2025' }, 'tool-box-talk.pdf': { rev: '00', updated: '10-DEC-2025' }, 'starrt-talk.pdf': { updated: '10-DEC-2025' }, 'disciplinary-action-form.pdf': { rev: '1', updated: '01-04-2024' }, 'training-fire-prevention.pdf': { pages: 28, size: '1.8 MB' }, 'sds-qatarenergy-ulsd.pdf': { pages: 12, size: '0.2 MB' }, 'sds-unleaded-91.pdf': { pages: 17, size: '0.2 MB' }, 'sds-bitumen-asphalt.pdf': { pages: 9, size: '0.2 MB' }, 'coshh-majv-01-diesel.pdf': { ref: 'MAJV-COSHH-01', date: '27-APR-2026', pages: 3, size: '0.2 MB' }, 'coshh-majv-02-petrol.pdf': { ref: 'MAJV-COSHH-02', date: '28-APR-2026', pages: 2, size: '0.3 MB' }, 'coshh-majv-03-bitumen.pdf': { ref: 'MAJV-COSHH-03', date: '29-APR-2026', pages: 2, size: '0.2 MB' }, 'training-excavation-safety.pdf': { pages: 27, size: '3.6 MB' }, 'work-zone-traffic-management-guide.pdf': { rev: '1.2', updated: 'November 2015', pages: 365, size: '47 MB' } };
  var PGL = { en: function (p, s) { return p + ' pages, ' + s; }, ar: function (p, s) { return p + ' \u0635\u0641\u062d\u0629\u060c ' + s; }, hi: function (p, s) { return p + ' \u092a\u0943\u0937\u094d\u0920, ' + s; }, bn: function (p, s) { return p + ' পৃষ্ঠা, ' + s; } };
  PGL.ur = function (p, s) { return p + ' صفحات، ' + s; };
  var WZ = { en: 'Work Zone Traffic Management Guide', ar: '\u062f\u0644\u064a\u0644 \u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0641\u064a \u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0639\u0645\u0644', hi: '\u0935\u0930\u094d\u0915 \u091c\u093c\u094b\u0928 \u091f\u094d\u0930\u0948\u092b\u093c\u093f\u0915 \u092a\u094d\u0930\u092c\u0902\u0927\u0928 \u0917\u093e\u0907\u0921', bn: "ওয়ার্ক জোন ট্রাফিক ম্যানেজমেন্ট গাইড" };
  WZ.ur = "ورک زون ٹریفک مینجمنٹ گائیڈ";
  var TRN = { fire: { en: 'Fire Prevention Awareness Training (slides)', ar: 'تدريب التوعية بالوقاية من الحريق (شرائح)', hi: 'अग्नि निवारण जागरूकता प्रशिक्षण (स्लाइड)', bn: 'অগ্নি প্রতিরোধ সচেতনতা প্রশিক্ষণ (স্লাইড)' }, exc: { en: 'Excavation Safety Awareness training (slides)', ar: 'تدريب التوعية بسلامة الحفريات (شرائح)', hi: 'खुदाई सुरक्षा जागरूकता प्रशिक्षण (स्लाइड)', bn: 'খনন নিরাপত্তা সচেতনতা প্রশিক্ষণ (স্লাইড)' } };
  TRN.fire.ur = 'آگ سے بچاؤ کی آگاہی کی تربیت (سلائیڈز)'; TRN.exc.ur = 'کھدائی کی حفاظت کی آگاہی کی تربیت (سلائیڈز)';
  var GUIDES = { en: 'Guides and manuals', ar: '\u0623\u062f\u0644\u0629 \u0648\u0643\u062a\u064a\u0628\u0627\u062a', hi: '\u0917\u093e\u0907\u0921 \u0914\u0930 \u092e\u0948\u0928\u0941\u0905\u0932', bn: "গাইড ও ম্যানুয়াল" };
  GUIDES.ur = "گائیڈز اور مینولز";
  var DOC_WORD = { 'disciplinary-action-form.pdf': 'disciplinary-action-form.docx' };
  var WORDL = { en: 'Download Word file (.docx)', ar: '\u062a\u062d\u0645\u064a\u0644 \u0645\u0644\u0641 Word (.docx)', hi: 'Word \u092b\u093c\u093e\u0907\u0932 \u0921\u093e\u0909\u0928\u0932\u094b\u0921 \u0915\u0930\u0947\u0902 (.docx)', bn: "Word ফাইল ডাউনলোড করুন (.docx)" };
  WORDL.ur = "Word فائل ڈاؤن لوڈ کریں (.docx)";
  var DISC = { en: 'Disciplinary Action Form', ar: '\u0646\u0645\u0648\u0630\u062c \u0625\u062c\u0631\u0627\u0621 \u062a\u0623\u062f\u064a\u0628\u064a', hi: '\u0905\u0928\u0941\u0936\u093e\u0938\u0928\u093e\u0924\u094d\u092e\u0915 \u0915\u093e\u0930\u094d\u0930\u0935\u093e\u0908 \u092b\u093c\u0949\u0930\u094d\u092e', bn: "ডিসিপ্লিনারি অ্যাকশন ফর্ম" };
  DISC.ur = "ڈسیپلنری ایکشن فارم"; /* file name -> { updated: 'DD-MM-YYYY', rev: '01', status: 'approved' | 'superseded' }. Shown only when filled. */
  var IPTW = { en: 'Internal Permit to Work', ar: 'تصريح العمل الداخلي', hi: 'इंटरनल परमिट टू वर्क', bn: 'ইন্টার্নাল পারমিট টু ওয়ার্ক' };
  IPTW.ur = "انٹرنل پرمٹ ٹو ورک";
  var STARRT = { en: 'STARRT Talk (Safety Task Analysis Risk Reduction Talk)', ar: 'STARRT Talk (تحليل مهام السلامة وخفض المخاطر)', hi: 'STARRT Talk (सुरक्षा कार्य विश्लेषण और जोखिम कम करना)', bn: 'STARRT Talk (নিরাপত্তা কাজ বিশ্লেষণ ও ঝুঁকি কমানো)' };
  STARRT.ur = "STARRT Talk (حفاظتی کام کا تجزیہ اور خطرہ کم کرنے کی گفتگو)";
  var TBTS = { en: 'Tool Box Talk sheet (RF002)', ar: 'ورقة اجتماع السلامة (RF002)', hi: 'टूलबॉक्स टॉक शीट (RF002)', bn: 'টুলবক্স টক শিট (RF002)' };
  TBTS.ur = "ٹول باکس ٹاک شیٹ (RF002)";
  var DOCL = { en: { upd: 'Last updated', rev: 'Revision', approved: 'Approved', superseded: 'Superseded', cancelled: 'Cancelled', ref: 'Doc No.', date: 'Approval date', forms: 'Forms', sph: 'Search documents (title, number, type...)', sl: 'Search documents' }, ar: { upd: '\u0622\u062e\u0631 \u062a\u062d\u062f\u064a\u062b', rev: '\u0631\u0642\u0645 \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629', approved: '\u0645\u0639\u062a\u0645\u062f', superseded: '\u0645\u0644\u063a\u0649 \u0628\u0646\u0633\u062e\u0629 \u0623\u062d\u062f\u062b', cancelled: '\u0645\u0644\u063a\u0649', ref: '\u0631\u0642\u0645 \u0627\u0644\u0645\u0633\u062a\u0646\u062f', date: '\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0627\u0639\u062a\u0645\u0627\u062f', forms: '\u0646\u0645\u0627\u0630\u062c', sph: '\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0645\u0633\u062a\u0646\u062f\u0627\u062a (\u0627\u0644\u0639\u0646\u0648\u0627\u0646\u060c \u0627\u0644\u0631\u0642\u0645\u060c \u0627\u0644\u0646\u0648\u0639...)', sl: '\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0645\u0633\u062a\u0646\u062f\u0627\u062a' }, hi: { upd: '\u0905\u0902\u0924\u093f\u092e \u0905\u092a\u0921\u0947\u091f', rev: '\u0938\u0902\u0936\u094b\u0927\u0928 \u0938\u0902\u0916\u094d\u092f\u093e', approved: '\u0905\u0928\u0941\u092e\u094b\u0926\u093f\u0924', superseded: '\u092a\u0941\u0930\u093e\u0928\u093e (\u092c\u0926\u0932\u093e \u0917\u092f\u093e)', cancelled: '\u0930\u0926\u094d\u0926', ref: '\u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c \u0938\u0902\u0916\u094d\u092f\u093e', date: '\u0905\u0928\u0941\u092e\u094b\u0926\u0928 \u0924\u093f\u0925\u093f', forms: '\u092b\u093c\u0949\u0930\u094d\u092e', sph: '\u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c \u0916\u094b\u091c\u0947\u0902 (\u0936\u0940\u0930\u094d\u0937\u0915, \u0928\u0902\u092c\u0930, \u092a\u094d\u0930\u0915\u093e\u0930...)', sl: '\u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c \u0916\u094b\u091c\u0947\u0902' }, bn: {upd: "সর্বশেষ আপডেট", rev: "Revision No.", approved: "অনুমোদিত", superseded: "বাতিল (নতুন সংস্করণ এসেছে)", cancelled: "বাতিল", ref: "ডকুমেন্ট নম্বর", date: "অনুমোদনের তারিখ", forms: "ফর্ম", sph: "ডকুমেন্ট খুঁজুন (শিরোনাম, নম্বর, ধরন...)", sl: "ডকুমেন্ট খুঁজুন"} };
  DOCL.ur = {"upd": "آخری اپڈیٹ", "rev": "ریویژن نمبر", "approved": "منظور شدہ", "superseded": "پرانا (نیا ورژن آ گیا)", "cancelled": "منسوخ", "ref": "دستاویز نمبر", "date": "منظوری کی تاریخ", "forms": "فارمز", "sph": "دستاویزات تلاش کریں (عنوان، نمبر، قسم...)", "sl": "دستاویزات تلاش کریں"};
  function docMeta(file) {
    var m = DOC_META[file]; if (!m) return ''; var L = DOCL[lang] || DOCL.en, h = '';
    if (m.status) h += '<span class="dst ' + (m.status === 'superseded' ? 'sup' : m.status === 'cancelled' ? 'can' : 'app') + '">' + esc(L[m.status] || m.status) + '</span>';
    if (m.ref) h += '<span>' + esc(L.ref) + ': <bdi dir="ltr">' + esc(m.ref) + '</bdi></span>';
    if (m.rev) h += '<span>' + esc(L.rev) + ': <bdi dir="ltr">' + esc(m.rev) + '</bdi></span>';
    if (m.date) h += '<span>' + esc(L.date) + ': <bdi dir="ltr">' + esc(m.date) + '</bdi></span>';
    if (m.pages) h += '<span>' + esc((PGL[lang] || PGL.en)(m.pages, m.size)) + '</span>';
    if (m.updated) h += '<span>' + esc(L.upd) + ': <bdi dir="ltr">' + esc(m.updated) + '</bdi></span>';
    return h ? '<p class="dmeta">' + h + '</p>' : '';
  }
  function docCard(t, title, file, hay, orig) {
    var _dm = DOC_META[file], _dh = _dm ? [_dm.ref, _dm.rev, _dm.updated, _dm.date].filter(Boolean).join(' ') : '';
    return '<div class="ro-doc" data-hay="' + esc(norm([title, file, _dh, hay || ''].join(' '))) + '"><h3>' + esc(title) + '</h3>' + (orig && orig !== title ? '<p class="dmeta"><span dir="auto">' + esc(orig) + '</span></p>' : '') + docMeta(file) + '<a class="btn" href="assets/' + file + '" target="_blank" rel="noopener">' + esc(t.docOpen) + '</a> <a class="btn alt" href="assets/' + file + '" download>' + esc(t.docDl) + '</a>' + (DOC_WORD[file] ? ' <a class="btn alt" href="assets/' + DOC_WORD[file] + '" download>' + esc(WORDL[lang] || WORDL.en) + '</a>' : '') + '</div>';
  }
  function docSearchBox() { var L = DOCL[lang] || DOCL.en; return '<label class="zsrch"><span>' + esc(L.sl) + '</span><input type="search" id="doc-q" autocomplete="off" placeholder="' + esc(L.sph) + '"></label>'; }
  function formsBlock(t) {
    var L = DOCL[lang] || DOCL.en, kw = 'forms form pdf ' + L.forms + ' ' + DOCL.ar.forms + ' ' + DOCL.hi.forms;
    return '<div class="dgrp"><h3 class="subh">' + esc(L.forms) + '</h3>' + docCard(t, IPTW[lang] || IPTW.en, 'internal-permit-to-work.pdf', kw + ' permit to work PTW ' + IPTW.en + ' ' + IPTW.ar + ' ' + IPTW.hi + ' ' + IPTW.bn, IPTW.en) + docCard(t, STARRT[lang] || STARRT.en, 'starrt-talk.pdf', kw + ' starrt task analysis risk reduction ' + STARRT.en + ' ' + STARRT.ar + ' ' + STARRT.hi + ' ' + STARRT.bn, STARRT.en) + docCard(t, TBTS[lang] || TBTS.en, 'tool-box-talk.pdf', kw + ' toolbox talk attendance TBT ' + TBTS.en + ' ' + TBTS.ar + ' ' + TBTS.hi + ' ' + TBTS.bn, TBTS.en) + docCard(t, DISC[lang] || DISC.en, 'disciplinary-action-form.pdf', kw + ' disciplinary action form warning ' + DISC.en + ' ' + DISC.ar + ' ' + DISC.hi + ' ' + DISC.bn + ' word docx', DISC.en) + '</div>';
  }
  function tbtMeta(x) {
    if (!x.ref) return '';
    var M = { en: ['Ref', 'Rev', 'Date'], ar: ['\u0627\u0644\u0645\u0631\u062c\u0639', '\u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629', '\u0627\u0644\u062a\u0627\u0631\u064a\u062e'], hi: ['\u0938\u0902\u0926\u0930\u094d\u092d', '\u0938\u0902\u0936\u094b\u0927\u0928', '\u0924\u093e\u0930\u0940\u0916'], bn: ["রেফারেন্স", "Rev", "তারিখ"] }[lang] || ['Ref', 'Rev', 'Date'];
    var b = function (v) { return '<bdi dir="ltr">' + esc(v) + '</bdi>'; };
    return '<p class="dmeta"><span>' + M[0] + ': ' + b(x.ref) + '</span><span>' + M[1] + ': ' + b(x.rev) + '</span><span>' + M[2] + ': ' + b(x.date) + '</span></p>';
  }
  function tbt(t, s) {
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(t.tbtIntro) + '</p>' +
      S.tbt.map(function (x) { var ti = x[lang] || x.en; return '<div class="tbt"><p class="label">' + esc(t.tbtSheet) + ' ' + x.id + '</p><h3 class="tbt-t">' + esc(ti) + '</h3>' + tbtMeta(x) + '<img src="' + x.src + '" alt="' + esc(ti) + '" data-zoom="' + x.src + '"><p class="cap">' + esc(t.tbtTap) + ' <a class="dl" href="' + x.src + '" download>' + esc(t.dl) + '</a></p>' + (x.pdf ? '<a class="btn" href="' + x.pdf + '" target="_blank" rel="noopener">' + esc(t.docOpen) + '</a> <a class="btn alt" href="' + x.pdf + '" download>' + esc(t.docDl) + '</a>' : '') + '</div>'; }).join('') +
      '<div class="note"><b>' + esc(t.placeholder) + '</b>' + esc(s[2]) + '</div></section>';
  }

  var SL = {
    en: { search: 'Search', ph: 'Search RO, TDP, form, zone...', none: 'No results. Try another word.', go: 'Open', close: 'Close search', zlabel: 'Find the RO by zone number', zph: 'Zone number, e.g. 65', znone: 'No RO covers this zone.', zhint: 'Type a zone number above to see the RO that covers it.' },
    ar: { search: 'بحث', ph: 'ابحث عن RO أو TDP أو نموذج أو منطقة...', none: 'لا توجد نتائج. جرّب كلمة أخرى.', go: 'فتح', close: 'إغلاق البحث', zlabel: 'ابحث عن RO برقم المنطقة', zph: 'رقم المنطقة، مثال 65', znone: 'لا يوجد RO يغطي هذه المنطقة.', zhint: 'اكتب رقم المنطقة أعلاه لعرض الـ RO الذي يغطيها.' },
    hi: { search: 'खोजें', ph: 'साइट में खोजें (RO नंबर, ज़ोन, फ़ॉर्म, विषय...)', none: 'कोई परिणाम नहीं। दूसरा शब्द आज़माएँ।', go: 'खोलें', close: 'खोज बंद करें', zlabel: 'ज़ोन नंबर से RO खोजें', zph: 'ज़ोन नंबर, जैसे 65', znone: 'इस ज़ोन को कोई RO कवर नहीं करता।', zhint: 'ऊपर ज़ोन नंबर लिखें, उसे कवर करने वाला RO दिखेगा।' }, bn: {search: "খুঁজুন", ph: "সাইটে খুঁজুন (RO নম্বর, জোন, ফর্ম, বিষয়...)", none: "কোনো ফলাফল নেই। অন্য শব্দ দিয়ে চেষ্টা করুন।", go: "খুলুন", close: "খোঁজা বন্ধ করুন", zlabel: "জোন নম্বর দিয়ে RO খুঁজুন", zph: "জোন নম্বর, যেমন 65", znone: "কোনো RO এই জোনের আওতায় নেই।", zhint: "উপরে জোন নম্বর লিখুন, সেই জোন যে RO-র আওতায় পড়ে সেটি দেখানো হবে।"}
  };
  SL.ur = {"search": "تلاش", "ph": "سائٹ میں تلاش کریں (RO نمبر، زون، فارم، موضوع...)", "none": "کوئی نتیجہ نہیں۔ کوئی اور لفظ آزمائیں۔", "go": "کھولیں", "close": "تلاش بند کریں", "zlabel": "زون نمبر سے RO تلاش کریں", "zph": "زون نمبر، مثلاً 65", "znone": "اس زون کا کوئی RO نہیں۔", "zhint": "اوپر زون نمبر لکھیں، اسے کور کرنے والا RO نظر آئے گا۔"};
  var SRO = [['845568', '71', '', '08-Dec-2026', 'G-20 Local Roads Maintenance Works Outer Doha'], ['846917', '54, 55', '', '09-Dec-2026', 'G10 Corrective Maintenance for Inner Doha'], ['846927', '31, 67', '', '10-Dec-2026', 'G-13 Local Roads Maintenance Works Inner Doha'], ['845369', '30, 68', '', '11-Dec-2026', 'G16 Local Roads Maintenance Works Inner Doha'], ['847651', '38, 39', '', '14-Dec-2026', 'G-09 Local Roads Maintenance Works'], ['847655', '51, 52', '', '15-Dec-2026', 'G-17 Corrective Maintenance for Outer Doha'], ['849819', '12, 20, 34, 35, 36, 37', '', '01-Jan-2027', 'G-11 Local Roads Maintenance Works'], ['852274', '60, 61, 63, 65, 66', '', '14-Jan-2027', 'G-14 Local Roads Maintenance Works']];
  function norm(x) { return String(x).normalize('NFC').toLowerCase().replace(/\u093C/g, '').replace(/[\u2010-\u2015_]/g, ' ').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647'); }
  function allT(key) { return ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return S.T[l][key] || ''; }).join(' '); }
  function buildIndex(t) {
    var idx = [], i;
    function add(route, title, sub, extra, pg) { var h = norm([title, sub, extra].join(' ')); idx.push({ pg: pg, route: route, title: title, sub: sub || '', tn: norm(title), tc: norm(title).replace(/[\s\-.,:()&|\/]+/g, ''), hay: h + ' ' + h.replace(/[\s\-.,:()&|\/]+/g, '') }); }
    add('/', t.navAbout, '', 'home ' + allT('navAbout'));
    add('/suggest', (SGT[lang] || SGT.en)[0], '', 'suggestion suggestions feedback idea \u0627\u0642\u062a\u0631\u0627\u062d \u0631\u0623\u064a \u0633\u0644\u0627\u0645\u0629 \u0938\u0941\u091d\u093e\u0935 ' + SGT.en[0] + ' ' + SGT.ar[0] + ' ' + SGT.hi[0] + ' ' + SGT.bn[0]);
    add('/quiz', MENU['/quiz'].l[lang], '', 'quiz test safety knowledge questions exam game \u0627\u062e\u062a\u0628\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u0643 \u0627\u062e\u062a\u0628\u0627\u0631 \u0623\u0633\u0626\u0644\u0629 ' + ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return MENU['/quiz'].l[l]; }).join(' '));
    add('/reporting', MENU['/reporting'].l[lang], '', 'reporting forms \u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0631\u093f\u092a\u094b\u0930\u094d\u091f\u093f\u0902\u0917 ' + allT('navReportShort'));
    t.sections.forEach(function (s, n) {
      if (['/report', '/observations', '/permits', '/tbt', '/contact', '/ro'].indexOf(s[0]) > -1) return;
      var all = ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return S.T[l].sections[n] ? S.T[l].sections[n].join(' ') : ''; }).join(' ');
      add((s[0] === '/observations' || s[0] === '/report') ? '/reporting' : s[0], s[1], s[2], all + ' ' + s[0].replace('/', ''));
    });
    SRO.forEach(function (d) {
      if (dMs(d[3]) < todayMs()) return;
      add('/ro', t.roNo + ' ' + d[0], t.roZone + ' ' + d[1] + ' | ' + t.roEnd + ' ' + d[3], 'RO permit zone ' + d[1] + ' ' + d[0] + ' ' + d[3] + ' ' + d[4] + ' ' + allT('roZone') + ' ' + allT('roEnd'));
    });
    [[IPTW[lang] || IPTW.en, 'permit to work PTW ' + IPTW.ar + ' ' + IPTW.hi + ' ' + IPTW.bn], [STARRT[lang] || STARRT.en, 'starrt task analysis risk reduction ' + STARRT.ar + ' ' + STARRT.hi + ' ' + STARRT.bn], [TBTS[lang] || TBTS.en, 'toolbox talk attendance TBT form ' + TBTS.ar + ' ' + TBTS.hi + ' ' + TBTS.bn], [WZ[lang] || WZ.en, 'work zone traffic management guide manual temporary traffic TTM ' + WZ.en + ' ' + WZ.ar + ' ' + WZ.hi + ' ' + WZ.bn], [DISC[lang] || DISC.en, 'disciplinary action form warning ' + DISC.en + ' ' + DISC.ar + ' ' + DISC.hi + ' ' + DISC.bn + ' word docx']].forEach(function (d) {
      add('/documents', d[0], t.docOpen, d[1] + ' pdf form document ' + allT('docOpen'));
    });
    EQD.forEach(function (d) {
      add('/equipment', d[0] + (d[1] ? ' ' + d[1] : ''), MENU['/equipment'].l[lang] || MENU['/equipment'].l.en, d[0] + ' ' + d[1] + ' ' + d[5].replace('.pdf', '') + ' equipment machine plate istimara insurance fitness inspection certificate ' + ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return MENU['/equipment'].l[l]; }).join(' '));
    });
    OPD.forEach(function (d) {
      add('/equipment', d[0], MENU['/equipment'].l[lang] || MENU['/equipment'].l.en, d[0] + ' ' + d[1] + ' operator driver licence assessment ' + ['en', 'ar', 'hi', 'bn', 'ur'].map(function (l) { return MENU['/equipment'].l[l]; }).join(' '));
    });
    TDPS.map(function (d) { return d[0]; }).forEach(function (n) { add('/ro', n, 'TDP', 'TDP pdf ' + allT('docOpen')); });
    CHD.forEach(function (d) { add('/documents', chemTitle(d, lang), t.docOpen, d[3] + ' sds msds coshh chemical safety data sheet ' + chemTitle(d, 'en') + ' ' + chemTitle(d, 'ar') + ' ' + allT('docOpen')); });
    LETTERS.forEach(function (l) { add('/documents', l[1] + ': ' + (l[2][lang] || l[2].en), t.docOpen, l[1] + ' ' + l[2].en + ' ' + l[2].ar + ' ' + l[2].hi + ' ' + l[2].bn + ' letter pdf official ' + allT('docOpen')); });
    S.tbt.forEach(function (x) { add('/tbt', x[lang] || x.en, t.tbtSheet + ' ' + x.id, x.en + ' ' + x.ar + ' ' + x.hi + ' TBT toolbox'); });
    [
      ["/reporting", {"en": "Report a Near Miss", "ar": "\u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062d\u0627\u062f\u062b \u0648\u0634\u064a\u0643 (Near Miss)", "hi": "\u0928\u093f\u092f\u0930 \u092e\u093f\u0938 \u0915\u0940 \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0915\u0930\u0947\u0902", "bn": "Report a Near Miss"}, "near miss nearmiss near-miss close call incident incidents accident unsafe event report \u062d\u0627\u062f\u062b \u062d\u0627\u062f\u062b\u0629 \u062d\u0648\u0627\u062f\u062b \u0648\u0634\u064a\u0643 \u0646\u064a\u0631 \u0645\u064a\u0633 \u0642\u0627\u0628 \u0642\u0648\u0633\u064a\u0646 \u0628\u0644\u0627\u063a \u0625\u0628\u0644\u0627\u063a \u0918\u091f\u0928\u093e \u0939\u093e\u0926\u0938\u093e \u0926\u0941\u0930\u094d\u0918\u091f\u0928\u093e \u0928\u093f\u092f\u0930 \u092e\u093f\u0938 \u0930\u093f\u092a\u094b\u0930\u094d\u091f"],
      ["/reporting", {"en": "Report a Hazard", "ar": "\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062e\u0637\u0631", "hi": "\u0916\u0924\u0930\u0947 \u0915\u0940 \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0915\u0930\u0947\u0902", "bn": "Report a Hazard"}, "hazard hazards unsafe danger dangerous risk report reporting \u062e\u0637\u0631 \u062e\u0637\u0648\u0631\u0629 \u0623\u062e\u0637\u0627\u0631 \u0645\u062e\u0627\u0637\u0631 \u0628\u0644\u0627\u063a \u0625\u0628\u0644\u0627\u063a \u0916\u0924\u0930\u093e \u0916\u0924\u0930\u0947 \u091c\u094b\u0916\u093f\u092e \u0930\u093f\u092a\u094b\u0930\u094d\u091f"],
      ["/reporting", {"en": "Daily Observations", "ar": "\u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u064a\u0648\u0645\u064a\u0629", "hi": "\u0926\u0948\u0928\u093f\u0915 \u0928\u093f\u0930\u0940\u0915\u094d\u0937\u0923", "bn": "দৈনিক পর্যবেক্ষণ"}, "observation observations daily inspection walkdown \u0645\u0644\u0627\u062d\u0638\u0629 \u0645\u0644\u0627\u062d\u0638\u0627\u062a \u064a\u0648\u0645\u064a\u0629 \u062a\u0641\u062a\u064a\u0634 \u0928\u093f\u0930\u0940\u0915\u094d\u0937\u0923 \u0926\u0948\u0928\u093f\u0915 \u0905\u0935\u0932\u094b\u0915\u0928"],
      ["/contact", {"en": "Emergency numbers", "ar": "\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0637\u0648\u0627\u0631\u0626", "hi": "\u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0928\u0902\u092c\u0930", "bn": "জরুরি নম্বর"}, "emergency nurse clinic poison 999 ambulance police phone call numbers \u0637\u0648\u0627\u0631\u0626 \u0627\u0633\u0639\u0627\u0641 \u0625\u0633\u0639\u0627\u0641 \u0645\u0645\u0631\u0636 \u0645\u0645\u0631\u0636\u0629 \u0639\u064a\u0627\u062f\u0629 \u0633\u0645\u0648\u0645 \u0647\u0627\u062a\u0641 \u0627\u062a\u0635\u0627\u0644 \u0631\u0642\u0645 \u0623\u0631\u0642\u0627\u0645 \u0906\u092a\u093e\u0924\u0915\u093e\u0932 \u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0928\u0930\u094d\u0938 \u091c\u0939\u0930 \u092b\u094b\u0928 \u0928\u0902\u092c\u0930 \u0938\u0902\u092a\u0930\u094d\u0915 3118 7452 4003 1111 3002 0345 7734 9517 safety manager engineer yasser vinoth"],
      ["/ro", {"en": "RO (Road Opening) & TDP (Traffic Diversion Plan)", "ar": "\u062a\u0635\u0627\u0631\u064a\u062d \u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642 (RO) \u0648\u062e\u0637\u0629 \u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0627\u0644\u0645\u0631\u0648\u0631\u064a\u0629 (TDP)", "hi": "\u0938\u0921\u093c\u0915 \u0916\u094b\u0932\u0928\u0947 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f (RO) \u0914\u0930 \u091f\u094d\u0930\u0948\u092b\u093c\u093f\u0915 \u0921\u093e\u092f\u0935\u0930\u094d\u091c\u0928 \u092a\u094d\u0932\u093e\u0928 (TDP)", "bn": "RO (Road Opening) & TDP (Traffic Diversion Plan)"}, "RO TDP road opening permit permits traffic diversion plan roads \u062a\u0635\u0631\u064a\u062d \u062a\u0635\u0627\u0631\u064a\u062d \u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642 \u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0645\u0631\u0648\u0631\u064a\u0629 \u0637\u0631\u064a\u0642 \u0633\u0921\u093c\u0915 \u0905\u0928\u0941\u092e\u0924\u093f \u091f\u094d\u0930\u0948\u092b\u093c\u093f\u0915 \u0921\u093e\u092f\u0935\u0930\u094d\u091c\u0928 \u092a\u094d\u0932\u093e\u0928"],
      ["/permits", {"en": "Permit Copies", "ar": "\u0646\u0633\u062e \u0627\u0644\u062a\u0635\u0627\u0631\u064a\u062d", "hi": "\u092a\u0930\u092e\u093f\u091f \u0915\u0940 \u092a\u094d\u0930\u0924\u093f\u092f\u093e\u0901", "bn": "পারমিটের কপি"}, "permit permits permit to work PTW work permit \u062a\u0635\u0631\u064a\u062d \u062a\u0635\u0627\u0631\u064a\u062d \u0625\u0630\u0646 \u0639\u0645\u0644 \u092a\u0930\u092e\u093f\u091f \u0905\u0928\u0941\u092e\u0924\u093f \u0915\u093e\u092e"],
      ["/articles", {"en": "Articles", "ar": "\u0645\u0642\u0627\u0644\u0627\u062a", "hi": "लेख", "bn": "নিবন্ধ"}, "articles article blog reading safety topics \u0645\u0642\u0627\u0644 \u0645\u0642\u0627\u0644\u0627\u062a \u0645\u0648\u0627\u0636\u064a\u0639"],
      ["/ppe", {"en": "PPE and stock", "ar": "\u0645\u0647\u0645\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 (PPE)", "hi": "PPE and stock", "bn": "PPE and stock"}, "ppe personal protective equipment stock inventory coverall coveralls shoes boots safety shoes glasses gloves ear plug earplugs helmet helmets water cooler fire extinguisher extinguishers co2 \u0645\u0647\u0645\u0627\u062a \u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0645\u062e\u0632\u0648\u0646 \u0623\u0641\u0631\u0648\u0644 \u062d\u0630\u0627\u0621 \u0623\u062d\u0630\u064a\u0629 \u062e\u0648\u0630\u0629 \u0642\u0641\u0627\u0632\u0627\u062a \u0646\u0638\u0627\u0631\u0627\u062a \u0637\u0641\u0627\u064a\u0629 \u0637\u0641\u0627\u064a\u0627\u062a \u062d\u0631\u064a\u0642"],
      ["/tbt", {"en": "Toolbox Talks", "ar": "\u0627\u062c\u062a\u0645\u0627\u0639\u0627\u062a \u0627\u0644\u0633\u0644\u0627\u0645\u0629", "hi": "\u091f\u0942\u0932\u092c\u0949\u0915\u094d\u0938 \u091f\u0949\u0915", "bn": "Toolbox Talks"}, "tbt toolbox tool box talk talks safety meeting briefing \u0627\u062c\u062a\u0645\u0627\u0639\u0627\u062a \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u062a\u0648\u0639\u064a\u0629 \u0625\u0631\u0634\u0627\u062f \u062a\u0648\u0644 \u0628\u0648\u0643\u0633 \u091f\u0942\u0932\u092c\u0949\u0915\u094d\u0938 \u091f\u0949\u0915 \u092c\u0948\u0920\u0915"],
      ["/suggest", {"en": "Your Suggestions", "ar": "\u0631\u0623\u064a\u0643 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0643", "hi": "\u0906\u092a\u0915\u0947 \u0938\u0941\u091d\u093e\u0935", "bn": "আপনার পরামর্শ"}, "suggestion suggestions suggest idea ideas feedback opinion comment \u0627\u0642\u062a\u0631\u0627\u062d \u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a \u0631\u0623\u064a \u0641\u0643\u0631\u0629 \u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0938\u0941\u091d\u093e\u0935 \u0938\u0932\u093e\u0939 \u0935\u093f\u091a\u093e\u0930 \u0930\u093e\u092f"],
      ["/contact", {"en": "Contact Us", "ar": "\u0627\u062a\u0635\u0644 \u0628\u0646\u0627", "hi": "\u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u0947\u0902", "bn": "যোগাযোগ করুন"}, "contact phone call email linkedin \u0627\u062a\u0635\u0627\u0644 \u062a\u0648\u0627\u0635\u0644 \u0647\u0627\u062a\u0641 \u0938\u0902\u092a\u0930\u094d\u0915 \u092b\u094b\u0928"]
    ].forEach(function (k) { add(k[0], k[1][lang] || k[1].en, '', k[2] + ' ' + k[1].en + ' ' + k[1].ar + ' ' + k[1].hi, 1); });
    add('/maps', MENU['/maps'].l[lang], '', 'maps map zones zone areas area districts north section ashghal \u062e\u0631\u0627\u0626\u0637 \u062e\u0631\u064a\u0637\u0629 \u0645\u0646\u0627\u0637\u0642 \u0646\u0642\u0634\u0647 \u091c\u093c\u094b\u0928 ' + MAPS.map(function (a) { return a.map(function (r) { return r[0] + ' ' + r[1] + ' ' + r[1].split(/\s*,\s*/).map(function (p) { return MAPAR[p] || ''; }).join(' '); }).join(' '); }).join(' ') + ' ' + Object.keys(MAPL).map(function (k) { return MAPL[k].en + ' ' + MAPL[k].ar + ' ' + MAPL[k].hi; }).join(' '));
    add('/photos', t.photoAlt || 'Photos', '', 'photos gallery pictures events ' + allT('photoAlt'));
    add('/contact', t.navContact, '', 'contact LinkedIn ' + allT('navContact'));
    return idx;
  }
  var srchEl = document.getElementById('srch'), srchIn = document.getElementById('srch-in'), srchRes = document.getElementById('srch-res'), srchBtn = document.getElementById('srch-btn');
  function doSearch() {
    var t = S.T[lang], q = norm(srchIn.value).split(/\s+/).filter(Boolean);
    if (!q.length) { srchRes.innerHTML = ''; return; }
    var hits = buildIndex(t).filter(function (e) { return q.every(function (w) { return /^[a-z0-9]{1,3}$/.test(w) ? (' ' + e.hay).indexOf(' ' + w) > -1 : e.hay.indexOf(w) > -1; }); });
    var qj = q.join(' '); hits.forEach(function (e, n) { var qc = qj.replace(/\s+/g, ''); e.r = (e.tn === qj || e.tc === qc ? 0 : e.tn.indexOf(qj) === 0 || e.tc.indexOf(qc) === 0 ? 1 : e.tn.indexOf(qj) > -1 || e.tc.indexOf(qc) > -1 ? 2 : 3) * 1000 + n - (e.pg ? 1500 : 0); }); hits.sort(function (x, y) { return x.r - y.r; });
    var seen = {}; hits = hits.filter(function (e) { var k = e.route + '|' + e.title; if (seen[k]) return false; seen[k] = 1; return true; });
    srchRes.innerHTML = hits.length ? hits.map(function (e) { return '<a href="#' + e.route + '"><b>' + esc(e.title) + '</b>' + (e.sub ? '<span>' + esc(e.sub) + '</span>' : '') + '</a>'; }).join('') : '<p class="srch-none">' + esc(SL[lang].none) + '</p>';
  }
  function srchOpen(o) {
    if (!o) { srchIn.focus(); return; }
    srchEl.hidden = !o; srchBtn.setAttribute('aria-expanded', o);
    if (o) { menu.classList.remove('open'); srchIn.focus(); doSearch(); } else { srchIn.blur(); }
  }
  function srchLabels() { srchIn.placeholder = SL[lang].ph; srchBtn.setAttribute('aria-label', SL[lang].search); srchIn.setAttribute('aria-label', SL[lang].search); }
  srchBtn.addEventListener('click', function () { srchOpen(srchEl.hidden); });
  srchIn.addEventListener('input', doSearch);
  srchIn.addEventListener('keydown', function (e) { if (e.key === 'Escape') srchOpen(false); });
  srchRes.addEventListener('click', function (e) { if (e.target.closest('a')) { srchEl.hidden = true; srchBtn.setAttribute('aria-expanded', false); } });
  var MENU = {
    '/maps': { l: { en: "Project maps and zones", ar: "\u062e\u0631\u0627\u0626\u0637 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0648\u0627\u0644\u0645\u0646\u0627\u0637\u0642", hi: "\u092a\u094d\u0930\u094b\u091c\u0947\u0915\u094d\u091f \u092e\u093e\u0928\u091a\u093f\u0924\u094d\u0930 \u0914\u0930 \u091c\u093c\u094b\u0928", bn: "প্রকল্পের মানচিত্র ও জোন", ur: 'پراجیکٹ کے نقشے اور زونز' }, i: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>' },
    '/ro': { l: { en: 'RO (Road Opening) & TDP (Traffic Diversion Plan)', ar: '\u062a\u0635\u0627\u0631\u064a\u062d \u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642 (RO) \u0648\u062e\u0637\u0629 \u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0627\u0644\u0645\u0631\u0648\u0631\u064a\u0629 (TDP)', hi: '\u0938\u0921\u093c\u0915 \u0916\u094b\u0932\u0928\u0947 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f (RO) \u0914\u0930 \u091f\u094d\u0930\u0948\u092b\u093c\u093f\u0915 \u0921\u093e\u092f\u0935\u0930\u094d\u091c\u0928 \u092a\u094d\u0932\u093e\u0928 (TDP)', bn: "RO (Road Opening) & TDP (Traffic Diversion Plan)", ur: 'RO (سڑک کھولنا) اور TDP (ٹریفک ڈائیورژن پلان)' }, i: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>' },
    '/report': { l: { en: 'Report a Hazard', ar: '\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062e\u0637\u0631', hi: '\u0916\u0924\u0930\u0947 \u0915\u0940 \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0915\u0930\u0947\u0902', bn: "Report a Hazard", ur: 'خطرے کی رپورٹ کریں' }, i: '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><path d="M12 18v.01"/>' },
    '/documents': { l: { en: 'Documents', ar: '\u0627\u0644\u0645\u0633\u062a\u0646\u062f\u0627\u062a', hi: '\u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c', bn: "ডকুমেন্ট", ur: 'دستاویزات' }, i: '<path d="M6 3h8l4 4v14H6z"/><path d="M9 12h6M9 16h6"/>' },
    '/equipment': { l: { en: 'Equipment and certificates', ar: '\u0627\u0644\u0645\u0639\u062f\u0627\u062a \u0648\u0634\u0647\u0627\u062f\u0627\u062a\u0647\u0627', hi: '\u0909\u092a\u0915\u0930\u0923 \u0914\u0930 \u092a\u094d\u0930\u092e\u093e\u0923\u092a\u0924\u094d\u0930', bn: 'Equipment and certificates', ur: '\u0645\u0634\u06cc\u0646\u0631\u06cc \u0627\u0648\u0631 \u0633\u0631\u0679\u06cc\u0641\u06a9\u06cc\u0679\u0633' }, i: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.9 2.9l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.2a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.9-2.9l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.2a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.9-2.9l.1.1a1.7 1.7 0 001.9.3h.1a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.2a1.7 1.7 0 001 1.5 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.9 2.9l-.1.1a1.7 1.7 0 00-.3 1.9v.1a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.2a1.7 1.7 0 00-1.4 1z"/>' },
    '/permits': { l: { en: 'Permit Copies', ar: '\u0646\u0633\u062e \u0627\u0644\u062a\u0635\u0627\u0631\u064a\u062d', hi: '\u092a\u0930\u092e\u093f\u091f \u0915\u0940 \u092a\u094d\u0930\u0924\u093f\u092f\u093e\u0901', bn: "পারমিটের কপি", ur: 'پرمٹ کی کاپیاں' }, i: '<path d="M6 3h8l4 4v14H6z"/><path d="M9 14l2 2 4-4"/>' },
    '/observations': { l: { en: 'Daily Observations', ar: '\u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u064a\u0648\u0645\u064a\u0629', hi: '\u0926\u0948\u0928\u093f\u0915 \u0928\u093f\u0930\u0940\u0915\u094d\u0937\u0923', bn: "দৈনিক পর্যবেক্ষণ", ur: 'روزانہ مشاہدات' }, i: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 14l2 2 4-4"/>' },
    '/photos': { l: { en: 'Project Photos', ar: '\u0635\u0648\u0631 \u0627\u0644\u0645\u0634\u0631\u0648\u0639', hi: '\u092a\u094d\u0930\u094b\u091c\u0947\u0915\u094d\u091f \u0915\u0940 \u0924\u0938\u094d\u0935\u0940\u0930\u0947\u0902', bn: "প্রকল্পের ছবি", ur: 'پراجیکٹ کی تصاویر' }, i: '<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M21 17l-5-5-9 8"/>' },
    '/articles': { l: { en: 'Articles', ar: '\u0645\u0642\u0627\u0644\u0627\u062a', hi: 'लेख', bn: 'নিবন্ধ', ur: 'مضامین' }, i: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h8M8 17h5"/>' },
    '/ppe': { l: { en: 'PPE and stock', ar: '\u0645\u0647\u0645\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 (PPE)', hi: 'PPE and stock', bn: 'PPE and stock', ur: 'PPE اور اسٹاک' }, i: '<path d="M4 14a8 8 0 0116 0z"/><path d="M3 14h18v3H3z"/><path d="M12 6v4"/>' },
    '/tbt': { l: { en: 'Toolbox Talks', ar: '\u0627\u062c\u062a\u0645\u0627\u0639\u0627\u062a \u0627\u0644\u0633\u0644\u0627\u0645\u0629', hi: '\u091f\u0942\u0932\u092c\u0949\u0915\u094d\u0938 \u091f\u0949\u0915', bn: "Toolbox Talks", ur: 'ٹول باکس ٹاکس' }, i: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>' },
    '/reporting': { l: { en: 'Reporting', ar: '\u0627\u0644\u0625\u0628\u0644\u0627\u063a', hi: '\u0930\u093f\u092a\u094b\u0930\u094d\u091f\u093f\u0902\u0917', bn: "রিপোর্টিং", ur: 'رپورٹنگ' }, i: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>' },
    '/suggest': { l: { en: 'Your Suggestions', ar: '\u0631\u0623\u064a\u0643 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0643', hi: '\u0906\u092a\u0915\u0947 \u0938\u0941\u091d\u093e\u0935', bn: "আপনার পরামর্শ", ur: 'آپ کی تجاویز' }, i: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>' },
    '/quiz': { l: { en: 'Test Your Safety Knowledge', ar: '\u0627\u062e\u062a\u0628\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u0643', hi: '\u0905\u092a\u0928\u0940 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u092a\u0930\u0916\u0947\u0902', bn: '\u0986\u09aa\u09a8\u09be\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u099c\u09cd\u099e\u09be\u09a8 \u09af\u09be\u099a\u09be\u0987 \u0995\u09b0\u09c1\u09a8', ur: 'اپنے حفاظتی علم کی جانچ کریں' }, i: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.7-2.5 2-2.5 4"/><path d="M12 17v.01"/>' },
    '/contact': { l: { en: 'Contact Us', ar: '\u0627\u062a\u0635\u0644 \u0628\u0646\u0627', hi: '\u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u0947\u0902', bn: "যোগাযোগ করুন", ur: 'ہم سے رابطہ کریں' }, i: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>' }
  };
  function render() {
    var t = S.T[lang], r = route();
    if (r === '/plant') { location.replace('#/documents'); return; }
    if (r === '/tdp') { location.replace('#/ro'); return; }
    if (r === '/policies') { location.replace('#/documents'); return; }
    document.documentElement.lang = lang; document.documentElement.dir = (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr';
    document.getElementById('brand-text').textContent = t.navAbout;
    document.getElementById('burger-label').textContent = t.menu;
    srchLabels();
    srchEl.hidden = false; srchBtn.setAttribute('aria-expanded', 'true');
    if (!srchEl.hidden) doSearch();
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
    var items = [['/', t.navAbout, false], ['/report', t.navReportShort, false], ['/suggest', '', false], ['/maps', '', false], ['/articles', '', false], ['/ppe', '', false], ['/quiz', '', false]].concat(t.sections.map(function (s) { return [s[0], s[1], true]; }), [['/contact', t.navContact, false]]);
    var ord = ['/ro', '/tdp', '/report', '/documents', '/equipment', '/permits', '/observations', '/photos', '/maps', '/tbt', '/quiz', '/ppe', '/articles', '/contact', '/suggest'];
    items = items.filter(function (i) { return i[0] !== '/'; }).sort(function (x, y) { return ord.indexOf(x[0]) - ord.indexOf(y[0]); });
    menu.setAttribute('aria-label', t.navLabel);
    items = items.filter(function (i) { return i[0] !== '/tdp'; });
    var rp = false; items = items.map(function (i) { if (i[0] === '/report' || i[0] === '/observations') { if (rp) return null; rp = true; return ['/reporting', '', false]; } return i; }).filter(Boolean);
    var cur = r === '/tdp' ? '/ro' : (r === '/report' || r === '/observations') ? '/reporting' : r;
    menu.innerHTML = items.map(function (i) { var m = MENU[i[0]]; return '<a href="#' + i[0] + '"' + (i[0] === cur ? ' class="cur"' : '') + '><svg class="mi" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + m.i + '</svg><span>' + esc(m.l[lang] || m.l.en) + '</span></a>'; }).join('');
    var body, sec = t.sections.filter(function (s) { return s[0] === r; })[0];
    if (r === '/suggest') body = suggestPage(t);
    else if (r === '/reporting') body = reportingPage(t);
    else if (r === '/report') body = report(t);
    else if (r === '/contact') body = contact(t);
    else if (r === '/maps') body = mapsPage(t);
    else if (r === '/articles') body = articlesPage(t);
    else if (r === '/ppe') body = ppePage(t);
    else if (r === '/quiz') body = window.HSEQuiz.page(lang);
    else if (sec) body = (r === '/tbt' ? tbt(t, sec) : section(t, sec));
    else body = home(t);
    document.body.classList.toggle('is-home', body === undefined ? false : (!(r === '/report' || r === '/reporting' || r === '/suggest' || r === '/contact' || r === '/maps' || r === '/quiz' || sec))); app.innerHTML = body; var _fh = app.querySelector('h1,h2'); if (_fh) { _fh.setAttribute('tabindex', '-1'); _fh.focus({ preventScroll: true }); } var _sk = document.getElementById('skip'); if (_sk) _sk.textContent = ({ en: 'Skip to main content', ar: 'تخط إلى المحتوى الرئيسي', hi: 'मुख्य सामग्री पर जाएं', bn: 'মূল বিষয়বস্তুতে যান', ur: 'مرکزی مواد پر جائیں' })[lang] || 'Skip to main content'; startShow(); if (r === '/quiz') window.HSEQuiz.mount(lang);
    var ft = document.getElementById('foot'); ft.textContent = t.closing; var la = document.createElement('a'); la.href = S.linkedinUrl; la.target = '_blank'; la.rel = 'noopener'; la.setAttribute('aria-label', t.linkedin); la.title = t.linkedin; la.innerHTML = '<span class="fu">' + esc({ en: 'Follow us', ar: '\u062a\u0627\u0628\u0639\u0646\u0627', hi: '\u0939\u092e\u0947\u0902 \u092b\u093c\u0949\u0932\u094b \u0915\u0930\u0947\u0902', bn: "আমাদের ফলো করুন" }[lang] || 'Follow us') + '</span><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2"/><path fill="#fff" d="M6.9 9.6h2.6V18H6.9zM8.2 5.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11 9.6h2.5v1.2c.4-.7 1.3-1.4 2.7-1.4 2.7 0 3.2 1.8 3.2 4.1V18h-2.6v-3.9c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2V18H11z"/></svg>'; la.className = 'foot-li'; ft.appendChild(la);
    var dq = document.getElementById('doc-q'); if (dq) dq.addEventListener('input', function () {
      var q = norm(dq.value).split(/\s+/).filter(Boolean), any = false;
      app.querySelectorAll('#doc-groups .ro-doc').forEach(function (c) { var ok = q.every(function (w) { return c.dataset.hay.indexOf(w) > -1; }); c.hidden = !ok; if (ok) any = true; });
      app.querySelectorAll('#doc-groups .dgrp').forEach(function (g) { g.hidden = !g.querySelector('.ro-doc:not([hidden])'); });
      document.getElementById('doc-none').hidden = any;
    });
    var tz = document.getElementById('tdp-zone'); if (tz) tz.addEventListener('input', function () { document.getElementById('tdp-list').innerHTML = tdpCards(t, tz.value); var rs = document.getElementById('ro-sec'); if (rs) rs.style.display = tz.value.trim() ? 'none' : ''; });
    var rz = document.getElementById('ro-zone'); if (rz) rz.addEventListener('input', function () { document.getElementById('ro-list').innerHTML = roCards(t, rz.value); var ts = document.querySelector('.tdp-sec'); if (ts) ts.style.display = rz.value.trim() ? 'none' : ''; });
    var ep = document.getElementById('eq-plate'); if (ep) ep.addEventListener('input', function () { document.getElementById('eq-list').innerHTML = eqCards(t, ep.value); });
    var ef = document.getElementById('eq-fl'); if (ef) ef.addEventListener('click', function (e) { var b = e.target.closest('[data-ef]'); if (!b) return; eqF = b.dataset.ef; Array.prototype.forEach.call(ef.querySelectorAll('button'), function (x) { var on = x === b; x.className = on ? 'on' : ''; x.setAttribute('aria-pressed', on); }); document.getElementById('eq-list').innerHTML = eqCards(t, ep ? ep.value : ''); });
    var oq = document.getElementById('op-q'); if (oq) oq.addEventListener('input', function () { document.getElementById('op-list').innerHTML = opCards(t, oq.value); });
    var ofl = document.getElementById('op-fl'); if (ofl) ofl.addEventListener('click', function (e) { var b = e.target.closest('[data-of]'); if (!b) return; opF = b.dataset.of; Array.prototype.forEach.call(ofl.querySelectorAll('button'), function (x) { var on = x === b; x.className = on ? 'on' : ''; x.setAttribute('aria-pressed', on); }); document.getElementById('op-list').innerHTML = opCards(t, oq ? oq.value : ''); });
    var fl = document.getElementById('ro-fl'); if (fl) fl.addEventListener('click', function (e) { var b = e.target.closest('[data-rf]'); if (!b) return; roF = b.dataset.rf; Array.prototype.forEach.call(fl.querySelectorAll('button'), function (x) { var on = x === b; x.className = on ? 'on' : ''; x.setAttribute('aria-pressed', on); }); document.getElementById('ro-list').innerHTML = roCards(t, rz ? rz.value : ''); });
    var zoomList = Array.prototype.slice.call(app.querySelectorAll('img[data-zoom]'));
    (function () { var st = document.querySelector('.stick'); if (st) document.documentElement.style.setProperty('--stk', Math.round(st.getBoundingClientRect().height) + 'px'); })();
    app.querySelectorAll('[data-mapgo]').forEach(function (b) { b.addEventListener('click', function () { var e = document.getElementById('map-a' + b.dataset.mapgo); if (e) e.scrollIntoView({ behavior: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }); });
    zoomList.forEach(function (im, i) { im.addEventListener('click', function () { openViewer(t, zoomList, i); }); });
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { lang = b.dataset.lang; localStorage.setItem('hse-lang', lang); render(); }); });
  document.getElementById('burger').addEventListener('click', function () { srchEl.hidden = true; var o = menu.classList.toggle('open'); this.setAttribute('aria-expanded', o); });
  function closeMenu() { menu.classList.remove('open'); document.getElementById('burger').setAttribute('aria-expanded', 'false'); }
  document.addEventListener('click', function (e) { if (menu.classList.contains('open') && !e.target.closest('#menu, #burger')) closeMenu(); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.getElementById('home-btn').addEventListener('click', function () { closeMenu(); srchEl.hidden = true; window.scrollTo(0, 0); });
  window.addEventListener('resize', function () { var st = document.querySelector('.stick'); if (st) document.documentElement.style.setProperty('--stk', Math.round(st.getBoundingClientRect().height) + 'px'); });
  /* v185: collapse the logo strip when scrolling down, restore on scroll up */
  var _lastY = window.scrollY || 0, _tm = null;
  function _applyLogo() {
    _tm = null;
    var y = window.scrollY || 0;
    if (y > 140 && y > _lastY + 4) document.body.classList.add('hide-logo');
    else if (y < _lastY - 4 || y <= 80) document.body.classList.remove('hide-logo');
    _lastY = y;
    var st = document.querySelector('.stick'); if (st) document.documentElement.style.setProperty('--stk', Math.round(st.getBoundingClientRect().height) + 'px');
  }
  window.addEventListener('scroll', function () {
    if (_tm) clearTimeout(_tm);
    _tm = setTimeout(_applyLogo, 150);
  }, { passive: true });
  window.addEventListener('hashchange', function () { closeMenu(); render(); window.scrollTo(0, 0); });
  render();
})();

/* Intro videos: assets/video-en.mp4 (EN, and HI until a Hindi cut exists), assets/video-ar.mp4 (AR) */
(function () {
  var VT = {
    en: ['HSE introduction video', 'Close', ''],
    ar: ['\u0634\u0627\u0647\u062f: \u0627\u0644\u062a\u0639\u0631\u064a\u0641 \u0628\u0642\u0633\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u0629', '\u0625\u063a\u0644\u0627\u0642', ''],
    hi: ['\u0935\u0940\u0921\u093f\u092f\u094b \u0926\u0947\u0916\u0947\u0902: HSE \u092a\u0930\u093f\u091a\u092f', '\u092c\u0902\u0926 \u0915\u0930\u0947\u0902', '\u092f\u0939 \u0935\u0940\u0921\u093f\u092f\u094b \u0905\u0902\u0917\u094d\u0930\u0947\u091c\u093c\u0940 \u092e\u0947\u0902 \u0939\u0948\u0964'], bn: ["ভিডিও দেখুন: HSE পরিচিতি", "বন্ধ করুন", "এই ভিডিওটি ইংরেজিতে।"]
  };
  function L() { return VT[document.documentElement.lang] || VT.en; }
  function src() { var ar = document.documentElement.lang === 'ar'; return { v: 'assets/video-' + (ar ? 'ar' : 'en') + '.mp4?v=208', p: 'assets/video-' + (ar ? 'ar' : 'en') + '-poster.jpg?v=208' }; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var btn = document.getElementById('vid-btn'), box = null;
  function labels() { var l = L(); btn.setAttribute('aria-label', l[0]); btn.title = l[0]; if (box) { box.querySelector('h2').textContent = l[0]; box.querySelector('button').textContent = l[1]; } }
  function close() { if (!box) return; var v = box.querySelector('video'); v.pause(); box.remove(); box = null; btn.focus(); }
  btn.addEventListener('click', function () {
    if (box) return; var l = L(), s = src();
    box = document.createElement('div'); box.className = 'vid-modal'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<div class="vid-in"><h2></h2><video controls playsinline preload="metadata" poster="' + s.p + '" src="' + s.v + '"></video>' + (l[2] ? '<p class="vid-note">' + esc(l[2]) + '</p>' : '') + '<button type="button"></button></div>';
    document.body.appendChild(box); labels();
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    box.querySelector('button').addEventListener('click', close);
    box.querySelector('video').play().catch(function () {});
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  labels();
})();
/* v77 dark mode toggle */
(function () {
  var b = document.getElementById('theme-btn'); if (!b) return;
  var L = { en: ['Dark mode', 'Light mode'], ar: ['\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064a\u0644\u064a', '\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0646\u0647\u0627\u0631\u064a'], hi: ['\u0921\u093e\u0930\u094d\u0915 \u092e\u094b\u0921', '\u0932\u093e\u0907\u091f \u092e\u094b\u0921'], bn: ["ডার্ক মোড", "লাইট মোড"] };
  var root = document.documentElement;
  function lab() { var l = L[root.getAttribute('lang')] || L.en, t = l[root.classList.contains('dark') ? 1 : 0]; b.setAttribute('aria-label', t); b.title = t; b.setAttribute('aria-pressed', root.classList.contains('dark') ? 'true' : 'false'); }
  b.addEventListener('click', function () { var d = root.classList.toggle('dark'); try { localStorage.setItem('hse-theme', d ? 'dark' : 'light'); } catch (e) {} lab(); });
  new MutationObserver(lab).observe(root, { attributes: true, attributeFilter: ['lang'] }); lab();
})();
/* v82 PWA: register the light shell cache (no notifications, no background work) */
if ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); }); }
/* v83 install the app: native prompt on Android, steps popup on iPhone, hidden when already installed */
(function () {
  var IT = {en: ['Install the app','Install on iPhone','Tap the Share button','then choose "Add to Home Screen"','then tap "Add"','Close'],ar: ['\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642','\u0627\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0627\u0644\u0622\u064a\u0641\u0648\u0646','\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629','\u062b\u0645 \u0627\u062e\u062a\u0631 "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"','\u062b\u0645 \u0627\u0636\u063a\u0637 "\u0625\u0636\u0627\u0641\u0629"','\u0625\u063a\u0644\u0627\u0642'],hi: ['\u0910\u092a \u0907\u0902\u0938\u094d\u091f\u0949\u0932 \u0915\u0930\u0947\u0902','iPhone \u092a\u0930 \u0907\u0902\u0938\u094d\u091f\u0949\u0932 \u0915\u0930\u0947\u0902','\u0936\u0947\u092f\u0930 \u092c\u091f\u0928 \u0926\u092c\u093e\u090f\u0901','\u092b\u093f\u0930 "Add to Home Screen" \u091a\u0941\u0928\u0947\u0902','\u092b\u093f\u0930 "Add" \u0926\u092c\u093e\u090f\u0901','\u092c\u0902\u0926 \u0915\u0930\u0947\u0902'], bn: ["অ্যাপ ইনস্টল করুন", "iPhone-এ ইনস্টল করুন", "শেয়ার বাটনে চাপ দিন", "তারপর \"Add to Home Screen\" বেছে নিন", "তারপর \"Add\"-এ চাপ দিন", "বন্ধ করুন"]};
  var AT = {en: ['Install on Android','Tap the menu button in Chrome','then choose "Install app" or "Add to Home screen"','then tap "Install"'],ar: ['\u0627\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0623\u0646\u062f\u0631\u0648\u064a\u062f','\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0632\u0631 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0641\u064a \u0643\u0631\u0648\u0645','\u062b\u0645 \u0627\u062e\u062a\u0631 "\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642" \u0623\u0648 "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"','\u062b\u0645 \u0627\u0636\u063a\u0637 "\u062a\u062b\u0628\u064a\u062a"'],hi: ['Android \u092a\u0930 \u0907\u0902\u0938\u094d\u091f\u0949\u0932 \u0915\u0930\u0947\u0902','Chrome \u092e\u0947\u0902 \u092e\u0947\u0928\u094d\u092f\u0942 \u092c\u091f\u0928 \u0926\u092c\u093e\u090f\u0901','\u092b\u093f\u0930 "\u0910\u092a \u0907\u0902\u0938\u094d\u091f\u0949\u0932 \u0915\u0930\u0947\u0902" \u092f\u093e "\u0939\u094b\u092e \u0938\u094d\u0915\u094d\u0930\u0940\u0928 \u092a\u0930 \u091c\u094b\u0921\u093c\u0947\u0902" \u091a\u0941\u0928\u0947\u0902','\u092b\u093f\u0930 "\u0907\u0902\u0938\u094d\u091f\u0949\u0932 \u0915\u0930\u0947\u0902" \u0926\u092c\u093e\u090f\u0901'], bn: ["Android-এ ইনস্টল করুন", "Chrome-এ মেনু বাটনে চাপ দিন", "তারপর \"Install app\" বা \"Add to Home screen\" বেছে নিন", "তারপর \"Install\"-এ চাপ দিন"]};
  var menu = document.getElementById('menu'), root = document.documentElement, dp = null;
  if (!menu) return;
  var standalone = function () { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; };
  var ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var tl = function () { return IT[root.getAttribute('lang')] || IT.en; };
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); dp = e; sync(); });
  window.addEventListener('appinstalled', function () { dp = null; sync(); });
  function sync() {
    var el = document.getElementById('inst'), want = !standalone();
    if (!want) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('a'); el.id = 'inst'; el.setAttribute('role', 'button'); el.tabIndex = 0;
      el.innerHTML = '<svg class="mi" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7.5v7M9 12l3 3 3-3"/></svg><span></span>';
      menu.appendChild(el);
    }
    el.lastChild.textContent = tl()[0];
  }
  function sheet(isIos) {
    var t = tl(), A = AT[root.getAttribute('lang')] || AT.en, d = document.createElement('div'); d.className = 'inst-pop'; d.setAttribute('role', 'dialog');
    var dots = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
    var share = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
    var plus = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';
    var h1 = isIos ? t[1] : A[0], s1 = isIos ? share : dots, x1 = isIos ? t[2] : A[1], x2 = isIos ? t[3] : A[2], x3 = isIos ? t[4] : A[3], c3 = isIos ? 'Add' : 'Install', ar = isIos ? '&#8595;' : '&#8593;';
    d.innerHTML = '<div class="inst-card"><h3>' + h1 + '</h3><ol><li><span class="ii">1</span><span class="it">' + s1 + '</span><span>' + x1 + '</span></li><li><span class="ii">2</span><span class="it">' + plus + '</span><span>' + x2 + '</span></li><li><span class="ii">3</span><span class="it"><b>' + c3 + '</b></span><span>' + x3 + '</span></li></ol><div class="inst-arrow" aria-hidden="true">' + ar + '</div><button type="button">' + t[5] + '</button></div>';
    d.addEventListener('click', function (e) { if (e.target === d || e.target.tagName === 'BUTTON') d.remove(); });
    document.body.appendChild(d);
  }
  menu.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('#inst'); if (!el) return; e.preventDefault();
    if (dp) { var p = dp; dp = null; p.prompt(); p.userChoice.then(function () { sync(); }, function () {}); sync(); } else sheet(ios);
  });
  menu.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'inst') { e.preventDefault(); e.target.click(); } });
  new MutationObserver(function () { if (!document.getElementById('inst')) sync(); else if (menu.lastElementChild.id !== 'inst') menu.appendChild(document.getElementById('inst')); }).observe(menu, { childList: true });
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['lang'] });
  sync();
})();
/* v85 one Share tile: popup to choose App or Website, then Android or iPhone; native share sheet, copy-link fallback */
(function () {
  var ST = {en: {tile:'Share',h1:'What do you want to share?',app:'The app',web:'The website',h2:'Which phone?',and_:'Android',ios:'iPhone',back:'Back',close:'Close',copied:'Link copied',title:'HSE RF002',tweb:'HSE Department website - MRTC AKTOR JV, Project RF002',tand:'HSE RF002 app (MRTC AKTOR JV). To install on Android: open the link in Chrome, tap the menu, then tap "Install the app".',tios:'HSE RF002 app (MRTC AKTOR JV). To install on iPhone: open the link in Safari, tap Share, then "Add to Home Screen".'},ar: {tile:'\u0645\u0634\u0627\u0631\u0643\u0629',h1:'\u0645\u0627\u0630\u0627 \u062a\u0631\u064a\u062f \u0623\u0646 \u062a\u0634\u0627\u0631\u0643\u061f',app:'\u0627\u0644\u062a\u0637\u0628\u064a\u0642',web:'\u0627\u0644\u0645\u0648\u0642\u0639',h2:'\u0623\u064a \u0647\u0627\u062a\u0641\u061f',and_:'\u0623\u0646\u062f\u0631\u0648\u064a\u062f',ios:'\u0622\u064a\u0641\u0648\u0646',back:'\u0631\u062c\u0648\u0639',close:'\u0625\u063a\u0644\u0627\u0642',copied:'\u062a\u0645 \u0646\u0633\u062e \u0627\u0644\u0631\u0627\u0628\u0637',title:'HSE RF002',tweb:'\u0645\u0648\u0642\u0639 \u0642\u0633\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0648\u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0628\u064a\u0626\u0629 - MRTC AKTOR JV\u060c \u0645\u0634\u0631\u0648\u0639 RF002',tand:'\u062a\u0637\u0628\u064a\u0642 HSE RF002 (MRTC AKTOR JV). \u0644\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0623\u0646\u062f\u0631\u0648\u064a\u062f: \u0627\u0641\u062a\u062d \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064a \u0643\u0631\u0648\u0645\u060c \u0627\u0636\u063a\u0637 \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u060c \u062b\u0645 \u0627\u0636\u063a\u0637 "\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642".',tios:'\u062a\u0637\u0628\u064a\u0642 HSE RF002 (MRTC AKTOR JV). \u0644\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0622\u064a\u0641\u0648\u0646: \u0627\u0641\u062a\u062d \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064a \u0633\u0641\u0627\u0631\u064a\u060c \u0627\u0636\u063a\u0637 \u0645\u0634\u0627\u0631\u0643\u0629\u060c \u062b\u0645 "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629".'},hi: {tile:'\u0936\u0947\u092f\u0930 \u0915\u0930\u0947\u0902',h1:'\u0915\u094d\u092f\u093e \u0936\u0947\u092f\u0930 \u0915\u0930\u0928\u093e \u0939\u0948?',app:'\u0910\u092a',web:'\u0935\u0947\u092c\u0938\u093e\u0907\u091f',h2:'\u0915\u094c\u0928 \u0938\u093e \u092b\u093c\u094b\u0928?',and_:'Android',ios:'iPhone',back:'\u0935\u093e\u092a\u0938',close:'\u092c\u0902\u0926 \u0915\u0930\u0947\u0902',copied:'\u0932\u093f\u0902\u0915 \u0915\u0949\u092a\u0940 \u0939\u094b \u0917\u092f\u093e',title:'HSE RF002',tweb:'HSE \u0935\u093f\u092d\u093e\u0917 \u0915\u0940 \u0935\u0947\u092c\u0938\u093e\u0907\u091f - MRTC AKTOR JV, \u092a\u094d\u0930\u094b\u091c\u0947\u0915\u094d\u091f RF002',tand:'HSE RF002 \u0910\u092a (MRTC AKTOR JV)\u0964 Android \u092a\u0930 \u0907\u0902\u0938\u094d\u091f\u0949\u0932 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f: \u0932\u093f\u0902\u0915 Chrome \u092e\u0947\u0902 \u0916\u094b\u0932\u0947\u0902, \u092e\u0947\u0928\u094d\u092f\u0942 \u0926\u092c\u093e\u090f\u0901, \u092b\u093f\u0930 "\u0910\u092a \u0907\u0902\u0938\u094d\u091f\u0949\u0932 \u0915\u0930\u0947\u0902" \u0926\u092c\u093e\u090f\u0901\u0964',tios:'HSE RF002 \u0910\u092a (MRTC AKTOR JV)\u0964 iPhone \u092a\u0930 \u0907\u0902\u0938\u094d\u091f\u0949\u0932 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f: \u0932\u093f\u0902\u0915 Safari \u092e\u0947\u0902 \u0916\u094b\u0932\u0947\u0902, Share \u0926\u092c\u093e\u090f\u0901, \u092b\u093f\u0930 "Add to Home Screen" \u091a\u0941\u0928\u0947\u0902\u0964'}, bn: {tile: "শেয়ার করুন", h1: "কী শেয়ার করতে চান?", app: "অ্যাপ", web: "ওয়েবসাইট", h2: "কোন ফোন?", and_: "Android", ios: "iPhone", back: "পেছনে", close: "বন্ধ করুন", copied: "লিংক কপি হয়েছে", title: "HSE RF002", tweb: "HSE বিভাগের ওয়েবসাইট - MRTC AKTOR JV, প্রকল্প RF002", tand: "HSE RF002 অ্যাপ (MRTC AKTOR JV)। Android-এ ইনস্টল করতে: লিংকটি Chrome-এ খুলুন, মেনুতে চাপ দিন, তারপর \"Install app\"-এ চাপ দিন।", tios: "HSE RF002 অ্যাপ (MRTC AKTOR JV)। iPhone-এ ইনস্টল করতে: লিংকটি Safari-তে খুলুন, Share-এ চাপ দিন, তারপর \"Add to Home Screen\" বেছে নিন।"}};
  var menu = document.getElementById('menu'), root = document.documentElement; if (!menu) return;
  var tl = function () { return ST[root.getAttribute('lang')] || ST.en; };
  var url = function () { return location.origin + location.pathname; };
  function sync() {
    var el = document.getElementById('shr'), inst = document.getElementById('inst');
    if (!el) {
      el = document.createElement('a'); el.id = 'shr'; el.className = 'shr'; el.setAttribute('role', 'button'); el.tabIndex = 0;
      el.innerHTML = '<svg class="mi" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.2 10.8l6.6-3.6M8.2 13.2l6.6 3.6"/></svg><span></span>';
      menu.insertBefore(el, inst || null);
    }
    el.lastChild.textContent = tl().tile;
  }
  function toast(msg) {
    var o = document.getElementById('shr-toast'); if (o) o.remove();
    var d = document.createElement('div'); d.id = 'shr-toast'; d.setAttribute('role', 'status'); d.textContent = msg; document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2200);
  }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, no) { var x = document.createElement('textarea'); x.value = text; x.style.position = 'fixed'; x.style.opacity = '0'; document.body.appendChild(x); x.select(); var r = false; try { r = document.execCommand('copy'); } catch (e) {} x.remove(); r ? ok() : no(); });
  }
  function doShare(text) {
    var t = tl();
    if (navigator.share) navigator.share({ title: t.title, text: text, url: url() }).catch(function () {});
    else copy(url()).then(function () { toast(t.copied); }, function () { toast(url()); });
  }
  function popup() {
    var d = document.createElement('div'); d.className = 'inst-pop shr-pop'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    var card = document.createElement('div'); card.className = 'inst-card'; d.appendChild(card);
    function btn(label, cls, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = label; b.addEventListener('click', fn); return b; }
    function step1() {
      var t = tl(); card.innerHTML = ''; var h = document.createElement('h3'); h.textContent = t.h1; card.appendChild(h);
      var row = document.createElement('div'); row.className = 'shr-opts';
      row.appendChild(btn(t.app, 'shr-big', step2)); row.appendChild(btn(t.web, 'shr-big', function () { d.remove(); doShare(t.tweb); }));
      card.appendChild(row); card.appendChild(btn(t.close, 'shr-sec', function () { d.remove(); }));
    }
    function step2() {
      var t = tl(); card.innerHTML = ''; var h = document.createElement('h3'); h.textContent = t.h2; card.appendChild(h);
      var row = document.createElement('div'); row.className = 'shr-opts';
      row.appendChild(btn(t.and_, 'shr-big', function () { d.remove(); doShare(t.tand); })); row.appendChild(btn(t.ios, 'shr-big', function () { d.remove(); doShare(t.tios); }));
      card.appendChild(row); card.appendChild(btn(t.back, 'shr-sec', step1));
    }
    d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
    document.body.appendChild(d); step1();
  }
  menu.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('#shr'); if (!el) return; e.preventDefault(); popup(); });
  menu.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'shr') { e.preventDefault(); e.target.click(); } });
  new MutationObserver(function () { if (!document.getElementById('shr')) sync(); }).observe(menu, { childList: true });
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['lang'] });
  sync();
})();
/* v91 section banners */
(function () {
  var app = document.getElementById('app'), busy = false;
  function wrap() {
    if (busy) return; busy = true;
    var s = app.querySelector('section.blk');
    if (s && !s.querySelector(':scope > .ban')) {
      var lb = s.querySelector(':scope > p.label'), h = s.querySelector(':scope > h2');
      if (lb && h && lb.nextElementSibling === h) { var d = document.createElement('div'); d.className = 'ban'; s.insertBefore(d, lb); d.appendChild(lb); d.appendChild(h); }
    }
    busy = false;
  }
  new MutationObserver(wrap).observe(app, { childList: true });
  wrap();
})();

/* v109 direct send */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('#sg-direct'); if (!b || b.disabled) return;
  var ta = document.getElementById('sg-text'), txt = (ta.value || '').trim(), m = document.getElementById('sg-msg');
  if (!txt) { alert(b.getAttribute('data-empty')); ta.focus(); return; }
  b.disabled = true; m.className = 'sg-msg'; m.textContent = b.getAttribute('data-busy');
  fetch('https://ntfy.sh/hse-rf002-sug-4kvzcfzw87td28zpf0o83rxkr3x4', { method: 'POST', body: txt }).then(function (r) {
    if (!r.ok) throw new Error('http ' + r.status);
    m.className = 'sg-msg ok'; m.textContent = b.getAttribute('data-ok'); ta.value = '';
  }).catch(function () {
    if (window.HSEOff) { window.HSEOff.queue(txt); m.className = 'sg-msg ok'; m.textContent = window.HSEOff.msg('q'); ta.value = ''; } else { m.className = 'sg-msg err'; m.textContent = b.getAttribute('data-err'); }
  }).then(function () { b.disabled = false; });
});
