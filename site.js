// Playnido web: idioma (inglés en el HTML, castellano aquí), recorrido por pestañas y botón del tráiler.
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var ES = {
    skip: 'Saltar al contenido', nTour: 'Recorrido', nCon: 'Consolas', nFaq: 'Preguntas', dlShort: 'Descargar',
    kick: 'Gratis para Windows 10 y 11',
    h1: 'Tu PC,<br><span>como una consola.</span>',
    lead: 'Un launcher gratuito hecho para el sofá y el mando. Todos tus juegos, tus consolas, tus apps y tus amigos, en un solo sitio a pantalla completa.',
    dl: 'Descargar para Windows', dlMeta: 'PlaynidoSetup.exe · 64 bits · Sin anuncios ni cuenta', zip: '.zip portátil', all: 'Todas las versiones',
    watch: 'Ver el tráiler', works: 'Reúne tus juegos de',
    tourK: 'Un vistazo rápido', tourT: 'Todo, a un botón.',
    tourS: 'Playnido se ve y se usa como el menú de una consola. Muévete con el stick, pulsa A y cambia de sección con los gatillos superiores.',
    tGames: 'Juegos', tCon: 'Consolas', tFr: 'Amigos', tPr: 'Progreso', tSt: 'Tienda', tAp: 'Apps', tNw: 'Noticias', tDi: 'Pantalla',
    pGamesT: 'Todos tus juegos. En un sitio.',
    pGames: 'Steam, Epic Games, GOG, la app de Xbox, EA, Ubisoft, Battle.net y más, junto a tus juegos de PlayStation y Nintendo Switch. Filtra por tienda o plataforma, mira a qué estás jugando y qué te has pasado, y ve el tráiler de cada juego. En modo escritorio también puedes añadir tú cualquier juego o programa.',
    pConT: 'Tus consolas, en tu PC.',
    pCon: 'Juega a tu PS5, Xbox Series o Switch 2 con una capturadora, o a tu PS5 y Xbox por Remote Play sin ella. El mismo mando y el mismo menú.',
    pFrT: 'Mira quién está jugando.',
    pFr: 'Tus amigos de Steam, PlayStation, Xbox y Switch, separados por plataforma, con lo que están jugando ahora. Con los amigos de Playnido tienes además tu propia lista con un código, si la quieres.',
    pPrT: 'Cada hora. Cada trofeo.',
    pPr: 'Tus horas y logros de PC, PlayStation, Switch y Xbox, juntos. Playnido también cuenta él mismo tus horas mientras juegas.',
    pStT: 'Siempre el mejor precio.',
    pSt: 'Tiendas oficiales y de claves comparadas en cada juego, en tu moneda, con el precio real que pagas y solo claves que funcionan en tu país.',
    pApT: 'Apps, con el mando.',
    pAp: 'YouTube en su versión de tele, Netflix, Spotify, Discord y Chrome, todo usable con el mando, con un cursor en el stick. Crea accesos a cualquier web en un par de clics.',
    pNwT: 'Noticias, dentro.',
    pNw: 'Una fila por tema: videojuegos, mundo, deportes, política, economía, tecnología, ciencia y cultura, de medios conocidos en tu idioma y, donde los hay, de tu país.',
    pDiT: 'Tu pantalla, a tu manera.',
    pDi: 'Cambia la resolución, la frecuencia y el HDR desde el sofá. Si la pantalla se queda en negro, vuelve sola en 15 segundos.',
    hint: 'Truco: aquí usa las flechas del teclado, como LB y RB en la app.',
    conK: 'Consolas', conT: 'Tu PS5, Xbox o Switch, en una ventana de tu PC.',
    conS: 'Dos formas de jugar a tu consola dentro de Playnido, con el mismo mando y el mismo menú.',
    capTag: 'Capturadora', capT: 'Casi sin retraso',
    cap: 'Conecta tu PS5, Xbox Series o Switch 2 con una capturadora y juega a pantalla completa. La app de captura, Playnido Capture, viene incluida.',
    rpTag: 'Remote Play', rpT: 'Sin aparatos extra',
    rp: '¿No tienes capturadora? Juega a tu PS5 o Xbox Series por la red de tu casa. Se configura una vez y listo.',
    padK: 'Hecho para el mando', padT: 'Guarda el ratón.',
    padS: 'Funciona con mandos de Xbox, PlayStation y Switch sin configurar nada. Cada pantalla está hecha para el mando, con teclado en pantalla cuando hay que escribir.',
    p1T: 'Pulsa y juega', p1: 'Elige un juego y pulsa A. Los instalados se abren al momento; los que tienes sin instalar están a un botón.',
    p2T: 'Toca para el menú rápido', p2: 'Toca el botón central en cualquier juego para ver amigos, música, volumen, wifi, Bluetooth y más, sin salir de él.',
    p3T: 'Mantén para volver', p3: 'Mantén el botón central para volver a Playnido, donde lo dejaste, desde un juego o desde tu consola.',
    moreT: 'Y más',
    m1T: 'Modo consola', m1: 'Arranca directamente en Playnido y aparta las demás ventanas.',
    m2T: 'Modo escritorio', m2: 'Solo un launcher. Todo lo demás se queda como está.',
    m3T: 'Mezclador de volumen', m3: 'Por app, y control de ventanas, desde el menú rápido.',
    m4T: 'Funciona sin internet', m4: 'Tus juegos, consolas y apps siguen funcionando sin conexión.',
    m5T: 'Tu avatar', m5: 'Dibújalo tú en el creador de avatares. Se hace en la app, sin fotos.',
    m6T: 'Actualizaciones de Steam', m6: 'Las sigue y te avisa con un sonido cuando acaban.',
    m7T: '11 idiomas', m7: 'Incluidos chino, japonés, coreano y turco, con los precios de tu país.',
    m8T: 'Se actualiza solo', m8: 'Las versiones nuevas se instalan en un minuto, sin perder tus cuentas ni tus ajustes.',
    faqT: 'Preguntas',
    q1: '¿Cuesta algo?', a1: 'No. Playnido es gratis, sin anuncios, sin suscripciones y sin funciones de pago. Algunos enlaces de tiendas llevan un código de afiliado: si compras, la tienda puede pagar a Playnido una pequeña comisión, sin que a ti te cueste más. Puedes quitarlo en Ajustes.',
    q2: '¿Necesito una cuenta?', a2: 'No. Los juegos instalados aparecen solos. Conectar tus cuentas de tiendas y consolas es opcional y añade los juegos que tienes sin instalar, las horas, los logros y los amigos. Se quedan en tu PC y puedes desconectarlas cuando quieras.',
    q3: 'Windows dice «Windows protegió su PC»', a3: 'Playnido es nuevo y aún no tiene firma de código, así que SmartScreen puede avisarte la primera vez. Elige <i>Más información → Ejecutar de todas formas</i>.',
    q4: '¿Qué necesito para las consolas?', a4: 'Para jugar con capturadora, solo la capturadora: la app de captura viene incluida. Para Remote Play, una PS5 o Xbox Series en la misma red.',
    q5: '¿Funciona sin internet?', a5: 'Sí. Tus juegos, tus consolas y tus apps instaladas funcionan sin conexión. Lo que necesita internet, como la tienda, las noticias o los amigos, enseña lo que guardó la última vez.',
    q6: '¿Cómo se actualiza?', a6: 'Solo: cuando hay una versión nueva, Playnido te avisa y la instala en un minuto. También puedes mirarlo en Ajustes › Actualizaciones.',
    howT: 'Cómo funciona',
    h1i: 'Playnido funciona en tu PC y no necesita cuenta. Solo los amigos de Playnido y Ideas y problemas, que son opcionales, usan el servidor de Playnido (lo explica la <a href="privacy.html">política de privacidad</a>).',
    h2i: 'Es gratis: sin anuncios, sin suscripciones, sin funciones de pago.',
    h3i: 'Las cuentas que conectas (tiendas, consolas) se quedan en tu PC y puedes desconectarlas cuando quieras.',
    h4i: 'Algunos enlaces de tiendas que abres desde Playnido llevan un código de afiliado: si compras, la tienda puede pagar a Playnido una pequeña comisión, sin que a ti te cueste más. Puedes quitarlo en Ajustes.',
    nsT: 'Amigos de Nintendo Switch',
    ns: 'Si quieres, Playnido puede enseñarte tus amigos de Nintendo Switch y a qué juegan, lo mismo que ves en la consola. Para eso usa el servicio <a href="https://github.com/samuelthomas2774/nxapi-znca-api">nxapi-znca-api</a>. Playnido te lo explica y te pide confirmación antes de que inicies sesión con tu cuenta Nintendo. Los detalles están en la <a href="privacy.html">política de privacidad</a>.',
    endT: 'Toma el mando.', dlFree: 'Gratis · Windows 10 / 11 · 64 bits',
    fPriv: 'Privacidad', fTerms: 'Condiciones', fContact: 'Contacto',
    fDisc: 'Playnido no está afiliado, respaldado ni patrocinado por Nintendo, Sony, Microsoft, Valve ni ninguna otra empresa mencionada. Todas las marcas pertenecen a sus dueños. Las capturas muestran portadas de juegos que pertenecen a sus editores.'
  };
  var ATTR = {
    en: { title: 'Playnido · Your PC, as a console', play: 'Play the trailer', video: 'Playnido trailer', sections: 'Sections', main: 'Main', legal: 'Legal' },
    es: { title: 'Playnido · Tu PC, como una consola', play: 'Ver el tráiler', video: 'Tráiler de Playnido', sections: 'Secciones', main: 'Principal', legal: 'Legal' }
  };

  // el inglés es lo que ya está en la página
  var EN = {};
  $$('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); if (!(k in EN)) EN[k] = el.innerHTML; });

  function setLang(l) {
    var d = l === 'es' ? ES : EN, a = ATTR[l] || ATTR.en;
    $$('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); if (d[k] != null) el.innerHTML = d[k]; });
    document.documentElement.lang = l;
    document.title = a.title;
    var pb = $('.play'); if (pb) pb.setAttribute('aria-label', a.play);
    var v = $('#trailer'); if (v) v.setAttribute('aria-label', a.video);
    var tl = $('[role=tablist]'); if (tl) tl.setAttribute('aria-label', a.sections);
    var mn = $('.top nav'); if (mn) mn.setAttribute('aria-label', a.main);
    $$('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l)); });
    try { localStorage.setItem('pnLang', l); } catch (e) {}
  }
  var saved = null; try { saved = localStorage.getItem('pnLang'); } catch (e) {}
  var lang = saved || (/^es\b/i.test(navigator.language || '') ? 'es' : 'en');
  if (lang !== 'en') setLang(lang);
  $$('.langs button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });

  // recorrido: pestañas accesibles (flechas, Inicio, Fin), como LB/RB en la app
  var tabs = $$('[role=tab]');
  function select(i, focus) {
    i = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, k) {
      var on = k === i, p = document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      if (p) { p.hidden = !on; p.classList.toggle('in', on); }
    });
    if (focus) tabs[i].focus();
    tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { select(k, false); });
    t.addEventListener('keydown', function (e) {
      var n = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n != null) { e.preventDefault(); select(n, true); }
    });
  });

  // tráiler: se carga solo al pulsar (pesa), y el botón grande se quita
  var tv = $('.tv'), vid = $('#trailer'), pb = $('.play');
  if (tv && vid && pb) {
    vid.controls = false;   // los controles salen al empezar (sin JS se ven siempre)
    pb.addEventListener('click', function () { tv.classList.add('on'); vid.controls = true; vid.preload = 'auto'; var p = vid.play(); if (p && p.catch) p.catch(function () {}); vid.focus(); });
    vid.addEventListener('play', function () { tv.classList.add('on'); vid.controls = true; });
  }
})();
