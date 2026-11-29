/* MIA Juegos: juegos pequeños para el módulo Multimedia. Autocontenido, sin dependencias.
   Uso: MIA_JUEGOS.montar(elemento, 'trivia' | 'memoria' | 'gastoingreso', alSalir) -> devuelve una función para desmontar.
   Los récords se guardan en localStorage (si el navegador lo permite). */
(function () {
  'use strict';

  var LISTA = [
    { id: 'trivia', icono: '🧠', titulo: 'Trivia del Ahorro', desc: '10 preguntas para saber más de tu plata' },
    { id: 'memoria', icono: '🃏', titulo: 'Memoria de Monedas', desc: 'Encuentra las parejas con el menor número de intentos' },
    { id: 'gastoingreso', icono: '⚡', titulo: 'Gasto o Ingreso', desc: 'Clasifica rápido cada movimiento' },
    { id: 'sopa', icono: '🔎', titulo: 'Sopa de Letras', desc: 'Encuentra las palabras del mundo del dinero' },
    { id: 'serpiente', icono: '🐍', titulo: 'Serpiente Dorada', desc: 'Recoge monedas sin chocar' },
    { id: 'ahorcado', icono: '🔤', titulo: 'Ahorcado Financiero', desc: 'Adivina la palabra antes de que se acaben los intentos' }
  ];

  /* ===== utilidades ===== */
  function mezclar(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function leerRecord(k) { try { var v = localStorage.getItem('mia_juego_' + k); return v === null ? null : Number(v); } catch (e) { return null; } }
  function guardarRecord(k, v) { try { localStorage.setItem('mia_juego_' + k, String(v)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ===== estilos (solo una vez) ===== */
  function estilos() {
    if (document.getElementById('mia-juegos-css')) return;
    var st = document.createElement('style');
    st.id = 'mia-juegos-css';
    st.textContent = [
      '.mj{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e2f3ea}',
      '.mj *{box-sizing:border-box}',
      '.mj .top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}',
      '.mj h3{margin:0;font-size:16px;font-weight:800;color:#D4AF37}',
      '.mj .mini{background:#112A20;color:#6ee7b7;border:1px solid rgba(110,231,183,.3);border-radius:12px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer}',
      '.mj .info{display:flex;justify-content:space-between;font-size:12px;color:#a7d7c0;margin-bottom:10px}',
      '.mj .tarjeta{background:#16382D;border:1px solid rgba(16,185,129,.2);border-radius:20px;padding:14px;margin-bottom:10px}',
      '.mj .preg{font-size:15px;font-weight:700;line-height:1.35;margin:0 0 12px}',
      '.mj .op{display:block;width:100%;text-align:left;background:#0D211A;color:#e2f3ea;border:1px solid rgba(16,185,129,.25);border-radius:14px;padding:11px 12px;margin-bottom:8px;font-size:14px;cursor:pointer}',
      '.mj .op.bien{background:#065f46;border-color:#10B981}',
      '.mj .op.mal{background:#7f1d1d;border-color:#f87171}',
      '.mj .op:disabled{cursor:default}',
      '.mj .expl{font-size:12.5px;color:#cfe9dc;background:#0D211A;border-radius:12px;padding:10px;margin:4px 0 10px}',
      '.mj .gran{width:100%;background:#10B981;color:#0D211A;border:0;border-radius:16px;padding:12px;font-size:14px;font-weight:800;cursor:pointer}',
      '.mj .centro{text-align:center}',
      '.mj .puntaje{font-size:40px;font-weight:900;color:#F0D98A;margin:6px 0}',
      '.mj .barra{height:6px;background:#0D211A;border-radius:6px;overflow:hidden;margin-bottom:12px}',
      '.mj .barra i{display:block;height:100%;background:#10B981;transition:width .3s}',
      '.mj .rejilla{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}',
      '.mj .carta{aspect-ratio:1;border:0;border-radius:14px;background:#0F3B28;border:1px solid rgba(212,175,55,.45);font-size:30px;cursor:pointer;color:#D4AF37;display:flex;align-items:center;justify-content:center;padding:0}',
      '.mj .carta.vista{background:#16382D}',
      '.mj .carta.par{background:#065f46;border-color:#10B981;cursor:default}',
      '.mj .item{font-size:24px;font-weight:900;text-align:center;color:#F0D98A;padding:26px 8px}',
      '.mj .dos{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '.mj .bi{border:0;border-radius:16px;padding:16px;font-size:15px;font-weight:900;cursor:pointer}',
      '.mj .bi.i{background:#10B981;color:#0D211A}',
      '.mj .bi.g{background:#ef4444;color:#fff}',
      '.mj .res{text-align:center;font-weight:800;font-size:14px;min-height:22px;margin-top:10px}',
      '.mj .sopa{display:grid;gap:3px;touch-action:manipulation;user-select:none;-webkit-user-select:none}',
      '.mj .let{aspect-ratio:1;border:0;border-radius:8px;background:#0D211A;color:#e2f3ea;font-size:15px;font-weight:800;padding:0;cursor:pointer}',
      '.mj .let.ini{background:#b45309;color:#fff}',
      '.mj .let.ok{background:#065f46;color:#F0D98A}',
      '.mj .pal{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}',
      '.mj .pal span{background:#0D211A;border:1px solid rgba(16,185,129,.25);border-radius:10px;padding:4px 9px;font-size:12px;font-weight:700}',
      '.mj .pal span.hecha{text-decoration:line-through;opacity:.5;color:#6ee7b7}',
      '.mj canvas{display:block;width:100%;border-radius:16px;background:#0D211A;border:1px solid rgba(212,175,55,.4);touch-action:none}',
      '.mj .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:210px;margin:10px auto 0}',
      '.mj .pad button{background:#16382D;color:#D4AF37;border:1px solid rgba(212,175,55,.4);border-radius:14px;padding:12px 0;font-size:18px;font-weight:900;cursor:pointer}',
      '.mj .teclado{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-top:10px}',
      '.mj .tecla{width:34px;height:38px;border:0;border-radius:9px;background:#0D211A;color:#e2f3ea;font-size:15px;font-weight:800;cursor:pointer;padding:0}',
      '.mj .tecla.bien{background:#065f46;color:#F0D98A}',
      '.mj .tecla.mal{background:#7f1d1d;color:#fecaca}',
      '.mj .tecla:disabled{cursor:default}',
      '.mj .palabra{font-size:26px;font-weight:900;letter-spacing:6px;text-align:center;color:#F0D98A;margin:6px 0;word-break:break-all}'
    ].join('');
    document.head.appendChild(st);
  }

  /* ===== 1. TRIVIA DEL AHORRO ===== */
  var PREGUNTAS = [
    { q: '¿Qué es un "gasto hormiga"?', o: ['Un gasto pequeño y frecuente que casi no se nota, pero suma mucho', 'Un gasto muy grande que se hace una sola vez', 'Una deuda con el banco'], c: 0, e: 'El tinto, el dulce o el domicilio de todos los días parecen poco, pero al mes suman bastante.' },
    { q: 'En la regla 50/30/20, ¿cuánto se destina a ahorro y pago de deudas?', o: ['50%', '30%', '20%'], c: 2, e: '50% necesidades, 30% gustos y 20% ahorro o deudas.' },
    { q: '¿Cuánto debería cubrir un fondo de emergencia?', o: ['Entre 3 y 6 meses de gastos básicos', 'Un solo día de gastos', 'Un año de lujos'], c: 0, e: 'Te protege si pierdes ingresos o tienes un imprevisto, sin endeudarte.' },
    { q: 'Una cuenta por cobrar (CxC) es dinero que…', o: ['Tú le debes a otros', 'Otros te deben a ti', 'Tienes guardado en el banco'], c: 1, e: 'CxC es lo que te deben. Lo que tú debes es una cuenta por pagar (CxP).' },
    { q: 'Una cuenta por pagar (CxP) es dinero que…', o: ['Tú le debes a otros', 'Otros te deben a ti', 'Ganaste de intereses'], c: 0, e: 'CxP es lo que tú debes pagar a otras personas o empresas.' },
    { q: '¿Cómo se calcula el patrimonio?', o: ['Solo lo que tienes en efectivo', 'Lo que tienes menos lo que debes', 'Tus ingresos de un mes'], c: 1, e: 'Patrimonio = lo que tienes (activos) − lo que debes (deudas).' },
    { q: '¿Qué es el interés compuesto?', o: ['Intereses que se calculan solo sobre el dinero inicial', 'Intereses que también generan nuevos intereses', 'Un impuesto del banco'], c: 1, e: 'Con el tiempo tu dinero crece más rápido porque los intereses ganan intereses.' },
    { q: 'Si tienes varias deudas, ¿cuál conviene pagar primero?', o: ['La que tenga la tasa de interés más alta', 'La más pequeña, siempre', 'Ninguna, hasta tener más plata'], c: 0, e: 'La deuda con más interés es la que más te cuesta. Pagarla primero ahorra dinero.' },
    { q: '¿Para qué sirve un presupuesto?', o: ['Para gastar más sin darte cuenta', 'Para planear en qué usarás tu dinero antes de gastarlo', 'Para pedir préstamos'], c: 1, e: 'Un presupuesto te da control: sabes cuánto entra, cuánto sale y cuánto puedes ahorrar.' },
    { q: 'El salario que recibes cada mes es un…', o: ['Gasto', 'Ingreso', 'Préstamo'], c: 1, e: 'Todo dinero que entra a tu bolsillo es un ingreso.' },
    { q: 'Pagar solo el pago mínimo de la tarjeta de crédito…', o: ['Te ahorra intereses', 'Genera más intereses y alarga la deuda', 'Cancela la deuda más rápido'], c: 1, e: 'El mínimo casi solo cubre intereses: la deuda dura mucho más y cuesta mucho más.' },
    { q: '¿Cuándo es mejor ahorrar?', o: ['Con lo que sobre a fin de mes', 'Apenas recibes tu ingreso ("págate primero")', 'Solo cuando ganes más'], c: 1, e: 'Si separas el ahorro primero, no depende de que sobre algo.' },
    { q: '¿Qué es la inflación?', o: ['El aumento general de los precios', 'La baja de los precios', 'Un tipo de ahorro'], c: 0, e: 'Con inflación, el mismo dinero compra menos cosas con el tiempo.' },
    { q: '¿Qué significa diversificar?', o: ['Poner todo el dinero en un solo lugar', 'Repartir el dinero en distintas opciones para reducir riesgos', 'Gastar en cosas diferentes cada mes'], c: 1, e: 'No poner todos los huevos en la misma canasta protege tu dinero.' },
    { q: 'Registrar tus gastos te ayuda a…', o: ['Saber a dónde se va tu dinero', 'Pagar más impuestos', 'Que te suban el sueldo'], c: 0, e: 'Lo que no se mide, no se controla. Registrar es el primer paso.' },
    { q: 'El arriendo de la casa es un gasto…', o: ['Fijo', 'Variable', 'Hormiga'], c: 0, e: 'Los gastos fijos son los que pagas cada mes por un valor parecido.' },
    { q: '¿Qué mejora tu historial crediticio?', o: ['Pagar tus deudas a tiempo', 'Pagar siempre tarde', 'No tener ninguna cuenta'], c: 0, e: 'Pagar a tiempo demuestra que eres buen pagador y te abre mejores créditos.' },
    { q: 'Para evitar una compra por impulso, lo mejor es…', o: ['Comprar rápido antes de arrepentirte', 'Esperar 24 horas antes de decidir', 'Pagar con tarjeta'], c: 1, e: 'Si pasado un día todavía lo quieres y lo necesitas, entonces sí compra.' },
    { q: 'Una buena meta de ahorro es…', o: ['Ahorrar algo algún día', 'Concreta, con monto y fecha', 'Ahorrar todo lo que gano'], c: 1, e: 'Por ejemplo: "Ahorrar $600.000 en 6 meses para mi viaje".' },
    { q: '¿Qué es un ingreso pasivo?', o: ['Dinero que recibes sin trabajar cada hora, como intereses o arriendos', 'El sueldo del trabajo', 'Una deuda que se paga sola'], c: 0, e: 'Es dinero que sigue entrando aunque no estés trabajando en ese momento.' }
  ];

  function trivia(el, salir) {
    var preguntas = mezclar(PREGUNTAS).slice(0, 10), i = 0, puntos = 0, respondida = false;
    function pintar() {
      if (i >= preguntas.length) return fin();
      var p = preguntas[i];
      var orden = mezclar(p.o.map(function (t, k) { return { t: t, ok: k === p.c }; }));
      respondida = false;
      el.innerHTML = '<div class="top"><h3>🧠 Trivia del Ahorro</h3><button class="mini" data-x="salir">‹ Volver</button></div>'
        + '<div class="info"><span>Pregunta ' + (i + 1) + ' de ' + preguntas.length + '</span><span>Aciertos: <b id="mj-ac">' + puntos + '</b></span></div>'
        + '<div class="barra"><i style="width:' + (i / preguntas.length * 100) + '%"></i></div>'
        + '<div class="tarjeta"><p class="preg">' + esc(p.q) + '</p><div id="mj-ops"></div><div id="mj-sig"></div></div>';
      var cont = el.querySelector('#mj-ops');
      orden.forEach(function (o) {
        var b = document.createElement('button');
        b.className = 'op'; b.type = 'button'; b.textContent = o.t;
        b.addEventListener('click', function () {
          if (respondida) return; respondida = true;
          var ops = cont.querySelectorAll('.op');
          ops.forEach(function (x, k) { x.disabled = true; if (orden[k].ok) x.classList.add('bien'); });
          if (o.ok) puntos++; else b.classList.add('mal');
          el.querySelector('#mj-ac').textContent = puntos;
          var sig = el.querySelector('#mj-sig');
          sig.innerHTML = '<div class="expl">' + (o.ok ? '✅ ¡Correcto! ' : '❌ No era esa. ') + esc(p.e) + '</div><button class="gran" type="button">' + (i + 1 >= preguntas.length ? 'Ver resultado' : 'Siguiente') + '</button>';
          sig.querySelector('button').addEventListener('click', function () { i++; pintar(); });
        });
        cont.appendChild(b);
      });
    }
    function fin() {
      var rec = leerRecord('trivia');
      var nuevo = rec === null || puntos > rec;
      if (nuevo) guardarRecord('trivia', puntos);
      var msg = puntos >= 9 ? '¡Eres un crack de las finanzas! 🏆' : puntos >= 6 ? '¡Muy bien! Vas por buen camino 👏' : 'Sigue practicando, ¡tú puedes! 💪';
      el.innerHTML = '<div class="top"><h3>🧠 Trivia del Ahorro</h3><button class="mini" data-x="salir">‹ Volver</button></div>'
        + '<div class="tarjeta centro"><p class="preg">Resultado</p><div class="puntaje">' + puntos + ' / ' + preguntas.length + '</div><p>' + msg + '</p>'
        + '<p class="info" style="justify-content:center">' + (nuevo ? '🎉 ¡Nuevo récord!' : 'Tu récord: ' + rec + ' / 10') + '</p>'
        + '<button class="gran" type="button" id="mj-otra">Jugar otra vez</button></div>';
      el.querySelector('#mj-otra').addEventListener('click', function () { preguntas = mezclar(PREGUNTAS).slice(0, 10); i = 0; puntos = 0; pintar(); });
    }
    pintar();
  }

  /* ===== 2. MEMORIA DE MONEDAS ===== */
  function memoria(el, salir) {
    var ICONOS = ['💰', '🏦', '💳', '📈', '🪙', '🐷'];
    var cartas, abiertas, pares, intentos, bloqueo, timer = null;
    function nuevo() {
      cartas = mezclar(ICONOS.concat(ICONOS)); abiertas = []; pares = 0; intentos = 0; bloqueo = false;
      pintar();
    }
    function pintar() {
      var rec = leerRecord('memoria');
      var html = '<div class="top"><h3>🃏 Memoria de Monedas</h3><button class="mini" data-x="salir">‹ Volver</button></div>'
        + '<div class="info"><span>Intentos: <b id="mj-int">' + intentos + '</b></span><span>Mejor: ' + (rec === null ? '—' : rec) + '</span></div><div class="rejilla">';
      cartas.forEach(function (c, k) { html += '<button class="carta" type="button" data-k="' + k + '" aria-label="Carta ' + (k + 1) + '">?</button>'; });
      html += '</div><div class="res" id="mj-res"></div>';
      el.innerHTML = html;
      el.querySelectorAll('.carta').forEach(function (b) { b.addEventListener('click', function () { voltear(Number(b.getAttribute('data-k')), b); }); });
    }
    function voltear(k, b) {
      if (bloqueo || b.classList.contains('vista') || b.classList.contains('par')) return;
      b.classList.add('vista'); b.textContent = cartas[k]; abiertas.push({ k: k, b: b });
      if (abiertas.length < 2) return;
      intentos++; el.querySelector('#mj-int').textContent = intentos;
      var a = abiertas[0], c = abiertas[1]; abiertas = [];
      if (cartas[a.k] === cartas[c.k]) {
        a.b.classList.remove('vista'); c.b.classList.remove('vista'); a.b.classList.add('par'); c.b.classList.add('par');
        pares++;
        if (pares === ICONOS.length) ganar();
      } else {
        bloqueo = true;
        timer = setTimeout(function () {
          [a, c].forEach(function (x) { x.b.classList.remove('vista'); x.b.textContent = '?'; });
          bloqueo = false;
        }, 750);
      }
    }
    function ganar() {
      var rec = leerRecord('memoria'), nuevoRec = rec === null || intentos < rec;
      if (nuevoRec) guardarRecord('memoria', intentos);
      var r = el.querySelector('#mj-res');
      r.innerHTML = '🎉 ¡Lo lograste en ' + intentos + ' intentos!' + (nuevoRec ? ' Nuevo récord.' : '') + '<br><br><button class="gran" type="button" id="mj-otra">Jugar otra vez</button>';
      el.querySelector('#mj-otra').addEventListener('click', nuevo);
    }
    nuevo();
    return function () { if (timer) clearTimeout(timer); };
  }

  /* ===== 3. GASTO O INGRESO ===== */
  var MOVS = [
    ['Salario del mes', 'I'], ['Mercado del supermercado', 'G'], ['Arriendo', 'G'], ['Venta de un producto', 'I'],
    ['Recibo de la luz', 'G'], ['Intereses ganados', 'I'], ['Pasaje de bus', 'G'], ['Pago de un cliente', 'I'],
    ['Suscripción de Netflix', 'G'], ['Bono de productividad', 'I'], ['Entradas al cine', 'G'], ['Comisión por ventas', 'I'],
    ['Recarga de celular', 'G'], ['Mesada recibida', 'I'], ['Cuota de la tarjeta', 'G'], ['Reembolso de un amigo', 'I'],
    ['Gasolina', 'G'], ['Honorarios por un trabajo', 'I'], ['Almuerzo en restaurante', 'G'], ['Arriendo cobrado a un inquilino', 'I']
  ];
  function gastoIngreso(el, salir) {
    var ronda, i, puntos, bloqueado, timer = null;
    function nueva() { ronda = mezclar(MOVS).slice(0, 10); i = 0; puntos = 0; pintar(); }
    function pintar() {
      if (i >= ronda.length) return fin();
      bloqueado = false;
      el.innerHTML = '<div class="top"><h3>⚡ Gasto o Ingreso</h3><button class="mini" data-x="salir">‹ Volver</button></div>'
        + '<div class="info"><span>' + (i + 1) + ' de ' + ronda.length + '</span><span>Aciertos: ' + puntos + '</span></div>'
        + '<div class="barra"><i style="width:' + (i / ronda.length * 100) + '%"></i></div>'
        + '<div class="tarjeta"><div class="item">' + esc(ronda[i][0]) + '</div><div class="dos">'
        + '<button class="bi i" type="button" data-r="I">⬆ Ingreso</button><button class="bi g" type="button" data-r="G">⬇ Gasto</button></div>'
        + '<div class="res" id="mj-res"></div></div>';
      el.querySelectorAll('.bi').forEach(function (b) {
        b.addEventListener('click', function () {
          if (bloqueado) return; bloqueado = true;
          var ok = b.getAttribute('data-r') === ronda[i][1];
          if (ok) puntos++;
          var r = el.querySelector('#mj-res');
          r.style.color = ok ? '#6ee7b7' : '#fca5a5';
          r.textContent = ok ? '✅ ¡Correcto!' : '❌ Era ' + (ronda[i][1] === 'I' ? 'un ingreso' : 'un gasto');
          timer = setTimeout(function () { i++; pintar(); }, 800);
        });
      });
    }
    function fin() {
      var rec = leerRecord('gastoingreso'), nuevoRec = rec === null || puntos > rec;
      if (nuevoRec) guardarRecord('gastoingreso', puntos);
      el.innerHTML = '<div class="top"><h3>⚡ Gasto o Ingreso</h3><button class="mini" data-x="salir">‹ Volver</button></div>'
        + '<div class="tarjeta centro"><p class="preg">Resultado</p><div class="puntaje">' + puntos + ' / ' + ronda.length + '</div>'
        + '<p class="info" style="justify-content:center">' + (nuevoRec ? '🎉 ¡Nuevo récord!' : 'Tu récord: ' + rec + ' / 10') + '</p>'
        + '<button class="gran" type="button" id="mj-otra">Jugar otra vez</button></div>';
      el.querySelector('#mj-otra').addEventListener('click', nueva);
    }
    nueva();
    return function () { if (timer) clearTimeout(timer); };
  }


  /* ===== 4. SOPA DE LETRAS ===== */
  var PALABRAS_SOPA = ['AHORRO', 'DEUDA', 'BANCO', 'GASTO', 'TARJETA', 'CREDITO', 'INGRESO', 'INTERES', 'FONDO', 'PRESTAMO', 'SALDO', 'META', 'EFECTIVO', 'MONEDA', 'CUENTA', 'SUELDO', 'COBRO', 'PLATA', 'CAJA', 'PAGO'];
  function sopa(el, salir) {
    var N = 9, grid, palabras, hechas, ini, cel, t0, timer = null, fin;
    var DIRS = [[0, 1], [1, 0], [1, 1]];
    function generar() {
      for (var intento = 0; intento < 50; intento++) {
        var lista = mezclar(PALABRAS_SOPA).slice(0, 6).sort(function (a, b) { return b.length - a.length; });
        var g = []; for (var r = 0; r < N; r++) { g.push([]); for (var c = 0; c < N; c++) g[r].push(''); }
        var ok = true;
        for (var w = 0; w < lista.length && ok; w++) {
          var pal = lista[w], puesta = false;
          for (var k = 0; k < 300 && !puesta; k++) {
            var d = DIRS[Math.floor(Math.random() * DIRS.length)];
            var r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N);
            var r1 = r0 + d[0] * (pal.length - 1), c1 = c0 + d[1] * (pal.length - 1);
            if (r1 >= N || c1 >= N) continue;
            var cabe = true;
            for (var i = 0; i < pal.length; i++) { var x = g[r0 + d[0] * i][c0 + d[1] * i]; if (x !== '' && x !== pal[i]) { cabe = false; break; } }
            if (!cabe) continue;
            for (var j = 0; j < pal.length; j++) g[r0 + d[0] * j][c0 + d[1] * j] = pal[j];
            puesta = true;
          }
          if (!puesta) ok = false;
        }
        if (ok) {
          var ABC = 'ABCDEFGHIJLMNOPRSTUV';
          for (var a = 0; a < N; a++) for (var b = 0; b < N; b++) if (g[a][b] === '') g[a][b] = ABC.charAt(Math.floor(Math.random() * ABC.length));
          return { g: g, lista: lista };
        }
      }
      return null;
    }
    function nueva() {
      var p = generar();
      grid = p.g; palabras = p.lista; hechas = {}; ini = null; fin = false; t0 = Date.now();
      pintar();
      if (timer) clearInterval(timer);
      timer = setInterval(function () { var t = el.querySelector('#mj-t'); if (t && !fin) t.textContent = Math.floor((Date.now() - t0) / 1000) + ' s'; }, 500);
    }
    function pintar() {
      var rec = leerRecord('sopa');
      var h = '<div class="top"><h3>🔎 Sopa de Letras</h3><button class="mini" data-x="salir">‹ Volver</button></div>'
        + '<div class="info"><span>Tiempo: <b id="mj-t">0 s</b></span><span>Mejor: ' + (rec === null ? '—' : rec + ' s') + '</span></div>'
        + '<div class="sopa" style="grid-template-columns:repeat(' + N + ',1fr)">';
      for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) h += '<button class="let" type="button" data-r="' + r + '" data-c="' + c + '">' + grid[r][c] + '</button>';
      h += '</div><div class="pal">';
      palabras.forEach(function (w) { h += '<span data-w="' + w + '" class="' + (hechas[w] ? 'hecha' : '') + '">' + w + '</span>'; });
      h += '</div><div class="res" id="mj-res">Toca la primera letra y luego la última de cada palabra</div>';
      el.innerHTML = h;
      cel = {};
      el.querySelectorAll('.let').forEach(function (b) {
        cel[b.getAttribute('data-r') + ',' + b.getAttribute('data-c')] = b;
        b.addEventListener('click', function () { tocar(Number(b.getAttribute('data-r')), Number(b.getAttribute('data-c'))); });
      });
      // restaurar celdas ya encontradas
      Object.keys(hechas).forEach(function (w) { hechas[w].forEach(function (k) { cel[k].classList.add('ok'); }); });
    }
    function tocar(r, c) {
      if (fin) return;
      var msg = el.querySelector('#mj-res');
      if (!ini) { ini = { r: r, c: c }; cel[r + ',' + c].classList.add('ini'); msg.textContent = 'Ahora toca la última letra'; return; }
      var r0 = ini.r, c0 = ini.c;
      cel[r0 + ',' + c0].classList.remove('ini'); ini = null;
      var dr = r - r0, dc = c - c0, largo = Math.max(Math.abs(dr), Math.abs(dc));
      var recta = (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)) && largo > 0;
      if (!recta) { msg.textContent = 'Tiene que ser en línea recta. Intenta de nuevo.'; return; }
      var sr = Math.sign(dr), sc = Math.sign(dc), txt = '', celdas = [];
      for (var i = 0; i <= largo; i++) { txt += grid[r0 + sr * i][c0 + sc * i]; celdas.push((r0 + sr * i) + ',' + (c0 + sc * i)); }
      var rev = txt.split('').reverse().join('');
      var hallada = palabras.filter(function (w) { return !hechas[w] && (w === txt || w === rev); })[0];
      if (!hallada) { msg.textContent = 'Esa no es una palabra de la lista.'; return; }
      hechas[hallada] = celdas;
      celdas.forEach(function (k) { cel[k].classList.add('ok'); });
      el.querySelector('[data-w="' + hallada + '"]').classList.add('hecha');
      msg.textContent = '✅ ¡Encontraste ' + hallada + '!';
      if (Object.keys(hechas).length === palabras.length) ganar();
    }
    function ganar() {
      fin = true;
      var seg = Math.floor((Date.now() - t0) / 1000), rec = leerRecord('sopa'), nuevoRec = rec === null || seg < rec;
      if (nuevoRec) guardarRecord('sopa', seg);
      el.querySelector('#mj-res').innerHTML = '🎉 ¡Completaste la sopa en ' + seg + ' s!' + (nuevoRec ? ' Nuevo récord.' : '') + '<br><br><button class="gran" type="button" id="mj-otra">Jugar otra vez</button>';
      el.querySelector('#mj-otra').addEventListener('click', nueva);
    }
    nueva();
    return function () { if (timer) clearInterval(timer); };
  }

  /* ===== 5. SERPIENTE DORADA ===== */
  function serpiente(el, salir) {
    var N = 15, cel = 22, cv, ctx, cuerpo, dir, sig, comida, puntos, vivo, loop = null, empezo, tecla;
    function nueva() {
      var rec = leerRecord('serpiente');
      el.innerHTML = '<div class="top"><h3>🐍 Serpiente Dorada</h3><button class="mini" data-x="salir">‹ Volver</button></div>'
        + '<div class="info"><span>Monedas: <b id="mj-p">0</b></span><span>Mejor: ' + (rec === null ? '—' : rec) + '</span></div>'
        + '<canvas id="mj-cv" width="' + (N * cel) + '" height="' + (N * cel) + '"></canvas>'
        + '<div class="pad"><span></span><button type="button" data-d="u" aria-label="Arriba">▲</button><span></span>'
        + '<button type="button" data-d="l" aria-label="Izquierda">◀</button><button type="button" data-d="d" aria-label="Abajo">▼</button><button type="button" data-d="r" aria-label="Derecha">▶</button></div>'
        + '<div class="res" id="mj-res">Desliza el dedo o usa las flechas para empezar</div>';
      cv = el.querySelector('#mj-cv'); ctx = cv.getContext('2d');
      cuerpo = [{ x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 }]; dir = { x: 1, y: 0 }; sig = dir; puntos = 0; vivo = true; empezo = false;
      poner();
      dibujar();
      el.querySelectorAll('.pad button').forEach(function (b) { b.addEventListener('click', function () { girar(b.getAttribute('data-d')); }); });
      var x0 = 0, y0 = 0;
      cv.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
      cv.addEventListener('touchend', function (e) {
        var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
        if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
        girar(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'));
      }, { passive: true });
    }
    function poner() {
      do { comida = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; }
      while (cuerpo.some(function (s) { return s.x === comida.x && s.y === comida.y; }));
    }
    function girar(d) {
      if (!vivo) return;
      var n = { u: { x: 0, y: -1 }, d: { x: 0, y: 1 }, l: { x: -1, y: 0 }, r: { x: 1, y: 0 } }[d];
      if (!n || (n.x === -dir.x && n.y === -dir.y)) return;
      sig = n;
      if (!empezo) { empezo = true; el.querySelector('#mj-res').textContent = ''; loop = setInterval(paso, 140); }
    }
    function paso() {
      dir = sig;
      var cab = { x: cuerpo[0].x + dir.x, y: cuerpo[0].y + dir.y };
      var come = cab.x === comida.x && cab.y === comida.y;
      var choca = cab.x < 0 || cab.y < 0 || cab.x >= N || cab.y >= N
        || cuerpo.slice(0, come ? cuerpo.length : cuerpo.length - 1).some(function (s) { return s.x === cab.x && s.y === cab.y; });
      if (choca) return perder();
      cuerpo.unshift(cab);
      if (come) { puntos++; el.querySelector('#mj-p').textContent = puntos; poner(); } else cuerpo.pop();
      dibujar();
    }
    function dibujar() {
      ctx.fillStyle = '#0D211A'; ctx.fillRect(0, 0, N * cel, N * cel);
      ctx.fillStyle = 'rgba(16,185,129,.06)';
      for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) if ((i + j) % 2 === 0) ctx.fillRect(i * cel, j * cel, cel, cel);
      ctx.fillStyle = '#F0D98A'; ctx.beginPath(); ctx.arc(comida.x * cel + cel / 2, comida.y * cel + cel / 2, cel * .36, 0, 6.283); ctx.fill();
      ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 2; ctx.stroke();
      cuerpo.forEach(function (s, k) {
        ctx.fillStyle = k === 0 ? '#34d399' : '#10B981';
        ctx.fillRect(s.x * cel + 1, s.y * cel + 1, cel - 2, cel - 2);
      });
      var h = cuerpo[0]; ctx.fillStyle = '#0D211A';
      ctx.fillRect(h.x * cel + 6, h.y * cel + 6, 3, 3); ctx.fillRect(h.x * cel + cel - 9, h.y * cel + 6, 3, 3);
    }
    function perder() {
      vivo = false; clearInterval(loop); loop = null;
      var rec = leerRecord('serpiente'), nuevoRec = rec === null || puntos > rec;
      if (nuevoRec && puntos > 0) guardarRecord('serpiente', puntos);
      el.querySelector('#mj-res').innerHTML = '💥 ¡Chocaste! Recogiste ' + puntos + ' monedas.' + (nuevoRec && puntos > 0 ? ' Nuevo récord.' : '') + '<br><br><button class="gran" type="button" id="mj-otra">Jugar otra vez</button>';
      el.querySelector('#mj-otra').addEventListener('click', nueva);
    }
    tecla = function (e) {
      var m = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[e.key];
      if (m) { e.preventDefault(); girar(m); }
    };
    document.addEventListener('keydown', tecla);
    nueva();
    return function () { if (loop) clearInterval(loop); document.removeEventListener('keydown', tecla); };
  }

  /* ===== 6. AHORCADO FINANCIERO ===== */
  var PALABRAS_AH = [
    ['AHORRO', 'Parte del ingreso que no se gasta'], ['PRESUPUESTO', 'Plan de cómo usarás tu dinero'], ['INTERES', 'Lo que cobra o paga un banco por el dinero'],
    ['DEUDA', 'Dinero que debes'], ['INVERSION', 'Poner dinero a trabajar para que crezca'], ['PATRIMONIO', 'Lo que tienes menos lo que debes'],
    ['INGRESO', 'Dinero que entra'], ['GASTO', 'Dinero que sale'], ['CREDITO', 'Dinero prestado que se paga con intereses'],
    ['EFECTIVO', 'Dinero en billetes y monedas'], ['TARJETA', 'Plástico para pagar sin llevar efectivo'], ['PRESTAMO', 'Dinero que te dan y debes devolver'],
    ['SALDO', 'Lo que queda en tu cuenta'], ['INFLACION', 'Aumento general de los precios'], ['DIVERSIFICAR', 'No poner todo el dinero en un solo lugar'],
    ['EMERGENCIA', 'Tipo de fondo para imprevistos'], ['TRANSFERENCIA', 'Enviar dinero de una cuenta a otra'], ['COBRAR', 'Pedir el pago de lo que te deben'],
    ['MENSUALIDAD', 'Pago que se hace cada mes'], ['FACTURA', 'Documento que dice cuánto debes pagar']
  ];
  function ahorcado(el, salir) {
    var MAX = 6, par, pal, usadas, fallos, fin, racha = 0;
    function nueva() {
      par = PALABRAS_AH[Math.floor(Math.random() * PALABRAS_AH.length)]; pal = par[0]; usadas = {}; fallos = 0; fin = false;
      pintar();
    }
    function dibujo() {
      var p = [
        '<circle cx="110" cy="48" r="14" />', '<line x1="110" y1="62" x2="110" y2="105" />', '<line x1="110" y1="72" x2="90" y2="92" />',
        '<line x1="110" y1="72" x2="130" y2="92" />', '<line x1="110" y1="105" x2="94" y2="132" />', '<line x1="110" y1="105" x2="126" y2="132" />'
      ];
      return '<svg viewBox="0 0 200 150" width="100%" style="max-height:150px"><g stroke="#D4AF37" stroke-width="4" fill="none" stroke-linecap="round">'
        + '<line x1="30" y1="142" x2="130" y2="142" /><line x1="60" y1="142" x2="60" y2="14" /><line x1="60" y1="14" x2="110" y2="14" /><line x1="110" y1="14" x2="110" y2="34" /></g>'
        + '<g stroke="#f87171" stroke-width="4" fill="none" stroke-linecap="round">' + p.slice(0, fallos).join('') + '</g></svg>';
    }
    function mostrada() { return pal.split('').map(function (l) { return usadas[l] || fin && fallos >= MAX ? l : '_'; }).join(' '); }
    function pintar() {
      var rec = leerRecord('ahorcado');
      var h = '<div class="top"><h3>🔤 Ahorcado Financiero</h3><button class="mini" data-x="salir">‹ Volver</button></div>'
        + '<div class="info"><span>Intentos: <b id="mj-f">' + (MAX - fallos) + '</b></span><span>Racha: ' + racha + ' · Mejor: ' + (rec === null ? '—' : rec) + '</span></div>'
        + '<div class="tarjeta">' + dibujo() + '<div class="palabra" id="mj-pal">' + mostrada() + '</div>'
        + '<div class="info" style="justify-content:center;margin:0">💡 Pista: ' + esc(par[1]) + '</div></div>'
        + '<div class="teclado">';
      'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('').forEach(function (l) { h += '<button class="tecla" type="button" data-l="' + l + '">' + l + '</button>'; });
      h += '</div><div class="res" id="mj-res"></div>';
      el.innerHTML = h;
      el.querySelectorAll('.tecla').forEach(function (b) { b.addEventListener('click', function () { jugar(b.getAttribute('data-l'), b); }); });
    }
    function jugar(l, b) {
      if (fin || usadas[l]) return;
      usadas[l] = true; b.disabled = true;
      if (pal.indexOf(l) >= 0) b.classList.add('bien'); else { b.classList.add('mal'); fallos++; }
      var gano = pal.split('').every(function (x) { return usadas[x]; });
      if (gano || fallos >= MAX) {
        fin = true;
        if (gano) { racha++; var rec = leerRecord('ahorcado'); if (rec === null || racha > rec) guardarRecord('ahorcado', racha); } else racha = 0;
        el.querySelectorAll('.tecla').forEach(function (k) { k.disabled = true; });
        el.querySelector('#mj-pal').textContent = pal.split('').join(' ');
        el.querySelector('#mj-f').textContent = MAX - fallos;
        el.querySelector('.tarjeta svg').outerHTML = dibujo();
        el.querySelector('#mj-res').innerHTML = (gano ? '🎉 ¡Muy bien! La palabra era ' + pal : '😢 La palabra era ' + pal) + '<br><br><button class="gran" type="button" id="mj-otra">Siguiente palabra</button>';
        el.querySelector('#mj-otra').addEventListener('click', nueva);
        return;
      }
      el.querySelector('#mj-pal').textContent = mostrada();
      el.querySelector('#mj-f').textContent = MAX - fallos;
      el.querySelector('.tarjeta svg').outerHTML = dibujo();
    }
    nueva();
  }

  /* ===== montar ===== */
  var JUEGOS = { trivia: trivia, memoria: memoria, gastoingreso: gastoIngreso, sopa: sopa, serpiente: serpiente, ahorcado: ahorcado };
  function montar(el, id, alSalir) {
    estilos();
    el.classList.add('mj');
    el.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t && t.getAttribute && t.getAttribute('data-x') === 'salir' && alSalir) alSalir();
    });
    var f = JUEGOS[id];
    var limpiar = f ? f(el, alSalir) : null;
    return function () { if (typeof limpiar === 'function') limpiar(); el.innerHTML = ''; };
  }

  window.MIA_JUEGOS = { lista: LISTA, montar: montar };
})();
