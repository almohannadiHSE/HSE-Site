/* Demo access gate - demo copy only (Ali, 1 Dec 2026). Client-side gate so the external
   reviewer can sign in; the main site stays open without any login. Hash check only. */
(function () {
  var H = '4b37fbff805092ab62d2e2fd8fd2f902cc6d8847c41f29d9c9201d734c4539c4';
  function authed() { try { return localStorage.getItem('hse-demo-auth') === '1'; } catch (e) { return false; } }
  function badge() {
    if (document.getElementById('demo-badge')) return;
    var b = document.createElement('div');
    b.id = 'demo-badge'; b.textContent = 'DEMO COPY';
    b.style.cssText = 'position:fixed;bottom:8px;left:8px;z-index:40;background:#8a6d00;color:#fff;font:600 11px/1 system-ui,sans-serif;padding:4px 8px;border-radius:6px;opacity:.85;pointer-events:none';
    (document.body || document.documentElement).appendChild(b);
    try { if (document.title.indexOf('DEMO') !== 0) document.title = 'DEMO - ' + document.title; } catch (e) {}
  }
  if (authed()) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge); else badge(); return; }
  var st = document.createElement('style');
  st.textContent = 'body>:not(#demo-gate){display:none!important}';
  document.head.appendChild(st);
  function sha(s) {
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (d) { return Array.prototype.map.call(new Uint8Array(d), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); });
    }
    return Promise.reject(new Error('no crypto'));
  }
  function show() {
    var o = document.createElement('div');
    o.id = 'demo-gate';
    o.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#101c2c;padding:16px';
    o.innerHTML = '<form id="demo-gate-f" style="background:#fff;border-radius:12px;padding:24px;max-width:340px;width:100%;font-family:system-ui,sans-serif;color:#16233a;box-shadow:0 8px 30px rgba(0,0,0,.35)">' +
      '<div style="font-weight:700;font-size:18px;margin-bottom:4px">HSE Department - Demo</div>' +
      '<div style="font-size:12px;color:#5a6b82;margin-bottom:14px">Project RF-002 - Al Mohannadi for Roads, Trading &amp; Contracting (MRTC AKTOR JV). Demo copy for review.</div>' +
      '<label style="display:block;font-size:13px;margin-bottom:10px">Username<input id="demo-u" autocomplete="username" style="display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #b9c4d4;border-radius:8px;font-size:15px"></label>' +
      '<label style="display:block;font-size:13px;margin-bottom:14px">Password<input id="demo-p" type="password" autocomplete="current-password" style="display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #b9c4d4;border-radius:8px;font-size:15px"></label>' +
      '<button type="submit" style="width:100%;padding:10px;border:0;border-radius:8px;background:#1b3f6e;color:#fff;font-size:15px;font-weight:600;cursor:pointer">Enter demo</button>' +
      '<div id="demo-err" role="alert" style="display:none;color:#b3261e;font-size:13px;margin-top:10px">Wrong username or password.</div></form>';
    (document.body || document.documentElement).appendChild(o);
    var u = o.querySelector('#demo-u'); if (u) u.focus();
    o.querySelector('#demo-gate-f').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = o.querySelector('#demo-err'); err.style.display = 'none';
      sha(u.value.trim() + ':' + o.querySelector('#demo-p').value).then(function (h) {
        if (h === H) { try { localStorage.setItem('hse-demo-auth', '1'); } catch (e) {} st.remove(); o.remove(); badge(); }
        else { err.style.display = 'block'; }
      }).catch(function () { err.textContent = 'Your browser cannot run this check. Please use a newer browser.'; err.style.display = 'block'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
