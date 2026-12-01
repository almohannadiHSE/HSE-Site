/* Site access gate (Ali, 2 Dec 2026): whole site behind one username + password he chose.
   Client-side light barrier on free hosting - hash check only, keeps casual visitors out.
   Demo copy keeps its own separate gate (demo/gate.js). */
(function () {
  var H = '2fb983bac8724a1701b7931e044f1a013bc813f4113948aa8d4626206c4bbb29';
  function authed() { try { return localStorage.getItem('hse-auth') === '1'; } catch (e) { return false; } }
  if (authed()) return;
  var st = document.createElement('style');
  st.textContent = 'body>:not(#site-gate){display:none!important}';
  document.head.appendChild(st);
  function sha(s) {
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (d) { return Array.prototype.map.call(new Uint8Array(d), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); });
    }
    return Promise.reject(new Error('no crypto'));
  }
  function show() {
    var o = document.createElement('div');
    o.id = 'site-gate';
    o.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#101c2c;padding:16px';
    o.innerHTML = '<form id="site-gate-f" style="background:#fff;border-radius:12px;padding:24px;max-width:340px;width:100%;font-family:system-ui,sans-serif;color:#16233a">' +
      '<div style="font-weight:700;font-size:18px;margin-bottom:4px">HSE Department - RF002</div>' +
      '<div style="font-size:12px;color:#5a6b82;margin-bottom:14px">Al Mohannadi for Roads, Trading &amp; Contracting (MRTC AKTOR JV).<br><span dir="rtl" lang="ar">&#1605;&#1608;&#1602;&#1593; &#1602;&#1587;&#1605; &#1575;&#1604;&#1587;&#1604;&#1575;&#1605;&#1577; &#1608;&#1575;&#1604;&#1589;&#1581;&#1577; &#1608;&#1575;&#1604;&#1576;&#1610;&#1574;&#1577;</span></div>' +
      '<label style="display:block;font-size:13px;margin-bottom:10px">Username / &#1575;&#1587;&#1605; &#1575;&#1604;&#1605;&#1587;&#1578;&#1582;&#1583;&#1605;<input id="gate-u" autocomplete="username" style="display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #b9c4d4;border-radius:8px;font-size:15px"></label>' +
      '<label style="display:block;font-size:13px;margin-bottom:14px">Password / &#1603;&#1604;&#1605;&#1577; &#1575;&#1604;&#1605;&#1585;&#1608;&#1585;<input id="gate-p" type="password" autocomplete="current-password" style="display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #b9c4d4;border-radius:8px;font-size:15px"></label>' +
      '<button type="submit" style="width:100%;padding:10px;border:0;border-radius:8px;background:#1b3f6e;color:#fff;font-size:15px;font-weight:600;cursor:pointer">Enter / &#1583;&#1582;&#1608;&#1604;</button>' +
      '<div id="gate-err" role="alert" style="display:none;color:#b3261e;font-size:13px;margin-top:10px">Wrong username or password. / &#1576;&#1610;&#1575;&#1606;&#1575;&#1578; &#1594;&#1610;&#1585; &#1589;&#1581;&#1610;&#1581;&#1577;</div></form>';
    (document.body || document.documentElement).appendChild(o);
    var u = o.querySelector('#gate-u'); if (u) u.focus();
    o.querySelector('#site-gate-f').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = o.querySelector('#gate-err'); err.style.display = 'none';
      sha(u.value.trim() + ':' + o.querySelector('#gate-p').value).then(function (h) {
        if (h === H) { try { localStorage.setItem('hse-auth', '1'); } catch (e) {} st.remove(); o.remove(); }
        else { err.style.display = 'block'; }
      }).catch(function () { err.textContent = 'Your browser cannot run this check. Please use a newer browser.'; err.style.display = 'block'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
