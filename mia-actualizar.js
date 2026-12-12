/* Aviso de actualización de MIA.
   Compara la versión de esta página (meta "mia-version") con version.json del servidor.
   Si son distintas, muestra un mensaje con el botón Aceptar para cargar la nueva versión. */
(function () {
  'use strict';
  var meta = document.querySelector('meta[name="mia-version"]');
  var actual = meta ? meta.getAttribute('content') : '';
  if (!actual) return;
  var SNOOZE_KEY = 'mia_actualizar_despues';
  var mostrando = false;

  function pospuesto(v) {
    try {
      var d = JSON.parse(sessionStorage.getItem(SNOOZE_KEY) || 'null');
      return !!(d && d.v === v && Date.now() - d.t < 30 * 60 * 1000);
    } catch (e) { return false; }
  }

  function mostrar(info, yaActualizada) {
    if (mostrando) return;
    mostrando = true;
    var fondo = document.createElement('div');
    fondo.id = 'mia-actualizar';
    fondo.setAttribute('role', 'dialog');
    fondo.setAttribute('aria-modal', 'true');
    fondo.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
    var caja = document.createElement('div');
    caja.style.cssText = 'background:#16382D;color:#e8f5ef;border:1px solid rgba(212,175,55,.5);border-radius:22px;padding:22px;max-width:340px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,.5)';
    var h = document.createElement('div');
    h.textContent = '✨ ' + (info.titulo || 'MIA se actualizó para mejorar');
    h.style.cssText = 'color:#D4AF37;font-weight:700;font-size:17px;margin-bottom:8px';
    var p = document.createElement('div');
    p.textContent = yaActualizada ? 'Ya estás usando la versión nueva. Esto es lo que cambió:' : 'Hay una versión nueva. Pulsa Aceptar para cargarla.';
    p.style.cssText = 'font-size:13px;color:#bfe3d3;margin-bottom:10px';
    caja.appendChild(h); caja.appendChild(p);
    var notas = Array.isArray(info.notas) ? info.notas.slice(0, 5) : [];
    if (notas.length) {
      var ul = document.createElement('ul');
      ul.style.cssText = 'margin:0 0 14px;padding-left:18px;font-size:13px;line-height:1.5';
      notas.forEach(function (n) { var li = document.createElement('li'); li.textContent = String(n); ul.appendChild(li); });
      caja.appendChild(ul);
    }
    var ok = document.createElement('button');
    ok.type = 'button'; ok.textContent = yaActualizada ? 'Entendido' : 'Aceptar';
    ok.style.cssText = 'width:100%;background:#10B981;color:#0D211A;font-weight:800;border:0;border-radius:14px;padding:12px;font-size:15px;cursor:pointer';
    ok.onclick = function () {
      if (yaActualizada) { fondo.remove(); mostrando = false; return; }
      ok.disabled = true; ok.textContent = 'Actualizando…';
      var ir = function () { location.replace(location.pathname + '?v=' + encodeURIComponent(info.version) + location.hash); };
      try {
        if (window.caches && caches.keys) caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }).then(ir, ir);
        else ir();
      } catch (e) { ir(); }
    };
    var luego = document.createElement('button');
    luego.type = 'button'; luego.textContent = 'Más tarde';
    luego.style.cssText = 'width:100%;background:transparent;color:#7fb8a0;border:0;padding:10px 0 0;font-size:12px;cursor:pointer';
    luego.onclick = function () {
      try { sessionStorage.setItem(SNOOZE_KEY, JSON.stringify({ v: info.version, t: Date.now() })); } catch (e) {}
      fondo.remove(); mostrando = false;
    };
    caja.appendChild(ok); if (!yaActualizada) caja.appendChild(luego);
    fondo.appendChild(caja);
    document.body.appendChild(fondo);
  }

  // La app se carga ya actualizada desde el servidor; aquí se avisa una vez de las novedades de la versión que se está usando.
  function novedades(info) {
    var K = 'mia_version_vista', ultima = null;
    try { ultima = localStorage.getItem(K); } catch (e) { return; }
    if (ultima === actual) return;
    try { localStorage.setItem(K, actual); } catch (e) { return; }
    var existente = false;
    try { existente = !!localStorage.getItem('mia_sesion'); } catch (e) {}
    if (!ultima && !existente) return; // usuario nuevo: no hay "novedades" que contar
    mostrar(info, true);
  }

  function revisar() {
    if (mostrando || !navigator.onLine) return;
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (info) {
        if (!info || !info.version) return;
        if (info.version === actual) { novedades(info); return; }
        if (pospuesto(info.version)) return;
        mostrar(info);
      })
      .catch(function () {});
  }

  setTimeout(revisar, 3000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') revisar(); });
  setInterval(revisar, 10 * 60 * 1000);
})();
