/* Main RF002 site: password-only browser gate. This deters casual browsing; it does not protect direct file requests. The demo gate is separate. */
(function () {
  var H = '06d6ed6e6f41af9982fbf6a5b12768f06ce7eda8f2dd3038dd40df5085500382', SALT = [211, 109, 44, 187, 105, 248, 168, 208, 244, 101, 85, 11, 179, 7, 165, 129], ITERATIONS = 600000;
  function authed() { try { return localStorage.getItem('hse-auth') === '1'; } catch (e) { return false; } }
  if (authed()) return;
  var st = document.createElement('style');
  st.textContent = 'body>:not(#site-gate){display:none!important}';
  document.head.appendChild(st);
  function verifyPassword(value) {
    if (!window.crypto || !crypto.subtle || !crypto.subtle.importKey || !crypto.subtle.deriveBits) {
      return Promise.reject(new Error('Secure browser cryptography is unavailable'));
    }
    return crypto.subtle.importKey('raw', new TextEncoder().encode(value), 'PBKDF2', false, ['deriveBits']).then(function (key) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new Uint8Array(SALT), iterations: ITERATIONS, hash: 'SHA-256' }, key, 256);
    }).then(function (bits) {
      var h = Array.prototype.map.call(new Uint8Array(bits), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      return h === H;
    });
  }
  function show() {
    var o = document.createElement('div');
    o.id = 'site-gate';
    o.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#101c2c;padding:16px';
    o.innerHTML = '<form id="site-gate-f" style="background:#fff;border-radius:12px;padding:24px;max-width:340px;width:100%;font-family:system-ui,sans-serif;color:#16233a">' +
      '<div style="font-weight:700;font-size:18px;margin-bottom:4px">HSE Department - RF002</div>' +
      '<div style="font-size:12px;color:#5a6b82;margin-bottom:14px">Al Mohannadi for Roads, Trading &amp; Contracting (MRTC AKTOR JV).<br><span dir="rtl" lang="ar">&#1605;&#1608;&#1602;&#1593; &#1602;&#1587;&#1605; &#1575;&#1604;&#1587;&#1604;&#1575;&#1605;&#1577; &#1608;&#1575;&#1604;&#1589;&#1581;&#1577; &#1608;&#1575;&#1604;&#1576;&#1610;&#1574;&#1577;</span></div>' +
      '<label style="display:block;font-size:13px;margin-bottom:14px">Password / &#1603;&#1604;&#1605;&#1577; &#1575;&#1604;&#1605;&#1585;&#1608;&#1585;<input id="gate-p" type="password" autocomplete="current-password" required style="display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #b9c4d4;border-radius:8px;font-size:15px"></label>' +
      '<button type="submit" style="width:100%;padding:10px;border:0;border-radius:8px;background:#1b3f6e;color:#fff;font-size:15px;font-weight:600;cursor:pointer">Enter / &#1583;&#1582;&#1608;&#1604;</button>' +
      '<div id="gate-err" role="alert" style="display:none;color:#b3261e;font-size:13px;margin-top:10px">Wrong password. / &#1576;&#1610;&#1575;&#1606;&#1575;&#1578; &#1594;&#1610;&#1585; &#1589;&#1581;&#1610;&#1581;&#1577;</div></form>';
    (document.body || document.documentElement).appendChild(o);
    var password = o.querySelector('#gate-p'); password.focus();
    o.querySelector('#site-gate-f').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = o.querySelector('#gate-err'); err.style.display = 'none';
      if (!password.value) return;
      verifyPassword(password.value).then(function (ok) {
        if (ok) { try { localStorage.setItem('hse-auth', '1'); } catch (e) {} st.remove(); o.remove(); }
        else { err.style.display = 'block'; }
      }).catch(function () { err.textContent = 'Your browser cannot run this check. Please use a newer browser.'; err.style.display = 'block'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
