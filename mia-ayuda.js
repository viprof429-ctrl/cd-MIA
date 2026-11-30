/* MIA Ayuda: asistente con voz y caja de preguntas. Autocontenido, no depende de React.
   Cómo usarlo: subir mia-logo-dorado.png junto al index.html y dejar antes de </body>:
   <script src="mia-ayuda.js" defer></script>
   Para ampliar el contenido: editar solo el bloque MANUAL (un tema por línea de objeto). */
(function () {
  'use strict';

  /* ===== 1. CONTENIDO DEL MANUAL =====
     t = título del tema, k = palabras clave extra (sinónimos), x = respuesta (se lee en voz alta). */
  var MANUAL = [
    { t: 'Primer ingreso y crear contraseña', p: '¿Cómo creo mi contraseña y entro por primera vez?',
      k: 'entrar acceso correo invitacion enlace clave contrasena primera vez comprar compre registrarme',
      x: 'Después de tu compra recibes un correo con el botón Crear mi contraseña. El enlace es de un solo uso. Elige una contraseña de mínimo 8 caracteres y pulsa Guardar y entrar. Desde ese momento entras a MIA con tu correo y tu contraseña. Si no ves el correo, revisa Spam o Promociones.' },
    { t: 'Prueba gratis de 15 días', p: '¿Cómo pruebo MIA gratis?',
      k: 'prueba gratis probar 15 dias quince dias demo sin pagar vencer vence terminar',
      x: 'En la pantalla de entrada escribe tu correo y toca Probar 15 días gratis. Te llega un enlace para crear tu contraseña y empiezas la prueba. Verás cuántos días te quedan. Al terminar los 15 días la app se bloquea hasta que adquieras MIA, y tus datos se conservan. La prueba gratis se puede usar una sola vez por correo. En la prueba puedes guardar hasta 10 facturas o 3 MB; con MIA completa tienes 300 MB.' },
    { t: 'Olvidé mi contraseña', p: 'Olvidé mi contraseña, ¿qué hago?',
      k: 'recuperar olvide clave restablecer cambiar contrasena no recuerdo',
      x: 'En la pantalla de entrada toca ¿Olvidaste o aún no tienes contraseña? Recupérala aquí. Escribe tu correo y te llegará un enlace de un solo uso para crear una contraseña nueva. Revisa también Spam o Promociones.' },
    { t: 'Dispositivos permitidos', p: '¿En cuántos dispositivos puedo usar MIA?',
      k: 'celulares equipos computador cuantos telefonos dispositivo limite compartir',
      x: 'Puedes usar MIA con tu correo y tu contraseña en hasta 2 dispositivos. La cuenta es personal y no se puede compartir.' },
    { t: 'Instalar MIA en el celular', p: '¿Cómo instalo MIA en mi celular?',
      k: 'instalar pantalla inicio icono acceso directo descargar app agregar',
      x: 'Abre MIA en el navegador de tu celular y elige la opción Agregar a pantalla de inicio. Así queda con su ícono como cualquier otra app.' },
    { t: 'Idioma y moneda', p: '¿Cómo cambio el idioma o la moneda?',
      k: 'ingles portugues espanol euros dolares pesos cop usd eur cambiar moneda idioma',
      x: 'MIA funciona en español, inglés y portugués, y en pesos colombianos, dólares o euros. Los eliges en la pantalla de entrada y quedan guardados con tu cuenta.' },
    { t: 'Pantalla de Inicio y patrimonio total', p: '¿Qué es el patrimonio total que veo en Inicio?',
      k: 'inicio patrimonio total disponible saldo suma dinero cuanto tengo resumen',
      x: 'En Inicio ves la tarjeta MIA Wallet con tu nombre o apodo y tu Patrimonio Total, que es la suma de tus saldos iniciales más tus ingresos menos tus gastos. En la tarjeta están los botones Ver cuentas y Ajustar saldos. Debajo hay accesos directos a Registro de Ing/Gas y a Reportes, y tus movimientos recientes.' },
    { t: 'Registrar un gasto o un ingreso', p: '¿Cómo registro un gasto o un ingreso?',
      k: 'registrar anotar agregar movimiento gasto ingreso guardar compra pago entrada salida plata',
      x: 'Entra al módulo Ing/Gas, en la barra de abajo, o toca el acceso directo Registro de Ing/Gas en Inicio. Primero elige la fecha, luego Gasto o Ingreso, la cuenta o medio de pago, la categoría, el concepto y el valor. Pulsa Guardar Movimiento y listo.' },
    { t: 'Categorías de gastos e ingresos', p: '¿Qué categorías de gastos e ingresos hay?',
      k: 'rubros categorias alimentacion transporte salud educacion ocio servicios salario ventas otros',
      x: 'Las categorías de gasto son: Alimentación, Transporte, Servicios y Hogar, Ocio y Salidas, Salud, Educación, Préstamos a Clientes, Pago a Terceros y Otros Gastos. Las de ingreso son: Salario o Nómina, Ventas o Negocio, Abono de Terceros, Préstamo de Terceros y Otros Ingresos.' },
    { t: 'Editar o eliminar un movimiento', p: '¿Cómo corrijo o elimino un movimiento?',
      k: 'editar corregir modificar borrar eliminar movimiento error equivoque cambiar valor',
      x: 'En Inicio, en Movimientos Recientes, puedes editar un movimiento para corregir concepto, valor, fecha, tipo, cuenta o categoría. También puedes eliminarlo, y la app te pide confirmar antes de borrarlo.' },
    { t: 'Cuentas y saldos iniciales', p: '¿Cómo funcionan las cuentas y los saldos iniciales?',
      k: 'cuentas saldo inicial efectivo bancolombia nequi banco billetera modificar saldo actual',
      x: 'En la pestaña Cuentas defines el dinero con el que arrancas en cada cuenta. MIA trae Efectivo en Mano, Bancolombia y Nequi. Cada cuenta muestra su saldo inicial y su saldo actual, y con el botón Modificar cambias el saldo inicial y su fecha. Más abajo consultas sus reportes y exportas su historial.' },
    { t: 'Crear una cuenta nueva', p: '¿Cómo creo una cuenta nueva?',
      k: 'crear nueva cuenta agregar banco tarjeta ahorros billetera',
      x: 'En la pestaña Cuentas pulsa Crear Cuenta. Escribe el nombre, elige el tipo, por ejemplo Banco, y el saldo inicial. Si quieres, escribe también los últimos 4 dígitos de tu tarjeta: así MIA reconoce el banco cuando pegas los mensajes de compras. Pulsa guardar y la cuenta aparece para usarla al registrar movimientos. Más tarde puedes agregar los 4 dígitos con el botón de editar saldo de la cuenta.' },
    { t: 'Cuentas por cobrar y por pagar', p: '¿Cómo anoto lo que me deben o lo que debo?',
      k: 'cxc cxp cobrar pagar deudas terceros deben debo prestamo cliente nit cedula',
      x: 'En la pestaña CxC / CxP gestionas a terceros. Cuentas por Cobrar es lo que otros te deben, y Cuentas por Pagar es lo que tú debes. Para registrar una, busca al tercero escribiendo su nombre o su cédula, o créalo ahí mismo si es nuevo, y también puedes editar sus datos. Luego completa el concepto, el concepto, el saldo, la fecha de vencimiento, la cuenta y una observación. Luego pulsa Guardar Cuenta por Cobrar o Guardar Cuenta por Pagar.' },
    { t: 'Registrar abonos o pagos de una deuda', p: '¿Cómo registro un abono o el pago de una deuda?',
      k: 'abono abonar pagar deuda cobrar cobro pago tercero parcial saldo pendiente',
      x: 'Registra el abono como un movimiento en Inicio. Si alguien te paga lo que te debe, usa Ingreso con la categoría Abono de Terceros. Si tú pagas una deuda, usa Gasto con la categoría Pago a Terceros. Al elegir esas categorías, escribe la cédula o NIT del tercero para que se descuente de su saldo pendiente.' },
    { t: 'Reportes y estado de deudas', p: '¿Cómo veo y exporto mis reportes?',
      k: 'reportes cartera edades vencimiento pdf excel csv exportar imprimir fecha corte tercero',
      x: 'En Inicio toca el acceso directo Reportes. Ahí ves el estado de tus deudas y el Reporte Avanzado de Cartera, con la columna Abono, donde eliges Cuentas por Cobrar o Cuentas por Pagar, un rango de fechas y un tercero específico o Todos. Muestra la cartera por edades de vencimiento. Puedes exportarlo en PDF o en Excel.' },
    { t: 'Empezar de cero y borrar movimientos', p: '¿Cómo borro todo y empiezo de nuevo?',
      k: 'reiniciar borrar todo limpiar resetear empezar nuevo vaciar datos',
      x: 'En la pestaña Cuentas está el botón Reiniciar datos de este celular. Te pregunta si deseas borrar todos tus movimientos y empezar en limpio. Úsalo solo si estás seguro, porque no se puede deshacer.' },
    { t: 'Salir de la app', p: '¿Cómo cierro sesión?',
      k: 'salir cerrar sesion logout desconectar',
      x: 'Toca el botón Salir arriba a la derecha para cerrar tu sesión.' },
    { t: 'Dónde se guardan mis datos', p: '¿Dónde se guardan mis datos?',
      k: 'datos guardados seguridad privacidad nube perder informacion copia respaldo',
      x: 'Tu información se guarda en tu cuenta de MIA, no solo en el celular, y la ves igual al entrar desde tus dispositivos. Cada persona solo ve sus propios datos.' },
    { t: 'Garantía y reembolso', p: '¿Cómo pido el reembolso?',
      k: 'garantia reembolso reembolsar devolucion devolver devuelvan devuelva devuelvas dinero cancelar compra hotmart 7 dias',
      x: 'MIA tiene garantía de 7 días. Si pides el reembolso en Hotmart dentro de ese plazo, tu acceso a la app se desactiva.' },
    { t: 'Bonos incluidos', p: '¿Qué bonos incluye mi compra?',
      k: 'bonos regalo guias manual ahorro gastos hormiga inversiones pdf',
      x: 'Tu compra incluye 4 bonos: el manual de usuario, la guía para mejorar el ahorro, la guía para eliminar gastos hormiga y la guía para mejorar inversiones con ahorros.' },
    { t: 'Soporte', p: '¿Con quién hablo si tengo un problema?',
      k: 'soporte ayuda contacto problema falla error escribir correo hablar persona humano',
      x: 'Si necesitas ayuda de una persona, escríbenos a soporte arroba ingetef punto com. Cuéntanos qué pasó y desde qué dispositivo entras.',
      xt: 'Si necesitas ayuda de una persona, escríbenos a soporte@ingetef.com. Cuéntanos qué pasó y desde qué dispositivo entras.' },
    { t: 'Tarjeta MIA Wallet, nombre y foto', p: '¿Cómo pongo mi nombre o mi foto?',
      k: 'wallet tarjeta nombre apodo foto perfil personalizar avatar camara',
      x: 'En la tarjeta MIA Wallet de Inicio toca tu nombre para escribir tu nombre o un apodo. Para poner tu foto, toca el círculo de la barra superior, junto al logo de MIA. Puedes cambiarlos cuando quieras.' },
    { t: 'Pegar el mensaje de texto del banco', p: '¿Cómo registro un gasto pegando el mensaje del banco?',
      k: 'pegar mensaje sms texto banco notificacion leer automatico compra transferencia',
      x: 'En Ing/Gas toca Pegar mensaje del banco, pega el texto que te envió tu banco y toca Leer mensaje. MIA llena el valor, la fecha, el concepto, la categoría y la cuenta. Funciona con gastos y con ingresos: en un ingreso toma quién te pagó y la cuenta donde entró el dinero. Para reconocer el banco usa los últimos 4 dígitos de la tarjeta o cuenta que trae el mensaje; si es la primera vez te pregunta de qué cuenta es y lo recuerda. Revisa y toca Guardar. Todo se lee en tu celular, el texto no se guarda ni se envía a ningún servidor.' },
    { t: 'Facturas y comprobantes', p: '¿Cómo guardo la factura o el comprobante de un movimiento?',
      k: 'factura comprobante adjuntar foto pdf archivo recibo guardar documento compra soporte cinco años',
      x: 'En Ing/Gas, al registrar un gasto o un ingreso, toca Foto para tomarla en el momento o Archivo para elegir una imagen o un PDF. La foto se reduce sola para que pese poco; el PDF puede pesar hasta 2 MB. Luego verás un recibo junto al movimiento para abrirlo cuando quieras. También puedes cambiarla o quitarla al editar el movimiento. Las facturas se guardan hasta 5 años.' },
    { t: 'Estados financieros y movimientos de cuentas', p: '¿Cómo veo mi balance, mi utilidad o los movimientos de un banco?',
      k: 'reportes estados financieros balance general estado de resultados utilidad perdida activos pasivos patrimonio movimientos cuenta banco entradas salidas rango fechas quincena mes bienes inversiones',
      x: 'Entra a Reportes. En Estados financieros ves el estado de resultados (ingresos, gastos y utilidad) y el balance general (activos, pasivos y patrimonio), y puedes exportarlos a PDF o Excel. En Movimientos de cuentas eliges un banco o todas las cuentas y ves entradas y salidas del periodo. Puedes elegir este mes, otro mes, una quincena, un año o un rango de días a tu gusto. En el balance toca Registrar mis bienes e inversiones para sumar tu casa, vehículo, inversiones o equipos; puedes actualizar su valor o venderlos. Es un informe personal, no un documento contable oficial.' },
    { t: 'Tipos de cuenta, créditos y avisos de pago', p: '¿Cómo registro una tarjeta de crédito y que me avise el pago?',
      k: 'tipo cuenta ahorros corriente credito tarjeta pasivo deuda fecha pago aviso alerta capital intereses ya pague',
      x: 'Al crear una cuenta elige su tipo: ahorros, corriente, bajo costo, crédito, tarjeta de crédito u otro. Los créditos y tarjetas son deudas (pasivos) y piden la fecha de pago. En tarjetas y crédito rotativo escribes el cupo y MIA te muestra cuánto te queda disponible: baja con tus compras y sube con tus abonos a capital. En créditos escribes el préstamo inicial y MIA muestra cuánto llevas pagado a capital. MIA te avisa un día antes, el mismo día a las 8 am y a las 2 pm hasta que marques Ya pagué, mientras tengas MIA abierta. Al pagar separas capital e intereses; el total es lo que sale de tu cuenta.' },
    { t: 'Espacio de facturas y borrar las antiguas', p: '¿Cuánto espacio tengo para facturas y cómo borro las antiguas?',
      k: 'espacio lleno limite facturas borrar antiguas almacenamiento cupo mb liberar eliminar viejas cinco años',
      x: 'En Ing/Gas toca Facturas guardadas para ver cuánto espacio llevas. Con la prueba gratis puedes guardar hasta 10 facturas o 3 MB; con MIA completa, 300 MB. Cuando pasas del 80 por ciento MIA te avisa que se está llenando, y al llenarse te pide borrar las más antiguas. En esa pantalla las ves de la más vieja a la más nueva, puedes borrar una por una, varias marcadas, o todas las de más de 5 años. Al borrar una factura el gasto se queda; solo se borra el archivo.' },
    { t: 'Tipos de cuenta: ahorros, crédito y tarjeta', p: '¿Qué tipos de cuenta hay y cuáles son deuda?',
      k: 'tipo cuenta ahorros corriente bajo costo credito tarjeta de credito otro activo pasivo deuda debo patrimonio',
      x: 'Al crear una cuenta eliges el tipo: cuenta de ahorros, corriente, de bajo costo, crédito, tarjeta de crédito u otro. Las cuentas de ahorros, corriente, bajo costo y otro son dinero tuyo y se suman a tu patrimonio. El crédito y la tarjeta de crédito son deuda: escribes cuánto debes hoy y ese valor se resta de tu patrimonio. Cada compra con la tarjeta aumenta la deuda y cada pago la baja. En Cuentas, toca Modificar para cambiar el tipo de una cuenta que ya tienes.' },
    { t: 'Fecha de pago y avisos de crédito o tarjeta', p: '¿Cómo me avisa MIA cuando vence el pago de mi tarjeta o crédito?',
      k: 'fecha pago vencimiento aviso alerta recordatorio tarjeta credito cuota ya pague notificacion 8 am 2 pm',
      x: 'Al crear un crédito o una tarjeta escribes el día del mes en que pagas. MIA te avisa desde las 8 de la mañana del día anterior, y el día del pago y los siguientes a las 8 de la mañana y a las 2 de la tarde, hasta que toques Ya pagué. Puedes elegir Recordarme más tarde para que el aviso vuelva en el siguiente turno. Al tocar Ya pagué escribes el capital y los intereses del pago, y de qué cuenta salió el dinero. El total es la suma de los dos. El capital baja la deuda y no cuenta como gasto; los intereses sí quedan como gasto en la categoría Intereses y comisiones. Los avisos aparecen cuando tienes MIA abierta; si activas los avisos del teléfono también te llegará una notificación mientras la app esté abierta.' },
    { t: 'Logos de los bancos en las cuentas', p: '¿Cómo pongo el logo de mi banco?',
      k: 'logo banco imagen cuenta foto nequi daviplata bancolombia davivienda personalizar',
      x: 'Si el nombre de tu cuenta es el de un banco conocido, como Bancolombia, Nequi o Davivienda, MIA pone el logo sola. Si quieres uno distinto, en la cuenta toca el ícono y sube tu propia imagen.' },
    { t: 'Multimedia', p: '¿Qué hay en Multimedia?',
      k: 'multimedia juegos indicadores vehiculo caja fuerte modulos entretenimiento',
      x: 'Multimedia es el último botón de la barra de abajo. Tiene cuatro módulos: Indicadores financieros, Vehículo, Caja Fuerte y Juegos.' },
    { t: 'Indicadores financieros', p: '¿Qué son los indicadores financieros?',
      k: 'indicadores dolar trm euro petroleo uvr dtf usura inflacion salario minimo semaforo ahorro endeudamiento mercado',
      x: 'En Multimedia, Indicadores financieros tiene dos pestañas. Mis indicadores calcula con tus datos tu semáforo financiero, tu tasa de ahorro, tu nivel de endeudamiento y cuántos meses de respaldo tienes. Mercado muestra el dólar, el euro, el petróleo, la UVR, la DTF, la tasa de usura, la inflación y el salario mínimo, cada uno con su fecha y su fuente. Algunos se actualizan cada semana o cada mes, así que fíjate en la fecha.' },
    { t: 'Juegos', p: '¿Qué juegos tiene MIA?',
      k: 'juegos jugar trivia memoria sopa letras serpiente ahorcado gasto ingreso diversion',
      x: 'En Multimedia, Juegos hay seis: Trivia del Ahorro, Memoria de Monedas, Gasto o Ingreso, Sopa de Letras, Serpiente Dorada y Ahorcado Financiero.' },
    { t: 'Vehículo: tanqueo y mantenimiento', p: '¿Cómo llevo el tanqueo y el mantenimiento de mi vehículo?',
      k: 'vehiculo carro moto tanqueo gasolina galones kilometraje rendimiento mantenimiento aceite llantas placa soat tecnomecanica gastos',
      x: 'En Multimedia, Vehículo agrega tu carro o tu moto con nombre, placa y kilometraje. Tiene cinco secciones: Resumen, Tanqueo, Mantenimiento, Documentos y Gastos. En Tanqueo anotas kilometraje, galones y valor, y MIA calcula el rendimiento en kilómetros por galón. En Mantenimiento anotas aceite, filtros, frenos y más, y MIA te avisa cuándo toca el siguiente. En Documentos pones el vencimiento del SOAT, la técnico-mecánica, el impuesto, el seguro y la licencia.' },
    { t: 'Vehículo: gasto automático en Ing/Gas', p: '¿El tanqueo se registra también como gasto?',
      k: 'tanqueo gasto automatico ing gas descontar cuenta mensaje banco vehiculo',
      x: 'Al guardar un tanqueo, un mantenimiento o un gasto del vehículo, MIA lo registra también como gasto de Transporte en Ing/Gas y lo descuenta de la cuenta que elijas. Allí puedes completar los demás detalles. Si no quieres, desmarca la casilla antes de guardar. También puedes pegar el mensaje del banco para llenar el valor, la fecha y la estación.' },
    { t: 'Pico y placa', p: '¿Cómo configuro el pico y placa?',
      k: 'pico placa restriccion circular ciudad bogota medellin cali cartagena digito hoy manana',
      x: 'En Vehículo, en el Resumen, toca Configurar en la tarjeta de Pico y placa. Elige tu ciudad, o elige Otra ciudad y registra tú los dígitos y el horario. MIA te dice si hoy y mañana puedes circular según el último dígito de tu placa. No reconoce los festivos y las reglas cambian, así que confirma siempre en la fuente oficial.' },
    { t: 'Caja Fuerte de claves', p: '¿Cómo guardo mis contraseñas en la Caja Fuerte?',
      k: 'caja fuerte claves contrasenas guardar passwords correos bancos cifrado bloquear generar clave segura',
      x: 'En Multimedia, Caja Fuerte creas una clave que solo tú conoces y guardas ahí las claves de tus correos, bancos y más. Todo se cifra en tu celular. Se bloquea sola a los dos minutos o al salir. Importante: si olvidas la clave de la Caja Fuerte, nadie puede recuperarla, ni siquiera MIA. No guardes PIN ni CVV de tarjetas.' },
    { t: 'Avisos de actualización', p: '¿Qué es el aviso de actualización?',
      k: 'actualizacion actualizar novedades version nueva aviso cambios',
      x: 'Cuando MIA tiene mejoras, te aparece un aviso con las novedades. Toca para actualizar y seguir con la versión más reciente. Tus datos no se pierden.' },
    { t: 'Consejos de dinero e inversión',
      k: 'consejo invertir inversion recomendar recomiendas accion acciones bolsa cripto ahorrar cuanto debo comprar',
      x: 'Yo te explico cómo usar la app. No doy consejos financieros ni de inversión personalizados. Para eso consulta a un asesor profesional. Sí puedo ayudarte a registrar y ordenar tus cuentas para que tengas claros tus números.' }
  ];
  var SALUDO = '¡Hola! Soy MIA, tu ayuda en la app. Tócame cuando quieras preguntarme algo.';
  var NO_ENCONTRE = 'No encontré eso en el manual. Prueba con otras palabras, o escríbenos a soporte arroba ingetef punto com.';
  var NO_ENCONTRE_T = 'No encontré eso en el manual. Prueba con otras palabras, o escríbenos a soporte@ingetef.com.';
  var LOGO = 'mia-logo-dorado.png';

  /* ===== 2. BÚSQUEDA ===== */
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s]/g, ' ');
  }
  var PARO = ' de la el los las un una unos unas y o en a al del que como para por con mi me mis es se lo le su sus esta este eso esa tengo puedo quiero hacer donde cual cuales cuanto cuantos hay ser ver tu tus yo '.split(' ');
  function raiz(w) { return w.length > 4 ? w.replace(/(es|s|ar|er|ir|ando|iendo|ado|ido|ion|ciones)$/, '') : w; }
  function tokens(s) {
    return norm(s).split(/\s+/).filter(function (w) { return w.length > 2 && PARO.indexOf(w) < 0; }).map(raiz);
  }
  var indice = MANUAL.map(function (m) {
    return { m: m, ti: tokens(m.t), ki: tokens(m.k), xi: tokens(m.x) };
  });
  function buscar(pregunta) {
    var q = tokens(pregunta);
    if (!q.length) return [];
    var res = [];
    indice.forEach(function (it) {
      var p = 0;
      q.forEach(function (w) {
        if (it.ti.indexOf(w) >= 0) p += 4;
        if (it.ki.indexOf(w) >= 0) p += 3;
        if (it.xi.indexOf(w) >= 0) p += 1;
      });
      if (p > 0) res.push({ m: it.m, p: p });
    });
    res.sort(function (a, b) { return b.p - a.p; });
    return res;
  }

  /* ===== 3. VOZ ===== */
  var silenciado = false;
  try { silenciado = localStorage.getItem('mia_ayuda_mudo') === '1'; } catch (e) {}

  function elegirVoz() {
    if (!('speechSynthesis' in window)) return null;
    var voces = window.speechSynthesis.getVoices() || [];
    var pref = ['es-CO', 'es-MX', 'es-US', 'es-419', 'es-ES'];
    for (var i = 0; i < pref.length; i++) {
      for (var j = 0; j < voces.length; j++) {
        if (voces[j].lang && voces[j].lang.replace('_', '-') === pref[i]) return voces[j];
      }
    }
    for (var k = 0; k < voces.length; k++) {
      if (voces[k].lang && voces[k].lang.slice(0, 2) === 'es') return voces[k];
    }
    return null;
  }
  function hablar(texto) {
    if (silenciado || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(texto);
      var v = elegirVoz();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'es-419';
      u.rate = 1;
      u.pitch = 1.05;
      u.onstart = function () { muneco.classList.add('hablando'); };
      u.onend = u.onerror = function () { muneco.classList.remove('hablando'); };
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function callar() {
    try { window.speechSynthesis.cancel(); } catch (e) {}
    if (muneco) muneco.classList.remove('hablando');
  }

  /* ===== 4. ESTILOS ===== */
  var css = [
    '#mia-ayuda{position:fixed;right:10px;bottom:76px;z-index:45;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}',
    '#mia-ayuda *{box-sizing:border-box}',
    '#mia-ayuda.abajo{display:flex;flex-direction:column-reverse}',
    '#mia-ayuda.abajo #mia-panel{margin-bottom:0;margin-top:6px}',
    '#mia-muneco{touch-action:none;cursor:grab}',
    '#mia-ayuda.moviendo #mia-muneco{cursor:grabbing}',
    '@media (min-width:768px){#mia-ayuda{right:calc(50vw - 224px + 10px);bottom:calc((100vh - 92vh)/2 + 76px)}}',
    '#mia-muneco{width:70px;height:87px;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;display:block;margin-left:auto}',
    '#mia-muneco svg{width:100%;height:100%;overflow:visible;display:block}',
    '#mia-muneco .ojo{transform-box:fill-box;transform-origin:center;animation:mia-parpadeo 5s infinite}',
    '#mia-muneco .brazo-saludo{transform-box:view-box;transform-origin:-70px 8px}',
    '#mia-muneco.hablando .brazo-saludo{animation:mia-saludo .7s ease-in-out infinite}',
    '#mia-muneco.hablando svg{animation:mia-salto 1s ease-in-out infinite}',
    '@keyframes mia-parpadeo{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}',
    '@keyframes mia-saludo{0%,100%{transform:rotate(0)}50%{transform:rotate(-18deg)}}',
    '@keyframes mia-salto{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
    '@media (prefers-reduced-motion:reduce){#mia-muneco *{animation:none!important}}',
    '#mia-panel{display:none;width:min(340px,calc(100vw - 20px));max-height:72vh;overflow:auto;background:#0A1F17;border:1px solid #D4A63A;border-radius:16px;padding:14px;margin-bottom:6px;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.45)}',
    '#mia-panel.abierto{display:block}',
    '#mia-panel h2{margin:0;font-size:15px;font-weight:600;color:#D4A63A}',
    '#mia-panel .barra{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}',
    '#mia-panel .fila{display:flex;gap:6px;margin-bottom:8px}',
    '#mia-q{flex:1;min-width:0;height:40px;border-radius:12px;border:1px solid rgba(212,166,58,.6);background:#12362A;color:#fff;padding:0 12px;font-size:16px;outline:none}',
    '#mia-q::placeholder{color:#8DB5A3}',
    '#mia-q:focus{border-color:#D4A63A}',
    '#mia-panel button.btn{height:40px;padding:0 14px;border-radius:12px;border:0;background:#D4A63A;color:#0A1F17;font-weight:600;font-size:14px;cursor:pointer}',
    '#mia-panel button.mic{width:40px;padding:0;background:#12362A;color:#D4A63A;border:1px solid rgba(212,166,58,.6);font-size:16px}',
    '#mia-panel button.mic.escuchando{background:#D4A63A;color:#0A1F17}',
    '#mia-panel .sub{margin:0 0 8px;font-size:12px;color:#9FC4B2}',
    '#mia-panel button.chip{display:block;width:100%;text-align:left;margin:0 0 6px;padding:9px 12px;background:#12362A;color:#fff;border:1px solid rgba(212,166,58,.4);border-radius:12px;font-size:13px;cursor:pointer}',
    '#mia-panel button.chip:active{background:#1b4a39}',
    '#mia-panel button.mini{background:none;border:0;color:#D4A63A;font-size:13px;cursor:pointer;padding:4px 6px}',
    '#mia-respuesta{display:none;background:#fff;color:#0F2A20;border-radius:12px;padding:12px;margin:0 0 10px;font-size:14px;line-height:1.5}',
    '#mia-respuesta.visible{display:block}',
    '#mia-respuesta .t{font-size:12px;color:#2F6B52;margin:0 0 4px;font-weight:600}',
    '#mia-respuesta .c{white-space:pre-line}',
    '#mia-panel .rel{margin:0 0 6px;font-size:12px;color:#9FC4B2}',
    '#mia-panel .tabs{display:flex;gap:6px;margin-bottom:10px}',
    '#mia-panel button.tab{flex:1;height:36px;border-radius:10px;border:1px solid rgba(212,166,58,.5);background:#12362A;color:#D4A63A;font-size:13px;cursor:pointer}',
    '#mia-panel button.tab.activa{background:#D4A63A;color:#0A1F17;font-weight:600}',
    '#mia-aviso{margin:8px 0 0;font-size:11px;color:#9FC4B2}'
  ].join('');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ===== 5. MUÑECO ===== */
  var dorado = 'stroke="#5E430C" stroke-width="14" stroke-linecap="round" fill="none"';
  var doradoIn = 'stroke="url(#mia-gd)" stroke-width="10" stroke-linecap="round" fill="none"';
  var svg = ''
    + '<svg viewBox="-125 -105 250 235" aria-hidden="true">'
    + '<defs><linearGradient id="mia-gd" gradientUnits="userSpaceOnUse" x1="-110" y1="-60" x2="110" y2="110">'
    + '<stop offset="0" stop-color="#F7DE8B"/><stop offset=".35" stop-color="#D9A93A"/>'
    + '<stop offset=".65" stop-color="#F2D26E"/><stop offset="1" stop-color="#A9781A"/></linearGradient></defs>'
    + '<ellipse cx="0" cy="112" rx="62" ry="8" fill="#000" opacity=".28"/>'
    + '<g class="brazo-saludo">'
    + '<path d="M-70 8 Q-98 -4 -106 -38" ' + dorado + '/><path d="M-70 8 Q-98 -4 -106 -38" ' + doradoIn + '/>'
    + '<circle cx="-106" cy="-44" r="13" fill="url(#mia-gd)" stroke="#5E430C" stroke-width="2.5"/></g>'
    + '<path d="M70 14 Q96 30 104 52" ' + dorado + '/><path d="M70 14 Q96 30 104 52" ' + doradoIn + '/>'
    + '<circle cx="105" cy="58" r="13" fill="url(#mia-gd)" stroke="#5E430C" stroke-width="2.5"/>'
    + '<path d="M-22 66 L-26 98" ' + dorado + '/><path d="M-22 66 L-26 98" ' + doradoIn + '/>'
    + '<path d="M22 66 L26 98" ' + dorado + '/><path d="M22 66 L26 98" ' + doradoIn + '/>'
    + '<ellipse cx="-33" cy="104" rx="19" ry="9" fill="url(#mia-gd)" stroke="#5E430C" stroke-width="2.5"/>'
    + '<ellipse cx="33" cy="104" rx="19" ry="9" fill="url(#mia-gd)" stroke="#5E430C" stroke-width="2.5"/>'
    + '<circle cx="0" cy="0" r="72" fill="#FFF4D8"/>'
    + '<image href="' + LOGO + '" x="-80" y="-80" width="160" height="160"/>'
    + '<g class="ojo"><circle cx="-24" cy="-72" r="17" fill="#fff" stroke="#5E430C" stroke-width="3"/>'
    + '<circle cx="-21" cy="-70" r="8" fill="#3A2A08"/><circle cx="-18" cy="-74" r="3" fill="#fff"/></g>'
    + '<g class="ojo"><circle cx="24" cy="-72" r="17" fill="#fff" stroke="#5E430C" stroke-width="3"/>'
    + '<circle cx="27" cy="-70" r="8" fill="#3A2A08"/><circle cx="30" cy="-74" r="3" fill="#fff"/></g>'
    + '</svg>';

  /* ===== 6. INTERFAZ ===== */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var cont = document.createElement('div');
  cont.id = 'mia-ayuda';
  cont.innerHTML = ''
    + '<div id="mia-panel" role="dialog" aria-label="Ayuda de MIA">'
    + '<div class="barra"><h2>Ayuda de MIA</h2><span>'
    + '<button class="mini" id="mia-mudo" type="button"></button>'
    + '<button class="mini" id="mia-cerrar" type="button" aria-label="Cerrar">Cerrar</button></span></div>'
    + '<div class="tabs"><button type="button" class="tab activa" id="mia-tab-p">Preguntar</button>'
    + '<button type="button" class="tab" id="mia-tab-g">Preguntas guardadas</button></div>'
    + '<div id="mia-vista-p">'
    + '<form class="fila" id="mia-form" autocomplete="off">'
    + '<input id="mia-q" type="text" maxlength="200" placeholder="Escribe tu pregunta…" aria-label="Escribe tu pregunta">'
    + (SR ? '<button class="btn mic" id="mia-mic" type="button" aria-label="Preguntar con la voz">🎤</button>' : '')
    + '<button class="btn" type="submit">Preguntar</button></form>'
    + '<div id="mia-respuesta" aria-live="polite"></div>'
    + '</div>'
    + '<div id="mia-vista-pregs" style="display:none"><p class="sub">Toca una pregunta y te respondo con voz.</p><div id="mia-lista"></div></div>'
    + '<p id="mia-aviso">Esta ayuda explica cómo usar la app. No da consejos financieros.</p>'
    + '</div>'
    + '<button id="mia-muneco" type="button" aria-label="Abrir la ayuda de MIA">' + svg + '</button>';
  document.body.appendChild(cont);

  var muneco = document.getElementById('mia-muneco');
  var panel = document.getElementById('mia-panel');
  var lista = document.getElementById('mia-lista');
  var resp = document.getElementById('mia-respuesta');
  var btnMudo = document.getElementById('mia-mudo');
  var campo = document.getElementById('mia-q');

  function mostrar(item, esTexto) {
    resp.innerHTML = '<p class="t"></p><div class="c"></div><div id="mia-rel"></div>';
    resp.firstChild.textContent = item ? item.t : 'Sin resultado';
    resp.childNodes[1].textContent = item ? (item.xt || item.x) : NO_ENCONTRE_T;
    resp.classList.add('visible');
    return resp.lastChild;
  }
  function relacionados(box, lista2) {
    if (!lista2.length) return;
    var p = document.createElement('p');
    p.className = 'rel';
    p.textContent = 'Temas relacionados:';
    box.appendChild(p);
    lista2.forEach(function (r) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = r.m.p || r.m.t;
      b.addEventListener('click', function () { responder(r.m); });
      box.appendChild(b);
    });
  }
  function responder(m) {
    mostrar(m);
    hablar(m.x);
    resp.scrollIntoView({ block: 'nearest' });
  }
  function preguntar(texto) {
    texto = String(texto || '').trim();
    if (!texto) { campo.focus(); return; }
    var r = buscar(texto);
    if (!r.length) {
      mostrar(null);
      hablar(NO_ENCONTRE);
      return;
    }
    var box = mostrar(r[0].m);
    hablar(r[0].m.x);
    relacionados(box, r.slice(1, 3));
    resp.scrollIntoView({ block: 'nearest' });
  }

  MANUAL.forEach(function (m) {
    if (!m.p) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = m.p;
    b.addEventListener('click', function () { verTab('p'); responder(m); });
    lista.appendChild(b);
  });
  function verTab(cual) {
    document.getElementById('mia-vista-p').style.display = cual === 'p' ? 'block' : 'none';
    document.getElementById('mia-vista-pregs').style.display = cual === 'g' ? 'block' : 'none';
    document.getElementById('mia-tab-p').classList.toggle('activa', cual === 'p');
    document.getElementById('mia-tab-g').classList.toggle('activa', cual === 'g');
  }
  document.getElementById('mia-tab-p').addEventListener('click', function () { verTab('p'); });
  document.getElementById('mia-tab-g').addEventListener('click', function () { verTab('g'); });

  document.getElementById('mia-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    preguntar(campo.value);
    campo.blur();
  });

  var btnMic = document.getElementById('mia-mic');
  if (btnMic && SR) {
    btnMic.addEventListener('click', function () {
      try {
        callar();
        var rec = new SR();
        rec.lang = 'es-CO';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        btnMic.classList.add('escuchando');
        rec.onresult = function (e) {
          var t = e.results[0][0].transcript;
          campo.value = t;
          preguntar(t);
        };
        rec.onend = rec.onerror = function () { btnMic.classList.remove('escuchando'); };
        rec.start();
      } catch (e) { btnMic.classList.remove('escuchando'); }
    });
  }

  function pintarMudo() { btnMudo.textContent = silenciado ? 'Activar voz' : 'Silenciar'; }
  pintarMudo();
  btnMudo.addEventListener('click', function () {
    silenciado = !silenciado;
    try { localStorage.setItem('mia_ayuda_mudo', silenciado ? '1' : '0'); } catch (e) {}
    if (silenciado) callar();
    pintarMudo();
  });

  /* ===== Mover al ayudante por la pantalla (arrastrar el muñeco) ===== */
  var posGuardada = null;
  try { posGuardada = JSON.parse(localStorage.getItem('mia_ayuda_pos') || 'null'); } catch (e) {}
  function limitar(r, b) {
    var w = window.innerWidth, h = window.innerHeight;
    return { r: Math.max(4, Math.min(w - 74, r)), b: Math.max(4, Math.min(h - 91, b)) };
  }
  function aplicarPos(pos) {
    if (!pos) return;
    var q = limitar(pos.r, pos.b);
    cont.style.right = q.r + 'px'; cont.style.bottom = q.b + 'px'; cont.style.top = 'auto'; cont.style.left = 'auto';
  }
  aplicarPos(posGuardada);
  window.addEventListener('resize', function () { if (!panel.classList.contains('abierto')) aplicarPos(posGuardada); });
  (function () {
    var arrastrando = false, movido = false, x0 = 0, y0 = 0, r0 = 0, b0 = 0;
    muneco.addEventListener('pointerdown', function (ev) {
      if (panel.classList.contains('abierto')) return;
      var rc = cont.getBoundingClientRect();
      arrastrando = true; movido = false; x0 = ev.clientX; y0 = ev.clientY;
      r0 = window.innerWidth - rc.right; b0 = window.innerHeight - rc.bottom;
      try { muneco.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    muneco.addEventListener('pointermove', function (ev) {
      if (!arrastrando) return;
      var dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (!movido && Math.abs(dx) + Math.abs(dy) < 8) return;
      movido = true; cont.classList.add('moviendo');
      var q = limitar(r0 - dx, b0 - dy);
      posGuardada = q; aplicarPos(q);
    });
    function fin() {
      if (!arrastrando) return;
      arrastrando = false; cont.classList.remove('moviendo');
      if (movido) {
        try { localStorage.setItem('mia_ayuda_pos', JSON.stringify(posGuardada)); } catch (e) {}
        setTimeout(function () { movido = false; }, 0);
      }
    }
    muneco.addEventListener('pointerup', fin);
    muneco.addEventListener('pointercancel', fin);
    muneco.addEventListener('click', function (ev) { if (movido) { ev.stopImmediatePropagation(); ev.preventDefault(); } }, true);
  })();

  function abrir() {
    // Si el muñeco está en la parte alta, el panel se abre hacia abajo
    var rm = muneco.getBoundingClientRect();
    // Ajustar a los lados para que el panel quepa completo en la pantalla
    var anchoPanel = Math.min(340, window.innerWidth - 20);
    var izq = Math.max(4, Math.min(rm.left, window.innerWidth - anchoPanel - 4));
    cont.style.left = izq + 'px'; cont.style.right = 'auto';
    muneco.style.marginLeft = Math.max(0, rm.left - izq) + 'px';
    if (rm.top < window.innerHeight * 0.5) {
      cont.classList.add('abajo');
      cont.style.top = rm.top + 'px'; cont.style.bottom = 'auto';
      panel.style.maxHeight = Math.max(160, window.innerHeight - rm.bottom - 16) + 'px';
    } else {
      panel.style.maxHeight = Math.max(160, rm.top - 12) + 'px';
    }
    panel.classList.add('abierto');
    verTab('p');
    resp.classList.remove('visible');
    hablar('¿En qué te ayudo? Escribe tu pregunta o toca un tema.');
  }
  function cerrar() {
    var abierto = panel.classList.contains('abierto');
    panel.classList.remove('abierto'); callar();
    if (abierto) {
      var rm = muneco.getBoundingClientRect();
      cont.classList.remove('abajo');
      muneco.style.marginLeft = '';
      cont.style.top = 'auto'; cont.style.left = 'auto';
      cont.style.right = (window.innerWidth - rm.right) + 'px';
      cont.style.bottom = (window.innerHeight - rm.bottom) + 'px';
      posGuardada = { r: window.innerWidth - rm.right, b: window.innerHeight - rm.bottom };
    }
    panel.style.maxHeight = '';
  }
  muneco.addEventListener('click', function () {
    if (panel.classList.contains('abierto')) cerrar(); else abrir();
  });
  document.getElementById('mia-cerrar').addEventListener('click', cerrar);

  /* ===== 7. SALUDO AL ENTRAR (una vez por sesión, tras el primer toque) ===== */
  var saludado = false;
  function saludar() {
    if (saludado) return;
    saludado = true;
    try { if (sessionStorage.getItem('mia_ayuda_saludo') === '1') return; sessionStorage.setItem('mia_ayuda_saludo', '1'); } catch (e) {}
    hablar(SALUDO);
  }
  document.addEventListener('pointerdown', function primer(ev) {
    if (cont.contains(ev.target)) return;
    document.removeEventListener('pointerdown', primer, true);
    saludar();
  }, true);

  window.MIA_AYUDA = { saludar: saludar, abrir: abrir, cerrar: cerrar, preguntar: preguntar };
})();
