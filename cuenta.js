// Playnido web: tu cuenta. Entrar (correo y contraseña, o Google con un código), crear la cuenta, y ver tu progreso, tu biblioteca y tus
// amigos (si están en línea, a qué juegan y su progreso). Habla con el servidor de Playnido, lo mismo que la app. La contraseña no sale de
// este navegador: se estira aquí (PBKDF2-SHA256, 210.000 vueltas, con el correo de sal), como en la app, y solo va esa clave.
// La sesión se guarda en este navegador (localStorage) y va en la cabecera Authorization: nunca en cookies.
(function () {
  'use strict';
  var API = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) ? 'http://127.0.0.1:8789' : 'https://playnido.playnido2.workers.dev';
  var LANGS = [['en', 'English'], ['es', 'Español'], ['de', 'Deutsch'], ['fr', 'Français'], ['it', 'Italiano'], ['pt', 'Português'], ['ru', 'Русский'], ['zh', '中文'], ['ja', '日本語'], ['ko', '한국어'], ['tr', 'Türkçe']];
  var EN = {
    title: 'Your account · Playnido', language: 'Language', navHome: 'Home', navAcct: 'Your account', navPriv: 'Privacy', navTerms: 'Terms', navLegal: 'Legal notice',
    signIn: 'Sign in', create: 'Create account', email: 'Email', password: 'Password', user: 'Username',
    userHelp: 'What your friends see. 3 to 16 letters or numbers (also . _ -). It can\'t be changed later.',
    pwHelp: 'At least 8 characters. It never leaves this browser: only a key made from it is sent.',
    news: 'Send me Playnido news by email (optional).',
    age: 'I am 14 or older and I accept the <a href="terms.html">terms</a> and the <a href="privacy.html">privacy policy</a>.',
    goIn: 'Sign in', goCreate: 'Create my account', or: 'or', google: 'Continue with Google', working: 'One moment…',
    forgot: 'Forgot your password? If you linked Google to your account, sign in with Google and change it in the Playnido app.',
    gSteps: 'On your phone or computer, open google.com/device, type this code and choose your Google account:',
    gOpen: 'Open google.com/device', gWait: 'Waiting for Google…', gNew: 'This Google account has no Playnido account yet. Choose your username to create one:',
    cancel: 'Cancel', appHint: 'Your progress, your library and your friends come from the Playnido app on your PC.',
    code: 'Your friend code', copy: 'Copy', copied: 'Copied', signOut: 'Sign out',
    tabSum: 'Progress', tabLib: 'Library', tabFr: 'Friends',
    hoursTotal: 'hours played', achTotal: 'achievements and trophies', achGames: 'in {0} games', psnLevel: 'PlayStation level', gamesN: 'games in your library',
    byPlat: 'Hours by platform', recent: 'Recently played', playingNow: 'Playing now',
    noStatus: 'Open Playnido on your PC with this account and your progress will show up here.',
    libEmpty: 'Your library will show up here a few minutes after you open Playnido on your PC with this account.',
    libOff: 'Only you can see it. You can turn it off in Playnido › your profile › Your library on the web.',
    libUpdated: 'Updated {0}', search: 'Search a game', sortRecent: 'Recently played', sortHours: 'Most played', sortName: 'Name', sortProg: 'Achievements',
    all: 'All', noMatch: 'No games match.', showMore: 'Show more', never: 'Not played yet',
    frAdd: 'Add a friend', frAddHelp: 'Their friend code (PN-1234-5678) or their username', frAddBtn: 'Send request', frSent: 'Request sent.',
    incoming: 'Friend requests', accept: 'Accept', decline: 'Decline', outgoing: 'Waiting for an answer',
    noFriends: 'You have no Playnido friends yet. Share your friend code!', online: 'Online', offline: 'Offline', seen: 'Seen {0}', playing: 'Playing {0}',
    remove: 'Remove friend', removeQ: 'Remove {0} from your friends?', shared: 'Your friends see your hours, your achievements, what you are playing and your latest games.',
    download: 'Download Playnido',
    e_wrong: 'Wrong email or password.', e_rate: 'Too many attempts. Wait a moment and try again.', e_taken: 'That username already exists. Choose another one.',
    e_emailtaken: 'There is already a Playnido account with that email. Sign in with it.', e_login: 'Username: 3 to 16 letters or numbers, no spaces (. _ - also work).',
    e_email: 'That email is not valid. Write it in full, for example name@gmail.com.', e_pwshort: 'The password must have at least 8 characters.',
    e_age: 'To create the account, confirm your age and accept the terms.', e_offline: 'Could not reach the Playnido server. Try again in a while.',
    e_legacy: 'This account still signs in with its username: open the Playnido app and sign in there once.',
    e_nogoogle: 'That Google account is not linked to any Playnido account.', e_denied: 'You cancelled on Google. You can try again.',
    e_expired: 'The code has expired. Try again.', e_glinked: 'That Google account is already linked to another Playnido account.',
    e_google_off: 'Signing in with Google is not available right now.', e_google: 'Google did not answer properly. Try again.', e_ticket: 'Too much time has passed. Try Google again.',
    e_gemailtaken: 'There is already a Playnido account with that Google account\'s email. Sign in with your email and password.',
    e_notfound: 'No one has that code or username.', e_self: 'That\'s you.', e_full: 'You already have the maximum number of friends.', e_pending: 'Too many unanswered requests.',
    e_code: 'Write their friend code (PN-1234-5678) or their username.', e_auth: 'Your session has expired. Sign in again.', e_generic: 'Something went wrong. Try again.'
  };
  var ES = {
    title: 'Tu cuenta · Playnido', language: 'Idioma', navHome: 'Inicio', navAcct: 'Tu cuenta', navPriv: 'Privacidad', navTerms: 'Condiciones', navLegal: 'Aviso legal',
    signIn: 'Entrar', create: 'Crear cuenta', email: 'Correo electrónico', password: 'Contraseña', user: 'Usuario',
    userHelp: 'Lo que ven tus amigos. De 3 a 16 letras o números (también valen . _ -). Luego no se puede cambiar.',
    pwHelp: 'Al menos 8 caracteres. No sale de este navegador: solo se envía una clave hecha con ella.',
    news: 'Quiero recibir las novedades de Playnido por correo (opcional).',
    age: 'Tengo 14 años o más y acepto las <a href="terms.html">condiciones</a> y la <a href="privacy.html">política de privacidad</a>.',
    goIn: 'Entrar', goCreate: 'Crear mi cuenta', or: 'o', google: 'Continuar con Google', working: 'Un momento…',
    forgot: '¿Has olvidado la contraseña? Si vinculaste Google a tu cuenta, entra con Google y cámbiala en la app de Playnido.',
    gSteps: 'En el móvil o en el ordenador, abre google.com/device, escribe este código y elige tu cuenta de Google:',
    gOpen: 'Abrir google.com/device', gWait: 'Esperando a Google…', gNew: 'Esta cuenta de Google aún no tiene cuenta de Playnido. Elige tu usuario para crearla:',
    cancel: 'Cancelar', appHint: 'Tu progreso, tu biblioteca y tus amigos vienen de la app de Playnido de tu PC.',
    code: 'Tu código de amigo', copy: 'Copiar', copied: 'Copiado', signOut: 'Cerrar sesión',
    tabSum: 'Progreso', tabLib: 'Biblioteca', tabFr: 'Amigos',
    hoursTotal: 'horas jugadas', achTotal: 'logros y trofeos', achGames: 'en {0} juegos', psnLevel: 'nivel de PlayStation', gamesN: 'juegos en tu biblioteca',
    byPlat: 'Horas por plataforma', recent: 'Jugado hace poco', playingNow: 'Jugando ahora',
    noStatus: 'Abre Playnido en tu PC con esta cuenta y aquí saldrá tu progreso.',
    libEmpty: 'Tu biblioteca saldrá aquí unos minutos después de abrir Playnido en tu PC con esta cuenta.',
    libOff: 'Solo la ves tú. Se puede quitar en Playnido › tu perfil › Tu biblioteca en la web.',
    libUpdated: 'Actualizada {0}', search: 'Buscar un juego', sortRecent: 'Jugados hace poco', sortHours: 'Más jugados', sortName: 'Nombre', sortProg: 'Logros',
    all: 'Todos', noMatch: 'Ningún juego coincide.', showMore: 'Ver más', never: 'Aún sin jugar',
    frAdd: 'Agregar a un amigo', frAddHelp: 'Su código de amigo (PN-1234-5678) o su usuario', frAddBtn: 'Enviar solicitud', frSent: 'Solicitud enviada.',
    incoming: 'Solicitudes de amistad', accept: 'Aceptar', decline: 'Rechazar', outgoing: 'Esperando respuesta',
    noFriends: 'Aún no tienes amigos de Playnido. ¡Comparte tu código de amigo!', online: 'En línea', offline: 'Desconectado', seen: 'Visto {0}', playing: 'Jugando a {0}',
    remove: 'Quitar de amigos', removeQ: '¿Quitar a {0} de tus amigos?', shared: 'Tus amigos ven tus horas, tus logros, a qué juegas y tus últimos juegos.',
    download: 'Descargar Playnido',
    e_wrong: 'Correo o contraseña incorrectos.', e_rate: 'Demasiados intentos seguidos. Espera un poco y vuelve a probar.', e_taken: 'Ese usuario ya existe. Elige otro.',
    e_emailtaken: 'Ya hay una cuenta de Playnido con ese correo. Entra con él.', e_login: 'El usuario: de 3 a 16 letras o números, sin espacios (también valen . _ -).',
    e_email: 'Ese correo no vale. Escríbelo entero, por ejemplo: nombre@gmail.com.', e_pwshort: 'La contraseña tiene que tener al menos 8 caracteres.',
    e_age: 'Para crear la cuenta, confirma tu edad y acepta las condiciones.', e_offline: 'No hay conexión con el servidor de Playnido. Inténtalo en un rato.',
    e_legacy: 'Esta cuenta aún entra con su usuario: abre la app de Playnido y entra allí una vez.',
    e_nogoogle: 'Esa cuenta de Google no está vinculada a ninguna cuenta de Playnido.', e_denied: 'Has cancelado en Google. Si quieres, prueba otra vez.',
    e_expired: 'El código ha caducado. Prueba otra vez.', e_glinked: 'Esa cuenta de Google ya está vinculada a otra cuenta de Playnido.',
    e_google_off: 'Entrar con Google no está disponible ahora mismo.', e_google: 'Google no ha respondido bien. Prueba otra vez.', e_ticket: 'Ha pasado demasiado tiempo. Vuelve a probar con Google.',
    e_gemailtaken: 'Ya hay una cuenta de Playnido con el correo de esa cuenta de Google. Entra con tu correo y tu contraseña.',
    e_notfound: 'No hay nadie con ese código o usuario.', e_self: 'Ese eres tú.', e_full: 'Ya tienes el máximo de amigos.', e_pending: 'Tienes demasiadas solicitudes sin contestar.',
    e_code: 'Escribe su código de amigo (PN-1234-5678) o su usuario.', e_auth: 'Tu sesión ha caducado. Vuelve a entrar.', e_generic: 'No se ha podido. Inténtalo otra vez.'
  };
  var PLAT = { pc: 'PC', ps5: 'PS5', ps4: 'PS4', ps3: 'PS3', vita: 'PS Vita', psp: 'PSP', xbox: 'Xbox', switch: 'Switch', switch2: 'Switch 2' };
  var STORE = { steam: 'Steam', epic: 'Epic Games', gog: 'GOG', xbox: 'Xbox', ea: 'EA app', ubisoft: 'Ubisoft Connect', uplay: 'Ubisoft Connect', battlenet: 'Battle.net', bnet: 'Battle.net', amazon: 'Amazon Games', itch: 'itch.io', rockstar: 'Rockstar', riot: 'Riot', custom: 'PC' };
  var TROPHY = [['platinum', '#b8d4ff'], ['gold', '#f2c94c'], ['silver', '#c9d1db'], ['bronze', '#d08a52']];
  var ON_MS = 12 * 60e3;   // (en línea: su Playnido ha dado señales en los últimos 12 minutos, como en la app)

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var lang = 'en', D = EN, extra = {};
  function t(k, a) { var s = (D[k] != null ? D[k] : EN[k] != null ? EN[k] : k); if (a !== undefined) s = s.replace('{0}', a); return s; }
  var S = { tok: null, view: 'sum', f: null, lib: null, q: '', sort: 'recent', plat: '', shown: 120, open: {}, mode: location.hash === '#create' ? 'create' : 'in', g: null };
  try { S.tok = JSON.parse(localStorage.getItem('pnAcct') || 'null'); } catch (e) {}
  if (typeof S.tok !== 'string') S.tok = null;

  // ---------- idioma (el mismo que la portada: pnLang) ----------
  function pickLang() {
    var saved = null; try { saved = localStorage.getItem('pnLang'); } catch (e) {}
    var ok = LANGS.map(function (x) { return x[0]; });
    if (saved && ok.indexOf(saved) >= 0) return saved;
    var ls = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < ls.length; i++) { var c = String(ls[i]).slice(0, 2).toLowerCase(); if (ok.indexOf(c) >= 0) return c; }
    return 'en';
  }
  function setLang(l, save) {
    lang = l;
    var apply = function () {
      D = l === 'es' ? ES : l === 'en' ? EN : Object.assign({}, EN, extra[l] || {});
      document.documentElement.lang = l; document.title = t('title');
      Array.prototype.forEach.call(document.querySelectorAll('[data-k]'), function (el) { el.textContent = t(el.getAttribute('data-k')); });
      $('#lang').value = l; $('#lang').setAttribute('aria-label', t('language')); render();
    };
    if (save) try { localStorage.setItem('pnLang', l); } catch (e) {}
    if (l === 'en' || l === 'es' || extra[l]) return apply();
    fetch('l10n/' + l + '.json').then(function (r) { return r.json(); }).then(function (j) { extra[l] = (j && j.acct) || {}; apply(); }).catch(function () { extra[l] = {}; apply(); });
  }

  // ---------- servidor ----------
  async function call(method, path, body, useTok) {
    var h = { 'content-type': 'application/json' };
    if (useTok !== false && S.tok) h.authorization = 'Bearer ' + S.tok;
    var r;
    try { r = await fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store', referrerPolicy: 'no-referrer' }); }
    catch (e) { var o = new Error('offline'); o.code = 'offline'; throw o; }
    var j = {}; try { j = await r.json(); } catch (e) {}
    if (!r.ok) {
      var x = new Error(j.error || 'generic'); x.code = j.error || 'generic'; x.status = r.status; x.j = j;
      if (r.status === 401 && useTok !== false && S.tok) { setTok(null); x.code = 'auth'; }
      throw x;
    }
    return j;
  }
  function setTok(tk) { S.tok = tk; S.f = null; S.lib = null; try { if (tk) localStorage.setItem('pnAcct', JSON.stringify(tk)); else localStorage.removeItem('pnAcct'); } catch (e) {} }
  async function pwKey(email, pw) {
    var enc = new TextEncoder();
    var k = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    var bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode('playnido|' + email.trim().toLowerCase()), iterations: 210000, hash: 'SHA-256' }, k, 256);
    return Array.prototype.map.call(new Uint8Array(bits), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  var errMsg = function (e) { var k = 'e_' + ((e && e.code) || 'generic'); return D[k] || EN[k] || t('e_generic'); };

  // ---------- formato ----------
  var nf = function (n) { try { return new Intl.NumberFormat(lang).format(n); } catch (e) { return String(n); } };
  var hours = function (min) { min = Math.round(min || 0); if (min > 0 && min < 60) return nf(min) + ' min'; var h = min / 60; return nf(h >= 10 ? Math.round(h) : Math.round(h * 10) / 10) + ' h'; };
  function ago(ts) {
    if (ts > 0 && ts < 1e11) ts *= 1000;   // (la app guarda cuándo jugaste en segundos; el servidor, sus fechas en milisegundos)
    var s = Math.round((ts - Date.now()) / 1000), a = Math.abs(s), u = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    try { var rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }); for (var i = 0; i < u.length; i++) if (a >= u[i][1]) return rtf.format(Math.round(s / u[i][1]), u[i][0]); return rtf.format(0, 'minute'); }
    catch (e) { return new Date(ts).toLocaleString(); }
  }
  var https = function (u) { return typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : null; };
  function avatar(f) {
    if (f && typeof f.avatar === 'string' && window.PNAV && PNAV.valid(f.avatar)) return PNAV.url(f.avatar);
    if (f && /^https:\/\/api\.dicebear\.com\/9\.x\/(lorelei|notionists)\/svg\?[\w=&,%.-]+$/.test(f.avatar || '')) return f.avatar;
    var n = String((f && f.name) || '?').trim().charAt(0).toUpperCase() || '?';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#1d2638"/><text x="50" y="66" font-size="46" text-anchor="middle" fill="#a9c1ff" font-family="sans-serif" font-weight="700">' + esc(n) + '</text></svg>');
  }
  var platN = function (p) { return PLAT[p] || String(p).toUpperCase(); };
  var trophies = function (e) { return e ? '<div class="tro">' + TROPHY.filter(function (x) { return e[x[0]]; }).map(function (x) { return '<span><i style="background:' + x[1] + '"></i>' + nf(e[x[0]]) + '</span>'; }).join('') + '</div>' : ''; };
  function gameCard(g, now) {
    var img = https(g.i), a = g.a, pct = a && a[1] ? Math.round(a[0] / a[1] * 100) : null;
    var plats = (g.p || []).map(platN).join(' · ') + (g.s && STORE[g.s] && (g.p || []).indexOf('pc') >= 0 ? ' · ' + STORE[g.s] : '');
    return '<div class="game">' + (img ? '<img class="cov" src="' + esc(img) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<div class="nocov">' + esc(String(g.n || '?').charAt(0)) + '</div>') +
      '<div class="gi"><b>' + esc(g.n) + '</b><small>' + esc(plats) + '</small><small>' + (now ? '<span class="dot dnow"></span>' + esc(t('playingNow')) : g.m ? esc(hours(g.m)) + (g.l ? ' · ' + esc(ago(g.l)) : '') : esc(t('never'))) + '</small>' +
      (pct != null ? '<div class="bar" title="' + a[0] + ' / ' + a[1] + '"><i style="width:' + pct + '%"></i></div><small>' + nf(a[0]) + ' / ' + nf(a[1]) + ' · ' + pct + ' %</small>' : '') + trophies(g.t) + '</div></div>';
  }

  // ---------- pantallas ----------
  function render() {
    var app = $('#app'); if (!app) return;
    if (!S.tok) return renderAuth(app);
    if (!S.f) { app.innerHTML = '<p class="muted"><span class="spin"></span>' + esc(t('working')) + '</p>'; return; }
    renderHome(app);
  }
  function renderAuth(app) {
    if (S.g) return renderGoogle(app);
    var cr = S.mode === 'create';
    app.innerHTML = '<div class="auth"><div class="tabs" role="tablist"><button type="button" role="tab" data-mode="in" aria-selected="' + !cr + '">' + esc(t('signIn')) + '</button><button type="button" role="tab" data-mode="create" aria-selected="' + cr + '">' + esc(t('create')) + '</button></div>' +
      '<form class="card" id="form" novalidate>' +
      (cr ? '<label class="f" for="u">' + esc(t('user')) + '</label><input class="in" id="u" autocomplete="username" maxlength="16" spellcheck="false" autocapitalize="off"><p class="help">' + esc(t('userHelp')) + '</p>' : '') +
      '<label class="f" for="em">' + esc(t('email')) + '</label><input class="in" id="em" type="email" autocomplete="email" maxlength="120" spellcheck="false" autocapitalize="off">' +
      '<label class="f" for="pw">' + esc(t('password')) + '</label><input class="in" id="pw" type="password" autocomplete="' + (cr ? 'new-password' : 'current-password') + '" maxlength="200">' +
      (cr ? '<p class="help">' + esc(t('pwHelp')) + '</p><label class="chk"><input type="checkbox" id="news"><span>' + esc(t('news')) + '</span></label><label class="chk"><input type="checkbox" id="age"><span>' + t('age') + '</span></label>' : '') +
      '<p class="msg" id="msg" role="alert"></p><div class="row"><button class="b1" type="submit" id="go">' + esc(t(cr ? 'goCreate' : 'goIn')) + '</button></div>' +
      '<div class="or">' + esc(t('or')) + '</div><button class="b2" type="button" id="gg">' + esc(t('google')) + '</button>' +
      (cr ? '' : '<p class="tip">' + esc(t('forgot')) + '</p>') + '</form><p class="note">' + esc(t('appHint')) + ' <a href="./">' + esc(t('download')) + '</a></p></div>';
    Array.prototype.forEach.call(app.querySelectorAll('[data-mode]'), function (b) { b.onclick = function () { S.mode = b.getAttribute('data-mode'); render(); }; });
    $('#form').onsubmit = function (ev) { ev.preventDefault(); submit(cr); };
    $('#gg').onclick = googleStart;
    var first = $(cr ? '#u' : '#em'); if (first) first.focus();
  }
  async function submit(cr) {
    var msg = $('#msg'), go = $('#go'), em = $('#em').value.trim(), pw = $('#pw').value, u = cr ? $('#u').value.trim() : '';
    var fail = function (k) { msg.className = 'msg'; msg.textContent = typeof k === 'string' ? t('e_' + k) : errMsg(k); };
    if (cr && !/^[A-Za-z0-9][A-Za-z0-9._-]{2,15}$/.test(u)) return fail('login');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return fail(cr ? 'email' : 'wrong');
    if (pw.length < (cr ? 8 : 1)) return fail(cr ? 'pwshort' : 'wrong');
    if (cr && !$('#age').checked) return fail('age');
    go.disabled = true; msg.className = 'msg ok'; msg.innerHTML = '<span class="spin"></span>' + esc(t('working'));
    try {
      var key = await pwKey(em, pw), r;
      if (cr) {
        if (!(await call('POST', '/v1/account/free', { login: u, v: 1 }, false)).free) throw Object.assign(new Error('taken'), { code: 'taken' });
        var av = ''; try { av = window.PNAV ? PNAV.encode(PNAV.random()) : ''; } catch (e) {}
        r = await call('POST', '/v1/account', { v: 1, user: u, email: em, key: key, news: $('#news').checked === true, avatar: av || undefined }, false);
      } else r = await call('POST', '/v1/login', { email: em, key: key }, false);
      setTok(r.id + '.' + r.secret); S.view = 'sum'; render(); load();
    } catch (e) { go.disabled = false; fail(e); }
  }
  // Google: el mismo código que en la app (google.com/device). Si esa cuenta de Google no tiene cuenta de Playnido, se crea con un usuario
  async function googleStart() {
    var msg = $('#msg');
    try { var r = await call('POST', '/v1/google/start', {}, false); S.g = { device: r.device, code: r.code, url: r.url, every: (r.interval || 5) * 1000, until: Date.now() + (r.expires || 1800) * 1000, ticket: null, err: '' }; render(); googlePoll(S.g); }
    catch (e) { if (msg) { msg.className = 'msg'; msg.textContent = errMsg(e); } }
  }
  async function googlePoll(g) {
    while (S.g === g && !g.ticket && Date.now() < g.until) {
      await new Promise(function (res) { setTimeout(res, g.every); });
      if (S.g !== g) return;
      try {
        var r = await call('POST', '/v1/google/poll', { device: g.device }, false);
        if (r.pending) { if (r.slow) g.every += 5000; continue; }
        if (r.id && r.secret) { S.g = null; setTok(r.id + '.' + r.secret); S.view = 'sum'; render(); load(); return; }
      } catch (e) {
        if (e.code === 'nogoogle' && e.j && e.j.ticket) { g.ticket = e.j.ticket; render(); return; }
        if (e.code === 'offline') continue;
        g.err = errMsg(e); g.until = 0; render(); return;
      }
    }
    if (S.g === g && !g.ticket && !g.err) { g.err = t('e_expired'); render(); }
  }
  function renderGoogle(app) {
    var g = S.g;
    if (g.ticket) {
      app.innerHTML = '<div class="auth"><form class="card" id="form" novalidate><p>' + esc(t('gNew')) + '</p><label class="f" for="u">' + esc(t('user')) + '</label><input class="in" id="u" maxlength="16" spellcheck="false" autocapitalize="off"><p class="help">' + esc(t('userHelp')) + '</p>' +
        '<label class="chk"><input type="checkbox" id="news"><span>' + esc(t('news')) + '</span></label><label class="chk"><input type="checkbox" id="age"><span>' + t('age') + '</span></label>' +
        '<p class="msg" id="msg" role="alert"></p><div class="row"><button class="b1" type="submit" id="go">' + esc(t('goCreate')) + '</button><button class="b2" type="button" id="cx">' + esc(t('cancel')) + '</button></div></form></div>';
      $('#u').focus();
      $('#cx').onclick = function () { S.g = null; render(); };
      $('#form').onsubmit = async function (ev) {
        ev.preventDefault();
        var msg = $('#msg'), u = $('#u').value.trim();
        if (!/^[A-Za-z0-9][A-Za-z0-9._-]{2,15}$/.test(u)) { msg.textContent = t('e_login'); return; }
        if (!$('#age').checked) { msg.textContent = t('e_age'); return; }
        $('#go').disabled = true;
        try {
          var av = ''; try { av = window.PNAV ? PNAV.encode(PNAV.random()) : ''; } catch (e) {}
          var r = await call('POST', '/v1/google/create', { ticket: g.ticket, user: u, news: $('#news').checked === true, avatar: av || undefined }, false);
          S.g = null; setTok(r.id + '.' + r.secret); S.view = 'sum'; render(); load();
        } catch (e) { $('#go').disabled = false; msg.textContent = e.code === 'emailtaken' ? t('e_gemailtaken') : errMsg(e); if (e.code === 'ticket') { S.g = null; setTimeout(render, 2500); } }
      };
      return;
    }
    app.innerHTML = '<div class="auth"><div class="card"><p>' + esc(t('gSteps')) + '</p><div class="gcode">' + esc(g.code) + '</div>' +
      '<div class="row" style="justify-content:center;margin-top:8px"><a class="b1" href="' + esc(https(g.url) || 'https://www.google.com/device') + '" target="_blank" rel="noopener noreferrer">' + esc(t('gOpen')) + '</a><button class="b2" type="button" id="cx">' + esc(t('cancel')) + '</button></div>' +
      (g.err ? '<p class="msg" role="alert">' + esc(g.err) + '</p>' : '<p class="tip"><span class="spin"></span>' + esc(t('gWait')) + '</p>') + '</div></div>';
    $('#cx').onclick = function () { S.g = null; render(); };
  }

  // ---------- tu cuenta ----------
  async function load() {
    if (!S.tok) return;
    try {
      var r = await Promise.all([call('GET', '/v1/friends?me=1'), call('GET', '/v1/me/lib').catch(function (e) { if (e.code === 'auth') throw e; return { lib: null, t: 0 }; })]);
      S.f = r[0]; S.lib = r[1]; render();
    } catch (e) { if (!S.tok) return render(); if (!S.f) $('#app').innerHTML = '<p class="msg">' + esc(errMsg(e)) + '</p>'; }
  }
  function renderHome(app) {
    var f = S.f, me = f.me || {}, st = me.status || null, games = (S.lib && S.lib.lib && S.lib.lib.games) || [];
    var inc = f.incoming || [];
    app.innerHTML = '<div class="me"><img class="av" src="' + esc(avatar(me)) + '" alt=""><div class="grow"><h1>' + esc(me.name) + '</h1><div class="code">' + esc(t('code')) + ': <span id="code">' + esc(me.code) + '</span> <button class="b2 sm" type="button" id="cp">' + esc(t('copy')) + '</button></div></div>' +
      '<button class="b2 sm" type="button" id="out">' + esc(t('signOut')) + '</button></div>' +
      '<div class="tabs" role="tablist">' + [['sum', t('tabSum'), ''], ['lib', t('tabLib'), games.length ? nf(games.length) : ''], ['fr', t('tabFr'), (f.friends || []).length ? nf(f.friends.length) + (inc.length ? ' +' + inc.length : '') : (inc.length ? '+' + inc.length : '')]].map(function (x) {
        return '<button type="button" role="tab" data-v="' + x[0] + '" aria-selected="' + (S.view === x[0]) + '">' + esc(x[1]) + (x[2] ? '<span class="n">' + esc(x[2]) + '</span>' : '') + '</button>'; }).join('') + '</div><div id="pane"></div>';
    Array.prototype.forEach.call(app.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { S.view = b.getAttribute('data-v'); S.shown = 120; render(); }; });
    $('#cp').onclick = function () { try { navigator.clipboard.writeText(me.code); $('#cp').textContent = t('copied'); } catch (e) {} };
    $('#out').onclick = async function () { try { await call('POST', '/v1/logout', {}); } catch (e) {} setTok(null); render(); };
    var pane = $('#pane');
    if (S.view === 'lib') return paneLib(pane, games);
    if (S.view === 'fr') return paneFr(pane, f);
    paneSum(pane, st, games.length);
  }
  function statBlock(st, nGames) {
    var h = st && st.hours ? Object.keys(st.hours).reduce(function (s, k) { return s + (st.hours[k] || 0); }, 0) : 0;
    var out = '<div class="stats"><div class="stat"><b>' + esc(hours(h)) + '</b><span>' + esc(t('hoursTotal')) + '</span></div>';
    if (st && st.ach) out += '<div class="stat"><b>' + nf(st.ach.cur || 0) + '</b><span>' + esc(t('achTotal')) + '</span><small>' + esc(t('achGames', nf(st.ach.games || 0))) + '</small></div>';
    if (st && st.psn && st.psn.level) out += '<div class="stat"><b>' + nf(st.psn.level) + '</b><span>' + esc(t('psnLevel')) + '</span>' + trophies(st.psn.earned) + '</div>';
    if (nGames) out += '<div class="stat"><b>' + nf(nGames) + '</b><span>' + esc(t('gamesN')) + '</span></div>';
    return out + '</div>';
  }
  function platBars(st) {
    var hs = st && st.hours ? Object.keys(st.hours).map(function (k) { return [k, st.hours[k] || 0]; }).filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; }) : [];
    if (!hs.length) return '';
    var max = hs[0][1];
    return '<h2 class="sec">' + esc(t('byPlat')) + '</h2><div class="plats">' + hs.map(function (x) { return '<div class="pl"><span>' + esc(platN(x[0])) + '</span><div class="bar"><i style="width:' + Math.max(2, Math.round(x[1] / max * 100)) + '%"></i></div><span>' + esc(hours(x[1])) + '</span></div>'; }).join('') + '</div>';
  }
  var recentGames = function (st) { return (st && st.recent || []).map(function (r) { return { n: r.title, i: r.img, p: r.plats, m: r.min, l: r.last, s: r.store, a: r.ach && r.ach.total ? [r.ach.cur || 0, r.ach.total] : null }; }); };
  function paneSum(pane, st, nGames) {
    if (!st) { pane.innerHTML = statBlock(null, nGames) + '<p class="empty">' + esc(t('noStatus')) + '</p>'; return; }
    var rec = recentGames(st);
    pane.innerHTML = statBlock(st, nGames) + platBars(st) + (rec.length ? '<h2 class="sec">' + esc(t('recent')) + '</h2><div class="games">' + rec.map(function (g) { return gameCard(g); }).join('') + '</div>' : '') + '<p class="note">' + esc(t('shared')) + '</p>';
  }
  function paneLib(pane, games) {
    if (!games.length) { pane.innerHTML = '<p class="empty">' + esc(t('libEmpty')) + '</p><p class="note">' + esc(t('libOff')) + '</p>'; return; }
    var plats = {}; games.forEach(function (g) { (g.p || []).forEach(function (p) { plats[p] = (plats[p] || 0) + 1; }); });
    pane.innerHTML = '<div class="tools"><input class="in" id="q" type="search" placeholder="' + esc(t('search')) + '" value="' + esc(S.q) + '" aria-label="' + esc(t('search')) + '">' +
      '<select class="in" id="sort" style="flex:none;width:auto" aria-label="Sort">' + [['recent', 'sortRecent'], ['hours', 'sortHours'], ['name', 'sortName'], ['prog', 'sortProg']].map(function (x) { return '<option value="' + x[0] + '"' + (S.sort === x[0] ? ' selected' : '') + '>' + esc(t(x[1])) + '</option>'; }).join('') + '</select></div>' +
      '<div class="pchips">' + [['', t('all') + ' · ' + nf(games.length)]].concat(Object.keys(plats).sort(function (a, b) { return plats[b] - plats[a]; }).map(function (p) { return [p, platN(p) + ' · ' + nf(plats[p])]; })).map(function (x) {
        return '<button type="button" data-p="' + esc(x[0]) + '" aria-pressed="' + (S.plat === x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div><div id="glist"></div>' +
      '<p class="note">' + (S.lib.t ? esc(t('libUpdated', ago(S.lib.t))) + ' · ' : '') + esc(t('libOff')) + '</p>';
    var draw = function () {
      var q = S.q.trim().toLowerCase(), L = games.filter(function (g) { return (!S.plat || (g.p || []).indexOf(S.plat) >= 0) && (!q || String(g.n).toLowerCase().indexOf(q) >= 0); });
      var prog = function (g) { return g.a && g.a[1] ? g.a[0] / g.a[1] : -1; };
      L.sort(S.sort === 'hours' ? function (a, b) { return (b.m || 0) - (a.m || 0); } : S.sort === 'name' ? function (a, b) { return String(a.n).localeCompare(String(b.n), lang); }
        : S.sort === 'prog' ? function (a, b) { return prog(b) - prog(a); } : function (a, b) { return (b.l || 0) - (a.l || 0) || (b.m || 0) - (a.m || 0); });
      var gl = $('#glist');
      gl.innerHTML = L.length ? '<div class="games">' + L.slice(0, S.shown).map(function (g) { return gameCard(g); }).join('') + '</div>' + (L.length > S.shown ? '<button class="b2 morebtn" type="button" id="more">' + esc(t('showMore')) + '</button>' : '') : '<p class="empty">' + esc(t('noMatch')) + '</p>';
      var mo = $('#more'); if (mo) mo.onclick = function () { S.shown += 120; draw(); };
    };
    $('#q').oninput = function (e) { S.q = e.target.value; S.shown = 120; draw(); };
    $('#sort').onchange = function (e) { S.sort = e.target.value; draw(); };
    Array.prototype.forEach.call(pane.querySelectorAll('[data-p]'), function (b) { b.onclick = function () { S.plat = b.getAttribute('data-p'); S.shown = 120; paneLib(pane, games); }; });
    draw();
  }
  var online = function (fr) { return Date.now() - (fr.seen || 0) < ON_MS; };
  var playingOf = function (fr) { return online(fr) && fr.status && fr.status.playing && fr.status.playing.title ? fr.status.playing : null; };
  function paneFr(pane, f) {
    var list = (f.friends || []).slice().sort(function (a, b) { return (playingOf(b) ? 2 : online(b) ? 1 : 0) - (playingOf(a) ? 2 : online(a) ? 1 : 0) || (b.seen || 0) - (a.seen || 0) || String(a.name).localeCompare(String(b.name)); });
    var h = '';
    if ((f.incoming || []).length) h += '<h2 class="sec">' + esc(t('incoming')) + '</h2><div class="frs">' + f.incoming.map(function (r) {
      return '<div class="req"><img class="av" style="width:44px;height:44px;border-radius:50%" src="' + esc(avatar(r)) + '" alt=""><div class="who"><b>' + esc(r.name) + '</b></div><button class="b1 sm" type="button" data-ans="' + esc(r.id) + '|1">' + esc(t('accept')) + '</button><button class="b2 sm" type="button" data-ans="' + esc(r.id) + '|0">' + esc(t('decline')) + '</button></div>'; }).join('') + '</div>';
    h += '<form class="card" id="addf" style="margin-top:22px" novalidate><label class="f" for="fc" style="margin-top:0">' + esc(t('frAdd')) + '</label><div class="row" style="margin-top:0"><input class="in" id="fc" style="flex:1;min-width:200px" placeholder="' + esc(t('frAddHelp')) + '" maxlength="40" spellcheck="false" autocapitalize="off"><button class="b1" type="submit">' + esc(t('frAddBtn')) + '</button></div><p class="msg" id="fmsg" role="alert"></p></form>';
    h += '<h2 class="sec">' + esc(t('tabFr')) + '</h2>' + (list.length ? '<div class="frs">' + list.map(function (fr) {
      var pl = playingOf(fr), on = online(fr), st = fr.status || {}, tot = st.hours ? Object.keys(st.hours).reduce(function (s, k) { return s + (st.hours[k] || 0); }, 0) : 0;
      var line = pl ? t('playing', pl.title) : on ? t('online') : fr.seen ? t('seen', ago(fr.seen)) : t('offline');
      var open = !!S.open[fr.id];
      return '<button class="fr" type="button" data-fr="' + esc(fr.id) + '" aria-expanded="' + open + '"><img class="av" src="' + esc(avatar(fr)) + '" alt=""><div class="who"><b>' + esc(fr.name) + '</b><small><span class="dot' + (pl ? ' dnow' : on ? ' don' : '') + '"></span>' + esc(line) + '</small></div>' +
        '<div class="side">' + (tot ? esc(hours(tot)) : '') + (st.ach && st.ach.cur ? '<br>' + nf(st.ach.cur) + ' 🏆' : '') + '</div></button>' + (open ? '<div class="frd">' + frDetail(fr) + '</div>' : '');
    }).join('') + '</div>' : '<p class="empty">' + esc(t('noFriends')) + '</p>');
    if ((f.outgoing || []).length) h += '<h2 class="sec">' + esc(t('outgoing')) + '</h2><div class="frs">' + f.outgoing.map(function (r) { return '<div class="req"><img class="av" style="width:44px;height:44px;border-radius:50%" src="' + esc(avatar(r)) + '" alt=""><div class="who"><b>' + esc(r.name) + '</b></div></div>'; }).join('') + '</div>';
    pane.innerHTML = h;
    Array.prototype.forEach.call(pane.querySelectorAll('[data-fr]'), function (b) { b.onclick = function () { var id = b.getAttribute('data-fr'); S.open[id] = !S.open[id]; paneFr(pane, S.f); }; });
    Array.prototype.forEach.call(pane.querySelectorAll('[data-ans]'), function (b) { b.onclick = async function () { var p = b.getAttribute('data-ans').split('|'); b.disabled = true; try { await call('POST', '/v1/friends/answer', { id: p[0], accept: p[1] === '1' }); } catch (e) {} load(); }; });
    Array.prototype.forEach.call(pane.querySelectorAll('[data-rm]'), function (b) { b.onclick = async function (ev) {
      ev.stopPropagation(); var id = b.getAttribute('data-rm'), fr = (S.f.friends || []).filter(function (x) { return x.id === id; })[0];
      if (!fr || !window.confirm(t('removeQ', fr.name))) return;
      try { await call('POST', '/v1/friends/remove', { id: id }); } catch (e) {} load(); }; });
    $('#addf').onsubmit = async function (ev) {
      ev.preventDefault(); var c = $('#fc').value.trim(), m = $('#fmsg'); if (!c) { m.textContent = t('e_code'); return; }
      try { await call('POST', '/v1/friends/add', { code: c }); m.className = 'msg ok'; m.textContent = t('frSent'); $('#fc').value = ''; load(); }
      catch (e) { m.className = 'msg'; m.textContent = errMsg(e); }
    };
  }
  function frDetail(fr) {
    var st = fr.status || {}, pl = playingOf(fr), rec = recentGames(st);
    return (pl ? '<h2 class="sec" style="margin-top:14px">' + esc(t('playingNow')) + '</h2><div class="games" style="max-width:260px">' + gameCard({ n: pl.title, i: pl.img, p: [pl.plat], s: pl.store }, true) + '</div>' : '') +
      statBlock(st, 0).replace('class="stats"', 'class="stats" style="margin-top:16px"') + platBars(st) +
      (rec.length ? '<h2 class="sec">' + esc(t('recent')) + '</h2><div class="games">' + rec.map(function (g) { return gameCard(g); }).join('') + '</div>' : '') +
      '<div class="row"><button class="b2 sm" type="button" data-rm="' + esc(fr.id) + '">' + esc(t('remove')) + '</button></div>';
  }

  // ---------- arranque ----------
  var sel = $('#lang');
  sel.innerHTML = LANGS.map(function (x) { return '<option value="' + x[0] + '" lang="' + x[0] + '">' + esc(x[1]) + '</option>'; }).join('');
  sel.onchange = function () { setLang(sel.value, true); };
  setLang(pickLang(), false);
  if (S.tok) load();
  // (tus amigos, al día: cada minuto con la página a la vista)
  setInterval(function () { if (S.tok && S.f && !document.hidden) load(); }, 60e3);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S.tok && S.f) load(); });
})();
