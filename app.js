(function () {
  /* v77 always open on Home when the page is opened or reloaded fresh */
  /* v160 a link that names a known section opens it; reloads, other hashes and plain opens still go to Home */
  var DEEP = /^#\/(ro-reference|ro|tdp|report|reporting|documents|equipment|permits|observations|photos|maps|tbt|quiz|ppe|msds|plan-people|plan-principle-[1-4]|plan-training|plan-hazard|contact|suggest|articles(\/[a-z0-9-]+)?)$/;
  var navT = ''; try { navT = performance.getEntriesByType('navigation')[0].type; } catch (e) {}
  if (location.hash && location.hash !== "#/" && !(navT === 'navigate' && DEEP.test(location.hash))) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { location.hash = "#/"; } }
  var S = window.SITE, app = document.getElementById('app'), menu = document.getElementById('menu');
  var lang = localStorage.getItem('hse-lang') === 'ar' ? 'ar' : 'en';
  var inside = true;
  var sections = function (t) { return t.sections; };
  function capOf(src) { var c = S.captions && S.captions[src]; return c && typeof c === 'object' ? (c[lang] || c.en) : c; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function route() { var h = location.hash.replace(/^#/, '') || '/'; return h; }
  function sha(s) { var b = new TextEncoder().encode(s); return crypto.subtle.digest('SHA-256', b).then(function (d) { return Array.from(new Uint8Array(d)).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }

  function head(t) {
    return '<section class="hero" style="background-image:linear-gradient(rgba(10,30,60,.35),rgba(10,30,60,.78)),url(assets/photo-million-manhours.jpg?v=256)"><div class="hero-in"><h1>' + esc(t.title) + '</h1><p>' + esc(t.heroTag) + '</p></div></section>' +
      '<div class="head"><p class="fact">' + esc(t.fact) + '</p><p>' + esc(t.intro) + '</p></div>';
  }
  var slideTimer = null;
  function welcomeSlide() { var W = { en: ['Welcome to the HSE Department website \u2013 MRTC AKTOR JV', 'Project No. RF002', 'ltr'], ar: ['\u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0643\u0645 \u0641\u064a \u0645\u0648\u0642\u0639 \u0642\u0633\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0648\u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0628\u064a\u0626\u0629 \u2013 MRTC AKTOR JV', '\u0645\u0634\u0631\u0648\u0639 \u0631\u0642\u0645 RF002', 'rtl'] }[lang] || null; W = W || ['Welcome to the HSE Department website \u2013 MRTC AKTOR JV', 'Project No. RF002', 'ltr']; return '<div class="sl on sl-welcome" dir="' + W[2] + '" lang="' + lang + '"><div class="wel-in"><span class="wel-bar"></span><h2 class="wel-h">' + W[0] + '</h2><p class="wel-s">' + W[1] + '</p></div></div>'; }
  /* v293 (Ali, 31 Dec 2026): the hero banner already shows the team photo, so the carousel below it must not repeat the same photo */
  var HERO_PHOTO = 'assets/photo-million-manhours.jpg';
  function home(t) {
    var HE = window.__homeExtra(lang);
    var sl = (S.slides || []).filter(function (src) { return src !== HERO_PHOTO; });
    var show = !sl.length ? '' : '<section class="show" aria-roledescription="carousel" aria-label="' + esc(t.title) + '"><h1 class="show-title">' + esc(({ en: 'HSE \u2013 Safety First, Everyone\u2019s Responsibility', ar: 'HSE \u2013 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0623\u0648\u0644\u0627\u064b\u060c \u0645\u0633\u0624\u0648\u0644\u064a\u0629 \u0627\u0644\u062c\u0645\u064a\u0639' })[lang] || ({ en: 'HSE \u2013 Safety First, Everyone\u2019s Responsibility' }).en) + '</h1><div class="show-box" id="show-box">' +
      sl.map(function (src, n) { return '<div class="sl" style="--bg:url(' + src.replace('assets/', 'assets/blur/') + ')"><img decoding="async" ' + (n ? 'data-src="' : 'src="') + src + '" alt="' + esc(capOf(src) || (t.photoAlt + ' ' + (n + 1))) + '"></div>'; }).join('') +
      '</div><p class="show-cap" id="show-cap">' + '' + '</p>' + (sl.length > 1 ? '<div class="show-dots" id="show-dots">' + (function () { var dn = Math.min(sl.length, 7), out = ''; for (var i = 0; i < dn; i++) { var n = Math.floor(i * sl.length / dn); out += '<button type="button" data-n="' + n + '" aria-label="' + (i + 1) + ' / ' + dn + '"' + (i ? '' : ' class="on"') + '></button>'; } return out; })() + '</div>' : '') + '</section>';
    return HE.hero + /* icon grid removed (Ali, 1 Dec 2026): hamburger menu is the navigation */ show + HE.rest;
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
  var VL = { en: ['Previous', 'Next', 'Download'], ar: ['\u0627\u0644\u0633\u0627\u0628\u0642', '\u0627\u0644\u062a\u0627\u0644\u064a', '\u062a\u062d\u0645\u064a\u0644'] };
  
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
  var SGT = {"en": ["Your Suggestions", "Have an idea to make our work safer? Write it below, in any language.", "Type your suggestion here...", "Send on WhatsApp", "This opens WhatsApp with your message ready to send to the HSE officer. Your WhatsApp number will be visible to him.", "Please write your suggestion first."], "ar": ["\u0631\u0623\u064a\u0643 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0643", "\u0647\u0644 \u0644\u062f\u064a\u0643 \u0641\u0643\u0631\u0629 \u062a\u062c\u0639\u0644 \u0627\u0644\u0639\u0645\u0644 \u0623\u0643\u062b\u0631 \u0623\u0645\u0627\u0646\u064b\u0627\u061f \u0627\u0643\u062a\u0628\u0647\u0627 \u0647\u0646\u0627 \u0628\u0623\u064a \u0644\u063a\u0629 \u062a\u0641\u0636\u0644\u0647\u0627.", "\u0627\u0643\u062a\u0628 \u0627\u0642\u062a\u0631\u0627\u062d\u0643 \u0647\u0646\u0627...", "\u0625\u0631\u0633\u0627\u0644 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628", "\u0633\u064a\u0641\u062a\u062d \u0648\u0627\u062a\u0633\u0627\u0628 \u0648\u0631\u0633\u0627\u0644\u062a\u0643 \u062c\u0627\u0647\u0632\u0629 \u0644\u0644\u0625\u0631\u0633\u0627\u0644 \u0625\u0644\u0649 \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0633\u0644\u0627\u0645\u0629. \u0633\u064a\u0638\u0647\u0631 \u0631\u0642\u0645 \u0648\u0627\u062a\u0633\u0627\u0628 \u0627\u0644\u062e\u0627\u0635 \u0628\u0643 \u0644\u0647.", "\u0627\u0643\u062a\u0628 \u0627\u0642\u062a\u0631\u0627\u062d\u0643 \u0623\u0648\u0644\u064b\u0627."]};
  
  var SGD = {"en": ["Send", "Thank you! Your suggestion was sent.", "Sorry, it could not be sent right now. Please try again in a moment.", "Sending..."], "ar": ["\u0625\u0631\u0633\u0627\u0644", "\u0634\u0643\u0631\u064b\u0627 \u0644\u0643! \u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0642\u062a\u0631\u0627\u062d\u0643.", "\u0639\u0630\u0631\u064b\u0627\u060c \u062a\u0639\u0630\u0631 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0622\u0646. \u064a\u0631\u062c\u0649 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649 \u0628\u0639\u062f \u0642\u0644\u064a\u0644.", "\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644..."]};
  function suggestPage(t) {
    var G = SGT[lang] || SGT.en;
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(G[0]) + '</h2><p>' + esc(G[1]) + '</p>' +
      '<textarea id="sg-text" class="sg-text" dir="auto" rows="6" maxlength="1500" placeholder="' + esc(G[2]) + '" aria-label="' + esc(G[0]) + '"></textarea>' +
      '<p><button type="button" class="btn" id="sg-direct" data-empty="' + esc(G[5]) + '" data-ok="' + esc((SGD[lang] || SGD.en)[1]) + '" data-err="' + esc((SGD[lang] || SGD.en)[2]) + '" data-busy="' + esc((SGD[lang] || SGD.en)[3]) + '">' + esc((SGD[lang] || SGD.en)[0]) + '</button></p><p class="sg-msg" id="sg-msg" role="status" aria-live="polite"></p></section>';
  }

  var MAPS = [[[1,"Al Jasra"],[4,"Mushaireb"],[5,"AL Najda"],[5,"Fereej Al Asmakh"],[5,"Baraha Al Jufairi"],[6,"Old Al Ghanim"],[7,"Al Souq"],[14,"Fereej Abdel Aziz"],[15,"Al Doha Al Jadeeda"],[16,"Old Al Ghanim"],[17,"Al Rufaa"],[17,"Al Hitmi"],[18,"Al Mirqab"],[18,"Slata"],[19,"Doha Port"],[24,"Rawdat Al Khail"],[25,"Al Mansoura"],[25,"Ferrej Bin Derhem"],[26,"Najma"],[27,"Umm Ghuwailina"],[28,"Ras Bu Abboud"],[28,"Al Khulaifat"],[29,"Ras Bu Abboud"],[40,"New Slata"],[41,"Nuaija"],[42,"Al Hilal"],[43,"Al Maamoura , Nuaija"],[44,"Nuaija"],[45,"Old Airport"],[46,"Al Thumama"],[47,"Al Thumama"],[48,"Doha International Airport"],[49,"Hammad International Airport"],[50,"Al Thumama"],[56,"Al Maamoura"],[56,"Mesimeer"]],[[2,"Al Bidda"],[3,"Mushaireb"],[12,"Al Bidda"],[12,"Wadi Al Sail"],[12,"Rumaila"],[13,"Mushaireb"],[20,"Wadi Al Sail"],[21,"Rumaila"],[22,"Fereej Bin Mahmoud"],[23,"Fereej Bin Mahmoud"],[30,"Duhail"],[31,"Umm Lekhba"],[32,"Madinat Khlaifa North"],[32,"Dahl Al Haman"],[33,"Al Mharkiya"],[34,"Madinat Khlaifa South"],[35,"Fereej Kulaib"],[36,"Al Messila"],[37,"Ferrej Bin Omran"],[37,"New Al Hitmi"],[37,"Hamad medical City"],[38,"Al Sadd"],[39,"Al Sadd"],[39,"Fereej Al Nasr"],[39,"Al Mirqab Al jadeed"],[51,"Al Gharrafa"],[52,"Al Luqta"],[52,"Lebday"],[54,"Fereej Al Amir"],[54,"Fereej Al Soudan"],[55,"Fereej Al Soudan"],[60,"Al Dafna"],[61,"Al Dafna"],[61,"Al Gassar"],[62,"Lekhwair"],[63,"Onaiza"],[64,"Lejbailat"],[65,"Onaiza"],[66,"Al Gassar"],[66,"Leqtaifiya"],[66,"Onaiza"],[67,"Hazm Al Markiya"],[68,"Al Tarfa"],[68,"Jelaih"],[68,"Jeryan Nejaima"],[69,"Al Egla"]],[[70,"Al Kheesa, Al Ebb, Sakhama, Umm garn, Jeryan Jenihat, Al Daayen, Semaisma, Rawdat Hamama"],[74,"Al Khor, Dhakira, Oqda, Raqwdat Al Bakheela, Rashheda, Asma"],[75,"Ras Laffa, Route 77, Industrial Area, Dhakira, Ras Mualiji, Umm Birka, Simsima, Madina Kaaban"],[77,"Al Fuwairat, Al Gaariya"],[79,"Al Ruwais, Madinat Al Shamal"]],[[51,"Al Gharrafa, Old Al Rayyan, Bani Hajer, Nega Al Salah, Rawdat Egdaim"],[71,"Umm Salal, Umm Al Amad, Khartiyat, Izgawa, Luqata"],[72,"Jemailiya Road, Attoriya Road, Khawzan Road"],[73,"Jemailya village, Bu Sidara, Al Ghuwairiya road"],[76,"Al Ghuwaira village, Al Zubara"],[78,"Al Areesh, Al Ruwais, Umm Jasim"],[80,"Al Sheehaniya, Camel Race, Attoriya Road"]]], MAPCOL = ['#c0505f', '#2a9fd6', '#d9d400', '#5cbf3a'], MAPL = {"title": {"en": "Project maps and zones", "ar": "\u062e\u0631\u0627\u0626\u0637 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0648\u0627\u0644\u0645\u0646\u0627\u0637\u0642"}, "intro": {"en": "Ashghal North Section, Areas 1 to 4: zone numbers and districts. Tap a map to enlarge it.", "ar": "\u0623\u0634\u063a\u0627\u0644\u060c \u0627\u0644\u0642\u0637\u0627\u0639 \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u060c \u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0645\u0646 1 \u0625\u0644\u0649 4: \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0648\u0627\u0644\u0623\u062d\u064a\u0627\u0621. \u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629 \u0644\u062a\u0643\u0628\u064a\u0631\u0647\u0627."}, "area": {"en": "North Section - Area", "ar": "\u0627\u0644\u0642\u0637\u0627\u0639 \u0627\u0644\u0634\u0645\u0627\u0644\u064a - \u0627\u0644\u0645\u0646\u0637\u0642\u0629"}, "zone": {"en": "Zone No.", "ar": "\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629"}, "dist": {"en": "District / Area", "ar": "\u0627\u0644\u062d\u064a / \u0627\u0644\u0645\u0646\u0637\u0642\u0629"}, "note": {"en": "District names are written as printed on the Ashghal posters.", "ar": "\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0644\u0644\u0623\u062d\u064a\u0627\u0621 \u062a\u0631\u062c\u0645\u0629 \u0645\u0646 \u0627\u0644\u0641\u0631\u064a\u0642\u060c \u0648\u0645\u0627 \u0628\u0642\u064a \u0628\u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629 \u0641\u0647\u0648 \u0643\u0645\u0627 \u0647\u0648 \u0645\u0637\u0628\u0648\u0639 \u0639\u0644\u0649 \u0644\u0648\u062d\u0627\u062a \u0623\u0634\u063a\u0627\u0644."}, "short": {"en": "Area", "ar": "\u0627\u0644\u0645\u0646\u0637\u0642\u0629"}, "alt": {"en": "Map", "ar": "\u062e\u0631\u064a\u0637\u0629"}};
  var MAPAR = {"Al Jasra":"\u0627\u0644\u062c\u0633\u0631\u0629","Mushaireb":"\u0645\u0634\u064a\u0631\u0628","AL Najda":"\u0627\u0644\u0646\u062c\u062f\u0629","Fereej Al Asmakh":"\u0641\u0631\u064a\u062c \u0627\u0644\u0623\u0633\u0645\u062e","Baraha Al Jufairi":"\u0628\u0631\u0627\u062d\u0629 \u0627\u0644\u062c\u0641\u064a\u0631\u064a","Old Al Ghanim":"\u0627\u0644\u063a\u0627\u0646\u0645 \u0627\u0644\u0642\u062f\u064a\u0645","Al Souq":"\u0627\u0644\u0633\u0648\u0642","Fereej Abdel Aziz":"\u0641\u0631\u064a\u062c \u0639\u0628\u062f\u0627\u0644\u0639\u0632\u064a\u0632","Al Doha Al Jadeeda":"\u0627\u0644\u062f\u0648\u062d\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629","Al Rufaa":"\u0627\u0644\u0631\u0641\u0627\u0639","Al Hitmi":"\u0627\u0644\u0647\u062a\u0645\u064a","Al Mirqab":"\u0627\u0644\u0645\u0631\u0642\u0627\u0628","Slata":"\u0627\u0644\u0633\u0644\u0627\u0637\u0629","Doha Port":"\u0645\u064a\u0646\u0627\u0621 \u0627\u0644\u062f\u0648\u062d\u0629","Rawdat Al Khail":"\u0631\u0648\u0636\u0629 \u0627\u0644\u062e\u064a\u0644","Al Mansoura":"\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629","Ferrej Bin Derhem":"\u0641\u0631\u064a\u062c \u0628\u0646 \u062f\u0631\u0647\u0645","Najma":"\u0646\u062c\u0645\u0629","Umm Ghuwailina":"\u0623\u0645 \u063a\u0648\u064a\u0644\u064a\u0646\u0629","Ras Bu Abboud":"\u0631\u0623\u0633 \u0623\u0628\u0648 \u0639\u0628\u0648\u062f","Al Khulaifat":"\u0627\u0644\u062e\u0644\u064a\u0641\u0627\u062a","New Slata":"\u0627\u0644\u0633\u0644\u0627\u0637\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629","Nuaija":"\u0627\u0644\u0646\u0639\u064a\u062c\u0629","Al Hilal":"\u0627\u0644\u0647\u0644\u0627\u0644","Al Maamoura":"\u0627\u0644\u0645\u0639\u0645\u0648\u0631\u0629","Old Airport":"\u0627\u0644\u0645\u0637\u0627\u0631 \u0627\u0644\u0642\u062f\u064a\u0645","Al Thumama":"\u0627\u0644\u062b\u0645\u0627\u0645\u0629","Doha International Airport":"\u0645\u0637\u0627\u0631 \u0627\u0644\u062f\u0648\u062d\u0629 \u0627\u0644\u062f\u0648\u0644\u064a","Hammad International Airport":"\u0645\u0637\u0627\u0631 \u062d\u0645\u062f \u0627\u0644\u062f\u0648\u0644\u064a","Mesimeer":"\u0645\u0633\u064a\u0645\u064a\u0631","Al Bidda":"\u0627\u0644\u0628\u062f\u0639","Wadi Al Sail":"\u0648\u0627\u062f\u064a \u0627\u0644\u0633\u064a\u0644","Rumaila":"\u0627\u0644\u0631\u0645\u064a\u0644\u0629","Fereej Bin Mahmoud":"\u0641\u0631\u064a\u062c \u0628\u0646 \u0645\u062d\u0645\u0648\u062f","Duhail":"\u0627\u0644\u062f\u062d\u064a\u0644","Umm Lekhba":"\u0623\u0645 \u0644\u062e\u0628\u0627","Madinat Khlaifa North":"\u0645\u062f\u064a\u0646\u0629 \u062e\u0644\u064a\u0641\u0629 \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u0629","Dahl Al Haman":"\u062f\u062d\u0644 \u0627\u0644\u062d\u0645\u0627\u0645","Madinat Khlaifa South":"\u0645\u062f\u064a\u0646\u0629 \u062e\u0644\u064a\u0641\u0629 \u0627\u0644\u062c\u0646\u0648\u0628\u064a\u0629","Fereej Kulaib":"\u0641\u0631\u064a\u062c \u0643\u0644\u064a\u0628","Al Messila":"\u0627\u0644\u0645\u0633\u064a\u0644\u0629","Ferrej Bin Omran":"\u0641\u0631\u064a\u062c \u0628\u0646 \u0639\u0645\u0631\u0627\u0646","New Al Hitmi":"\u0627\u0644\u0647\u062a\u0645\u064a \u0627\u0644\u062c\u062f\u064a\u062f","Hamad medical City":"\u0645\u062f\u064a\u0646\u0629 \u062d\u0645\u062f \u0627\u0644\u0637\u0628\u064a\u0629","Al Sadd":"\u0627\u0644\u0633\u062f","Fereej Al Nasr":"\u0641\u0631\u064a\u062c \u0627\u0644\u0646\u0635\u0631","Al Mirqab Al jadeed":"\u0627\u0644\u0645\u0631\u0642\u0627\u0628 \u0627\u0644\u062c\u062f\u064a\u062f","Al Gharrafa":"\u0627\u0644\u063a\u0631\u0627\u0641\u0629","Al Luqta":"\u0627\u0644\u0644\u0642\u0637\u0629","Fereej Al Amir":"\u0641\u0631\u064a\u062c \u0627\u0644\u0623\u0645\u064a\u0631","Fereej Al Soudan":"\u0641\u0631\u064a\u062c \u0627\u0644\u0633\u0648\u062f\u0627\u0646","Al Dafna":"\u0627\u0644\u062f\u0641\u0646\u0629","Al Gassar":"\u0627\u0644\u0642\u0635\u0627\u0631","Onaiza":"\u0639\u0646\u064a\u0632\u0629","Leqtaifiya":"\u0644\u0642\u0637\u064a\u0641\u064a\u0629","Hazm Al Markiya":"\u062d\u0632\u0645 \u0627\u0644\u0645\u0631\u062e\u064a\u0629","Jeryan Nejaima":"\u062c\u0631\u064a\u0627\u0646 \u0646\u062c\u064a\u0645\u0629","Al Kheesa":"\u0627\u0644\u062e\u064a\u0633\u0629","Al Ebb":"\u0627\u0644\u0639\u0628","Sakhama":"\u0633\u062e\u0627\u0645\u0629","Jeryan Jenihat":"\u062c\u0631\u064a\u0627\u0646 \u062c\u0646\u064a\u0647\u0627\u062a","Al Daayen":"\u0627\u0644\u062f\u0639\u0627\u064a\u0646","Semaisma":"\u0633\u0645\u064a\u0633\u0645\u0629","Rawdat Hamama":"\u0631\u0648\u0636\u0629 \u062d\u0645\u0627\u0645\u0629","Al Khor":"\u0627\u0644\u062e\u0648\u0631","Dhakira":"\u0627\u0644\u0630\u062e\u064a\u0631\u0629","Route 77":"\u0637\u0631\u064a\u0642 77","Industrial Area":"\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u064a\u0629","Umm Birka":"\u0623\u0645 \u0628\u0631\u0643\u0629","Al Fuwairat":"\u0627\u0644\u0641\u0648\u064a\u0631\u0637","Al Ruwais":"\u0627\u0644\u0631\u0648\u064a\u0633","Madinat Al Shamal":"\u0645\u062f\u064a\u0646\u0629 \u0627\u0644\u0634\u0645\u0627\u0644","Old Al Rayyan":"\u0627\u0644\u0631\u064a\u0627\u0646 \u0627\u0644\u0642\u062f\u064a\u0645","Bani Hajer":"\u0628\u0646\u064a \u0647\u0627\u062c\u0631","Umm Salal":"\u0623\u0645 \u0635\u0644\u0627\u0644","Khartiyat":"\u062e\u0631\u0627\u064a\u0637\u064a\u0627\u062a","Jemailiya Road":"\u0637\u0631\u064a\u0642 \u0627\u0644\u062c\u0645\u064a\u0644\u064a\u0629","Jemailya village":"\u0642\u0631\u064a\u0629 \u0627\u0644\u062c\u0645\u064a\u0644\u064a\u0629","Bu Sidara":"\u0628\u0648 \u0633\u062f\u0631\u0629","Al Ghuwairiya road":"\u0637\u0631\u064a\u0642 \u0627\u0644\u063a\u0648\u064a\u0631\u064a\u0629","Al Ghuwaira village":"\u0642\u0631\u064a\u0629 \u0627\u0644\u063a\u0648\u064a\u0631\u064a\u0629","Al Zubara":"\u0627\u0644\u0632\u0628\u0627\u0631\u0629","Al Areesh":"\u0627\u0644\u0639\u0631\u064a\u0634","Al Sheehaniya":"\u0627\u0644\u0634\u062d\u0627\u0646\u064a\u0629","Camel Race":"\u0633\u0628\u0627\u0642 \u0627\u0644\u0647\u062c\u0646"};
  function mapName(n) { if (lang !== 'ar') return n; return n.split(/\s*,\s*/).map(function (p) { return MAPAR[p] || p; }).join('\u060c '); }
  var ART = [{"id": "struck-by-road-work-zones", "title": {"en": "Struck-by hazards in road work zones: how to stay out of the way", "ar": "مخاطر الدهس والاصطدام في مواقع أعمال الطرق: كيف تبقى بعيدًا عن الخطر"}, "body": {"en": [["p", "Most people think the danger on a road site is the traffic passing outside the cones. It is, but there is a second danger inside the work area: our own trucks, loaders, rollers and excavators. Safety researchers in the US reviewed 75 fatality investigations at road work zones. In more than half (55%), the vehicle or machine involved was working inside the work zone."], ["h", "What \"struck-by\" means"], ["p", "A worker is hit by a moving vehicle or equipment, or hit by something that falls or is thrown. Run-over and backing incidents are the most common type on road works."], ["h", "Five rules that prevent it"], ["l", "Know the plan. Before you start, find out where vehicles move and where people walk. Keep them apart. The traffic management plan protects you from outside traffic. A separate internal plan controls our own machines."], ["l", "Stay out of the blind spot. If you cannot see the driver's mirrors, the driver cannot see you. Never walk behind a reversing machine or truck."], ["l", "Use a banksman. Reversing in a work area needs a trained banksman, with clear hand signals agreed with the driver."], ["l", "Be seen. Wear the orange coverall, high-visibility vest and helmet, and keep them clean. At night, check reflectors and lights."], ["l", "Stop and speak up. If a barrier is missing, a sign is blown over or a driver is not following the plan, stop and tell your supervisor. Report it on the Hazard report page."], ["h", "For supervisors"], ["p", "Brief the team on vehicle routes every morning. Keep walkways and machine paths separate. Check the lights, alarms and mirrors on every machine before use. Use the toolbox talk to repeat the plan whenever the work area changes."], ["h", "What the numbers say"], ["p", "In the US between 2011 and 2022, 1,462 workers died at road construction sites. Forty-four percent of them were struck by a vehicle inside a work zone (NIOSH). The details differ in Qatar, but the way these accidents happen is the same."]], "ar": [["p", "يظن كثيرون أن الخطر في موقع الطرق هو السيارات التي تمر خارج المخاريط. هذا صحيح، لكن هناك خطرًا ثانيًا داخل منطقة العمل: شاحناتنا ومعداتنا، مثل الشاحنات واللودرات والحدّادات والحفارات. راجع باحثو السلامة في أمريكا 75 تحقيقًا في حوادث وفاة في مناطق أعمال الطرق، وفي أكثر من نصفها (55%) كانت المركبة أو الآلة تعمل داخل منطقة العمل نفسها."], ["h", "ماذا يعني \"الدهس والاصطدام\"؟"], ["p", "أن يُصاب العامل بمركبة أو معدة متحركة، أو بجسم يسقط أو يُقذف. وأكثر أنواعه شيوعًا في أعمال الطرق الدهس أثناء الرجوع للخلف."], ["h", "خمس قواعد تمنع الحادث"], ["l", "اعرف الخطة. قبل البدء اعرف أين تتحرك المركبات وأين يمشي العمال، وأبقِ كل طرف بعيدًا عن الآخر. خطة المرور تحميك من السيارات الخارجية، وخطة داخلية منفصلة تنظّم حركة معداتنا."], ["l", "ابتعد عن المنطقة العمياء. إذا لم تر مرآة السائق فهو لا يراك. لا تمشِ أبدًا خلف آلة أو شاحنة ترجع للخلف."], ["l", "استخدم المرشد (Banksman). الرجوع للخلف داخل منطقة العمل يحتاج مرشدًا مدرّبًا وإشارات يد متفق عليها مع السائق."], ["l", "اجعل الجميع يراك. البس الأفرول البرتقالي والسترة العاكسة والخوذة، وحافظ عليها نظيفة. وفي الليل افحص العاكسات والإضاءة."], ["l", "توقف وتكلم. إذا غاب حاجز، أو سقطت لوحة، أو خالف سائق الخطة، توقف وأبلغ المشرف، وسجّل ذلك في صفحة الإبلاغ عن الخطر."], ["h", "للمشرفين"], ["p", "اشرح مسارات المركبات للفريق كل صباح، وافصل بين ممرات المشاة ومسارات الآلات، وافحص الأنوار والإنذارات والمرايا في كل آلة قبل التشغيل، وكرر الخطة في حديث السلامة كلما تغيّرت منطقة العمل."], ["h", "ماذا تقول الأرقام؟"], ["p", "في أمريكا بين 2011 و2022 مات 1,462 عاملًا في مواقع إنشاء الطرق، وكان 44% منهم قد دُهسوا بمركبة داخل منطقة العمل (NIOSH). التفاصيل في قطر قد تختلف، لكن طريقة وقوع هذه الحوادث واحدة."]]}, "links": {"en": [["Work Zone Traffic Management Guide", "#/documents"], ["TDP plans", "#/ro"], ["Internal Permit to Work", "#/documents"], ["Report a hazard", "#/report"]], "ar": [["دليل إدارة المرور في مناطق العمل", "#/documents"], ["خطط تحويل المرور (TDP)", "#/ro"], ["تصريح العمل الداخلي", "#/documents"], ["الإبلاغ عن خطر", "#/report"]]}, "src": [["NIOSH Science Bulletin, 10 April 2024", "https://www.cdc.gov/niosh/bulletin/2024/struck-by.html"], ["OSHA, Highway Work Zones and Signs, Signals, and Barricades", "https://www.osha.gov/highway-workzones"]]}];
  var ARTT = { en: ['Articles', 'Short, practical safety reading for the RF-002 team.', 'No articles have been published yet. New articles will appear here.', 'Read', 'Sources'], ar: ['\u0645\u0642\u0627\u0644\u0627\u062a', '\u0645\u0642\u0627\u0644\u0627\u062a \u0642\u0635\u064a\u0631\u0629 \u0648\u0639\u0645\u0644\u064a\u0629 \u0639\u0646 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0644\u0641\u0631\u064a\u0642 RF-002.', '\u0644\u0645 \u062a\u064f\u0646\u0634\u0631 \u0623\u064a \u0645\u0642\u0627\u0644\u0627\u062a \u0628\u0639\u062f. \u0633\u062a\u0638\u0647\u0631 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062a \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0647\u0646\u0627.', '\u0627\u0642\u0631\u0623', '\u0627\u0644\u0645\u0635\u0627\u062f\u0631'] };
  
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
  var PPE = [{"t": {"en": "Coveralls", "ar": "الأفرولات (Cover all)"}, "u": null, "r": [[{"en": "Size S", "ar": "مقاس S"}, 40], [{"en": "Size M", "ar": "مقاس M"}, 0], [{"en": "Size L", "ar": "مقاس L"}, 0], [{"en": "Size XL", "ar": "مقاس XL"}, 4], [{"en": "Size XXL", "ar": "مقاس XXL"}, 30], [{"en": "Size XXXL", "ar": "مقاس XXXL"}, 70], [{"en": "Size XXXXL (4XL)", "ar": "مقاس XXXXL (4XL)"}, 84]]}, {"t": {"en": "Labor shoes", "ar": "أحذية العمال"}, "u": null, "r": [[{"en": "Size 39", "ar": "مقاس 39"}, 0], [{"en": "Size 40", "ar": "مقاس 40"}, 15], [{"en": "Size 41", "ar": "مقاس 41"}, 4], [{"en": "Size 42", "ar": "مقاس 42"}, 6], [{"en": "Size 43", "ar": "مقاس 43"}, 0], [{"en": "Size 44", "ar": "مقاس 44"}, 16], [{"en": "Size 45", "ar": "مقاس 45"}, 41], [{"en": "Size 46", "ar": "مقاس 46"}, 20]]}, {"t": {"en": "Staff shoes", "ar": "أحذية الموظفين"}, "u": null, "r": [[{"en": "Size 39", "ar": "مقاس 39"}, 22], [{"en": "Size 40", "ar": "مقاس 40"}, 51], [{"en": "Size 41", "ar": "مقاس 41"}, 19], [{"en": "Size 42", "ar": "مقاس 42"}, 15], [{"en": "Size 43", "ar": "مقاس 43"}, 6], [{"en": "Size 44", "ar": "مقاس 44"}, 16], [{"en": "Size 45", "ar": "مقاس 45"}, 5], [{"en": "Size 46", "ar": "مقاس 46"}, 14]]}, {"t": {"en": "Sunglasses", "ar": "النظارات الشمسية (Sunglass)"}, "u": null, "r": [[{"en": "Dark", "ar": "داكنة"}, 1000], [{"en": "Clear", "ar": "شفافة"}, 1000]]}, {"t": {"en": "Hand gloves and ear plugs", "ar": "القفازات وسدادات الأذن"}, "u": null, "r": [[{"en": "Gloves: Normal", "ar": "قفازات عادية"}, 11000], [{"en": "Gloves: Interlock", "ar": "قفازات Interlock"}, 1500], [{"en": "Gloves: Electrical", "ar": "قفازات كهربائية (Electrical)"}, 300], [{"en": "Ear plugs", "ar": "سدادات الأذن"}, 200]]}, {"t": {"en": "Water coolers", "ar": "مبردات المياه"}, "u": null, "r": [[{"en": "Big (30 L)", "ar": "كبير (30 لتر)"}, 32], [{"en": "Medium (20 L)", "ar": "وسط (20 لتر)"}, 4], [{"en": "Small (1 L)", "ar": "صغير (1 لتر)"}, 300]]}, {"t": {"en": "Helmets", "ar": "الخوذ"}, "u": null, "r": [[{"en": "Green", "ar": "أخضر"}, 27], [{"en": "Blue", "ar": "أزرق"}, 41], [{"en": "White", "ar": "أبيض"}, 0]]}, {"t": {"en": "Fire extinguishers: new (refilled)", "ar": "طفايات الحريق: جديدة (معاد تعبئتها)"}, "u": null, "r": [[{"en": "6 kg", "ar": "6 كجم"}, 9], [{"en": "2 kg", "ar": "2 كجم"}, 3], [{"en": "1 kg", "ar": "1 كجم"}, 1], [{"en": "5 kg", "ar": "5 كجم"}, 20, {"en": "CO2", "ar": "CO2"}]]}, {"t": {"en": "Fire extinguishers: need refilling", "ar": "طفايات الحريق: تحتاج إلى إعادة تعبئة"}, "u": null, "r": [[{"en": "6 kg", "ar": "6 كجم"}, 0], [{"en": "2 kg", "ar": "2 كجم"}, 0], [{"en": "1 kg", "ar": "1 كجم"}, 0]]}, {"t": {"en": "Fire extinguishers: low pressure", "ar": "طفايات الحريق: ضغط منخفض (Low pressure)"}, "u": null, "r": [[{"en": "6 kg", "ar": "6 كجم"}, 5], [{"en": "5 kg", "ar": "5 كجم"}, 0], [{"en": "2 kg", "ar": "2 كجم"}, 1], [{"en": "1 kg", "ar": "1 كجم"}, 0]]}, {"t": {"en": "Fire extinguishers: Al Areesh site, new", "ar": "طفايات الحريق: موقع العريش (Al Areesh)، جديدة"}, "u": null, "r": [[{"en": "6 kg", "ar": "6 كجم"}, 2], [{"en": "5 kg", "ar": "5 كجم"}, 2]]}, {"t": {"en": "Safety vests", "ar": "سترات السلامة"}, "u": null, "r": [[{"en": "Size S", "ar": "مقاس S"}, 0], [{"en": "Size M", "ar": "مقاس M"}, 0], [{"en": "Size L", "ar": "مقاس L"}, 41], [{"en": "Size XL", "ar": "مقاس XL"}, 25], [{"en": "Size XXL", "ar": "مقاس XXL"}, 50], [{"en": "Size XXXL", "ar": "مقاس XXXL"}, 70], [{"en": "Size XXXXL (4XL)", "ar": "مقاس XXXXL (4XL)"}, 20]]}, {"t": {"en": "Safety jackets", "ar": "سترات العمل (Safety jacket)"}, "u": null, "r": [[{"en": "Size S", "ar": "مقاس S"}, 0], [{"en": "Size M", "ar": "مقاس M"}, 0], [{"en": "Size L", "ar": "مقاس L"}, 0], [{"en": "Size XL", "ar": "مقاس XL"}, 0], [{"en": "Size XXXL", "ar": "مقاس XXXL"}, 35]]}, {"t": {"en": "Bottom lights", "ar": "أضواء أسفل المركبة (Bottom light)"}, "u": null, "r": [[{"en": "Red", "ar": "أحمر"}, 0], [{"en": "Green", "ar": "أخضر"}, 0]]}, {"t": {"en": "Flags", "ar": "الأعلام (Flag)"}, "u": null, "r": [[{"en": "Red", "ar": "أحمر"}, 0], [{"en": "Green", "ar": "أخضر"}, 0]]}, {"t": {"en": "First aid kits", "ar": "حقائب الإسعافات الأولية"}, "u": null, "r": [[{"en": "First aid kit", "ar": "حقيبة إسعافات أولية"}, 0]]}];
  var PPET = { en: ['Personal Protective Equipment (PPE) and stock', 'Current PPE and fire extinguisher stock held by the HSE department.', 'Last updated: 02.01.2027', 'Item', 'Qty', 'Note', 'Total', 'Out of stock', 'Out of stock now', 'Nothing is out of stock.'], ar: ['\u0645\u0647\u0645\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 (PPE) \u0648\u0627\u0644\u0645\u062e\u0632\u0648\u0646', '\u0627\u0644\u0645\u062e\u0632\u0648\u0646 \u0627\u0644\u062d\u0627\u0644\u064a \u0645\u0646 \u0645\u0647\u0645\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 \u0648\u0637\u0641\u0627\u064a\u0627\u062a \u0627\u0644\u062d\u0631\u064a\u0642 \u0644\u062f\u0649 \u0642\u0633\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u0629.', '\u0622\u062e\u0631 \u062a\u062d\u062f\u064a\u062b: 02.01.2027', '\u0627\u0644\u0628\u0646\u062f', '\u0627\u0644\u0643\u0645\u064a\u0629', '\u0645\u0644\u0627\u062d\u0638\u0629', '\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a', '\u0646\u0641\u062f', '\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0627\u0644\u062a\u064a \u0646\u0641\u062f\u062a \u062d\u0627\u0644\u064a\u064b\u0627', '\u0644\u0627 \u064a\u0648\u062c\u062f \u0634\u064a\u0621 \u0646\u0627\u0641\u062f.'] };
  
  function ppePage(t) {
    var G = PPET[lang] || PPET.en, L = PPET[lang] ? lang : 'en', out = [];
    var tabs = PPE.map(function (s) {
      var tot = 0, mixed = s.r.some(function (r) { return r[3]; }) && s.r.some(function (r) { return !r[3]; });
      var rows = s.r.map(function (r) {
        tot += r[1]; var lb = r[0][L] || r[0].en, nt = r[2] ? (r[2][L] || r[2].en) : '';
        var prior = r[3] ? (L === 'ar' ? 'من جرد 05/12/2026' : 'From 05/12/2026 count') : '';
        if (!r[1] && !prior) out.push((s.t[L] || s.t.en).split(' (')[0] + ' \u2013 ' + lb);
        return '<tr' + (r[1] ? '' : ' class="ppe-o"') + '><td>' + esc(lb) + '</td><td class="ppe-q"><bdi dir="ltr">' + r[1] + '</bdi></td><td>' + (r[1] ? esc(nt) : '<span class="ppe-b">' + esc(G[7]) + '</span>') + (prior ? '<br><small>' + esc(prior) + '</small>' : '') + '</td></tr>';
      }).join('');
      return '<h3 class="subh">' + esc(s.t[L] || s.t.en) + '</h3><div class="ppe-w"><table class="ppe"><thead><tr><th>' + esc(G[3]) + '</th><th>' + esc(G[4]) + '</th><th>' + esc(G[5]) + '</th></tr></thead><tbody>' + rows + '<tr class="ppe-t"><td>' + esc(mixed ? (L === 'ar' ? 'الإجمالي (يشمل الجرد السابق)' : 'Total (includes prior count)') : G[6]) + '</td><td class="ppe-q"><bdi dir="ltr">' + tot + '</bdi></td><td></td></tr></tbody></table></div>';
    }).join('');
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(G[0]) + '</h2><p>' + esc(G[1]) + '</p><p class="dmeta"><span><b>' + esc(G[2]) + '</b></span></p>' +
      '<div class="note"><b>' + esc(G[8]) + '</b><br>' + (out.length ? out.map(esc).join('<br>') : esc(G[9])) + '</div>' + tabs + '</section>';
  }
  var MAPP = {"0": [[165.0, 345.0, 367.0, 344.0, 366.4, 367.9, 163.6, 369.9], [163.6, 369.9, 366.4, 367.9, 365.8, 391.8, 162.2, 394.8], [162.2, 394.8, 365.8, 391.8, 365.2, 415.7, 160.8, 419.7], [160.8, 419.7, 365.2, 415.7, 364.6, 439.6, 159.4, 444.6], [159.4, 444.6, 364.6, 439.6, 363.9, 463.4, 158.1, 469.4], [158.1, 469.4, 363.9, 463.4, 363.3, 487.3, 156.7, 494.3], [156.7, 494.3, 363.3, 487.3, 362.7, 511.2, 155.3, 519.2], [155.3, 519.2, 362.7, 511.2, 362.1, 535.1, 153.9, 544.1], [153.9, 544.1, 362.1, 535.1, 361.5, 559.0, 152.5, 569.0], [152.5, 569.0, 361.5, 559.0, 360.9, 582.9, 151.1, 593.9], [151.1, 593.9, 360.9, 582.9, 360.3, 606.8, 149.7, 618.8], [149.7, 618.8, 360.3, 606.8, 359.7, 630.7, 148.3, 643.7], [148.3, 643.7, 359.7, 630.7, 359.1, 654.6, 146.9, 668.6], [146.9, 668.6, 359.1, 654.6, 358.4, 678.4, 145.6, 693.4], [145.6, 693.4, 358.4, 678.4, 357.8, 702.3, 144.2, 718.3], [144.2, 718.3, 357.8, 702.3, 357.2, 726.2, 142.8, 743.2], [142.8, 743.2, 357.2, 726.2, 356.6, 750.1, 141.4, 768.1], [141.4, 768.1, 356.6, 750.1, 356.0, 774.0, 140.0, 793.0], [372.0, 362.0, 543.0, 363.0, 543.1, 383.8, 371.4, 383.7], [371.4, 383.7, 543.1, 383.8, 543.1, 404.7, 370.7, 405.4], [370.7, 405.4, 543.1, 404.7, 543.2, 425.5, 370.1, 427.0], [370.1, 427.0, 543.2, 425.5, 543.2, 446.4, 369.5, 448.7], [369.5, 448.7, 543.2, 446.4, 543.3, 467.2, 368.9, 470.4], [368.9, 470.4, 543.3, 467.2, 543.3, 488.1, 368.2, 492.1], [368.2, 492.1, 543.3, 488.1, 543.4, 508.9, 367.6, 513.8], [367.6, 513.8, 543.4, 508.9, 543.4, 529.7, 367.0, 535.5], [367.0, 535.5, 543.4, 529.7, 543.5, 550.6, 366.3, 557.1], [366.3, 557.1, 543.5, 550.6, 543.5, 571.4, 365.7, 578.8], [365.7, 578.8, 543.5, 571.4, 543.6, 592.3, 365.1, 600.5], [365.1, 600.5, 543.6, 592.3, 543.6, 613.1, 364.4, 622.2], [364.4, 622.2, 543.6, 613.1, 543.7, 634.0, 363.8, 643.9], [363.8, 643.9, 543.7, 634.0, 543.8, 665.7, 362.9, 676.9], [362.9, 676.9, 543.8, 665.7, 543.8, 697.5, 361.9, 710.0], [361.9, 710.0, 543.8, 697.5, 543.9, 718.3, 361.3, 731.6], [361.3, 731.6, 543.9, 718.3, 543.9, 739.2, 360.6, 753.3], [360.6, 753.3, 543.9, 739.2, 544.0, 760.0, 360.0, 775.0]], "1": [[104.0, 226.0, 351.0, 230.0, 349.9, 254.4, 102.0, 250.7], [102.0, 250.7, 349.9, 254.4, 348.8, 278.8, 100.0, 275.3], [100.0, 275.3, 348.8, 278.8, 347.7, 303.2, 98.0, 300.0], [98.0, 300.0, 347.7, 303.2, 346.7, 327.6, 96.0, 324.6], [96.0, 324.6, 346.7, 327.6, 345.6, 352.0, 94.0, 349.3], [94.0, 349.3, 345.6, 352.0, 344.5, 376.3, 92.0, 373.9], [92.0, 373.9, 344.5, 376.3, 343.4, 400.7, 90.0, 398.6], [90.0, 398.6, 343.4, 400.7, 342.3, 425.1, 88.0, 423.2], [88.0, 423.2, 342.3, 425.1, 341.2, 449.5, 86.0, 447.9], [86.0, 447.9, 341.2, 449.5, 340.1, 473.9, 84.0, 472.5], [84.0, 472.5, 340.1, 473.9, 339.0, 498.3, 82.0, 497.2], [82.0, 497.2, 339.0, 498.3, 338.0, 522.7, 80.0, 521.8], [80.0, 521.8, 338.0, 522.7, 336.9, 547.1, 78.0, 546.5], [78.0, 546.5, 336.9, 547.1, 335.8, 571.5, 76.0, 571.1], [76.0, 571.1, 335.8, 571.5, 334.7, 595.9, 74.0, 595.8], [74.0, 595.8, 334.7, 595.9, 333.6, 620.3, 72.0, 620.4], [72.0, 620.4, 333.6, 620.3, 332.5, 644.7, 70.0, 645.1], [70.0, 645.1, 332.5, 644.7, 331.4, 669.0, 68.0, 669.7], [68.0, 669.7, 331.4, 669.0, 330.3, 693.4, 66.0, 694.4], [66.0, 694.4, 330.3, 693.4, 329.3, 717.8, 64.0, 719.0], [64.0, 719.0, 329.3, 717.8, 328.2, 742.2, 62.0, 743.7], [62.0, 743.7, 328.2, 742.2, 327.1, 766.6, 60.0, 768.3], [60.0, 768.3, 327.1, 766.6, 326.0, 791.0, 58.0, 793.0], [356.0, 238.0, 591.0, 247.0, 590.8, 270.3, 355.0, 262.0], [355.0, 262.0, 590.8, 270.3, 590.6, 293.6, 353.9, 285.9], [353.9, 285.9, 590.6, 293.6, 590.3, 316.9, 352.9, 309.9], [352.9, 309.9, 590.3, 316.9, 590.1, 340.2, 351.8, 333.8], [351.8, 333.8, 590.1, 340.2, 589.9, 363.5, 350.8, 357.8], [350.8, 357.8, 589.9, 363.5, 589.7, 386.8, 349.7, 381.7], [349.7, 381.7, 589.7, 386.8, 589.5, 410.1, 348.7, 405.7], [348.7, 405.7, 589.5, 410.1, 589.3, 433.4, 347.7, 429.7], [347.7, 429.7, 589.3, 433.4, 589.0, 456.7, 346.6, 453.6], [346.6, 453.6, 589.0, 456.7, 588.8, 480.0, 345.6, 477.6], [345.6, 477.6, 588.8, 480.0, 588.6, 503.3, 344.5, 501.5], [344.5, 501.5, 588.6, 503.3, 588.4, 526.7, 343.5, 525.5], [343.5, 525.5, 588.4, 526.7, 588.2, 550.0, 342.4, 549.4], [342.4, 549.4, 588.2, 550.0, 588.0, 573.3, 341.4, 573.4], [341.4, 573.4, 588.0, 573.3, 587.7, 596.6, 340.3, 597.3], [340.3, 597.3, 587.7, 596.6, 587.5, 619.9, 339.3, 621.3], [339.3, 621.3, 587.5, 619.9, 587.3, 643.2, 338.3, 645.3], [338.3, 645.3, 587.3, 643.2, 587.1, 666.5, 337.2, 669.2], [337.2, 669.2, 587.1, 666.5, 586.9, 689.8, 336.2, 693.2], [336.2, 693.2, 586.9, 689.8, 586.7, 713.1, 335.1, 717.1], [335.1, 717.1, 586.7, 713.1, 586.4, 736.4, 334.1, 741.1], [334.1, 741.1, 586.4, 736.4, 586.2, 759.7, 333.0, 765.0], [333.0, 765.0, 586.2, 759.7, 586.0, 783.0, 332.0, 789.0]], "2": [[148, 326, 495, 347, 492, 466, 135, 458], [135, 458, 492, 466, 490, 550, 128, 548], [128, 548, 490, 550, 488, 637, 122, 640], [122, 640, 488, 637, 486, 724, 119, 735], [119, 735, 486, 724, 482, 813, 117, 828]], "3": [[165.0, 272, 483.1, 280, 478.7, 368, 158.6, 365], [158.6, 365, 478.7, 368, 475.3, 436, 154.1, 430], [154.1, 430, 475.3, 436, 471.9, 503, 149.5, 497], [149.5, 497, 471.9, 503, 468.5, 570, 145.0, 562], [145.0, 562, 468.5, 570, 465.2, 637, 140.4, 628], [140.4, 628, 465.2, 637, 461.6, 707, 135.7, 697], [135.7, 697, 461.6, 707, 458.0, 780, 130.9, 767]]};
  var MAPZ = '';
  var MZ = { en: ['Zone', 'Show all maps', 'Zone not on the maps'], ar: ['\u0645\u0646\u0637\u0642\u0629', '\u0639\u0631\u0636 \u0643\u0644 \u0627\u0644\u062e\u0631\u0627\u0626\u0637', ''] };
  function mapsPage(t) {
    var M = function (k) { return MAPL[k][lang] || MAPL[k].en; };
    var Z = MAPZ, mz = MZ[lang] || MZ.en;
    var h = '<section class="blk mapsec"><div class="mapbar"><h2>' + esc(M('title')) + '</h2>' + (Z ? '<div class="mapchips mapone"><button type="button" class="mapchip" data-mapall="1">' + esc(mz[1]) + '</button></div>' : '<div class="mapchips">');
    if (!Z) for (var a = 0; a < 4; a++) h += '<button type="button" class="mapchip" data-mapgo="' + a + '"><i style="background:' + MAPCOL[a] + '"></i>' + esc(M('short') + ' ' + (a + 1)) + '</button>';
    h += (Z ? '' : '</div>') + '</div>' + (Z ? '' : '<p class="mapintro">' + esc(M('intro')) + '</p>');
    for (a = 0; a < 4; a++) {
      var rows = MAPS[a].map(function (r, i) { return [r, i]; }).filter(function (x) { return !Z || String(x[0][0]) === Z; });
      if (Z && !rows.length) continue;
      var ov = '', lab = '';
      if (Z) { ov = '<svg class="mapov" viewBox="0 0 1238 928" preserveAspectRatio="none" aria-hidden="true">' + rows.map(function (x) { var p = MAPP[a][x[1]]; return p ? '<polygon points="' + p.join(' ').replace(/(\S+) (\S+)/g, '$1,$2') + '"/>' : ''; }).join('') + '</svg>'; lab = '<div class="maplab"><b>' + esc(mz[0] + ' ' + Z) + '</b> ' + rows.map(function (x) { return esc(mapName(x[0][1])); }).join(' | ') + '</div>'; }
      h += '<div class="mapblk" id="map-a' + a + '"><h3><i style="background:' + MAPCOL[a] + '"></i>' + esc(M('area') + ' ' + (a + 1)) + '</h3>' + lab +
        '<div class="mapwrap"><img class="mapimg" src="assets/map-area' + (a + 1) + '.jpg?v=256" alt="' + esc(M('alt') + ' - ' + M('area') + ' ' + (a + 1)) + '" data-zoom="assets/map-area' + (a + 1) + '.jpg?v=256">' + ov + '</div>' +
        '<table class="maptbl"><thead><tr><th>' + esc(M('zone')) + '</th><th>' + esc(M('dist')) + '</th></tr></thead><tbody>' +
        rows.map(function (x) { var r = x[0]; return '<tr' + (Z ? ' class="mapsel"' : '') + '><td>' + r[0] + '</td><td dir="' + ((lang === 'ar' || false) ? 'rtl' : 'ltr') + '">' + esc(mapName(r[1])) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    }
    return h + (Z ? '' : '<p class="mapnote">' + esc(M('note')) + '</p>') + '</section>';
  }
  function reportingPage(t) {
    var RP = { en: ['Reporting', 'Daily Observations', 'Report a Hazard', 'Open the form', 'Report a Near Miss'], ar: ['\u0627\u0644\u0625\u0628\u0644\u0627\u063a', '\u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u064a\u0648\u0645\u064a\u0629', '\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062e\u0637\u0631', '\u0627\u0641\u062a\u062d \u0627\u0644\u0646\u0645\u0648\u0630\u062c', '\u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062d\u0627\u062f\u062b \u0648\u0634\u064a\u0643 (Near Miss)'] }[lang] || ['Reporting', 'Daily Observations', 'Report a Hazard', 'Open the form', 'Report a Near Miss'];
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
      '<p>' + esc(t.reportBody) + '</p><a class="btn" href="' + esc(S.reportUrl) + '" target="_blank" rel="noopener">' + esc(t.reportBtn) + '</a> <a class="btn alt" href="https://forms.gle/7FDQyNQ9n8HnKZFW6" target="_blank" rel="noopener">' + esc(({ en: 'Report a Near Miss', ar: '\u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062d\u0627\u062f\u062b \u0648\u0634\u064a\u0643 (Near Miss)' })[lang] || 'Report a Near Miss') + '</a></section>';
  }
  function emergencyBlock() {
    var E = { en: ['Emergency contacts', 'Site Nurse', 'Qatar Poison Center', 'Qatar Emergency (999)'], ar: ['\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0637\u0648\u0627\u0631\u0626', '\u0645\u0645\u0631\u0636 \u0627\u0644\u0645\u0648\u0642\u0639', '\u0645\u0631\u0643\u0632 \u0642\u0637\u0631 \u0644\u0644\u0633\u0645\u0648\u0645', '\u0627\u0644\u0637\u0648\u0627\u0631\u0626 \u0641\u064a \u0642\u0637\u0631 (999)'] }[lang] || ['Emergency contacts', 'Site Nurse', 'Qatar Poison Center', 'Qatar Emergency (999)'];
    /* v201 (Ali, 1 Dec 2026): Safety Manager + Safety Engineer added before 999. Titles machine-translated - native review pending. */
    var MGR = { en: 'Safety Manager', ar: '\u0645\u062f\u064a\u0631 \u0627\u0644\u0633\u0644\u0627\u0645\u0629' }[lang] || 'Safety Manager';
    var ENGR = { en: 'Safety Engineer', ar: '\u0645\u0647\u0646\u062f\u0633 \u0627\u0644\u0633\u0644\u0627\u0645\u0629' }[lang] || 'Safety Engineer';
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
    if (s[0] === '/documents') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + docSearchBox() + '<div id="doc-groups">' + formsBlock(t) + lettersBlock(t) + guidesBlock(t) + personnelBlock(t) + '</div><p class="srch-none" id="doc-none" hidden>' + esc(SL[lang].none) + '</p></section>';
    if (s[0] === '/policies') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + letterCards(t) + '</section>';
    if (s[0] === '/tdp') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + ({ en: 'Traffic Diversion Plan (TDP)', ar: '\u062e\u0637\u0629 \u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0627\u0644\u0645\u0631\u0648\u0631\u064a\u0629 (TDP)' })[lang] + '</h2>' + TDPS.map(function (d) { return docCard(t, d[0], d[1] + '.pdf', 'zone ' + d[2].join(' ')).replace('</h3>', '</h3>' + tdpDetails(t, d)); }).join('') + '</section>';
    var warn = s[0] === '/observations' ? '<div class="note"><b>' + esc(t.formNoteTitle) + '</b>' + esc(t.formNote) + '</div>' : '';
    if (s[0] === '/ro') {
      return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' +
        '<div id="ro-sec"><h3 class="subh">' + esc(ROH[lang] || ROH.en) + '</h3><label class="zsrch"><span>' + esc(ROL[lang] || ROL.en) + '</span><input type="search" id="ro-zone" inputmode="numeric" autocomplete="off" placeholder="' + esc(SL[lang].zph) + '"></label>' + roChips() + roPrintBtn() + '<div id="ro-list">' + roCards(t, '') + '</div></div>' + tdpBlock(t) + '</section>';
    }
    if (s[0] === '/equipment') {
      return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' +
        '<div id="eq-sec"><div id="eq-part"><label class="zsrch"><span>' + esc(EQL[lang] || EQL.en) + '</span><input type="search" id="eq-plate" autocomplete="off" placeholder="' + esc(EQPH[lang] || EQPH.en) + '"></label>' + eqChips() +
        '<h3 class="subh">' + esc(EQH[lang] || EQH.en) + expBadge(EQD.filter(function (d) { return eqDates(d).some(function (x) { return eqMs(x) < todayMs(); }); }).length) + '</h3><div id="eq-list">' + eqCards(t, '') + '</div></div><div id="op-part"><h3 class="subh subh-op">' + esc(OPH[lang] || OPH.en) + expBadge(opExpiredCount()) + '</h3><label class="zsrch"><span>' + esc(OPL[lang] || OPL.en) + '</span><input type="search" id="op-q" autocomplete="off" placeholder="' + esc(OPP[lang] || OPP.en) + '"></label>' + opChips() + '<div id="op-list">' + opCards(t, '') + '</div></div></div></section>';
    }
    if (s[0] === '/photos') return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(t.photosIntro) + '</p><div class="gal">' +
      S.slides.map(function (src, n) { return '<figure><img src="' + src + '?v=256" alt="' + esc(capOf(src) || (t.photoAlt + ' ' + (n + 1))) + '" loading="lazy" data-zoom="' + src + '?v=256">' + (capOf(src) ? '<figcaption>' + esc(capOf(src)) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div></section>';
    if (s[0] === '/permits' && !url) {
      var PN = { en: ['Note', 'The link to the saved permit copies system will be added later.'], ar: ['\u0645\u0644\u0627\u062d\u0638\u0629', '\u0633\u064a\u064f\u0636\u0627\u0641 \u0644\u0627\u062d\u0642\u0627\u064b \u0631\u0627\u0628\u0637 \u0646\u0638\u0627\u0645 \u0646\u0633\u062e \u0627\u0644\u062a\u0635\u0627\u0631\u064a\u062d \u0627\u0644\u0645\u062d\u0641\u0648\u0638\u0629.'] }[lang] || ['Note', 'The link to the saved permit copies system will be added later.'];
      return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2>' + docCard(t, IPTW[lang] || IPTW.en, 'internal-permit-to-work.pdf', undefined, IPTW.en) + '</section>';
    }
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(s[2]) + '</p>' + btn + warn + '</section>';
  }
  var RFRO = ['856840', [80], '10-Feb-2027'];
  var RFRO_TEXT = { en: ['Reference only: status unverified', 'Printed end date', 'Current status of RO 856840 is not verified in QPRO. This copy does not authorize work or road closure. TDP 2638469 is on file; approval of 2638470 and 2638464 is not verified. Confirm the RO and the applicable approved TDP in QPRO before work.', 'Open original RO copy (PDF)'], ar: ['للمرجع فقط: الحالة غير مؤكدة', 'تاريخ الانتهاء المكتوب', 'لم يتم التحقق من سريان RO 856840 في QPRO. هذه النسخة ليست إذنا بالعمل أو بإغلاق الطريق. المخطط 2638469 موجود، ولم يتم التحقق من اعتماد 2638470 و2638464. تحقق من سريان التصريح واعتماد المخطط المناسب في QPRO قبل العمل.', 'افتح نسخة التصريح الأصلية (PDF)'] };
  function roReference(t) {
    var L = RFRO_TEXT[lang] || RFRO_TEXT.en, d = RFRO;
    var html = '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(L[0]) + '</h2>';
    if (!d || isExp(d)) return html + '<p class="srch-none">' + esc(SL[lang].none) + '</p></section>';
    var path = 'assets/ro-permit-' + d[0] + '.pdf';
    return html + '<div id="ro-ref-card"><h3><bdi dir="ltr">RO ' + esc(d[0]) + '</bdi></h3><p class="note">' + esc(L[2]) + '</p><dl class="ro-det"><div><dt>' + esc(t.roZone) + '</dt><dd><bdi dir="ltr">' + esc(d[1].join(', ')) + '</bdi></dd></div><div><dt>' + esc(L[1]) + '</dt><dd><bdi dir="ltr">' + esc(d[2]) + '</bdi></dd></div></dl><a class="btn" href="' + path + '" target="_blank" rel="noopener">' + esc(L[3]) + '</a></div></section>';
  }
  var ROD = [['856814', [31, 67], '09-Feb-2027'], ['856835', [51, 52], '13-Feb-2027'], ['856844', [71], '07-Feb-2027'], ['852274', [60, 61, 63, 65, 66], '14-Jan-2027'], ['854376', [13, 22, 23], '30-Jan-2027']];
  function shareBtn(f, title) { return '<button type="button" class="btn alt" data-share="' + esc(f) + '" data-t="' + esc(title) + '">' + esc(({ en: 'Share', ar: '\u0645\u0634\u0627\u0631\u0643\u0629' })[lang] || 'Share') + '</button>'; }
  var MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  function dMs(x) { var p = x.split('-'); return Date.UTC(+p[2], MON[p[1]], +p[0]); }
  function todayMs() { var n = window.__NOW || Date.now(); var d = new Date(n + 3 * 3600000); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); }
  function isExp(d) { return dMs(d[2]) < todayMs(); }
  window.__HSE_RO = { list: function () { return ROD; }, isExp: isExp };
  /* ROs whose PDFs were removed after expiry: [no, zones, end date]. Shown as an "expired" line until a new RO covers the zone. */
  var EXPRO = []; /* Ali, 1 Dec 2026 (2:27pm): an expired RO is removed from the site entirely - no chip count, no expired line, superseding the Nov 30 / Dec 1 8:23am orphan-zone rule. expLine machinery kept in case Ali reinstates it. Removed: 843066 (zones 13,22,23), 853657 (31), 857187 (35), all expired 30-Nov-2026. */
  var BASERO = ['852274', '854376'];
  var EXPL = { en: function (n, d) { return 'RO ' + n + ': Expired on ' + d; }, ar: function (n, d) { return 'RO ' + n + ': \u0627\u0646\u062a\u0647\u0649 \u0641\u064a ' + d; } };
  
  function expLine(d) { return '<p class="ro-exp" dir="' + ((lang === 'ar' || false) ? 'rtl' : 'ltr') + '">' + esc((EXPL[lang] || EXPL.en)(d[0], d[2])).replace('RO ' + d[0], '<bdi>RO ' + d[0] + '</bdi>').replace(d[2], '<bdi>' + d[2] + '</bdi>') + '</p>'; }
  var roF = 'all';
  var RFL = { en: ['All', 'Valid', 'Expiring soon', 'Expired'], ar: ['\u0627\u0644\u0643\u0644', '\u0633\u0627\u0631\u064a', '\u064a\u0646\u062a\u0647\u064a \u0642\u0631\u064a\u0628\u0627', '\u0645\u0646\u062a\u0647\u064a'] };
  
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
      en: n === 0 ? 'Last day' : n + (n === 1 ? ' day left' : ' days left'), ar: n === 0 ? '\u0622\u062e\u0631 \u064a\u0648\u0645' : n === 1 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645' : n === 2 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645\u0627\u0646' : '\u0628\u0627\u0642\u064a ' + n + ' \u0623\u064a\u0627\u0645'
    })[lang] || (n === 0 ? 'Last day' : n + ' days left');
    return txt;
  }
  function roBadge(d) {
    var st = roSt(d), txt = roTxt(d);
    return '<span class="ro-bdg ' + (st === 'v' ? 'g' : st === 's' ? 'y' : 'r') + '">' + esc(txt) + '</span>';
  }

  var roTT = null;
  var PRN = { en: ['Print permit summary', 'RO permits summary - RF002', 'Printed on', 'Status'], ar: ['\u0637\u0628\u0627\u0639\u0629 \u0645\u0644\u062e\u0635 \u0627\u0644\u062a\u0635\u0627\u0631\u064a\u062d', '\u0645\u0644\u062e\u0635 \u062a\u0635\u0627\u0631\u064a\u062d \u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642 - RF002', '\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0628\u0627\u0639\u0629', '\u0627\u0644\u062d\u0627\u0644\u0629'] };
  
  function roPrintBtn() { var P = PRN[lang] || PRN.en; return '<button type="button" class="btn alt ro-prn" id="ro-print">' + esc(P[0]) + '</button>'; }
  function roPrintBuild() {
    var P = PRN[lang] || PRN.en, t = roTT || {}, old = document.getElementById('print-sum'); if (old) old.remove();
    var seen = {}, all = ROD.concat(EXPRO).filter(function (d) { if (seen[d[0]]) return false; seen[d[0]] = 1; return true; });
    all.sort(function (a, b) { return dMs(a[2]) - dMs(b[2]); });
    var td = new Date(todayMs()), ds = ('0' + td.getUTCDate()).slice(-2) + '/' + ('0' + (td.getUTCMonth() + 1)).slice(-2) + '/' + td.getUTCFullYear();
    var el = document.createElement('div'); el.id = 'print-sum'; el.setAttribute('dir', (lang === 'ar' || false) ? 'rtl' : 'ltr');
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
    ['Double drum roller HAMM HD 110', '74831', '2027-11-06', '2027-11-04', '2027-11-15', 'fitness-trg14c2026-3414.pdf', '2026-11-16', { en: 'Registration renewed on 2026-11-07. Insurance expiry is as printed on the registration; no separate policy was supplied. The registration states the machine is not permitted to travel on paved roads. Fitness is the two-page TÜV Rheinland certificate of thorough examination TRG14C2026-3414, inspected 2026-11-16 and issued 2026-11-18.', ar: 'جددت الاستمارة بتاريخ 2026-11-07. تاريخ انتهاء التأمين كما هو مطبوع على الاستمارة؛ لم ترفق وثيقة تأمين منفصلة. الاستمارة تنص على أن المعدة غير مسموح لها بالسير على الطرق المعبدة. اللياقة بشهادة الفحص الشامل من TÜV Rheinland رقم TRG14C2026-3414 من صفحتين، فحص 2026-11-16 وصدرت 2026-11-18.' }, null, null, null, { f: 'istimara-74831.pdf', en: 'Registration printed 2027-11-06 expiry, renewed 2026-11-07.', ar: 'الاستمارة مطبوع عليها انتهاء 2027-11-06، مجددة 2026-11-07.' }],
    ['Pneumatic tyre roller BOMAG BW 24 RH', '69423', '2027-10-10', '2027-10-09', '2027-02-02', 'fitness-trg30c2026-086.pdf', '2026-02-03', { en: 'Registration renewed on 2026-10-11. Insurance expiry is as printed on the registration; no separate policy was supplied. The registration states the machine is not designated for travel on paved roads. Fitness is the two-page TÜV Rheinland inspection report TRG30C2026-086, inspected 2026-02-03; the report prints no issue date and shows the previous examination as unknown.', ar: 'جددت الاستمارة بتاريخ 2026-10-11. تاريخ انتهاء التأمين كما هو مطبوع على الاستمارة؛ لم ترفق وثيقة تأمين منفصلة. الاستمارة تنص على أن المعدة غير مخصصة للسير على الطرق المعبدة. اللياقة بتقرير فحص TÜV Rheinland رقم TRG30C2026-086 من صفحتين، فحص 2026-02-03؛ التقرير لا يذكر تاريخ إصدار ويبين أن الفحص السابق غير معروف.' }, null, null, null, { f: 'istimara-69423.pdf', en: 'Registration printed 2027-10-10 expiry, renewed 2026-10-11.', ar: 'الاستمارة مطبوع عليها انتهاء 2027-10-10، مجددة 2026-10-11.' }],
    ['Road maintenance vehicle SINOTRUK HOHAN N5G (2020)', '135250', '2027-09-14', '2027-09-14', '', 'istimara-135250.jpg', '', { en: 'Registration renewed on 2026-09-20. Insurance expiry is as printed on the registration; no separate policy was supplied.', ar: 'جددت الاستمارة بتاريخ 2026-09-20. تاريخ انتهاء التأمين كما هو مطبوع على الاستمارة؛ لم ترفق وثيقة تأمين منفصلة.' }],
    ['Hand plate compactor (Husqvarna LFV100) | PLC-026 | HIM 29786-26-C11 | S/N 202527100339', '', '', '', '','fitness-compactor-plc026-c11.pdf', '', null, ['HIM 29786-26-C11', '2026-07-05', '2027-07-04'], null, 'PLC-026'],
    ['Double drum roller BOMAG BW 90 SL-5', '81211', '2027-10-17', '2027-10-17', '', 'istimara-81211-redacted.pdf', '', { en: 'The attached PDF is the registration only. The machine is not designated for travel on paved roads. Roller operation is covered by the third-party operator card below; the driving licence authorizes Excavator only.', ar: 'الملف المرفق هو الاستمارة فقط. المعدة غير مخصصة للسير على الطرق المعبدة. تشغيل الرولر مغطى ببطاقة المشغل الخارجية أدناه، ورخصة القيادة مصرحة للحفار فقط.' }, ['HIM 31124-26-C1', '2026-10-27', '2027-10-26']],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C9 | S/N GCBBH-1326915', '', '', '', '2027-11-25', 'fitness-him-31549-26-c9.pdf'],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C10 | S/N GCBBH-1421447', '', '', '', '2027-11-25', 'fitness-him-31549-26-c10.pdf'],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C11 | S/N GCBBH-1376548', '', '', '', '2027-11-25', 'fitness-him-31549-26-c11.pdf'],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C12 | S/N GCBBH-1220112', '', '', '', '2027-11-25', 'fitness-him-31549-26-c12.pdf'],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C13 | S/N GCBBH-1376829', '', '', '', '2027-11-25', 'fitness-him-31549-26-c13.pdf'],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C14 | S/N GCBBH-1220246', '', '', '', '2027-11-25', 'fitness-him-31549-26-c14.pdf'],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C15 | S/N GCBBH-1195359', '', '', '', '2027-11-25', 'fitness-him-31549-26-c15.pdf'],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C16 | S/N GCBBH-1195054', '', '', '', '2027-11-25', 'fitness-him-31549-26-c16.pdf'],
    ['Gasoline generator (Honda EZ 6500CXS) | HIM 31549-26-C17 | S/N GCBBH-1376938', '', '', '', '2027-11-25', 'fitness-him-31549-26-c17.pdf'],
    ['Asphalt cutting machine (Husqvarna FS410D) | HIM 31549-26-C18', '', '', '', '2027-11-25', 'fitness-him-31549-26-c18.pdf', '', null, null, ['965150116', '2025 1920010']],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C19 | S/N 202527100343', '', '', '', '2027-11-25', 'fitness-him-31549-26-c19.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C20 | S/N 202539100106', '', '', '', '2027-11-25', 'fitness-him-31549-26-c20.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C21 | S/N 202539100101', '', '', '', '2027-11-25', 'fitness-him-31549-26-c21.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C22 | S/N 20257100340', '', '', '', '2027-11-25', 'fitness-him-31549-26-c22.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C23 | S/N 202540100019', '', '', '', '2027-11-25', 'fitness-him-31549-26-c23.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C24 | S/N 202527100350', '', '', '', '2027-11-25', 'fitness-him-31549-26-c24.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C25 | S/N 202539100094', '', '', '', '2027-11-25', 'fitness-him-31549-26-c25.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C26 | S/N 202527100347', '', '', '', '2027-11-25', 'fitness-him-31549-26-c26.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C27 | S/N 202540100027', '', '', '', '2027-11-25', 'fitness-him-31549-26-c27.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C28 | S/N 202540100021', '', '', '', '2027-11-25', 'fitness-him-31549-26-c28.pdf'],
    ['Hand plate compactor (Husqvarna LF100) | HIM 31549-26-C29 | S/N 20254010015', '', '', '', '2027-11-25', 'fitness-him-31549-26-c29.pdf'],
    ['Milling WIRTGEN W200F', '79876', '2026-11-02', '2026-11-02', '2026-11-10', 'equipment-certificates.pdf'],
    ['Milling WIRTGEN W200F', '74497', '2026-08-26', '2026-09-24', '2026-05-17', 'equipment-certificates.pdf'],
    ['Mini milling WIRTGEN W50DC', '80201', '2026-12-09', '2026-12-09', '2026-12-22', 'equipment-certificates.pdf'],
    ['Paver VOGELE Super 800', '78547', '2027-08-08', '2027-08-31', '2027-02-04', 'equipment-certificates.pdf', '2026-02-05', { en: 'The updated registration lists Al Mohannadi for Roads, Trading & Contracting as registered owner, and records the insurance expiry shown above. The machine is not designated for travel on paved roads. TÜV report TRG32C2026-016 is unchanged. The linked register contains the inspection report and older registration and insurance copies.', ar: 'الاستمارة المحدثة تسجل المهندي للطرق والتجارة والمقاولات كمالك، ومنها نقل تاريخ انتهاء التأمين أعلاه. المعدة غير مخصصة للسير على الطرق المعبدة. تقرير TÜV رقم TRG32C2026-016 لم يتغير. الملف المرتبط يضم تقرير الفحص ونسخ الاستمارة والتأمين السابقة.' }],
    ['Paver VOGELE Super 1800-3', '73605', '2026-06-03', '2026-06-03', '2026-09-07', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80354', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80355', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80518', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Tandem roller BOMAG BW90 SL-5', '80519', '2027-02-07', '2027-02-07', '2027-02-13', 'equipment-certificates.pdf'],
    ['Roller HAMM HD10VT', '69754', '2027-11-27', '2027-11-30', '2027-02-04', 'fitness-trg32c2026-017.pdf', '2026-02-05', null, null, null, null, { f: 'istimara-69754-renewed.pdf', en: 'Insurance expiry is as printed on the renewed registration; no separate policy was supplied. The roller is not designated for travel on paved roads. The two-page TÜV report TRG32C2026-017 is the same inspection, not a renewal.', ar: 'انتهاء التأمين كما هو مطبوع على الاستمارة المجددة؛ لم ترفق وثيقة تأمين منفصلة. المعدة غير مخصصة للسير على الطرق المعبدة. تقرير TÜV رقم TRG32C2026-017 من صفحتين وهو لنفس الفحص، وليس تجديدا.' }],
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
    ['Wind blower BILLY GOAT F1402V (Marathon Sealing)', '', '', '', '2027-08-03', 'fitness-wind-blower-113.pdf'],
    ['Sealant kettle CRAFCO SuperShot SS60 (Marathon Sealing)', '', '', '', '2027-08-03', 'fitness-sealant-kettle-110.pdf'],
    ['Asphalt crack router MARATHON MEI 000605 (Marathon Sealing)', '', '', '', '2027-08-03', 'fitness-crack-router-112.pdf'],
    ['Asphalt crack router MARATHON MEI 000588 (Marathon Sealing)', '', '', '', '2027-08-03', 'fitness-crack-router-111.pdf'],
    ['Truck mounted attenuator (TMA), Scorpion 10.000', '103048', '2026-12-14', '', '2027-08-16', 'fitness-tma-103048.pdf'],
    ['Truck mounted attenuator (TMA), JAC', '103064', '2026-12-14', '2026-12-14', '', 'istimara-tma-103064.pdf'],
    ['Truck mounted attenuator (TMA), Sinotruk', '65055', '', '', '', 'inspection-tma-65055.pdf', '21-Sep-2026'],
    ['Pickup HINO', '188589', '2027-01-07', '2027-01-07', '', 'istimara-hino-188589.pdf'],
    ['Medium truck ISUZU NMR (2026)', '100991 TK', '2027-11-03', '2027-11-03', '', 'istimara-100991.jpg', '', { en: 'Registration (istimara) printed 2026-11-09: private truck, owner ALMOHANNADI FOR ROADS AND TRADING AND CONTRACTING, owner ID 15-0143-00, expiry 2027-11-03. Vehicle information sheet: ISUZU NMR, model year 2026, made in Japan, medium truck with double cab, 4 cylinders, 6 seats, white, chassis JAAJP23T2T7K02908, engine 358K45. Insured with الدوحة للتأمين الإسلامي (Doha Islamic Insurance), comprehensive, policy P/169723/2026/P, insurance expiry 2027-11-03. Ownership: installments with شركة الجيدة للسيارات والتجارة (Al Jaidah Cars & Trading).', ar: 'الاستمارة مطبوع عليها 2026-11-09: شاحنة خاصة، المالك المهندي للطرق والتجارة والمقاولات، اثبات المالك 15-0143-00، انتهاء الترخيص 2027-11-03. ورقة بيانات المركبة: ISUZU NMR، سنة الصنع 2026، بلد الصنع اليابان، شاحنة متوسطة غمارتين، 04 اصطوانات، 006 مقاعد، أبيض، رقم القاعدة JAAJP23T2T7K02908، رقم المحرك 358K45. مؤمنة لدى الدوحة للتأمين الإسلامي، شامل، رقم الوثيقة P/169723/2026/P، انتهاء التأمين 2027-11-03. نوع الملكية: اقساط شركة الجيدة للسيارات والتجارة.' }]
  ];
  var eqF = 'all';
  var EQL = { en: 'To search for equipment, type the plate or certificate number here', ar: '\u0644\u0644\u0628\u062d\u062b \u0639\u0646 \u0645\u0639\u062f\u0629 \u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0634\u0647\u0627\u062f\u0629 \u0647\u0646\u0627' };
  
  var EQPH = { en: 'Plate or certificate no., e.g. 79876 or C4', ar: '\u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629 \u0623\u0648 \u0627\u0644\u0634\u0647\u0627\u062f\u0629\u060c \u0645\u062b\u0644 79876 \u0623\u0648 C4' };
  
  var EQH = { en: 'Equipment by plate number', ar: '\u0627\u0644\u0645\u0639\u062f\u0627\u062a \u062d\u0633\u0628 \u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629' };
  
  var EQN = { en: 'No equipment matches this search.', ar: '\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0639\u062f\u0627\u062a \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0628\u062d\u062b.' };
  
  var EQT = { en: ['Plate', 'Istimara', 'Insurance', 'Fitness', 'Inspection', 'Operator'], ar: ['\u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629', '\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0629', '\u0627\u0644\u062a\u0623\u0645\u064a\u0646', '\u0627\u0644\u0644\u064a\u0627\u0642\u0629', '\u0627\u0644\u0641\u062d\u0635', '\u0627\u0644\u0645\u0634\u063a\u0644'] };
  /* equipment plate -> verified operator details. Record only confirmed assignments and fields; never infer a missing expiry. */
  var EQOP = { '74831': { n: 'Masahid Kaleem Muslim Khan', training: { en: 'Roller Operator', ar: 'مشغل دكاك' }, licenceClass: { en: 'Loader', ar: 'شويل' }, licenceNote: { en: 'The licence is stamped Loader. Under the licence-category mapping, Loader does not cover Roller; roller authorization rests on the TÜV roller operator card TRG20A2025-12194.', ar: 'الرخصة مختومة بفئة شويل. وفق جدول فئات الرخصة، فئة شويل لا تغطي الدكاك؛ تصريح تشغيل الدكاك مستند إلى بطاقة مشغل الرولر من TÜV رقم TRG20A2025-12194.' }, c: 'TRG20A2025-12194', ce: '2026-12-24', le: '2030-10-06', ci: 'op-74831-card.jpg', li: 'op-74831-licence.jpg', x: [['op-74831-card-back.jpg', 'Operator card, back (image)', 'بطاقة المشغل - الخلف (صورة)'], ['op-74831-licence-back.jpg', 'Driving licence, back (image)', 'رخصة القيادة - الخلف (صورة)']] }, '69423': { n: 'Mohammad Sheikh Farid', le: '2031-05-03', note: { en: 'PTR (pneumatic tyre roller) operator assessment completed on 2026-12-26 under TÜV work order for ID 28705036386. The TÜV operator card has not been issued yet; it will be added when it arrives.', ar: 'تم تقييم مشغل PTR (دكاك الإطارات الهوائية) بتاريخ 2026-12-26 بموجب أمر عمل TÜV للرقم 28705036386. لم تصدر بطاقة المشغل من TÜV بعد، وستضاف عند وصولها.' }, li: 'op-69423-licence.jpg', x: [['op-69423-qid.jpg', 'Residency permit (QID), front (image)', 'بطاقة الإقامة - الوجه (صورة)'], ['op-69423-qid-back.jpg', 'Residency permit, back (image)', 'بطاقة الإقامة - الخلف (صورة)'], ['op-69423-licence-back.jpg', 'Driving licence, back (image)', 'رخصة القيادة - الخلف (صورة)'], ['op-69423-ptr-assessment.jpg', 'PTR operator assessment, TÜV work order 2026-12-26 (photo)', 'تقييم مشغل PTR، أمر عمل TÜV بتاريخ 2026-12-26 (صورة)']] }, '78547': { n: 'Nurul Haque M. Haque', training: { en: 'Asphalt Paver Operator', ar: 'مشغل فرادة الأسفلت' }, ce: '2027-11-25', le: '2028-06-26' }, '69754': { n: 'Nurul Haque M. Haque', training: { en: 'Roller Operator', ar: 'مشغل رولر' }, ce: '2027-11-25', le: '2028-06-26' }, '80520': { n: 'Gurmeet Singh C. Singh', training: { en: 'Roller Operator', ar: 'مشغل دكاك' }, ce: '2027-05-03', le: '2029-03-12', licenceClass: { en: 'Excavator', ar: 'حفار' }, licenceNote: { en: 'The licence is stamped Excavator. Under the licence-category mapping, Excavator covers Roller operation.', ar: 'الرخصة مختومة بفئة حفار. وفق جدول فئات الرخصة، فئة حفار تغطي تشغيل الدكاك.' } }, '80777': { n: 'Alaudin Dhuniya', training: { en: 'Excavator Operator', ar: 'مشغل حفار' }, ce: '2027-05-03', le: '2028-10-07' }, '80327': { n: 'Abdul Auwal Musalman', ce: '2027-05-03', le: '2030-02-04', ci: 'op-80327-card-extract.jpg', li: 'op-80327-driving-extract.jpg' }, '81211': { n: 'Gurmeet Singh C. Singh', c: 'HIM 29068-26-C5', ce: '2027-05-03', le: '2029-03-12', ci: 'op-81211-card.jpg', li: 'op-81211-licence.jpg', x: [['op-81211-card-back.jpg', 'Operator card, back (image)', 'بطاقة المشغل - الخلف (صورة)'], ['op-81211-licence-back.jpg', 'Driving licence, back (image)', 'رخصة القيادة - الخلف (صورة)']] }, '103064': { n: 'Lalit Bahadur Shrestha', le: '2027-05-09', li: 'op-tma-103064-licence-extract.jpg' }, '188589': { n: 'Sher Bahader F. Khan', le: '2031-06-20', li: 'op-sher-licence.jpg', x: [['op-sher-residency.jpg', 'Residency permit (image)', '\u0631\u062e\u0635\u0629 \u0627\u0644\u0625\u0642\u0627\u0645\u0629 (\u0635\u0648\u0631\u0629)'], ['op-sher-passport.jpg', 'Residency permit, back (image)', '\u0627\u0644\u0625\u0642\u0627\u0645\u0629 - \u0627\u0644\u062e\u0644\u0641 (\u0635\u0648\u0631\u0629)']] }, '103048': { n: 'Ram Prasad Chaudhary', c: 'HIM 28848-26-C5', ce: '2027-04-15', le: '2028-10-25', ci: 'op-ram-prasad-card.jpg', li: 'op-ram-prasad-licence.jpg' }, '100991 TK': { n: 'Mohammad A. A. R. Bapari', licenceClass: { en: 'Bus, Medium Truck, Trailer', ar: 'حافلة، شاحنة متوسطة، مقطورة' }, le: '2030-10-07', li: 'op-100991-licence.jpg', x: [['op-100991-licence-back.jpg', 'Driving licence, back (image)', 'رخصة القيادة - الخلف (صورة)']], note: { en: 'Driving licence no. 27305003348, first issued 2008-10-13, valid to 2030-10-07. Nationality Bangladesh; date of birth printed as 1970-01-01. Authorized categories on the licence: Bus, Medium Truck, Trailer. No separate operator card is held for this driver.', ar: 'رقم رخصة القيادة 27305003348، أول إصدار 2008-10-13، سارية حتى 2030-10-07. الجنسية بنغلاديش، وتاريخ الميلاد المطبوع 1970-01-01. الفئات المصرح بها: حافلة، شاحنة متوسطة، مقطورة. لا توجد بطاقة مشغل منفصلة لهذا السائق.' } } };
  var EQOL = {"en": ["Operator card", "Card no.", "Card expiry", "Driving licence expiry", "Operator card (image)", "Driving licence (image)"], "ar": ["\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0634\u063a\u0644", "\u0631\u0642\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629", "\u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u0628\u0637\u0627\u0642\u0629", "\u0627\u0646\u062a\u0647\u0627\u0621 \u0631\u062e\u0635\u0629 \u0627\u0644\u0642\u064a\u0627\u062f\u0629", "\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0634\u063a\u0644 (\u0635\u0648\u0631\u0629)", "\u0631\u062e\u0635\u0629 \u0627\u0644\u0642\u064a\u0627\u062f\u0629 (\u0635\u0648\u0631\u0629)"]};
  function eqOpD(d) { return (d[1] && EQOP[d[1]]) || null; }
  function eqOp(d) { var o = eqOpD(d); return o ? o.n : ''; }
  function eqOpBlock(d) {
    var o = eqOpD(d); if (!o) return '';
    var L = EQOL[lang] || EQOL.en, T = EQT[lang] || EQT.en;
    var rows = [], A = lang === 'ar' ? ['التدريب', 'انتهاء بطاقة التدريب'] : ['Training', 'Training card expiry'];
    function row(label, value, date, numeric) {
      if (!value) return;
      var x = date && eqMs(value) < todayMs() ? ' class="eq-x"' : '';
      rows.push('<div><dt>' + esc(label) + '</dt><dd' + x + '>' + (date || numeric ? '<bdi dir="ltr">' + esc(value) + '</bdi>' : esc(value)) + '</dd></div>');
    }
    if (o.training) row(A[0], o.training[lang] || o.training.en);
    row(L[1], o.c, false, true);
    row(o.training ? A[1] : L[2], o.ce, true);
    if (o.licenceClass) row(lang === 'ar' ? 'فئة رخصة القيادة' : 'Driving licence category', o.licenceClass[lang] || o.licenceClass.en);
    row(L[3], o.le, true);
    var note = o.licenceNote ? '<p class="note">' + esc(o.licenceNote[lang] || o.licenceNote.en) + '</p>' : '';
    if (o.note) note += '<p class="note">' + esc(o.note[lang] || o.note.en) + '</p>';
    var img = function (src, al) { return '<a href="assets/' + src + '?v=256" target="_blank" rel="noopener"><img class="opimg" loading="lazy" src="assets/' + src + '?v=256" alt="' + esc(al) + '"></a>'; };
    var images = (o.ci ? img(o.ci, L[4]) : '') + (o.li ? img(o.li, L[5]) : '') + (o.x || []).map(function (e) { return img(e[0], lang === 'ar' ? e[2] : e[1]); }).join('');
    return '<div class="opbox"><h4>' + esc(T[5]) + ': ' + esc(o.n) + '</h4>' + (rows.length ? '<dl class="ro-det">' + rows.join('') + '</dl>' : '') + note + (images ? '<div class="opimgs">' + images + '</div>' : '') + '</div>';
  }
  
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
      en: n === 0 ? 'Last day' : n + (n === 1 ? ' day left' : ' days left'), ar: n === 0 ? '\u0622\u062e\u0631 \u064a\u0648\u0645' : n === 1 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645' : n === 2 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645\u0627\u0646' : '\u0628\u0627\u0642\u064a ' + n + ' \u0623\u064a\u0627\u0645'
    })[lang] || (n === 0 ? 'Last day' : n + ' days left');
    return txt;
  }
  function eqChips() {
    var L = RFL[lang] || RFL.en, K = ['all', 'v', 's', 'x'];
    var cn = { all: 0, v: 0, s: 0, x: 0 };
    EQD.forEach(function (d) { cn.all++; var st = eqSt(d); if (st !== 'u') cn[st]++; });
    return '<div class="ro-fl" id="eq-fl" role="group">' + K.map(function (k, i) { return '<button type="button" data-ef="' + k + '" aria-pressed="' + (eqF === k) + '" class="' + (eqF === k ? 'on' : '') + '">' + esc(L[i]) + ' <bdi dir="ltr">' + cn[k] + '</bdi></button>'; }).join('') + '</div>';
  }
  /* Certificate-number search (Ali, 16 Dec): a query like C4 matches only the exact C-token in the machine name, so C1 never returns C10 or C11. */
  function eqCertTokens(d) { return d[0].toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return /^c\d+$/.test(w); }); }
  function eqHasCert(d, digits) { var n = String(parseInt(digits, 10)); return eqCertTokens(d).some(function (w) { return String(parseInt(w.slice(1), 10)) === n; }); }
  var EQID = {
    en: ['Product no. (machine plate)', 'Machine serial (machine plate)', 'The issuer lists the product number under “ENG SER No.” and does not list the machine serial. The site links these identifiers for lookup; the issuer has not verified this serial on the certificate.', 'Next examination due (as printed)'],
    ar: ['رقم المنتج (لوحة المعدة)', 'الرقم التسلسلي (لوحة المعدة)', 'الشهادة تذكر رقم المنتج في خانة ENG SER No. ولا تذكر الرقم التسلسلي للمعدة. ربط الرقمين هنا لتسهيل البحث، وليس توثيقا للسيريال من الجهة المصدرة.', 'موعد الفحص القادم (كما هو مطبوع)']
  };
  function eqIdTerms(d) { return d[9] ? d[9].join(' ') + ' ' + d[9][1].replace(/\s+/g, '') : ''; }
  function eqCards(t, q) {
    var raw = String(q).trim().toLowerCase(), isNum = /^\d*$/.test(raw), ew = raw.split(/\s+/).filter(Boolean);
    var cm = raw.match(/^c[\s-]*(\d+)$/);
    var list = EQD.filter(function (d) { var ok = !raw || (d[9] && d[9].some(function (v) { return raw.replace(/\s+/g, '') === v.replace(/\s+/g, ''); })) || (cm ? eqHasCert(d, cm[1]) : isNum ? (d[1].indexOf(raw) > -1 || (!d[1] && d[0].indexOf('S/N ' + raw) > -1)) : ew.every(function (w) { return (d[0] + ' ' + d[1]).toLowerCase().indexOf(w) > -1; })); return ok && (eqF === 'all' || eqSt(d) === eqF); });
    if (!list.length) return '<p class="srch-none">' + esc(EQN[lang] || EQN.en) + '</p>';
    return list.map(function (d) {
      var f = 'assets/' + d[5], st = eqSt(d), L = EQT[lang] || EQT.en;
      var badge = st === 'u' || d[7] || d[9] ? '' : '<span class="ro-bdg ' + (st === 'v' ? 'g' : st === 's' ? 'y' : 'r') + '">' + esc(eqTxt(d)) + '</span>';
      var rows = '', xd = function (x) { return x && eqMs(x) < todayMs() ? ' class="eq-x"' : ''; };
      if (d[1]) rows += '<div><dt>' + esc(L[0]) + '</dt><dd><bdi dir="ltr">' + d[1] + '</bdi></dd></div>';
      if (d[2]) rows += '<div><dt>' + esc(L[1]) + '</dt><dd' + xd(d[2]) + '><bdi dir="ltr">' + d[2] + '</bdi></dd></div>';
      if (d[3]) rows += '<div><dt>' + esc(L[2]) + '</dt><dd' + xd(d[3]) + '><bdi dir="ltr">' + d[3] + '</bdi></dd></div>';
      if (d[4]) rows += '<div><dt>' + esc(d[9] ? EQID[lang][3] : L[3]) + '</dt><dd' + xd(d[4]) + '><bdi dir="ltr">' + d[4] + '</bdi></dd></div>';
      if (d[6]) rows += '<div><dt>' + esc(L[4]) + '</dt><dd><bdi dir="ltr">' + d[6] + '</bdi></dd></div>';
      var useNote = d[7] ? '<p class="note">' + esc(d[7][lang] || d[7].en) + '</p>' : '';
      if (d[9]) {
        d[9].forEach(function (v, i) { rows += '<div><dt>' + esc(EQID[lang][i]) + '</dt><dd><bdi dir="ltr">' + esc(v) + '</bdi></dd></div>'; });
        useNote += '<p class="note">' + esc(EQID[lang][2]) + '</p>';
      }
      var extra = d[11], docLabel = extra ? (lang === 'ar' ? 'تقرير الفحص (PDF)' : 'Inspection report (PDF)') : t.docOpen;
      var docDownload = t.docDl;
      if (/^istimara-.*\.jpe?g$/i.test(d[5])) {
        docLabel = lang === 'ar' ? 'عرض الاستمارة الأصلية' : 'View original registration';
        docDownload = lang === 'ar' ? 'تحميل الصورة الأصلية' : 'Download original image';
      }
      if (extra) useNote += '<p class="note">' + esc(extra[lang] || extra.en) + '</p>';
      var tpc = d[8], incomplete = '';
      if (tpc) {
        var N = lang === 'ar' ? ['شهادة الفحص (TPC): غير مكتملة وغير متحقق منها', d[10] === 'PLC-026' ? 'لم تصل إلا الصفحة 1 من 2. نُشرت الصفحة المتاحة للاطلاع بناءً على تعليمات مالك الموقع؛ ولا يثبت هذا السجل لياقة المعدة للتشغيل.' : 'وصلت صفحة 1 من 2 فقط. لم يرفع ملف الشهادة ولا يعتمد هذا السجل لإثبات اللياقة للتشغيل.', 'رقم الشهادة', 'تاريخ الفحص المطبوع', 'موعد الفحص القادم المطبوع'] : ['TPC: incomplete and unverified', d[10] === 'PLC-026' ? 'Only page 1 of 2 was received. The available page is published for viewing as instructed by the site owner. This entry does not verify fitness for use.' : 'Only page 1 of 2 was received. No certificate file is attached; this entry does not verify fitness for use.', 'Certificate number', 'Printed inspection date', 'Printed next examination due'];
        incomplete = '<div class="note"><h4>' + esc(N[0]) + '</h4><p>' + esc(N[1]) + '</p><dl class="ro-det">' + tpc.map(function (v, i) { return '<div><dt>' + esc(N[i+2]) + '</dt><dd><bdi dir="ltr">' + esc(v) + '</bdi></dd></div>'; }).join('') + '</dl></div>';
      }
      return '<div class="ro-doc"><h3>' + esc(d[0]) + (d[1] ? ' <bdi dir="ltr">' + d[1] + '</bdi>' : '') + ' ' + badge + '</h3>' +
        (d[5] ? '<a class="btn" href="' + f + '" target="_blank" rel="noopener">' + esc(docLabel) + '</a> <a class="btn alt" href="' + f + '" download>' + esc(docDownload) + '</a> ' + shareBtn(f, d[0] + (d[1] ? ' ' + d[1] : '')) : '') +
        (extra ? ' <a class="btn alt" href="assets/' + extra.f + '" target="_blank" rel="noopener">' + esc(lang === 'ar' ? 'الاستمارة المجددة (PDF)' : 'Renewed registration (PDF)') + '</a>' : '') +
        '<dl class="ro-det">' + rows + '</dl>' + useNote + incomplete + eqOpBlock(d) + '</div>';
    }).join('');
  }
  /* Operators' licences & assessments (Ali, 1 Dec): pages 34-58 of equipment-certificates.pdf. Same status logic as machines; expired stay listed (nothing deleted). Jahangir Alam has no formal assessment certificate. */
  var OPD = [
    [EQOP['78547'].n, EQOP['78547'].training.en, EQOP['78547'].le, EQOP['78547'].ce, false, '-', { en: 'Roller Operator', ar: 'مشغل رولر', issued: '2026-11-26', expiry: '2027-11-25' }],
    ['Shan Deo Yadav', 'milling', '2031-01-03', '2026-05-17'],
    ['Shibji Kumar Pandit', 'milling', '2028-12-27', '2027-01-03'],
    ['Mohammad Sohag Sheikh', 'paver', '2027-02-14', '2027-05-03'],
    ['Sajib Mia Md Osman Miah', 'paver', '2031-01-03', '2026-06-29'],
    ['Mahipal Gavvala', 'roller', '2027-03-06', '2027-05-03'],
    ['Sivakumar Thangavadivel', 'roller', '2031-02-23', '2027-01-12'],
    ['Pradip Kumar Sah', 'roller', '2027-02-28', '2027-05-03'],
    ['Gurmeet Singh C. Singh', 'roller', '2029-03-12', '2027-05-03', '', '', null, 'EXCAVATOR'],
    ['Mosaraf Hossan M. S. Ullah', 'roller', '2031-02-21', '2027-05-03'],
    ['Rashad Mahmud H. Hossain', 'roller', '2027-02-19', '2027-05-03'],
    ['Mohammed Mofizul Islam Abdul Kuddos', 'roller compactor', '2026-12-11', '2027-02-17'],
    ['Ram Prasad Chaudhary', 'TMA', '2028-10-25', '2027-04-15', '', '-'],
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
    ['Sher Bahader F. Khan', 'pickup', '2031-06-20', '', '', '-']
  ];
  var opF = 'all';
  var OPH = { en: 'Operators', ar: '\u0627\u0644\u0645\u0634\u063a\u0644\u0648\u0646' };
  
  var OPL = { en: 'To search for an operator, type the name or machine here', ar: '\u0644\u0644\u0628\u062d\u062b \u0639\u0646 \u0645\u0634\u063a\u0644 \u0627\u0643\u062a\u0628 \u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0645\u0639\u062f\u0629 \u0647\u0646\u0627' };
  
  var OPP = { en: 'Name or machine, e.g. Shan or milling', ar: '\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0645\u0639\u062f\u0629' };
  
  var OPN = { en: 'No operator matches this search.', ar: '\u0644\u0627 \u064a\u0648\u062c\u062f \u0645\u0634\u063a\u0644 \u0645\u0637\u0627\u0628\u0642.' };
  
  var OPT = { en: ['Operator', 'Machine', 'Licence expiry', 'Assessment expiry'], ar: ['\u0627\u0644\u0645\u0634\u063a\u0644', '\u0627\u0644\u0645\u0639\u062f\u0629', '\u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u0631\u062e\u0635\u0629', '\u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u062a\u0642\u064a\u064a\u0645'] };
  
  var OPNC = { en: 'No formal certificate (handwritten inspection sheet only)', ar: '\u0644\u0627 \u064a\u0648\u062c\u062f \u062a\u0642\u064a\u064a\u0645 \u0631\u0633\u0645\u064a (\u0648\u0631\u0642\u0629 \u0641\u062d\u0635 \u0645\u0643\u062a\u0648\u0628\u0629 \u0628\u062e\u0637 \u0627\u0644\u064a\u062f \u0641\u0642\u0637)' };

  /* Licence categories (Ali's official mapping, 31 Dec 2026). A Qatari driving licence is stamped with
     categories, and each category authorizes a set of machines. A machine is covered only when the operator's
     licence carries a category that lists it. Grader is accepted under LOADER or OTHER. */
  var OPT_CAT = { en: 'Licence category', ar: 'فئة الرخصة' };
  var LICNC = { en: 'does not cover this machine', ar: 'لا تغطي هذه المعدة' };
  var LICAT = [
    ['crawler crane', ['EXCAVATOR']], ['excavator', ['EXCAVATOR']], ['roller', ['EXCAVATOR']],
    ['compactor', ['EXCAVATOR']], ['milling', ['EXCAVATOR']], ['paver', ['EXCAVATOR']],
    ['trencher', ['EXCAVATOR']], ['dozer', ['EXCAVATOR']],
    ['concrete pump', ['CRANE']], ['man lift', ['CRANE']], ['crane', ['CRANE']],
    ['bobcat', ['LOADER']], ['skid steer', ['LOADER']], ['backhoe', ['LOADER']],
    ['wheel loader', ['LOADER']], ['tractor', ['LOADER']],
    ['grader', ['LOADER', 'OTHER']],
    ['forklift', ['FORKLIFT']],
    ['pickup', ['CAR']], ['light vehicle', ['CAR']],
    ['trailer', ['TRAILOR']], ['medium truck', ['MED. TRUCK', 'TRAILOR']],
    ['bus', ['BUS', 'TRAILOR', 'MED. TRUCK']]
  ];
  function licCats(machine) {
    var m = String(machine || '').toLowerCase();
    for (var i = 0; i < LICAT.length; i++) if (m.indexOf(LICAT[i][0]) > -1) return LICAT[i][1];
    return null;
  }
  function licOk(d) {
    if (!d[7]) return '';
    var need = licCats(d[1]);
    if (!need) return '';
    return need.indexOf(d[7]) > -1 ? 'ok' : 'bad';
  }

  /* Expired documents alert (Ali, 31 Dec 2026): everything expired that stays on the site - equipment
     certificates, istimaras, insurance, fitness, operator licences, operator cards and assessments. ROs are not
     included: they are removed the day after expiry. One compact line at the top of every page with a list he can
     open, driven by the same dates the sections use, so it clears itself when a renewal is filed. Dismissal is
     remembered for that exact set of expiries only. */
  var OPAW = {
    ist: { en: 'istimara', ar: '\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0629' },
    ins: { en: 'insurance', ar: '\u0627\u0644\u062a\u0623\u0645\u064a\u0646' },
    fit: { en: 'fitness certificate', ar: '\u0634\u0647\u0627\u062f\u0629 \u0627\u0644\u0644\u064a\u0627\u0642\u0629' },
    card: { en: 'operator card', ar: '\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0634\u063a\u0644' },
    lic: { en: 'driving licence', ar: '\u0631\u062e\u0635\u0629 \u0627\u0644\u0642\u064a\u0627\u062f\u0629' },
    ass: { en: 'operator assessment', ar: '\u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u0645\u0634\u063a\u0644' }
  };
  var OPA = {
    en: { pre: 'Expired:', docs: function (n) { return n + (n === 1 ? ' document' : ' documents'); }, show: 'Show list', hide: 'Hide list', view: 'Open equipment', close: 'Dismiss alert' },
    ar: { pre: '\u0645\u0646\u062a\u0647\u064a \u0627\u0644\u0635\u0644\u0627\u062d\u064a\u0629:', docs: function (n) { return n + ' \u0645\u0633\u062a\u0646\u062f'; }, show: '\u0639\u0631\u0636 \u0627\u0644\u0642\u0627\u0626\u0645\u0629', hide: '\u0625\u062e\u0641\u0627\u0621 \u0627\u0644\u0642\u0627\u0626\u0645\u0629', view: '\u0641\u062a\u062d \u0627\u0644\u0645\u0639\u062f\u0627\u062a', close: '\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u062a\u0646\u0628\u064a\u0647' }
  };
  var EXPW = { en: 'expired', ar: '\u0645\u0646\u062a\u0647\u064a' };
  function shortName(x) { return String(x).split('|')[0].trim(); }
  function expBadge(n) { return n ? ' <span class="ro-bdg r">' + n + ' ' + esc(EXPW[lang] || EXPW.en) + '</span>' : ''; }
  function expiredDocs() {
    var out = [], seen = {};
    function push(sec, n, w, d, q) { var k = sec + '|' + n + '|' + w.en + '|' + d; if (seen[k]) return; seen[k] = 1; out.push({ sec: sec, n: n, w: w, d: d, q: q || '' }); }
    EQD.forEach(function (d) {
      [[2, OPAW.ist], [3, OPAW.ins], [4, OPAW.fit]].forEach(function (p) {
        var v = d[p[0]];
        if (v && eqMs(v) < todayMs()) push('eq', shortName(d[0]), p[1], v, 'eq-plate|' + (d[1] || d[0]));
      });
    });
    Object.keys(EQOP).forEach(function (k) {
      var o = EQOP[k];
      if (o.ce && eqMs(o.ce) < todayMs()) push('op', o.n, OPAW.card, o.ce, 'eq-op|' + k);
      if (o.le && eqMs(o.le) < todayMs()) push('op', o.n, OPAW.lic, o.le, 'eq-op|' + k);
    });
    OPD.forEach(function (d) {
      if (d[2] && eqMs(d[2]) < todayMs()) push('op', d[0], OPAW.lic, d[2], 'op-q|' + d[0]);
      if (d[3] && eqMs(d[3]) < todayMs()) push('op', d[0], OPAW.ass, d[3], 'op-q|' + d[0]);
      if (d[6] && d[6].expiry && eqMs(d[6].expiry) < todayMs()) push('op', d[0], OPAW.card, d[6].expiry, 'op-q|' + d[0]);
    });
    out.sort(function (a, b) { return eqMs(b.d) - eqMs(a.d); });
    return out;
  }
  function opExpiredCount() {
    var seen = {}, n = 0;
    expiredDocs().forEach(function (x) { if (x.sec === 'op' && !seen[x.n]) { seen[x.n] = 1; n++; } });
    return n;
  }
  function opAlert() {
    var L = expiredDocs(); if (!L.length) return '';
    var sig = L.length + '|' + L[0].d + '|' + L[0].n;
    var off = '';
    try { off = localStorage.getItem('op-alert-off') || ''; } catch (err) { off = ''; }
    if (off === sig) return '';
    var t = OPA[lang] || OPA.en, f = L[0];
    var txt = t.pre + ' ' + t.docs(L.length) + ' \u2014 ' + f.n + ', ' + (f.w[lang] || f.w.en) + ' ' + f.d;
    var rows = L.map(function (x) { return '<li><a href="#/equipment"' + (x.q ? ' data-q="' + esc(x.q) + '"' : '') + '>' + esc(x.n) + ' \u2014 ' + esc(x.w[lang] || x.w.en) + ' <bdi dir="ltr">' + esc(x.d) + '</bdi></a></li>'; }).join('');
    return '<div class="op-alert" id="op-alert" role="status"><div class="op-alert-row"><p>' + esc(txt) + '</p>' +
      '<button type="button" class="op-alert-show" id="op-alert-show" aria-expanded="false" aria-controls="op-alert-list">' + esc(t.show) + '</button>' +
      '<button type="button" class="op-alert-x" id="op-alert-x" data-sig="' + esc(sig) + '" aria-label="' + esc(t.close) + '">&times;</button></div>' +
      '<ul class="op-alert-list" id="op-alert-list" hidden>' + rows + '</ul></div>';
  }
  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;
    var ar = e.target.closest('#op-alert-list a[data-q]');
    if (ar) { PRE = ar.getAttribute('data-q') || ''; eqF = 'all'; opF = 'all'; if (location.hash === '#/equipment') { render(); setTimeout(preApply, 0); } return; }
    var sh = e.target.closest('#op-alert-show');
    if (sh) {
      var ul = document.getElementById('op-alert-list'); if (!ul) return;
      var t = OPA[lang] || OPA.en, open = ul.hasAttribute('hidden');
      if (open) ul.removeAttribute('hidden'); else ul.setAttribute('hidden', '');
      sh.setAttribute('aria-expanded', open ? 'true' : 'false');
      sh.textContent = open ? t.hide : t.show;
      return;
    }
    var x = e.target.closest('#op-alert-x');
    if (!x) return;
    var el = document.getElementById('op-alert'); if (el && el.parentNode) el.parentNode.removeChild(el);
    try { localStorage.setItem('op-alert-off', x.getAttribute('data-sig') || '1'); } catch (err) {}
  });
  
  function opDates(d) { return [d[2], d[3]].filter(Boolean); }
  function opNear(d) { return Math.min.apply(null, opDates(d).map(eqMs)); }
  function opSt(d) { return opNear(d) < todayMs() ? 'x' : Math.round((opNear(d) - todayMs()) / 86400000) <= 7 ? 's' : 'v'; }
  function opTxt(d) {
    var st = opSt(d), L = RFL[lang] || RFL.en;
    if (st === 'v') return L[1];
    if (st === 'x') return L[3];
    var n = Math.round((opNear(d) - todayMs()) / 86400000), txt = ({
      en: n === 0 ? 'Last day' : n + (n === 1 ? ' day left' : ' days left'), ar: n === 0 ? '\u0622\u062e\u0631 \u064a\u0648\u0645' : n === 1 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645' : n === 2 ? '\u0628\u0627\u0642\u064a \u064a\u0648\u0645\u0627\u0646' : '\u0628\u0627\u0642\u064a ' + n + ' \u0623\u064a\u0627\u0645'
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
    var list = OPD.filter(function (d) {
      var hay = (d[0] + ' ' + d[1] + (d[6] ? ' ' + d[6].en + ' ' + d[6].ar : '') + (d[7] ? ' ' + d[7] : '')).toLowerCase();
      var ok = ws.every(function (w) { return hay.indexOf(w) > -1; });
      return ok && (opF === 'all' || opSt(d) === opF);
    });
    if (!list.length) return '<p class="srch-none">' + esc(OPN[lang] || OPN.en) + '</p>';
    return list.map(function (d) {
      var f = 'assets/' + (d[5] || 'equipment-certificates.pdf'), st = opSt(d), L = OPT[lang] || OPT.en;
      var badge = '<span class="ro-bdg ' + (st === 'v' ? 'g' : st === 's' ? 'y' : 'r') + '">' + esc(opTxt(d)) + '</span>';
      var training = d[6];
      if (training) badge = '';
      var rows = '<div><dt>' + esc(L[1]) + '</dt><dd>' + esc(training ? (EQOP['78547'].training[lang] || d[1]) : d[1]) + '</dd></div>';
      if (d[7]) {
        var lk = licOk(d);
        rows += '<div><dt>' + esc(OPT_CAT[lang] || OPT_CAT.en) + '</dt><dd' + (lk === 'bad' ? ' class="eq-x"' : '') + '><bdi dir="ltr">' + esc(d[7]) + '</bdi>' + (lk === 'bad' ? ' \u2014 ' + esc(LICNC[lang] || LICNC.en) : '') + '</dd></div>';
      }
      rows += '<div><dt>' + esc(L[2]) + '</dt><dd' + (eqMs(d[2]) < todayMs() ? ' class="eq-x"' : '') + '><bdi dir="ltr">' + d[2] + '</bdi></dd></div>';
      if (d[3]) rows += '<div><dt>' + esc(L[3]) + '</dt><dd' + (eqMs(d[3]) < todayMs() ? ' class="eq-x"' : '') + '><bdi dir="ltr">' + d[3] + '</bdi></dd></div>';
      if (training) {
        var R = lang === 'ar' ? ['تدريب إضافي', 'تاريخ إصدار بطاقة التدريب', 'انتهاء بطاقة تدريب الرولر'] : ['Additional training', 'Training card issued', 'Roller training card expiry'];
        rows += '<div><dt>' + esc(R[0]) + '</dt><dd>' + esc(training[lang] || training.en) + '</dd></div>';
        [training.issued, training.expiry].forEach(function (date, i) { rows += '<div><dt>' + esc(R[i + 1]) + '</dt><dd' + (i && eqMs(date) < todayMs() ? ' class="eq-x"' : '') + '><bdi dir="ltr">' + esc(date) + '</bdi></dd></div>'; });
      }
      if (d[4]) rows += '<div class="wide"><dt>' + esc(L[3]) + '</dt><dd>' + esc(OPNC[lang] || OPNC.en) + '</dd></div>';
      return '<div class="ro-doc"><h3>' + esc(d[0]) + ' ' + badge + '</h3>' +
        (d[5] === '-' ? '' : '<a class="btn" href="' + f + '" target="_blank" rel="noopener">' + esc(t.docOpen) + '</a> <a class="btn alt" href="' + f + '" download>' + esc(t.docDl) + '</a> ' + shareBtn(f, d[0])) +
        '<dl class="ro-det">' + rows + '</dl></div>';
    }).join('');
  }
  var LETTERS = [
    ['letter-qsd-0087627.pdf', 'QSD-ROMD/0087627/2026', { en: 'Quality and Safety Department letter on the contractor safety plan, project C/2025/49', ar: 'كتاب قسم الجودة والسلامة بشأن خطة السلامة للمقاول، المشروع C/2025/49' }],
    ['letter-pwa-0085439.pdf', 'PWA-PVT/0085439/2026', { en: 'Submission of the Emergency Response Plan, Revision 01', ar: 'تقديم خطة الاستجابة للطوارئ، المراجعة 01' }],
    ['letter-pwa-0049273.pdf', 'PWA-PVT/0049273/2026', { en: 'Submission of the Hazard Identification, Assessment and Control Plan', ar: 'تقديم خطة تحديد وتقييم واحتواء المخاطر' }],
    ['letter-pwa-0039606.pdf', 'PWA-PVT/0039606/2026', { en: 'Submission of the Health and Safety Management Plan', ar: 'تقديم خطة إدارة الصحة والسلامة' }]
  ];
  function letterCards(t) { return LETTERS.map(function (l) { return docCard(t, l[1] + ': ' + (l[2][lang] || l[2].en), l[0], l[1] + ' ' + l[2].en + ' ' + l[2].ar + ' ' + '' + ' ' + '' + ' letter official plan', l[1] + ': ' + l[2].ar); }).join(''); }
  var LTH = { en: 'Official letters and approved plans', ar: '\u0643\u062a\u0628 \u0631\u0633\u0645\u064a\u0629 \u0648\u062e\u0637\u0637 \u0645\u0639\u062a\u0645\u062f\u0629' };
  
  /* Safety data sheets and COSHH assessments (Ali, 7 Dec 2026). Document content is never translated; titles translated with the English original beneath, product names stay English. */
  var CHH = { en: 'Safety data sheets and COSHH assessments', ar: 'صحائف بيانات السلامة وتقييمات COSHH' };
  var CHP = { sds: { en: 'Safety Data Sheet', ar: 'صحيفة بيانات السلامة' }, coshh: { en: 'COSHH Assessment', ar: 'تقييم COSHH' } };
  var CHD = [['sds-qatarenergy-ulsd.pdf', 'sds', 'QatarEnergy LNG Ultra Low Sulfur Diesel', 'diesel gas oil'], ['coshh-majv-01-diesel.pdf', 'coshh', 'MAJV-COSHH-01: Diesel Fuel', 'diesel gas oil MAJV-COSHH-01'], ['sds-unleaded-91.pdf', 'sds', 'Unleaded 91', 'petrol gasoline unleaded'], ['coshh-majv-02-petrol.pdf', 'coshh', 'MAJV-COSHH-02: Petrol', 'petrol gasoline MAJV-COSHH-02'], ['sds-bitumen-asphalt.pdf', 'sds', 'Bitumen Asphalt', 'bitumen asphalt'], ['coshh-majv-03-bitumen.pdf', 'coshh', 'MAJV-COSHH-03: Bitumen Asphalt', 'bitumen asphalt MAJV-COSHH-03']];
  function chemTitle(d, l) { return (CHP[d[1]][l] || CHP[d[1]].en) + ': ' + d[2]; }
  function chemBlock(t) {
    return '<div class="dgrp"><h3 class="subh">' + esc(CHH[lang] || CHH.en) + '</h3>' + CHD.map(function (d) {
      return docCard(t, chemTitle(d, lang), d[0], d[3] + ' sds msds coshh chemical hazardous substance safety data sheet assessment ' + chemTitle(d, 'ar'), chemTitle(d, 'en'));
    }).join('') + '</div>';
  }
  var MSH = { en: ['MSDS (Material Safety Data Sheets)', 'Safety data sheets and COSHH assessments for the materials used on site. Open the original document. Paints, oils and other materials will be added when the documents are provided.'], ar: ['\u0635\u062d\u0627\u0626\u0641 \u0628\u064a\u0627\u0646\u0627\u062a \u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0648\u0627\u062f (MSDS)', '\u0635\u062d\u0627\u0626\u0641 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0648\u062a\u0642\u064a\u064a\u0645\u0627\u062a COSHH \u0644\u0644\u0645\u0648\u0627\u062f \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645\u0629 \u0641\u064a \u0627\u0644\u0645\u0648\u0642\u0639. \u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0633\u062a\u0646\u062f \u0627\u0644\u0623\u0635\u0644\u064a. \u0633\u062a\u064f\u0636\u0627\u0641 \u0627\u0644\u062f\u0647\u0627\u0646\u0627\u062a \u0648\u0627\u0644\u0632\u064a\u0648\u062a \u0648\u063a\u064a\u0631\u0647\u0627 \u0639\u0646\u062f \u062a\u0648\u0641\u0631 \u0645\u0633\u062a\u0646\u062f\u0627\u062a\u0647\u0627.'] };
  var MSG = [[{ en: 'Diesel', ar: '\u0627\u0644\u062f\u064a\u0632\u0644' }, 'diesel'], [{ en: 'Petrol', ar: '\u0627\u0644\u0628\u0646\u0632\u064a\u0646' }, 'petrol'], [{ en: 'Bitumen / Asphalt', ar: '\u0627\u0644\u0628\u064a\u062a\u0648\u0645\u064a\u0646 / \u0627\u0644\u0623\u0633\u0641\u0644\u062a' }, 'bitumen']];
  var PPL = {"en": {"t": "People first", "lead": "MRTC AKTOR JV is committed to a safe and healthy workplace for everyone on the project, for the whole duration of the work. The aim is that everyone goes home safe, every day.", "h1": "What the company commits to", "l1": ["Tell every employee why the health and safety approach matters, so the project safety objectives are met.", "Know and follow the legal and regulatory requirements. Supervisors make sure workers know them.", "Give every employee regular health and safety training.", "Give every employee the right PPE and tools for the job. Employees must use them.", "Hold health and safety meetings every two weeks.", "Run internal audits to find non-compliance and dangerous situations, and update the risk assessment.", "Judge the risks to employees, temporary workers, contractors, visitors and anyone else on site, and act to control, prevent or reduce them."], "h2": "What every employee must do", "l2": ["Follow the health and safety practices, so risks are seen early and the right decision is made.", "Use the PPE and tools provided.", "Keep a constant lookout for dangerous situations and report them, so they can be fixed.", "Report all accidents."], "h3": "Our targets", "p3": "The plan sets these annual targets: zero fatalities, a lost work day case frequency rate of 0.25 or less, and a total recordable injury rate of 0.095 or less.", "src": "Source: HSE Plan RF002 (MRTC-AKTOR JV), section 6.2 Objective and 6.3 Leadership and Commitment. This page is a short summary in plain words. The original plan is the official text.", "btn": "Open the original HSE Plan (PDF, section 6.3)", "back": "Back to Home"}, "ar": {"t": "\u0627\u0644\u0646\u0627\u0633 \u0623\u0648\u0644\u0627", "lead": "\u062a\u0644\u062a\u0632\u0645 MRTC AKTOR JV \u0628\u062a\u0648\u0641\u064a\u0631 \u0628\u064a\u0626\u0629 \u0639\u0645\u0644 \u0622\u0645\u0646\u0629 \u0648\u0635\u062d\u064a\u0629 \u0644\u0644\u062c\u0645\u064a\u0639 \u0641\u064a \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0637\u0648\u0627\u0644 \u0645\u062f\u0629 \u0627\u0644\u0639\u0645\u0644. \u0648\u0627\u0644\u0647\u062f\u0641 \u0623\u0646 \u064a\u0639\u0648\u062f \u0627\u0644\u062c\u0645\u064a\u0639 \u0625\u0644\u0649 \u0628\u064a\u0648\u062a\u0647\u0645 \u0633\u0627\u0644\u0645\u064a\u0646 \u0643\u0644 \u064a\u0648\u0645.", "h1": "\u0645\u0627 \u062a\u0644\u062a\u0632\u0645 \u0628\u0647 \u0627\u0644\u0634\u0631\u0643\u0629", "l1": ["\u062a\u0648\u0636\u064a\u062d \u0623\u0647\u0645\u064a\u0629 \u0646\u0647\u062c \u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0644\u0643\u0644 \u0627\u0644\u0645\u0648\u0638\u0641\u064a\u0646 \u0644\u062a\u062d\u0642\u064a\u0642 \u0623\u0647\u062f\u0627\u0641 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0641\u064a \u0627\u0644\u0645\u0634\u0631\u0648\u0639.", "\u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0645\u062a\u0637\u0644\u0628\u0627\u062a \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064a\u0629 \u0648\u0627\u0644\u062a\u0646\u0638\u064a\u0645\u064a\u0629 \u0648\u0627\u0644\u0627\u0644\u062a\u0632\u0627\u0645 \u0628\u0647\u0627\u060c \u0648\u064a\u062a\u0623\u0643\u062f \u0627\u0644\u0645\u0634\u0631\u0641\u0648\u0646 \u0645\u0646 \u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0639\u0645\u0627\u0644 \u0628\u0647\u0627.", "\u062a\u062f\u0631\u064a\u0628 \u0643\u0644 \u0645\u0648\u0638\u0641 \u0639\u0644\u0649 \u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0628\u0634\u0643\u0644 \u0645\u0646\u062a\u0638\u0645.", "\u062a\u0632\u0648\u064a\u062f \u0643\u0644 \u0645\u0648\u0638\u0641 \u0628\u0645\u0639\u062f\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 \u0648\u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0644\u0639\u0645\u0644\u060c \u0648\u0639\u0644\u064a\u0647 \u0627\u0633\u062a\u062e\u062f\u0627\u0645\u0647\u0627.", "\u0639\u0642\u062f \u0627\u062c\u062a\u0645\u0627\u0639\u0627\u062a \u0644\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0643\u0644 \u0623\u0633\u0628\u0648\u0639\u064a\u0646.", "\u0625\u062c\u0631\u0627\u0621 \u062a\u062f\u0642\u064a\u0642 \u062f\u0627\u062e\u0644\u064a \u0644\u0643\u0634\u0641 \u0627\u0644\u0645\u062e\u0627\u0644\u0641\u0627\u062a \u0648\u0627\u0644\u062d\u0627\u0644\u0627\u062a \u0627\u0644\u062e\u0637\u0631\u0629 \u0648\u062a\u062d\u062f\u064a\u062b \u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u0645\u062e\u0627\u0637\u0631.", "\u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u0645\u062e\u0627\u0637\u0631 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0638\u0641\u064a\u0646 \u0648\u0627\u0644\u0639\u0645\u0627\u0644 \u0627\u0644\u0645\u0624\u0642\u062a\u064a\u0646 \u0648\u0627\u0644\u0645\u0642\u0627\u0648\u0644\u064a\u0646 \u0648\u0627\u0644\u0632\u0648\u0627\u0631 \u0648\u0623\u064a \u0634\u062e\u0635 \u0641\u064a \u0627\u0644\u0645\u0648\u0642\u0639\u060c \u0648\u0627\u062a\u062e\u0627\u0630 \u0625\u062c\u0631\u0627\u0621 \u0644\u0636\u0628\u0637\u0647\u0627 \u0648\u0645\u0646\u0639\u0647\u0627 \u0623\u0648 \u062a\u0642\u0644\u064a\u0644\u0647\u0627."], "h2": "\u0645\u0627 \u064a\u062c\u0628 \u0639\u0644\u0649 \u0643\u0644 \u0645\u0648\u0638\u0641 \u0641\u0639\u0644\u0647", "l2": ["\u0627\u0644\u0627\u0644\u062a\u0632\u0627\u0645 \u0628\u0645\u0645\u0627\u0631\u0633\u0627\u062a \u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0644\u0631\u0624\u064a\u0629 \u0627\u0644\u0645\u062e\u0627\u0637\u0631 \u0645\u0628\u0643\u0631\u0627 \u0648\u0627\u062a\u062e\u0627\u0630 \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0635\u062d\u064a\u062d.", "\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0645\u0639\u062f\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 \u0648\u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u0645\u0642\u062f\u0645\u0629.", "\u0627\u0644\u0628\u0642\u0627\u0621 \u0645\u0646\u062a\u0628\u0647\u0627 \u062f\u0627\u0626\u0645\u0627 \u0644\u0644\u062d\u0627\u0644\u0627\u062a \u0627\u0644\u062e\u0637\u0631\u0629 \u0648\u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0639\u0646\u0647\u0627 \u0644\u064a\u062a\u0645 \u0625\u0635\u0644\u0627\u062d\u0647\u0627.", "\u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0648\u0627\u062f\u062b."], "h3": "\u0623\u0647\u062f\u0627\u0641\u0646\u0627", "p3": "\u062a\u062d\u062f\u062f \u0627\u0644\u062e\u0637\u0629 \u0647\u0630\u0647 \u0627\u0644\u0623\u0647\u062f\u0627\u0641: \u0635\u0641\u0631 \u0648\u0641\u064a\u0627\u062a\u060c \u0648\u0645\u0639\u062f\u0644 \u062a\u0643\u0631\u0627\u0631 \u062d\u0627\u0644\u0627\u062a \u0641\u0642\u062f\u0627\u0646 \u0623\u064a\u0627\u0645 \u0627\u0644\u0639\u0645\u0644 0.25 \u0623\u0648 \u0623\u0642\u0644\u060c \u0648\u0645\u0639\u062f\u0644 \u0627\u0644\u0625\u0635\u0627\u0628\u0627\u062a \u0627\u0644\u0645\u0633\u062c\u0644\u0629 \u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a 0.095 \u0623\u0648 \u0623\u0642\u0644.", "src": "\u0627\u0644\u0645\u0635\u062f\u0631: \u062e\u0637\u0629 \u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629 RF002 (MRTC-AKTOR JV)\u060c \u0627\u0644\u0642\u0633\u0645 6.2 \u0627\u0644\u0623\u0647\u062f\u0627\u0641 \u06486.3 \u0627\u0644\u0642\u064a\u0627\u062f\u0629 \u0648\u0627\u0644\u0627\u0644\u062a\u0632\u0627\u0645. \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062d\u0629 \u0645\u0644\u062e\u0635 \u0645\u0628\u0633\u0637\u060c \u0648\u0627\u0644\u062e\u0637\u0629 \u0627\u0644\u0623\u0635\u0644\u064a\u0629 \u0647\u064a \u0627\u0644\u0646\u0635 \u0627\u0644\u0631\u0633\u0645\u064a.", "btn": "\u0627\u0641\u062a\u062d \u062e\u0637\u0629 \u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u0623\u0635\u0644\u064a\u0629 (PDF\u060c \u0627\u0644\u0642\u0633\u0645 6.3)", "back": "\u0627\u0644\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"}};
  function planPeoplePage(t) {
    var P = PPL[lang] || PPL.en, ul = function (a) { return '<ul class="plist">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    return '<section class="blk"><p class="label">HSE Plan RF002</p><h2>' + esc(P.t) + '</h2><p>' + esc(P.lead) + '</p><h3 class="subh">' + esc(P.h1) + '</h3>' + ul(P.l1) + '<h3 class="subh">' + esc(P.h2) + '</h3>' + ul(P.l2) + '<h3 class="subh">' + esc(P.h3) + '</h3><p>' + esc(P.p3) + '</p><p class="dmeta">' + esc(P.src) + '</p><p><a class="btn" href="assets/letter-pwa-0039606.pdf#page=17" target="_blank" rel="noopener">' + esc(P.btn) + '</a> <a class="btn alt" href="#/">' + esc(P.back) + '</a></p></section>';
  }
  var PGD = {"/plan-principles": {"pg": 34, "en": {"t": "Safety principles", "lead": "Four simple rules that sum up the HSE Plan RF002. Each one points to the exact page of the plan.", "S": [["1. Plan the job", ["Risk assessments are done and recorded before work starts, by a competent person who knows the task.", "Controls follow the hierarchy: eliminate, substitute, engineering controls, procedures and training, and PPE as the last barrier.", "The Job Safety Analysis (JSA) lists the hazards of each step and how to remove or reduce them.", "Toolbox talks and daily prestart meetings explain the risks and controls to the crew before the shift."], 34, "Plan sections 10.1, 10.2, 12.4, 12.5"], ["2. Follow the rules", ["No PPE, no entry. Minimum PPE for everyone: coverall EN 471 Class 3, safety helmet, safety glasses, steel toe boots, and a high visibility jacket.", "PPE is issued free of charge and must be used. PPE is the last barrier, not the first.", "An internal Permit to Work is required for any work in the project scope, and RO and TDP permits for work on or near live roads.", "Permit types: general work, confined space, excavation (cut more than 20 cm), hot work and lifting."], 49, "Plan sections 17.1, 17.2"], ["3. Stop and speak up", ["Any worker can step in to stop an unsafe act. This is called a positive intervention.", "Do it respectfully, straight away, and offer a safer way instead of only criticising.", "Show concern for the person, and remember safety is everyone’s responsibility.", "Reporting unsafe practices counts towards the Safety Bonus (Best Employee Award)."], 20, "Plan sections 6.10, 6.9"], ["4. Look out for each other", ["A positive safety culture runs through the whole plan: incentives, safety walks, training and committee meetings.", "The Health and Safety Committee meets monthly, with workers and management, and workers are consulted on risks and controls.", "Employees take part in security: do not put yourself in a situation that could harm your own safety."], 19, "Plan sections 6.7, 6.8, 7.8"]], "extra": null}, "ar": {"t": "مبادئ السلامة", "lead": "أربع قواعد بسيطة تلخص خطة الصحة والسلامة RF002. كل قاعدة تشير إلى الصفحة المناسبة في الخطة.", "S": [["1. خطّط للعمل", ["يتم تقييم المخاطر وتسجيله قبل بدء العمل، بواسطة شخص مختص يعرف المهمة.", "تتبع الضوابط التسلسل التالي: الإزالة، ثم الاستبدال، ثم الضوابط الهندسية، ثم الإجراءات والتدريب، وأخيرا معدات الوقاية الشخصية كخط دفاع أخير.", "يحدد تحليل سلامة الوظيفة (JSA) مخاطر كل خطوة وكيفية إزالتها أو تقليلها.", "تشرح اجتماعات السلامة (Toolbox Talk) والاجتماعات اليومية قبل الوردية المخاطر وطرق الضبط للفريق."], 34, "أقسام الخطة 10.1 و10.2 و12.4 و12.5"], ["2. التزم بالقواعد", ["لا دخول بدون معدات وقاية. الحد الأدنى للجميع: أفرول EN 471 فئة 3، خوذة، نظارات سلامة، حذاء سلامة بمقدمة فولاذية، وسترة عاكسة.", "تصرف معدات الوقاية مجانا ويجب استخدامها. هي خط الدفاع الأخير وليست الأول.", "يلزم تصريح عمل داخلي لأي عمل ضمن نطاق المشروع، وتصاريح RO وTDP للعمل على الطرق الحية أو بقربها.", "أنواع التصاريح: عمل عام، أماكن مغلقة، حفر (أكثر من 20 سم)، أعمال ساخنة، ورفع."], 49, "أقسام الخطة 17.1 و17.2"], ["3. توقّف وتكلّم", ["يحق لأي عامل التدخل لإيقاف تصرف غير آمن، ويسمى هذا التدخل الإيجابي.", "يكون التدخل باحترام وفورا، مع اقتراح طريقة أكثر أمانا بدل الانتقاد فقط.", "أظهر اهتمامك بالشخص، وتذكر أن السلامة مسؤولية الجميع.", "الإبلاغ عن الممارسات غير الآمنة يحتسب لمكافأة السلامة (أفضل موظف)."], 20, "أقسام الخطة 6.10 و6.9"], ["4. انتبهوا لبعضكم", ["ثقافة السلامة الإيجابية حاضرة في الخطة كلها: الحوافز وجولات السلامة والتدريب واجتماعات اللجنة.", "تجتمع لجنة الصحة والسلامة شهريا بمشاركة العمال والإدارة، ويتم استشارة العمال بشأن المخاطر والضوابط.", "للموظفين دور في الأمن: لا تضع نفسك في موقف قد يعرض سلامتك للخطر."], 19, "أقسام الخطة 6.7 و6.8 و7.8"]], "extra": null}}, "/plan-training": {"pg": 78, "en": {"t": "Training", "lead": "Everyone on site, including subcontractors, gets HSE training where the risk assessment shows a need. Records and certificates are kept and open to inspection.", "S": [["Project HSE induction", ["A safety orientation before anyone starts work on the project: rules, risks and emergency steps such as fire and accident.", "Attendance is recorded. Induction is renewed every six months and an identification sticker is issued."], 78, "Plan section 21"], ["Courses", ["Induction, supervisors training, permit to work, manual handling, basic fire fighting, electrical safety, chemical handling, first aid.", "Management training, defensive driving, environmental course, plant and equipment operator, rigger, working at height, power tools safety, excavation safety.", "Given by outside organisations or in-house, as set in the training matrix."], 78, "Plan section 21"], ["Toolbox talks and prestart", ["Toolbox meetings explain the hazards and controls. Attendance is signed on the Internal Safety Training Attendance form.", "A short prestart meeting is led by the supervisor before each shift. Meetings are given in languages the crew understands."], 40, "Plan sections 12.4, 12.5"], ["Visitors", ["Visitors get a short HSE induction, sign the log book in and out, wear PPE, and are escorted at all times.", "Visitors must not do physical work and need management permission before taking photos on site."], 79, "Plan section 21"]], "extra": null}, "ar": {"t": "التدريب", "lead": "يحصل كل من في الموقع، بمن فيهم مقاولو الباطن، على تدريب الصحة والسلامة عندما يحدد تقييم المخاطر الحاجة إليه. تحفظ السجلات والشهادات وهي متاحة للتفتيش.", "S": [["تدريب التعريف بالمشروع (Induction)", ["جلسة توعية بالسلامة قبل أن يبدأ أي شخص العمل في المشروع: القواعد والمخاطر وخطوات الطوارئ مثل الحريق والحوادث.", "يسجل الحضور، ويجدد التدريب كل ستة أشهر مع إصدار ملصق تعريفي."], 78, "قسم الخطة 21"], ["الدورات", ["التعريف بالمشروع، تدريب المشرفين، تصاريح العمل، المناولة اليدوية، مكافحة الحريق الأساسية، السلامة الكهربائية، التعامل مع المواد الكيميائية، الإسعافات الأولية.", "تدريب الإدارة، القيادة الدفاعية، الدورة البيئية، مشغلو المعدات والآليات، الرافعين (Rigger)، العمل على المرتفعات، سلامة العدد الكهربائية، سلامة الحفر.", "تقدم من جهات خارجية أو داخليا حسب مصفوفة التدريب."], 78, "قسم الخطة 21"], ["اجتماعات السلامة والاجتماع اليومي", ["تشرح اجتماعات السلامة (Toolbox) المخاطر وطرق الضبط، ويوقع الحضور على نموذج حضور التدريب الداخلي.", "يقود المشرف اجتماعا قصيرا قبل كل وردية، وتعقد الاجتماعات بلغات يفهمها الفريق."], 40, "أقسام الخطة 12.4 و12.5"], ["الزوار", ["يحصل الزوار على تعريف قصير بالسلامة، ويوقعون في سجل الدخول والخروج، ويرتدون معدات الوقاية، ويرافقهم ممثل الشركة دائما.", "لا يجوز للزوار القيام بأي عمل بدني، ويلزم إذن الإدارة قبل التصوير في الموقع."], 79, "قسم الخطة 21"]], "extra": null}}, "/plan-hazard": {"pg": 41, "en": {"t": "Hazard reporting", "lead": "See something unsafe? Report it. Reporting hazards, near misses and incidents lets us fix them before someone gets hurt.", "S": [["Speak up first", ["Any worker can stop an unsafe act. Do it respectfully, straight away, and suggest a safer way.", "Reporting unsafe practices counts towards the Safety Bonus (Best Employee Award)."], 20, "Plan sections 6.10, 6.9"], ["If an accident happens", ["Call 999 only if required. Make the area safe and secure the scene.", "Give first aid, identify witnesses and take statements, take photos, and keep evidence such as plant, tools and work documents.", "Tell your supervisor and the HSE team straight away."], 41, "Plan section 13"], ["What happens next", ["Incidents and breaches of rules are investigated, the causes are found, and corrective and preventive action is set and checked.", "Lessons learned are issued for near misses and incidents so the team learns from them."], 41, "Plan sections 13, 7.9"]], "extra": ["Open the hazard report form", "/report"]}, "ar": {"t": "الإبلاغ عن المخاطر", "lead": "رأيت ما هو غير آمن؟ بلّغ. الإبلاغ عن المخاطر والحوادث الوشيكة والحوادث يتيح لنا معالجتها قبل أن يتأذى أحد.", "S": [["تكلّم أولا", ["يحق لأي عامل إيقاف تصرف غير آمن. افعل ذلك باحترام وفورا، واقترح طريقة أكثر أمانا.", "الإبلاغ عن الممارسات غير الآمنة يحتسب لمكافأة السلامة (أفضل موظف)."], 20, "أقسام الخطة 6.10 و6.9"], ["إذا وقع حادث", ["اتصل بـ 999 عند الحاجة فقط. اجعل المكان آمنا وأمّن موقع الحادث.", "قدم الإسعافات الأولية، وحدد الشهود وخذ أقوالهم، والتقط صورا، واحتفظ بالأدلة مثل المعدات والأدوات ومستندات العمل.", "أبلغ مشرفك وفريق السلامة فورا."], 41, "قسم الخطة 13"], ["ماذا يحدث بعد ذلك", ["يتم التحقيق في الحوادث ومخالفات القواعد، وتحديد الأسباب، ووضع إجراءات تصحيحية ووقائية ومتابعة فعاليتها.", "تصدر الدروس المستفادة عن الحوادث الوشيكة والحوادث ليتعلم منها الفريق."], 41, "قسمي الخطة 13 و7.9"]], "extra": ["افتح نموذج الإبلاغ عن خطر", "/report"]}}};
  (function () { var o = PGD['/plan-principles']; delete PGD['/plan-principles']; [0, 1, 2, 3].forEach(function (i) { var d = { pg: o.en.S[i][2], extra: null }; ['en', 'ar'].forEach(function (l) { d[l] = { t: o[l].S[i][0], lead: '', S: [[o[l].S[i][0], o[l].S[i][1], o[l].S[i][2], o[l].S[i][3]]] }; }); PGD['/plan-principle-' + (i + 1)] = d; }); })();
  var PPGL = { en: ['HSE Plan RF002', 'Open the original plan (PDF, page ', 'Back to Home', 'Source: HSE Plan RF002 (MRTC-AKTOR JV). This page is a short summary in plain words. The original plan is the official text.'], ar: ['خطة الصحة والسلامة RF002', 'افتح الخطة الأصلية (PDF، صفحة ', 'العودة إلى الرئيسية', 'المصدر: خطة الصحة والسلامة RF002 (MRTC-AKTOR JV). هذه الصفحة ملخص قصير بكلمات بسيطة، والنص الرسمي هو الخطة الأصلية.'] };
  function planPage(r) {
    var D = PGD[r], P = D[lang] || D.en, L = PPGL[lang] || PPGL.en, pl = lang === 'ar' ? 'صفحة ' : 'page ';
    var h = '<section class="blk"><p class="label">' + esc(L[0]) + '</p><h2>' + esc(P.t) + '</h2>' + (P.lead ? '<p>' + esc(P.lead) + '</p>' : '');
    P.S.forEach(function (s) {
      h += (P.S.length > 1 ? '<h3 class="subh">' + esc(s[0]) + '</h3>' : '') + '<ul class="plist">' + s[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="dmeta"><span>' + esc(s[3]) + '</span> <a href="assets/letter-pwa-0039606.pdf#page=' + s[2] + '" target="_blank" rel="noopener">' + esc(lang === 'ar' ? 'الأصل - صفحة ' : 'Original, page ') + s[2] + '</a></p>';
    });
    h += '<p class="dmeta">' + esc(L[3]) + '</p><p>' + (P.extra ? '<a class="btn" href="#' + P.extra[1] + '">' + esc(P.extra[0]) + '</a> ' : '') + '<a class="btn' + (P.extra ? ' alt' : '') + '" href="assets/letter-pwa-0039606.pdf#page=' + D.pg + '" target="_blank" rel="noopener">' + esc(L[1] + D.pg + ')') + '</a> <a class="btn alt" href="#/">' + esc(L[2]) + '</a></p></section>';
    return h;
  }
  function msdsPage(t) {
    var H = MSH[lang] || MSH.en;
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(H[0]) + '</h2><p>' + esc(H[1]) + '</p>' + MSG.map(function (g) {
      return '<div class="dgrp"><h3 class="subh">' + esc(g[0][lang] || g[0].en) + '</h3>' + CHD.filter(function (d) { return d[3].indexOf(g[1]) === 0 || d[3].indexOf(g[1]) > -1; }).map(function (d) {
        return docCard(t, chemTitle(d, lang), d[0], d[3] + ' sds msds coshh chemical ' + chemTitle(d, 'ar'), chemTitle(d, 'en'));
      }).join('') + '</div>';
    }).join('') + '</section>';
  }
  var IMSP = 'MAJV - IMS Policy (QHSE Policy)';
  function lettersBlock(t) { return '<div class="dgrp"><h3 class="subh">' + esc(LTH[lang] || LTH.en) + '</h3>' + docCard(t, IMSP, 'majv-ims-policy.pdf', 'ims policy qhse integrated management system policy statement majv company policy AA-ROM-2022-309-G-FM-MAJV-IMS-PLCY-001', IMSP) + letterCards(t) + '</div>'; }
  var PLANT = { en: ['Plant and equipment certificates', 'Files will be added here soon.'], ar: ['\u0634\u0647\u0627\u062f\u0627\u062a \u0627\u0644\u0645\u0639\u062f\u0627\u062a \u0648\u0627\u0644\u0622\u0644\u064a\u0627\u062a', '\u0633\u062a\u064f\u0636\u0627\u0641 \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0647\u0646\u0627 \u0642\u0631\u064a\u0628\u064b\u0627.'] };
  
  var GENPRE = { en: 'Fitness report: Gasoline generator, certificate ', ar: '\u062a\u0642\u0631\u064a\u0631 \u0644\u064a\u0627\u0642\u0629: \u0645\u0648\u0644\u062f \u0628\u0646\u0632\u064a\u0646\u060c \u0634\u0647\u0627\u062f\u0629 \u0631\u0642\u0645 ' };
  
  var PLANT_FILES = [
    { h: { en: 'Compactors', ar: 'المدكّات' }, pre: { en: 'Fitness report: Hand plate compactor, certificate ', ar: 'تقرير لياقة: مدكّ لوحي يدوي، شهادة رقم ' }, files: [['fitness-him-31549-26-c19.pdf', 'HIM 31549-26-C19'], ['fitness-him-31549-26-c20.pdf', 'HIM 31549-26-C20'], ['fitness-him-31549-26-c21.pdf', 'HIM 31549-26-C21'], ['fitness-him-31549-26-c22.pdf', 'HIM 31549-26-C22'], ['fitness-him-31549-26-c23.pdf', 'HIM 31549-26-C23'], ['fitness-him-31549-26-c24.pdf', 'HIM 31549-26-C24'], ['fitness-him-31549-26-c25.pdf', 'HIM 31549-26-C25'], ['fitness-him-31549-26-c26.pdf', 'HIM 31549-26-C26'], ['fitness-him-31549-26-c27.pdf', 'HIM 31549-26-C27'], ['fitness-him-31549-26-c28.pdf', 'HIM 31549-26-C28'], ['fitness-him-31549-26-c29.pdf', 'HIM 31549-26-C29'], ['fitness-compactor-c4.pdf', 'HIM 29786-26-C4']] },
    { h: { en: 'Generators', ar: 'المولدات' }, pre: GENPRE, files: [['fitness-him-31549-26-c9.pdf', 'HIM 31549-26-C9'], ['fitness-him-31549-26-c10.pdf', 'HIM 31549-26-C10'], ['fitness-him-31549-26-c11.pdf', 'HIM 31549-26-C11'], ['fitness-him-31549-26-c12.pdf', 'HIM 31549-26-C12'], ['fitness-him-31549-26-c13.pdf', 'HIM 31549-26-C13'], ['fitness-him-31549-26-c14.pdf', 'HIM 31549-26-C14'], ['fitness-him-31549-26-c15.pdf', 'HIM 31549-26-C15'], ['fitness-him-31549-26-c16.pdf', 'HIM 31549-26-C16'], ['fitness-him-31549-26-c17.pdf', 'HIM 31549-26-C17'], ['fitness-gen-c5.pdf', 'HIM 29786-26-C5'], ['fitness-gen-c6.pdf', 'HIM 29786-26-C6'], ['fitness-gen-c7.pdf', 'HIM 29786-26-C7'], ['fitness-gen-c8.pdf', 'HIM 29786-26-C8'], ['fitness-gen-c12.pdf', 'HIM 29786-26-C12'], ['fitness-gen-c13.pdf', 'HIM 29786-26-C13']] },
    { h: { en: 'Equipment', ar: 'المعدات' }, files: [['fitness-him-31549-26-c18.pdf', { en: 'Fitness report: Asphalt cutting machine, certificate HIM 31549-26-C18', ar: 'تقرير لياقة: آلة قطع الأسفلت، شهادة رقم HIM 31549-26-C18' }], ['equipment-certificates.pdf', { en: 'Equipment certificates', ar: 'شهادات المعدات' }], ['fitness-milling-c1.pdf', { en: 'Fitness report: Milling machine (Bomag BM1000/20), certificate HIM 30184-26-C1', ar: 'تقرير لياقة: آلة كشط الأسفلت (بوماج BM1000/20)، شهادة رقم HIM 30184-26-C1' }], ['inspection-tma-65055.pdf', { en: 'Inspection report: Truck mounted attenuator (TMA), Sinotruk, reg. 65055, report TRG33C2026-3003', ar: 'تقرير فحص: ماصّ صدمات مركّب على شاحنة (TMA)، سينوتروك، رقم التسجيل 65055، تقرير TRG33C2026-3003' }]] }
  ];
  var PLANT_KW = { Compactors: 'Husqvarna LFV100 hand plate compactor', Generators: 'Honda EZ 6500CXS gasoline petrol generator', Equipment: 'mini excavator istimara insurance milling machine bomag truck mounted attenuator TMA sinotruk fitness inspection report' };
  function guidesBlock(t) {
    var kw = ['en', 'ar'].map(function (l) { return GUIDES[l] + ' ' + WZ[l]; }).join(' ');
    return '<div class="dgrp"><h3 class="subh">' + esc(GUIDES[lang] || GUIDES.en) + '</h3>' + docCard(t, WZ[lang] || WZ.en, 'work-zone-traffic-management-guide.pdf', kw + ' guide manual traffic management temporary traffic TTM AECOM signs pdf', WZ.en) + docCard(t, TRN.fire[lang] || TRN.fire.en, 'training-fire-prevention.pdf', 'training awareness fire prevention slides presentation pdf') + docCard(t, TRN.exc[lang] || TRN.exc.en, 'training-excavation-safety.pdf', 'training awareness excavation safety trench slides presentation pdf') + docCard(t, TRN.law[lang] || TRN.law.en, 'moi-traffic-law-19-2026-awareness.pdf', 'traffic law 19 2026 moi ministry of interior awareness children e-scooter scooter registration road safety pdf', TRN.law.en) + '</div>';
  }
  function plantBlock(t) {
    var p = PLANT[lang] || PLANT.en, top = ['en', 'ar'].map(function (l) { return PLANT[l][0]; }).join(' ');
    return '<div class="dgrp dgrp-top"><h3 class="subh">' + esc(p[0]) + '</h3>' + PLANT_FILES.map(function (g) {
      var gh = ['en', 'ar'].map(function (l) { return g.h[l]; }).join(' ');
      return '<div class="dgrp"><h4 class="subh2">' + esc(g.h[lang] || g.h.en) + '</h4>' + g.files.map(function (f) {
        var ti = g.pre ? (g.pre[lang] || g.pre.en) + f[1] : (f[1][lang] || f[1].en);
        var all = ['en', 'ar'].map(function (l) { return g.pre ? g.pre[l] + f[1] : f[1][l]; }).join(' ');
        return docCard(t, ti, f[0], top + ' ' + gh + ' ' + all + ' ' + (g.pre ? f[1] : '') + ' ' + (PLANT_KW[g.h.en] || ''), g.pre ? g.pre.en + f[1] : f[1].en);
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  var TDPS = [['NEW-TDP-G80-FT-2638469', 'tdp-g80-2638469', [80], '10-Feb-2027', 'nonpeak', '', '856840', 'held-ro'], ['NEW-TDP-G71-FT-2638397', 'tdp-g71-2638397', [71], '07-Feb-2027', 'previous', '', '856844', 'footpath'], ['NEW-TDP-G31-FT-2638374', 'tdp-g31-2638374', [31], '09-Feb-2027', 'listed', '00:00-23:59', '856814', 'footpath-avoid-night'], ['NEW-TDP-G51-FT-2638371', 'tdp-g51-2638371', [51], '13-Feb-2027', 'listed', '00:00-23:59', '856835', 'footpath'], ['NEW-TDP-G31-FT-2638370', 'tdp-g31-2638370', [31], '09-Feb-2027', 'night', '04:00 pm-05:00 am', '856814'], ['NEW-TDP-G31-FT-2638369', 'tdp-g31-2638369', [31], '09-Feb-2027', 'night', '04:00 pm-05:00 am', '856814'], ['NEW-TDP-G68-FT-2638363', 'tdp-g68-2638363', [68], '10-Feb-2027', 'nonpeak', '', '856828'], ['NEW-TDP-G30-FT-2638361', 'tdp-g30-2638361', [30], '10-Feb-2027', 'night', '21:00-05:00', '856828'], ['NEW-TDP-G30-FT-2638359', 'tdp-g30-2638359', [30], '10-Feb-2027', 'listed', '00:00-23:59', '856828'], ['NEW-TDP-G34-FT-2631923', 'tdp-g34-2631923', [34], '01-Jan-2027', 'night', '23:00-05:00'], ['NEW-TDP-G36-FT-2631925', 'tdp-g36-2631925', [36], '01-Jan-2027', 'night', '21:00-05:00'], ['NEW-TDP-G38-FT-2630652', 'tdp-g38-2630652', [38], '14-Dec-2026', 'offpeak'], ['NEW-TDP-G39-FT-2630655', 'tdp-g39-2630655', [39], '14-Dec-2026', 'offpeak'], ['NEW-TDP-G39-FT-2630653', 'tdp-g39-2630653', [39], '14-Dec-2026', 'offpeak'], ['NEW-TDP-G51-FT-2631325', 'tdp-g51-2631325', [51], '15-Dec-2026', 'both'], ['NEW-TDP-G51-FT-2631317', 'tdp-g51-2631317', [51], '15-Dec-2026', 'both'], ['NEW-TDP-G51-FT-2631319', 'tdp-g51-2631319', [51], '15-Dec-2026', 'both'], ['NEW-TDP-G63-FT-2634363', 'tdp-g63-2634363', [63, 65, 66], '14-Jan-2027', 'night', '20:59-04:59'], ['NEW-TDP-G23-FT-2636311', 'tdp-g23-2636311', [23,22], '30-Jan-2027', 'listed', '00:00-23:59', '854376', 'footpath-avoid-night'], ['NEW-TDP-G22-FT-2636309', 'tdp-g22-2636309', [22], '30-Jan-2027', 'night', '00:00-04:59', '854376', 'moi-night'], ['NEW-TDP-G22-FT-2636308', 'tdp-g22-2636308', [22], '30-Jan-2027', 'night', '00:00-04:59', '854376', 'moi-night']];
  var TDPH = { en: 'TDP applications', ar: '\u0637\u0644\u0628\u0627\u062a TDP' };
  
  var TDPC = { en: function (n) { return n + ' TDP applications on file'; }, ar: function (n) { return n + ' \u0637\u0644\u0628\u0627\u062a TDP \u0641\u064a \u0627\u0644\u0645\u0644\u0641'; } };
  var ROH = { en: 'RO permits', ar: '\u062a\u0635\u0627\u0631\u064a\u062d RO (\u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642)' };
  
  var TZF = { en: ['To search for a TDP, type the zone number here', 'Zone number, e.g. 51', 'No TDP for this zone.', 'Type a zone number above to see the TDP for that zone.'], ar: ['\u0644\u0644\u0628\u062d\u062b \u0639\u0646 TDP \u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0647\u0646\u0627', '\u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629\u060c \u0645\u062b\u0644 51', '\u0644\u0627 \u062a\u0648\u062c\u062f TDP \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0646\u0637\u0642\u0629.', '\u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0645\u0646\u0637\u0642\u0629 \u0623\u0639\u0644\u0627\u0647 \u0644\u062a\u0638\u0647\u0631 \u0627\u0644\u0640 TDP \u0627\u0644\u062e\u0627\u0635\u0629 \u0628\u0647\u0627.'] };
  
  var ROL = { en: 'To search for an RO, type the zone number here', ar: '\u0644\u0644\u0628\u062d\u062b \u0639\u0646 RO \u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0647\u0646\u0627' };
  
  var TDP_WORK = { en: { previous: 'Only previously approved hours apply; see permit conditions', night: 'Night work only; see permit conditions', offpeak: 'Off-peak only; see permit conditions', both: 'Day and night listed; see permit conditions', listed: 'Application hours; see approval conditions', nonpeak: 'Non-peak hours unless separately approved; see permit conditions' },
    ar: { previous: 'أوقات العمل المعتمدة سابقا فقط، راجع شروط التصريح', night: 'العمل ليلا فقط، راجع شروط التصريح', offpeak: 'العمل خارج أوقات الذروة فقط، راجع شروط التصريح', both: 'الفترة المسجلة نهارا وليلا، راجع شروط التصريح', listed: 'الساعات المسجلة في الطلب، راجع شروط الموافقة', nonpeak: 'خارج أوقات الذروة إلا بموافقة منفصلة، راجع شروط التصريح' } };
  function tdpDetails(t, d) {
    var work = (TDP_WORK[lang] || TDP_WORK.en)[d[4]];
    return '<p class="tdp-z">' + esc(t.roZone) + ': <bdi dir="ltr">' + d[2].join(', ') + '</bdi>' +
      (d[3] ? '<br>' + esc(t.roEnd) + ': <bdi dir="ltr" style="white-space:nowrap">' + esc(d[3]) + '</bdi>' : '') +
      (work ? '<br>' + esc(work) + (d[5] ? ' <bdi dir="ltr" style="white-space:nowrap">(' + esc(d[5]) + ')</bdi>' : '') : '') + (d[6] ? '<br>' + esc(lang === 'ar' ? 'رقم RO في المستند (يلزم تصريح سار)' : 'RO reference (valid permit required)') + ': <bdi dir="ltr">' + esc(d[6]) + '</bdi>' : '') + (d[7] === 'footpath' ? '<br>' + esc(lang === 'ar' ? 'تمديد لأعمال الأرصفة في المواقع المحددة على المخطط فقط، لا يشمل مسارات الطريق' : 'Footpath work extension at marked locations only; no carriageway works') : d[7] === 'held-ro' ? '<br>' + esc(lang === 'ar' ? 'المواقع المطابقة للمخطط فقط. لا تبدأ العمل قبل التحقق من سريان RO 856840 في QPRO. الملف الأصلي: 66 ميغابايت.' : 'Matching plan locations only. Confirm RO 856840 is active in QPRO before work. Original PDF: 66 MB.') : d[7] === 'footpath-avoid-night' ? '<br>' + esc(lang === 'ar' ? 'تمديد لأعمال الأرصفة في المواقع المحددة على المخطط فقط، لا يشمل مسارات الطريق. نص التصريح: سيتجنب العمل الليلي قدر الإمكان لتقليل الإزعاج للسكان.' : 'Footpath work extension at marked locations only; no carriageway works. Permit text: work will aim to avoid night-time work to minimize disturbance to local residents') : d[7] === 'moi-night' ? '<br>' + esc(lang === 'ar' ? 'الساعات المعتمدة من وزارة الداخلية: الأحد – الخميس 12:00 صباحا-5:00 صباحا، الجمعة 2:00 صباحا-10:00 صباحا، السبت 2:00 صباحا-7:00 صباحا' : 'MOI approved hours: Sun-Thu 12:00 AM-5:00 AM, Fri 2:00 AM-10:00 AM, Sat 2:00 AM-7:00 AM') : '') + '</p>';
  }
  function tdpCards(t, q) {
    var z = (String(q).match(/\d+/g) || []).map(Number), F = TZF[lang] || TZF.en;
    var zs = []; TDPS.forEach(function (d) { d[2].forEach(function (n) { if (zs.indexOf(n) < 0 && z.every(function (x) { return x === n; })) zs.push(n); }); }); zs.sort(function (a, b) { return a - b; });
    if (!zs.length) return '<p class="srch-none">' + esc(F[2]) + '</p>';
    return zs.map(function (n) {
      return '<div class="tdp-zg" data-z="' + n + '"><h4 class="subh2">' + esc(t.roZone) + ' ' + n + '</h4>' +
        TDPS.filter(function (d) { return d[2].indexOf(n) > -1; }).map(function (d) { return docCard(t, d[0], d[1] + '.pdf', 'zone ' + d[2].join(' ')).replace('</h3>', '</h3>' + tdpDetails(t, d)).replace(/<\/div>$/, ' ' + shareBtn('assets/' + d[1] + '.pdf', 'TDP ' + d[0]) + '</div>'); }).join('') + '</div>';
    }).join('');
  }
  function tdpBlock(t) {
    var F = TZF[lang] || TZF.en;
    return '<div class="tdp-sec"><h3 class="subh">' + esc(TDPH[lang] || TDPH.en) + '</h3>' +
      '<p class="dmeta">' + esc((TDPC[lang] || TDPC.en)(TDPS.length)) + '</p>' +
      '<label class="zsrch"><span>' + esc(F[0]) + '</span><input type="search" id="tdp-zone" inputmode="numeric" autocomplete="off" placeholder="' + esc(F[1]) + '"></label>' +
      '<div id="tdp-list">' + tdpCards(t, '') + '</div></div>';
  }

  var DOC_META = { 'internal-permit-to-work.pdf': { rev: '00', updated: '10-DEC-2025' }, 'tool-box-talk.pdf': { rev: '00', updated: '10-DEC-2025' }, 'starrt-talk.pdf': { updated: '10-DEC-2025' }, 'disciplinary-action-form.pdf': { rev: '1', updated: '01-04-2024' }, 'training-fire-prevention.pdf': { pages: 28, size: '1.8 MB' }, 'sds-qatarenergy-ulsd.pdf': { pages: 12, size: '0.2 MB' }, 'sds-unleaded-91.pdf': { pages: 17, size: '0.2 MB' }, 'sds-bitumen-asphalt.pdf': { pages: 9, size: '0.2 MB' }, 'coshh-majv-01-diesel.pdf': { ref: 'MAJV-COSHH-01', date: '27-APR-2026', pages: 3, size: '0.2 MB' }, 'coshh-majv-02-petrol.pdf': { ref: 'MAJV-COSHH-02', date: '28-APR-2026', pages: 2, size: '0.3 MB' }, 'coshh-majv-03-bitumen.pdf': { ref: 'MAJV-COSHH-03', date: '29-APR-2026', pages: 2, size: '0.2 MB' }, 'training-excavation-safety.pdf': { pages: 27, size: '3.6 MB' }, 'work-zone-traffic-management-guide.pdf': { rev: '1.2', updated: 'November 2015', pages: 365, size: '47 MB' }, 'moi-traffic-law-19-2026-awareness.pdf': { pages: 22, size: '3.9 MB' } };
  var PGL = { en: function (p, s) { return p + ' pages, ' + s; }, ar: function (p, s) { return p + ' \u0635\u0641\u062d\u0629\u060c ' + s; } };
  
  var WZ = { en: 'Work Zone Traffic Management Guide', ar: '\u062f\u0644\u064a\u0644 \u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0641\u064a \u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0639\u0645\u0644' };
  
  var TRN = { fire: { en: 'Fire Prevention Awareness Training (slides)', ar: 'تدريب التوعية بالوقاية من الحريق (شرائح)' }, exc: { en: 'Excavation Safety Awareness training (slides)', ar: 'تدريب التوعية بسلامة الحفريات (شرائح)' }, law: { en: 'Traffic Law No. 19 of 2026 Awareness (Qatar MOI)', ar: 'التوعية بقانون المرور رقم 19 لسنة 2026 (وزارة الداخلية)' } };
  var PCDH = { en: 'Personnel training cards', ar: 'بطاقات تدريب الأفراد' };
  var PCD = [['card-muhammed-anas-lifting-supervisor.pdf', 'Lifting Supervisor card: Muhammed Anas Thalthodika (HIM T 14055-26-C1, expires 04.10.2028)', 'muhammed anas thalthodika lifting supervisor himalaya HIM T 14055-26-C1 marathon sealing training card'], ['card-arman-khan-lifting-supervisor.pdf', 'Lifting Supervisor card: Arman Khan Izhar Khan (HIM T 14055-26-C2, expires 04.10.2028)', 'arman khan izhar lifting supervisor himalaya HIM T 14055-26-C2 marathon sealing training card']];
  function personnelBlock(t) { return '<div class="dgrp"><h3 class="subh">' + esc(PCDH[lang] || PCDH.en) + '</h3>' + PCD.map(function (d) { return docCard(t, d[1], d[0], d[2] + ' personnel training card'); }).join('') + '</div>'; }
   
  var GUIDES = { en: 'Guides and manuals', ar: '\u0623\u062f\u0644\u0629 \u0648\u0643\u062a\u064a\u0628\u0627\u062a' };
  
  var DOC_WORD = { 'disciplinary-action-form.pdf': 'disciplinary-action-form.docx' };
  var WORDL = { en: 'Download Word file (.docx)', ar: '\u062a\u062d\u0645\u064a\u0644 \u0645\u0644\u0641 Word (.docx)' };
  
  var DISC = { en: 'Disciplinary Action Form', ar: '\u0646\u0645\u0648\u0630\u062c \u0625\u062c\u0631\u0627\u0621 \u062a\u0623\u062f\u064a\u0628\u064a' };
   /* file name -> { updated: 'DD-MM-YYYY', rev: '01', status: 'approved' | 'superseded' }. Shown only when filled. */
  var IPTW = { en: 'Internal Permit to Work', ar: 'تصريح العمل الداخلي' };
  
  var STARRT = { en: 'STARRT Talk (Safety Task Analysis Risk Reduction Talk)', ar: 'STARRT Talk (تحليل مهام السلامة وخفض المخاطر)' };
  
  var TBTS = { en: 'Tool Box Talk sheet (RF002)', ar: 'ورقة اجتماع السلامة (RF002)' };
  
  var DOCL = { en: { upd: 'Last updated', rev: 'Revision', approved: 'Approved', superseded: 'Superseded', cancelled: 'Cancelled', ref: 'Doc No.', date: 'Approval date', forms: 'Forms', sph: 'Search documents (title, number, type...)', sl: 'Search documents' }, ar: { upd: '\u0622\u062e\u0631 \u062a\u062d\u062f\u064a\u062b', rev: '\u0631\u0642\u0645 \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629', approved: '\u0645\u0639\u062a\u0645\u062f', superseded: '\u0645\u0644\u063a\u0649 \u0628\u0646\u0633\u062e\u0629 \u0623\u062d\u062f\u062b', cancelled: '\u0645\u0644\u063a\u0649', ref: '\u0631\u0642\u0645 \u0627\u0644\u0645\u0633\u062a\u0646\u062f', date: '\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0627\u0639\u062a\u0645\u0627\u062f', forms: '\u0646\u0645\u0627\u0630\u062c', sph: '\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0645\u0633\u062a\u0646\u062f\u0627\u062a (\u0627\u0644\u0639\u0646\u0648\u0627\u0646\u060c \u0627\u0644\u0631\u0642\u0645\u060c \u0627\u0644\u0646\u0648\u0639...)', sl: '\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0645\u0633\u062a\u0646\u062f\u0627\u062a' } };
  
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
    var L = DOCL[lang] || DOCL.en, kw = 'forms form pdf ' + L.forms + ' ' + DOCL.ar.forms + ' ' + ''.forms;
    return '<div class="dgrp"><h3 class="subh">' + esc(L.forms) + '</h3>' + docCard(t, IPTW[lang] || IPTW.en, 'internal-permit-to-work.pdf', kw + ' permit to work PTW ' + IPTW.en + ' ' + IPTW.ar + ' ' + '' + ' ' + '', IPTW.en) + docCard(t, STARRT[lang] || STARRT.en, 'starrt-talk.pdf', kw + ' starrt task analysis risk reduction ' + STARRT.en + ' ' + STARRT.ar + ' ' + '' + ' ' + '', STARRT.en) + docCard(t, TBTS[lang] || TBTS.en, 'tool-box-talk.pdf', kw + ' toolbox talk attendance TBT ' + TBTS.en + ' ' + TBTS.ar + ' ' + '' + ' ' + '', TBTS.en) + docCard(t, DISC[lang] || DISC.en, 'disciplinary-action-form.pdf', kw + ' disciplinary action form warning ' + DISC.en + ' ' + DISC.ar + ' ' + '' + ' ' + '' + ' word docx', DISC.en) + '</div>';
  }
  function tbtMeta(x) {
    if (!x.ref) return '';
    var M = { en: ['Ref', 'Rev', 'Date'], ar: ['\u0627\u0644\u0645\u0631\u062c\u0639', '\u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629', '\u0627\u0644\u062a\u0627\u0631\u064a\u062e'] }[lang] || ['Ref', 'Rev', 'Date'];
    var b = function (v) { return '<bdi dir="ltr">' + esc(v) + '</bdi>'; };
    return '<p class="dmeta"><span>' + M[0] + ': ' + b(x.ref) + '</span><span>' + M[1] + ': ' + b(x.rev) + '</span><span>' + M[2] + ': ' + b(x.date) + '</span></p>';
  }
  function tbt(t, s) {
    return '<section class="blk"><p class="label">' + esc(t.team) + '</p><h2>' + esc(s[1]) + '</h2><p>' + esc(t.tbtIntro) + '</p>' +
      S.tbt.map(function (x) { var ti = x[lang] || x.en; return '<div class="tbt"><p class="label">' + esc(t.tbtSheet) + ' ' + x.id + '</p><h3 class="tbt-t">' + esc(ti) + '</h3>' + tbtMeta(x) + '<img src="' + x.src + '" alt="' + esc(ti) + '" data-zoom="' + x.src + '"><p class="cap">' + esc(t.tbtTap) + ' <a class="dl" href="' + x.src + '" download>' + esc(t.dl) + '</a></p>' + (x.pdf ? '<a class="btn" href="' + x.pdf + '" target="_blank" rel="noopener">' + esc(t.docOpen) + '</a> <a class="btn alt" href="' + x.pdf + '" download>' + esc(t.docDl) + '</a>' : '') + '</div>'; }).join('') +
      '<div class="note"><b>' + esc(t.placeholder) + '</b>' + esc(s[2]) + '</div></section>';
  }

  var SL = {
    en: { search: 'Search', ph: 'Search RO, TDP, form, zone...', none: 'No results. Try another word.', go: 'Open', close: 'Close search', zlabel: 'Find the RO by zone number', zph: 'Zone number, e.g. 65', znone: 'No RO covers this zone.', zhint: 'Type a zone number above to see the RO that covers it.' }, ar: { search: 'بحث', ph: 'ابحث عن RO أو TDP أو نموذج أو منطقة...', none: 'لا توجد نتائج. جرّب كلمة أخرى.', go: 'فتح', close: 'إغلاق البحث', zlabel: 'ابحث عن RO برقم المنطقة', zph: 'رقم المنطقة، مثال 65', znone: 'لا يوجد RO يغطي هذه المنطقة.', zhint: 'اكتب رقم المنطقة أعلاه لعرض الـ RO الذي يغطيها.' }
  };
  
  var SRO = [['856814', '31, 67', '', '09-Feb-2027', 'G-13 Local Roads Maintenance Works Inner Doha'], ['856835', '51, 52', '', '13-Feb-2027', 'G-17 Corrective Maintenance for Outer Doha'], ['856844', '71', '', '07-Feb-2027', 'RF-002 Fast Track'], ['852274', '60, 61, 63, 65, 66', '', '14-Jan-2027', 'G-14 Local Roads Maintenance Works'], ['854376', '13, 22, 23', '', '30-Jan-2027', 'G-08 Local Roads Maintenance Works Outer Doha']];
  /* C-number queries in home search match the exact certificate token too, so C1 never surfaces C10 or C11. */
  function cTok(hay, digits) { var n = String(parseInt(digits, 10)); return hay.split(/[^a-z0-9]+/).some(function (tk) { return /^c\d+$/.test(tk) && String(parseInt(tk.slice(1), 10)) === n; }); }
  function norm(x) { return String(x).normalize('NFC').toLowerCase().replace(/\u093C/g, '').replace(/[\u2010-\u2015_]/g, ' ').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647'); }
  function allT(key) { return ['en', 'ar'].map(function (l) { return S.T[l][key] || ''; }).join(' '); }
  var XC = {};
  function buildIndex(t) {
    var idx = [], i;
    function add(route, title, sub, extra, pg, q, zn) { var h = norm([title, sub, extra].join(' ')); idx.push({ pg: pg, q: q || '', route: route, title: title, sub: sub || '', tn: norm(title), tc: norm(title).replace(/[\s\-.,:()&|\/]+/g, ''), hay: h + ' ' + h.replace(/[\s\-.,:()&|\/]+/g, ''), hz: ' ' + h.replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ', zn: zn || null }); }
    add('/', t.navAbout, '', 'home ' + allT('navAbout'));
    add('/suggest', (SGT[lang] || SGT.en)[0], '', 'suggestion suggestions feedback idea \u0627\u0642\u062a\u0631\u0627\u062d \u0631\u0623\u064a \u0633\u0644\u0627\u0645\u0629 \u0938\u0941\u091d\u093e\u0935 ' + SGT.en[0] + ' ' + SGT.ar[0] + ' ' + ''[0] + ' ' + ''[0]);
    add('/quiz', MENU['/quiz'].l[lang], '', 'quiz test safety knowledge questions exam game \u0627\u062e\u062a\u0628\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u0643 \u0627\u062e\u062a\u0628\u0627\u0631 \u0623\u0633\u0626\u0644\u0629 ' + ['en', 'ar'].map(function (l) { return MENU['/quiz'].l[l]; }).join(' '));
    add('/reporting', MENU['/reporting'].l[lang], '', 'reporting forms \u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0631\u093f\u092a\u094b\u0930\u094d\u091f\u093f\u0902\u0917 ' + allT('navReportShort'));
    t.sections.forEach(function (s, n) {
      if (['/report', '/observations', '/permits', '/tbt', '/contact', '/ro'].indexOf(s[0]) > -1) return;
      var all = ['en', 'ar'].map(function (l) { return S.T[l].sections[n] ? S.T[l].sections[n].join(' ') : ''; }).join(' ');
      add((s[0] === '/observations' || s[0] === '/report') ? '/reporting' : s[0], s[1], s[2], all + ' ' + s[0].replace('/', ''));
    });
    if (RFRO && !isExp(RFRO)) add('/ro-reference', 'RO ' + RFRO[0] + ' | ' + (RFRO_TEXT[lang] || RFRO_TEXT.en)[0], t.roZone + ' ' + RFRO[1].join(', '), 'zone منطقة RO permit ' + RFRO[1].join(' '), 0);
    SRO.forEach(function (d) {
      if (dMs(d[3]) < todayMs()) return;
      add('/ro', t.roNo + ' ' + d[0], t.roZone + ' ' + d[1] + ' | ' + t.roEnd + ' ' + d[3], 'RO permit zone ' + d[1] + ' ' + d[0] + ' ' + d[3] + ' ' + d[4] + ' ' + allT('roZone') + ' ' + allT('roEnd'), 0, 'ro-zone|' + d[1], String(d[1]).split(/\s*,\s*/));
    });
    [[IPTW[lang] || IPTW.en, 'permit to work PTW ' + IPTW.ar + ' ' + '' + ' ' + ''], [STARRT[lang] || STARRT.en, 'starrt task analysis risk reduction ' + STARRT.ar + ' ' + '' + ' ' + ''], [TBTS[lang] || TBTS.en, 'toolbox talk attendance TBT form ' + TBTS.ar + ' ' + '' + ' ' + ''], [WZ[lang] || WZ.en, 'work zone traffic management guide manual temporary traffic TTM ' + WZ.en + ' ' + WZ.ar + ' ' + '' + ' ' + ''], [DISC[lang] || DISC.en, 'disciplinary action form warning ' + DISC.en + ' ' + DISC.ar + ' ' + '' + ' ' + '' + ' word docx']].forEach(function (d) {
      add('/documents', d[0], t.docOpen, d[1] + ' pdf form document ' + allT('docOpen'));
    });
    EQD.forEach(function (d) {
      var ct = eqCertTokens(d);
      add('/equipment', d[0] + (d[1] ? ' ' + d[1] : ''), (MENU['/equipment'].l[lang] || MENU['/equipment'].l.en) + (eqOp(d) ? ' - ' + (EQT[lang] || EQT.en)[5] + ': ' + eqOp(d) : '') + (d[9] ? ' | ' + EQID[lang][0] + ': ' + d[9][0] + ' | ' + EQID[lang][1] + ': ' + d[9][1] : ''), eqIdTerms(d) + ' ' + d[0] + ' ' + d[1] + ' ' + eqOp(d) + ' ' + (d[5] || '').replace('.pdf', '') + ' equipment machine plate istimara insurance fitness inspection certificate ' + ['en', 'ar'].map(function (l) { return MENU['/equipment'].l[l]; }).join(' '), 0, 'eq-plate|' + (d[10] || d[1] || (ct.length ? ct[0].toUpperCase() : d[0])));
    });
    OPD.forEach(function (d) {
      add('/equipment', d[0], MENU['/equipment'].l[lang] || MENU['/equipment'].l.en, d[0] + ' ' + d[1] + (d[6] ? ' ' + d[6].en + ' ' + d[6].ar : '') + ' operator driver licence assessment ' + ['en', 'ar'].map(function (l) { return MENU['/equipment'].l[l]; }).join(' '), 0, 'op-q|' + d[0]);
    });
    TDPS.forEach(function (d) { add('/ro', d[0], 'TDP ' + t.roZone + ' ' + d[2].join(', ') + (d[3] ? ' | ' + t.roEnd + ': ' + d[3] : '') + ((TDP_WORK[lang] || TDP_WORK.en)[d[4]] ? ' | ' + (TDP_WORK[lang] || TDP_WORK.en)[d[4]] + (d[5] ? ' (' + d[5] + ')' : '') : ''), 'TDP traffic diversion plan tdp zone ' + d[2].join(' ') + ' tdp' + d[2].join(' tdp') + ' ' + d[1] + ' ' + allT('docOpen'), 0, 'tdp-zone|' + d[2][0], d[2].map(String)); });
    CHD.forEach(function (d) { add('/msds', chemTitle(d, lang), t.docOpen, d[3] + ' sds msds coshh chemical safety data sheet ' + chemTitle(d, 'en') + ' ' + chemTitle(d, 'ar') + ' ' + allT('docOpen')); });
    add('/documents', IMSP, t.docOpen, 'ims policy qhse integrated management system statement majv company policy pdf official ' + allT('docOpen'));
    LETTERS.forEach(function (l) { add('/documents', l[1] + ': ' + (l[2][lang] || l[2].en), t.docOpen, l[1] + ' ' + l[2].en + ' ' + l[2].ar + ' ' + '' + ' ' + '' + ' letter pdf official ' + allT('docOpen')); });
    S.tbt.forEach(function (x) { add('/tbt', x[lang] || x.en, t.tbtSheet + ' ' + x.id, x.en + ' ' + x.ar + ' ' + '' + ' TBT toolbox'); });
    [
      ["/reporting", {"en": "Report a Near Miss", "ar": "\u0627\u0644\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062d\u0627\u062f\u062b \u0648\u0634\u064a\u0643 (Near Miss)"}, "near miss nearmiss near-miss close call incident incidents accident unsafe event report \u062d\u0627\u062f\u062b \u062d\u0627\u062f\u062b\u0629 \u062d\u0648\u0627\u062f\u062b \u0648\u0634\u064a\u0643 \u0646\u064a\u0631 \u0645\u064a\u0633 \u0642\u0627\u0628 \u0642\u0648\u0633\u064a\u0646 \u0628\u0644\u0627\u063a \u0625\u0628\u0644\u0627\u063a \u0918\u091f\u0928\u093e \u0939\u093e\u0926\u0938\u093e \u0926\u0941\u0930\u094d\u0918\u091f\u0928\u093e \u0928\u093f\u092f\u0930 \u092e\u093f\u0938 \u0930\u093f\u092a\u094b\u0930\u094d\u091f"],
      ["/reporting", {"en": "Report a Hazard", "ar": "\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062e\u0637\u0631"}, "hazard hazards unsafe danger dangerous risk report reporting \u062e\u0637\u0631 \u062e\u0637\u0648\u0631\u0629 \u0623\u062e\u0637\u0627\u0631 \u0645\u062e\u0627\u0637\u0631 \u0628\u0644\u0627\u063a \u0625\u0628\u0644\u0627\u063a \u0916\u0924\u0930\u093e \u0916\u0924\u0930\u0947 \u091c\u094b\u0916\u093f\u092e \u0930\u093f\u092a\u094b\u0930\u094d\u091f"],
      ["/reporting", {"en": "Daily Observations", "ar": "\u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u064a\u0648\u0645\u064a\u0629"}, "observation observations daily inspection walkdown \u0645\u0644\u0627\u062d\u0638\u0629 \u0645\u0644\u0627\u062d\u0638\u0627\u062a \u064a\u0648\u0645\u064a\u0629 \u062a\u0641\u062a\u064a\u0634 \u0928\u093f\u0930\u0940\u0915\u094d\u0937\u0923 \u0926\u0948\u0928\u093f\u0915 \u0905\u0935\u0932\u094b\u0915\u0928"],
      ["/contact", {"en": "Emergency numbers", "ar": "\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0637\u0648\u0627\u0631\u0626"}, "emergency nurse clinic poison 999 ambulance police phone call numbers \u0637\u0648\u0627\u0631\u0626 \u0627\u0633\u0639\u0627\u0641 \u0625\u0633\u0639\u0627\u0641 \u0645\u0645\u0631\u0636 \u0645\u0645\u0631\u0636\u0629 \u0639\u064a\u0627\u062f\u0629 \u0633\u0645\u0648\u0645 \u0647\u0627\u062a\u0641 \u0627\u062a\u0635\u0627\u0644 \u0631\u0642\u0645 \u0623\u0631\u0642\u0627\u0645 \u0906\u092a\u093e\u0924\u0915\u093e\u0932 \u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0928\u0930\u094d\u0938 \u091c\u0939\u0930 \u092b\u094b\u0928 \u0928\u0902\u092c\u0930 \u0938\u0902\u092a\u0930\u094d\u0915 3118 7452 4003 1111 3002 0345 7734 9517 safety manager engineer yasser vinoth"],
      ["/ro", {"en": "RO (Road Opening) & TDP (Traffic Diversion Plan)", "ar": "\u062a\u0635\u0627\u0631\u064a\u062d \u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642 (RO) \u0648\u062e\u0637\u0629 \u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0627\u0644\u0645\u0631\u0648\u0631\u064a\u0629 (TDP)"}, "RO TDP road opening permit permits traffic diversion plan roads \u062a\u0635\u0631\u064a\u062d \u062a\u0635\u0627\u0631\u064a\u062d \u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642 \u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0645\u0631\u0648\u0631\u064a\u0629 \u0637\u0631\u064a\u0642 \u0633\u0921\u093c\u0915 \u0905\u0928\u0941\u092e\u0924\u093f \u091f\u094d\u0930\u0948\u092b\u093c\u093f\u0915 \u0921\u093e\u092f\u0935\u0930\u094d\u091c\u0928 \u092a\u094d\u0932\u093e\u0928"],
      ["/permits", {"en": "Permit Copies", "ar": "\u0646\u0633\u062e \u0627\u0644\u062a\u0635\u0627\u0631\u064a\u062d"}, "permit permits permit to work PTW work permit \u062a\u0635\u0631\u064a\u062d \u062a\u0635\u0627\u0631\u064a\u062d \u0625\u0630\u0646 \u0639\u0645\u0644 \u092a\u0930\u092e\u093f\u091f \u0905\u0928\u0941\u092e\u0924\u093f \u0915\u093e\u092e"],
      ["/articles", {"en": "Articles", "ar": "\u0645\u0642\u0627\u0644\u0627\u062a"}, "articles article blog reading safety topics \u0645\u0642\u0627\u0644 \u0645\u0642\u0627\u0644\u0627\u062a \u0645\u0648\u0627\u0636\u064a\u0639"],
      ["/msds", {"en": "MSDS (Material Safety Data Sheets)", "ar": "\u0635\u062d\u0627\u0626\u0641 \u0628\u064a\u0627\u0646\u0627\u062a \u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0648\u0627\u062f (MSDS)"}, "msds sds coshh material safety data sheet chemical chemicals hazardous substance diesel petrol bitumen paint oil \u0645\u0648\u0627\u062f \u0643\u064a\u0645\u0627\u0648\u064a\u0629 \u0635\u062d\u0627\u0626\u0641"],
      ["/ppe", {"en": "PPE and stock", "ar": "\u0645\u0647\u0645\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 (PPE)"}, "ppe personal protective equipment stock inventory coverall coveralls shoes boots safety shoes glasses gloves ear plug earplugs helmet helmets water cooler fire extinguisher extinguishers co2 \u0645\u0647\u0645\u0627\u062a \u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0645\u062e\u0632\u0648\u0646 \u0623\u0641\u0631\u0648\u0644 \u062d\u0630\u0627\u0621 \u0623\u062d\u0630\u064a\u0629 \u062e\u0648\u0630\u0629 \u0642\u0641\u0627\u0632\u0627\u062a \u0646\u0638\u0627\u0631\u0627\u062a \u0637\u0641\u0627\u064a\u0629 \u0637\u0641\u0627\u064a\u0627\u062a \u062d\u0631\u064a\u0642"],
      ["/tbt", {"en": "Toolbox Talks", "ar": "\u0627\u062c\u062a\u0645\u0627\u0639\u0627\u062a \u0627\u0644\u0633\u0644\u0627\u0645\u0629"}, "tbt toolbox tool box talk talks safety meeting briefing \u0627\u062c\u062a\u0645\u0627\u0639\u0627\u062a \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u062a\u0648\u0639\u064a\u0629 \u0625\u0631\u0634\u0627\u062f \u062a\u0648\u0644 \u0628\u0648\u0643\u0633 \u091f\u0942\u0932\u092c\u0949\u0915\u094d\u0938 \u091f\u0949\u0915 \u092c\u0948\u0920\u0915"],
      ["/suggest", {"en": "Your Suggestions", "ar": "\u0631\u0623\u064a\u0643 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0643"}, "suggestion suggestions suggest idea ideas feedback opinion comment \u0627\u0642\u062a\u0631\u0627\u062d \u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a \u0631\u0623\u064a \u0641\u0643\u0631\u0629 \u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0938\u0941\u091d\u093e\u0935 \u0938\u0932\u093e\u0939 \u0935\u093f\u091a\u093e\u0930 \u0930\u093e\u092f"],
      ["/contact", {"en": "Contact Us", "ar": "\u0627\u062a\u0635\u0644 \u0628\u0646\u0627"}, "contact phone call email linkedin \u0627\u062a\u0635\u0627\u0644 \u062a\u0648\u0627\u0635\u0644 \u0647\u0627\u062a\u0641 \u0938\u0902\u092a\u0930\u094d\u0915 \u092b\u094b\u0928"]
    ].forEach(function (k) { add(k[0], k[1][lang] || k[1].en, '', k[2] + ' ' + k[1].en + ' ' + k[1].ar + ' ' + '', 1); });
    (function () { var zs = {}; MAPS.forEach(function (a) { a.forEach(function (r) { var k = String(r[0]); (zs[k] = zs[k] || []).push(r[1]); }); });
      Object.keys(zs).sort(function (x, y) { return x - y; }).forEach(function (k) { var en = zs[k].join(', '), ar = zs[k].map(function (n) { return n.split(/\s*,\s*/).map(function (p) { return MAPAR[p] || ''; }).join(' '); }).join(' ');
        add('/maps', (lang === 'ar' ? '\u0645\u0646\u0637\u0642\u0629 ' : 'Zone ') + k, mapName(zs[k].join(', ')), 'maps map zone zones ' + k + ' ' + en + ' ' + ar + ' \u062e\u0631\u064a\u0637\u0629 \u062e\u0631\u0627\u0626\u0637 \u0645\u0646\u0637\u0642\u0629', 0, 'maps-zone|' + k, [k]); }); })();
    add('/maps', MENU['/maps'].l[lang], '', 'maps map areas area north section ashghal \u062e\u0631\u0627\u0626\u0637 \u062e\u0631\u064a\u0637\u0629 \u0645\u0646\u0627\u0637\u0642 \u0646\u0642\u0634\u0647 \u091c\u093c\u094b\u0928 ' + Object.keys(MAPL).map(function (k) { return MAPL[k].en + ' ' + MAPL[k].ar + ' ' + ''; }).join(' '));
    add('/photos', t.photoAlt || 'Photos', '', 'photos gallery pictures events ' + allT('photoAlt'));
    add('/contact', t.navContact, '', 'contact LinkedIn ' + allT('navContact'));
    if (!XC[lang]) {
      var n0 = idx.length, fl = function (o) { return JSON.stringify(o).replace(/[\[\]{}":,]/g, ' '); };
      ART.forEach(function (x) { add('/articles', x.title[lang] || x.title.en, (ARTT[lang] || ARTT.en)[0], fl(x.title) + ' ' + fl(x.body) + ' articles article'); });
      PPE.forEach(function (g) { g.r.forEach(function (r) { var gt = g.t[lang] || g.t.en; add('/ppe', gt.split(' (')[0] + ' - ' + (r[0][lang] || r[0].en), (MENU['/ppe'].l[lang] || MENU['/ppe'].l.en) + ': ' + r[1], fl(g.t) + ' ' + fl(r[0]) + ' ' + r[1] + (r[1] ? '' : ' out of stock \u0646\u0641\u062f')); }); });
      Object.keys(PGD).forEach(function (k) { var D = PGD[k]; add(k, (D[lang] || D.en).t, '', JSON.stringify(D.en).replace(/[\[\]{}":,]/g, ' ') + ' ' + JSON.stringify(D.ar).replace(/[\[\]{}":,]/g, ' ') + ' hse plan'); });
      add('/plan-people', (PPL[lang] || PPL.en).t, '', fl(PPL.en) + ' ' + fl(PPL.ar) + ' people first hse plan');
      XC[lang] = idx.slice(n0);
    } else Array.prototype.push.apply(idx, XC[lang]);
    return idx;
  }
  var srchEl = document.getElementById('srch'), srchIn = document.getElementById('srch-in'), srchRes = document.getElementById('srch-res'), srchBtn = document.getElementById('srch-btn');
  var PRE = '';
  function preApply() {
    if (!PRE) return;
    var a = PRE.split('|'), key = a[0], val = a.slice(1).join('|'); PRE = '';
    var FIELD = { 'eq-op': 'eq-plate' }, LIST = { 'ro-zone': 'ro-list', 'eq-plate': 'eq-list', 'eq-op': 'eq-list', 'op-q': 'op-list', 'tdp-zone': 'tdp-list', 'doc-q': 'doc-groups' };
    var el = document.getElementById(FIELD[key] || key); if (!el) return;
    el.value = val; el.dispatchEvent(new Event('input'));
    try {
      var tg = document.getElementById(LIST[key]) || el;
      var hit = key === 'eq-op' ? tg.querySelector('.opbox') : null, one = tg.querySelectorAll('.ro-doc');
      if (!hit && one.length === 1) hit = one[0];
      if (hit) hit.classList.add('hit');
      var land = function () { try { (hit || tg).scrollIntoView({ block: 'start' }); } catch (e2) {} };
      setTimeout(land, 80); setTimeout(land, 700);
      if (hit) setTimeout(function () { hit.classList.remove('hit'); }, 2600);
    } catch (e) {}
  }
  var SHK = 'hse-sh', SHL = { en: ['Recent searches', 'Clear'], ar: ['\u0622\u062e\u0631 \u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u0628\u062d\u062b', '\u0645\u0633\u062d'] };
  function shGet() { try { var a = JSON.parse(localStorage.getItem(SHK) || '[]'); return Array.isArray(a) ? a.slice(0, 5) : []; } catch (e) { return []; } }
  function shAdd(v) {
    v = String(v || '').replace(/\s+/g, ' ').trim(); if (v.length < 2) return;
    var a = shGet().filter(function (x) { return x.toLowerCase() !== v.toLowerCase(); }); a.unshift(v);
    try { localStorage.setItem(SHK, JSON.stringify(a.slice(0, 5))); } catch (e) {}
  }
  function shHtml() {
    var a = shGet(); if (!a.length) return ''; var L = SHL[lang] || SHL.en;
    return '<div class="sh"><div class="sh-h"><span>' + esc(L[0]) + '</span><button type="button" class="sh-c" data-shc="1">' + esc(L[1]) + '</button></div>' + a.map(function (x) { return '<button type="button" class="sh-i" data-sh="' + esc(x) + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span dir="auto">' + esc(x) + '</span></button>'; }).join('') + '</div>';
  }
  function doSearch() {
    var t = S.T[lang], q = norm(srchIn.value).split(/\s+/).filter(Boolean);
    document.body.classList.toggle('searching', q.length > 0);
    if (!q.length) {
      srchRes.innerHTML = srchHistory ? shHtml() : '';
      srchRes.hidden = !srchRes.firstElementChild;
      srchBtn.setAttribute('aria-expanded', String(!srchRes.hidden));
      return;
    }
    srchRes.hidden = false; srchBtn.setAttribute('aria-expanded', 'true');
    var hits = buildIndex(t).filter(function (e) { return q.every(function (w) { var cm = /^c(\d+)$/.exec(w); if (cm) return cTok(e.hay, cm[1]); return /^[a-z0-9]{1,3}$/.test(w) ? ((' ' + e.hay).indexOf(' ' + w) > -1 || e.hay.indexOf('(' + w) > -1 || e.hz.indexOf(' ' + w + ' ') > -1) : e.hay.indexOf(w) > -1; }); });
    var qj = q.join(' '), numQ = /^\d+$/.test(qj); hits.forEach(function (e, n) { var qc = qj.replace(/\s+/g, ''); e.r = (e.tn === qj || e.tc === qc ? 0 : e.tn.indexOf(qj) === 0 || e.tc.indexOf(qc) === 0 ? 1 : e.tn.indexOf(qj) > -1 || e.tc.indexOf(qc) > -1 ? 2 : 3) * 1000 + n - (e.pg ? 1500 : 0); if (numQ && e.zn && e.zn.indexOf(qj) > -1) e.r = -3000 + n; }); hits.sort(function (x, y) { return x.r - y.r; });
    var seen = {}; hits = hits.filter(function (e) { var k = e.route + '|' + e.title; if (seen[k]) return false; seen[k] = 1; return true; });
    srchRes.innerHTML = hits.length ? hits.map(function (e) { return '<a href="#' + e.route + '"' + (e.q ? ' data-q="' + esc(e.q) + '"' : '') + '><b>' + esc(e.title) + '</b>' + (e.sub ? '<span>' + esc(e.sub).replace(/\b(?:\d{2}-[A-Za-z]{3}-\d{4}|\d{2}:\d{2}-\d{2}:\d{2})\b/g, '<bdi dir="ltr" style="white-space:nowrap">$&</bdi>') + '</span>' : '') + '</a>'; }).join('') : '<p class="srch-none">' + esc(SL[lang].none) + '</p>';
  }
  /* Keep the field visible. Recent searches opens only on field interaction and dismisses on page scroll. */
  var srchY = 0, srchT = 0, srchHistory = false, srchRoute = '', srchIconFocus = false;
  function srchClose() { srchHistory = false; srchIn.blur(); srchIn.value = ''; doSearch(); }
  function srchMark() { srchY = window.scrollY || window.pageYOffset || 0; srchT = Date.now(); }
  function srchShowHistory() { if (!srchHistory && !srchIn.value.trim()) { srchHistory = true; srchMark(); doSearch(); } }
  window.addEventListener('scroll', function () {
    if (!srchHistory || srchRes.hidden || srchIn.value.trim()) return;
    var y = window.scrollY || window.pageYOffset || 0;
    if (Date.now() - srchT < 700) { srchY = y; return; }
    if (Math.abs(y - srchY) > 60) srchClose();
  }, { passive: true });
  srchIn.addEventListener('focus', function () { if (!srchIconFocus) srchShowHistory(); });
  srchIn.addEventListener('click', srchShowHistory);
  function srchLabels() { srchIn.placeholder = SL[lang].ph; srchBtn.setAttribute('aria-label', SL[lang].search); srchIn.setAttribute('aria-label', SL[lang].search); }
  srchBtn.addEventListener('click', function () { srchIconFocus = true; srchIn.focus(); srchIconFocus = false; });
  srchIn.addEventListener('input', doSearch);
  srchIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') shAdd(srchIn.value); });
  srchRes.addEventListener('click', function (e) {
    var h = e.target.closest('[data-sh]'), x = e.target.closest('[data-shc]');
    if (x) { try { localStorage.removeItem(SHK); } catch (er) {} srchHistory = false; doSearch(); return; }
    if (h) { srchIn.value = h.getAttribute('data-sh'); doSearch(); srchIn.focus(); return; }
    if (e.target.closest('a')) shAdd(srchIn.value);
  });
  srchIn.addEventListener('keydown', function (e) { if (e.key === 'Escape') srchClose(); });
  srchRes.addEventListener('click', function (e) { var qa = e.target.closest('a'); if (qa && qa.dataset.q) { PRE = qa.dataset.q; if (PRE.indexOf('maps-zone|') === 0) { MAPZ = PRE.slice(10); PRE = ''; if (location.hash === qa.getAttribute('href')) setTimeout(render, 0); } if (location.hash === qa.getAttribute('href')) setTimeout(preApply, 0); } if (qa) setTimeout(srchClose, 0); });
  var MENU = {
    '/maps': { l: { en: "Project maps and zones", ar: "\u062e\u0631\u0627\u0626\u0637 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0648\u0627\u0644\u0645\u0646\u0627\u0637\u0642" }, i: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>' },
    '/ro': { l: { en: 'RO (Road Opening) & TDP (Traffic Diversion Plan)', ar: '\u062a\u0635\u0627\u0631\u064a\u062d \u0641\u062a\u062d \u0627\u0644\u0637\u0631\u0642 (RO) \u0648\u062e\u0637\u0629 \u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0627\u0644\u0645\u0631\u0648\u0631\u064a\u0629 (TDP)' }, i: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>' },
    '/report': { l: { en: 'Report a Hazard', ar: '\u0625\u0628\u0644\u0627\u063a \u0639\u0646 \u062e\u0637\u0631' }, i: '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><path d="M12 18v.01"/>' },
    '/documents': { l: { en: 'Documents', ar: '\u0627\u0644\u0645\u0633\u062a\u0646\u062f\u0627\u062a' }, i: '<path d="M6 3h8l4 4v14H6z"/><path d="M9 12h6M9 16h6"/>' },
    '/equipment': { l: { en: 'Equipment and certificates', ar: '\u0627\u0644\u0645\u0639\u062f\u0627\u062a \u0648\u0634\u0647\u0627\u062f\u0627\u062a\u0647\u0627' }, i: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.9 2.9l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.2a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.9-2.9l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.2a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.9-2.9l.1.1a1.7 1.7 0 001.9.3h.1a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.2a1.7 1.7 0 001 1.5 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.9 2.9l-.1.1a1.7 1.7 0 00-.3 1.9v.1a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.2a1.7 1.7 0 00-1.4 1z"/>' },
    '/permits': { l: { en: 'Permit Copies', ar: '\u0646\u0633\u062e \u0627\u0644\u062a\u0635\u0627\u0631\u064a\u062d' }, i: '<path d="M6 3h8l4 4v14H6z"/><path d="M9 14l2 2 4-4"/>' },
    '/observations': { l: { en: 'Daily Observations', ar: '\u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u064a\u0648\u0645\u064a\u0629' }, i: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 14l2 2 4-4"/>' },
    '/photos': { l: { en: 'Project Photos', ar: '\u0635\u0648\u0631 \u0627\u0644\u0645\u0634\u0631\u0648\u0639' }, i: '<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M21 17l-5-5-9 8"/>' },
    '/articles': { l: { en: 'Articles', ar: '\u0645\u0642\u0627\u0644\u0627\u062a' }, i: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h8M8 17h5"/>' },
    '/msds': { l: { en: 'MSDS (Material Safety Data Sheets)', ar: '\u0635\u062d\u0627\u0626\u0641 \u0628\u064a\u0627\u0646\u0627\u062a \u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0648\u0627\u062f (MSDS)' }, i: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/><path d="M8 15h8"/>' },
    '/ppe': { l: { en: 'PPE and stock', ar: '\u0645\u0647\u0645\u0627\u062a \u0627\u0644\u0648\u0642\u0627\u064a\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 (PPE)' }, i: '<path d="M4 14a8 8 0 0116 0z"/><path d="M3 14h18v3H3z"/><path d="M12 6v4"/>' },
    '/tbt': { l: { en: 'Toolbox Talks', ar: '\u0627\u062c\u062a\u0645\u0627\u0639\u0627\u062a \u0627\u0644\u0633\u0644\u0627\u0645\u0629' }, i: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>' },
    '/reporting': { l: { en: 'Reporting', ar: '\u0627\u0644\u0625\u0628\u0644\u0627\u063a' }, i: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>' },
    '/suggest': { l: { en: 'Your Suggestions', ar: '\u0631\u0623\u064a\u0643 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0643' }, i: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>' },
    '/quiz': { l: { en: 'Test Your Safety Knowledge', ar: '\u0627\u062e\u062a\u0628\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u0643' }, i: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.7-2.5 2-2.5 4"/><path d="M12 17v.01"/>' },
    '/contact': { l: { en: 'Contact Us', ar: '\u0627\u062a\u0635\u0644 \u0628\u0646\u0627' }, i: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>' }
  };
  function srchReset() {
    srchHistory = false;
    try { if (srchIn) srchIn.value = ''; } catch (e) {}
    try { if (srchRes) { srchRes.innerHTML = ''; srchRes.hidden = true; } if (srchBtn) srchBtn.setAttribute('aria-expanded', 'false'); } catch (e) {}
    document.body.classList.remove('searching');
  }
  function render() {
    srchReset();
    var t = S.T[lang], r = route(); if (r !== '/maps') MAPZ = '';
    if (r === '/plant') { location.replace('#/documents'); return; }
    if (r === '/tdp') { location.replace('#/ro'); return; }
    if (r === '/policies') { location.replace('#/documents'); return; }
    document.documentElement.lang = lang; document.documentElement.dir = (lang === 'ar' || false) ? 'rtl' : 'ltr';
    document.getElementById('brand-text').textContent = t.navAbout;
    document.getElementById('burger-label').textContent = t.menu;
    srchLabels();
    srchEl.hidden = false;
    if (srchRoute !== r) { srchRoute = r; srchClose(); } else doSearch();
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
    var items = [['/', t.navAbout, false], ['/report', t.navReportShort, false], ['/suggest', '', false], ['/maps', '', false], ['/articles', '', false], ['/ppe', '', false], ['/msds', '', false], ['/quiz', '', false]].concat(t.sections.map(function (s) { return [s[0], s[1], true]; }), [['/contact', t.navContact, false]]);
    var ord = ['/ro', '/tdp', '/report', '/documents', '/msds', '/equipment', '/permits', '/observations', '/photos', '/maps', '/tbt', '/quiz', '/ppe', '/articles', '/contact', '/suggest'];
    items = items.filter(function (i) { return i[0] !== '/'; }).sort(function (x, y) { return ord.indexOf(x[0]) - ord.indexOf(y[0]); });
    menu.setAttribute('aria-label', t.navLabel);
    items = items.filter(function (i) { return i[0] !== '/tdp'; });
    var rp = false; items = items.map(function (i) { if (i[0] === '/report' || i[0] === '/observations') { if (rp) return null; rp = true; return ['/reporting', '', false]; } return i; }).filter(Boolean);
    var cur = r === '/tdp' ? '/ro' : (r === '/report' || r === '/observations') ? '/reporting' : r;
    menu.innerHTML = items.map(function (i) { var m = MENU[i[0]]; return '<a href="#' + i[0] + '"' + (i[0] === cur ? ' class="cur"' : '') + '><svg class="mi" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + m.i + '</svg><span>' + esc(m.l[lang] || m.l.en) + '</span></a>'; }).join('');
    var body, sec = t.sections.filter(function (s) { return s[0] === r; })[0];
    if (r === '/ro-reference') body = roReference(t);
    else if (r === '/suggest') body = suggestPage(t);
    else if (r === '/reporting') body = reportingPage(t);
    else if (r === '/report') body = report(t);
    else if (r === '/contact') body = contact(t);
    else if (r === '/maps') body = mapsPage(t);
    else if (r === '/articles') body = articlesPage(t);
    else if (r === '/ppe') body = ppePage(t);
    else if (r === '/msds') body = msdsPage(t);
    else if (r === '/plan-people') body = planPeoplePage(t);
    else if (PGD[r]) body = planPage(r);
    else if (r === '/quiz') body = window.HSEQuiz.page(lang);
    else if (sec) body = (r === '/tbt' ? tbt(t, sec) : section(t, sec));
    else body = home(t);
    document.body.classList.toggle('is-home', body === undefined ? false : (!(r === '/report' || r === '/reporting' || r === '/suggest' || r === '/contact' || r === '/maps' || r === '/quiz' || r === '/ro-reference' || sec))); app.innerHTML = opAlert() + (body || ''); var _fh = app.querySelector('h1,h2'); if (_fh) { _fh.setAttribute('tabindex', '-1'); _fh.focus({ preventScroll: true }); } var _sk = document.getElementById('skip'); if (_sk) _sk.textContent = ({ en: 'Skip to main content', ar: 'تخط إلى المحتوى الرئيسي' })[lang] || 'Skip to main content'; startShow(); if (r === '/quiz') window.HSEQuiz.mount(lang);
    var ft = document.getElementById('foot'); ft.textContent = t.closing; var la = document.createElement('a'); la.href = S.linkedinUrl; la.target = '_blank'; la.rel = 'noopener'; la.setAttribute('aria-label', t.linkedin); la.title = t.linkedin; la.innerHTML = '<span class="fu">' + esc({ en: 'Follow us', ar: '\u062a\u0627\u0628\u0639\u0646\u0627' }[lang] || 'Follow us') + '</span><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2"/><path fill="#fff" d="M6.9 9.6h2.6V18H6.9zM8.2 5.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11 9.6h2.5v1.2c.4-.7 1.3-1.4 2.7-1.4 2.7 0 3.2 1.8 3.2 4.1V18h-2.6v-3.9c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2V18H11z"/></svg>'; la.className = 'foot-li'; ft.appendChild(la);
    var dq = document.getElementById('doc-q'); if (dq) dq.addEventListener('input', function () {
      var q = norm(dq.value).split(/\s+/).filter(Boolean), any = false;
      app.querySelectorAll('#doc-groups .ro-doc').forEach(function (c) { var ok = q.every(function (w) { return c.dataset.hay.indexOf(w) > -1; }); c.hidden = !ok; if (ok) any = true; });
      app.querySelectorAll('#doc-groups .dgrp').forEach(function (g) { g.hidden = !g.querySelector('.ro-doc:not([hidden])'); });
      document.getElementById('doc-none').hidden = any;
    });
    var tz = document.getElementById('tdp-zone'); if (tz) tz.addEventListener('input', function () { document.getElementById('tdp-list').innerHTML = tdpCards(t, tz.value); var rs = document.getElementById('ro-sec'); if (rs) rs.style.display = tz.value.trim() ? 'none' : ''; });
    var rz = document.getElementById('ro-zone'); if (rz) rz.addEventListener('input', function () { document.getElementById('ro-list').innerHTML = roCards(t, rz.value); var ts = document.querySelector('.tdp-sec'); if (ts) ts.style.display = rz.value.trim() ? 'none' : ''; });
    var ep = document.getElementById('eq-plate'); if (ep) ep.addEventListener('input', function () { document.getElementById('eq-list').innerHTML = eqCards(t, ep.value); var op = document.getElementById('op-part'); if (op) op.style.display = ep.value.trim() ? 'none' : ''; });
    var ef = document.getElementById('eq-fl'); if (ef) ef.addEventListener('click', function (e) { var b = e.target.closest('[data-ef]'); if (!b) return; eqF = b.dataset.ef; Array.prototype.forEach.call(ef.querySelectorAll('button'), function (x) { var on = x === b; x.className = on ? 'on' : ''; x.setAttribute('aria-pressed', on); }); document.getElementById('eq-list').innerHTML = eqCards(t, ep ? ep.value : ''); });
    var oq = document.getElementById('op-q'); if (oq) oq.addEventListener('input', function () { document.getElementById('op-list').innerHTML = opCards(t, oq.value); var ep2 = document.getElementById('eq-part'); if (ep2) ep2.style.display = oq.value.trim() ? 'none' : ''; });
    var ofl = document.getElementById('op-fl'); if (ofl) ofl.addEventListener('click', function (e) { var b = e.target.closest('[data-of]'); if (!b) return; opF = b.dataset.of; Array.prototype.forEach.call(ofl.querySelectorAll('button'), function (x) { var on = x === b; x.className = on ? 'on' : ''; x.setAttribute('aria-pressed', on); }); document.getElementById('op-list').innerHTML = opCards(t, oq ? oq.value : ''); });
    var fl = document.getElementById('ro-fl'); if (fl) fl.addEventListener('click', function (e) { var b = e.target.closest('[data-rf]'); if (!b) return; roF = b.dataset.rf; Array.prototype.forEach.call(fl.querySelectorAll('button'), function (x) { var on = x === b; x.className = on ? 'on' : ''; x.setAttribute('aria-pressed', on); }); document.getElementById('ro-list').innerHTML = roCards(t, rz ? rz.value : ''); });
    preApply();
    var zoomList = Array.prototype.slice.call(app.querySelectorAll('img[data-zoom]'));
    (function () { var st = document.querySelector('.stick'); if (st) document.documentElement.style.setProperty('--stk', Math.round(st.getBoundingClientRect().height) + 'px'); })();
    app.querySelectorAll('[data-mapall]').forEach(function (b) { b.addEventListener('click', function () { MAPZ = ''; render(); window.scrollTo(0, 0); }); });
    app.querySelectorAll('[data-mapgo]').forEach(function (b) { b.addEventListener('click', function () { var e = document.getElementById('map-a' + b.dataset.mapgo); if (e) e.scrollIntoView({ behavior: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }); });
    zoomList.forEach(function (im, i) { im.addEventListener('click', function () { openViewer(t, zoomList, i); }); });
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { lang = b.dataset.lang; localStorage.setItem('hse-lang', lang); render(); }); });
  document.getElementById('burger').addEventListener('click', function () { srchClose(); var o = menu.classList.toggle('open'); this.setAttribute('aria-expanded', o); });
  function closeMenu() { menu.classList.remove('open'); document.getElementById('burger').setAttribute('aria-expanded', 'false'); }
  document.addEventListener('click', function (e) { if (menu.classList.contains('open') && !e.target.closest('#menu, #burger')) closeMenu(); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.getElementById('home-btn').addEventListener('click', function () { closeMenu(); srchClose(); window.scrollTo(0, 0); });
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
  window.addEventListener('pageshow', function (e) { if (e.persisted) { srchReset(); render(); window.scrollTo(0, 0); } });
  render();
})();

/* Intro videos: assets/video-en.mp4 (EN, and HI until a Hindi cut exists), assets/video-ar.mp4 (AR) */
(function () {
  var VT = {
    en: ['HSE introduction video', 'Close', ''], ar: ['\u0634\u0627\u0647\u062f: \u0627\u0644\u062a\u0639\u0631\u064a\u0641 \u0628\u0642\u0633\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u0629', '\u0625\u063a\u0644\u0627\u0642', '']
  };
  function L() { return VT[document.documentElement.lang] || VT.en; }
  function src() { var ar = document.documentElement.lang === 'ar'; return { v: 'assets/video-' + (ar ? 'ar' : 'en') + '.mp4?v=256', p: 'assets/video-' + (ar ? 'ar' : 'en') + '-poster.jpg?v=256' }; }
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
  var L = { en: ['Dark mode', 'Light mode'], ar: ['\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064a\u0644\u064a', '\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0646\u0647\u0627\u0631\u064a'] };
  var root = document.documentElement;
  function lab() { var l = L[root.getAttribute('lang')] || L.en, t = l[root.classList.contains('dark') ? 1 : 0]; b.setAttribute('aria-label', t); b.title = t; b.setAttribute('aria-pressed', root.classList.contains('dark') ? 'true' : 'false'); }
  b.addEventListener('click', function () { var d = root.classList.toggle('dark'); try { localStorage.setItem('hse-theme', d ? 'dark' : 'light'); } catch (e) {} lab(); });
  new MutationObserver(lab).observe(root, { attributes: true, attributeFilter: ['lang'] }); lab();
})();
/* v82 PWA: register the light shell cache (no notifications, no background work) */
if ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js?v=308').catch(function () {}); }); }
/* v83 install the app: native prompt on Android, steps popup on iPhone, hidden when already installed */
(function () {
  var IT = {en: ['Install the app','Install on iPhone','Tap the Share button','then choose "Add to Home Screen"','then tap "Add"','Close'], ar: ['\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642','\u0627\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0627\u0644\u0622\u064a\u0641\u0648\u0646','\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629','\u062b\u0645 \u0627\u062e\u062a\u0631 "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"','\u062b\u0645 \u0627\u0636\u063a\u0637 "\u0625\u0636\u0627\u0641\u0629"','\u0625\u063a\u0644\u0627\u0642']};
  var AT = {en: ['Install on Android','Tap the menu button in Chrome','then choose "Install app" or "Add to Home screen"','then tap "Install"'], ar: ['\u0627\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0623\u0646\u062f\u0631\u0648\u064a\u062f','\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0632\u0631 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0641\u064a \u0643\u0631\u0648\u0645','\u062b\u0645 \u0627\u062e\u062a\u0631 "\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642" \u0623\u0648 "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"','\u062b\u0645 \u0627\u0636\u063a\u0637 "\u062a\u062b\u0628\u064a\u062a"']};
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
  var ST = {en: {tile:'Share',h1:'What do you want to share?',app:'The app',web:'The website',h2:'Which phone?',and_:'Android',ios:'iPhone',back:'Back',close:'Close',copied:'Link copied',title:'HSE RF002',tweb:'HSE Department website - MRTC AKTOR JV, Project RF002',tand:'HSE RF002 app (MRTC AKTOR JV). To install on Android: open the link in Chrome, tap the menu, then tap "Install the app".',tios:'HSE RF002 app (MRTC AKTOR JV). To install on iPhone: open the link in Safari, tap Share, then "Add to Home Screen".'}, ar: {tile:'\u0645\u0634\u0627\u0631\u0643\u0629',h1:'\u0645\u0627\u0630\u0627 \u062a\u0631\u064a\u062f \u0623\u0646 \u062a\u0634\u0627\u0631\u0643\u061f',app:'\u0627\u0644\u062a\u0637\u0628\u064a\u0642',web:'\u0627\u0644\u0645\u0648\u0642\u0639',h2:'\u0623\u064a \u0647\u0627\u062a\u0641\u061f',and_:'\u0623\u0646\u062f\u0631\u0648\u064a\u062f',ios:'\u0622\u064a\u0641\u0648\u0646',back:'\u0631\u062c\u0648\u0639',close:'\u0625\u063a\u0644\u0627\u0642',copied:'\u062a\u0645 \u0646\u0633\u062e \u0627\u0644\u0631\u0627\u0628\u0637',title:'HSE RF002',tweb:'\u0645\u0648\u0642\u0639 \u0642\u0633\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0648\u0627\u0644\u0635\u062d\u0629 \u0648\u0627\u0644\u0628\u064a\u0626\u0629 - MRTC AKTOR JV\u060c \u0645\u0634\u0631\u0648\u0639 RF002',tand:'\u062a\u0637\u0628\u064a\u0642 HSE RF002 (MRTC AKTOR JV). \u0644\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0623\u0646\u062f\u0631\u0648\u064a\u062f: \u0627\u0641\u062a\u062d \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064a \u0643\u0631\u0648\u0645\u060c \u0627\u0636\u063a\u0637 \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u060c \u062b\u0645 \u0627\u0636\u063a\u0637 "\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642".',tios:'\u062a\u0637\u0628\u064a\u0642 HSE RF002 (MRTC AKTOR JV). \u0644\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0622\u064a\u0641\u0648\u0646: \u0627\u0641\u062a\u062d \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064a \u0633\u0641\u0627\u0631\u064a\u060c \u0627\u0636\u063a\u0637 \u0645\u0634\u0627\u0631\u0643\u0629\u060c \u062b\u0645 "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629".'}};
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
