// Sender for HTML emails published on wemakenoisenotdigital.com.
// Paste into script.google.com (Apps Script), save, pick a function, Run.
// Each Run sends one email. Images load by URL from the site, not as attachments.

function enviarPrueba() {
  enviar_('wabi', 'juanluis.contreras@gmail.com',
    'Postulación · Creativo Conceptual + Art Director — Juan Luis Contreras');
}

// Sent 2026-12-02
function enviarWabi() {
  enviar_('wabi', 'info@wabi-group.com',
    'Postulación · Creativo Conceptual + Art Director — Juan Luis Contreras');
}

// Sent 2026-12-02
function enviarEvoli() {
  enviar_('evoli', 'info@evoli.studio',
    'Colaboración · Evoli Studio — Juan Luis Contreras');
}

// Lote 2026-12 · prueba: manda los 4 a tu correo en una sola ejecución
function probarLote() {
  const yo = 'juanluis.contreras@gmail.com';
  enviar_('ultra', yo, 'Postulación remota · Diseñador Sr. — Juan Luis Contreras');
  enviar_('trendsetera', yo, 'Postulación remota · Senior Creative Strategist — Juan Luis Contreras');
  enviar_('darox', yo, 'Postulación remota · Diseñador Gráfico — Juan Luis Contreras');
  enviar_('rives', yo, 'Postulación remota · Diseñador Gráfico Freelance — Juan Luis Contreras');
}

// Sent 2026-12-02
function enviarUltra() {
  enviar_('ultra', 'julieta@ultra.org.mx',
    'Postulación remota · Diseñador Sr. — Juan Luis Contreras');
}

// Sent 2026-12-02
function enviarTrendsetera() {
  enviar_('trendsetera', 'recruitment@trendsetera.com.mx',
    'Postulación remota · Senior Creative Strategist — Juan Luis Contreras');
}

// Sent 2026-12-02
function enviarDarox() {
  enviar_('darox', 'contacto@darox.es',
    'Postulación remota · Diseñador Gráfico — Juan Luis Contreras');
}

// Sent 2026-12-02
function enviarRives() {
  enviar_('rives', 'talent@rivestudio.es',
    'Postulación remota · Diseñador Gráfico Freelance — Juan Luis Contreras');
}

// ─── Generaciones 2026 · colegios (tanda 1) ─────────────────────────────
// Everything wmn/nd goes out FROM pulse@. Works when the script runs in the
// pulse@ account itself, or in an account that has pulse@ as a "Send mail as"
// alias. Otherwise it stops before sending (never falls back to another account).
const COLEGIOS_FROM  = 'pulse@wemakenoisenotdigital.com';
const COLEGIOS_REPLY = 'pulse@wemakenoisenotdigital.com';
const COLEGIOS_NAME  = 'Juan Luis Contreras · wmn/nd';

function asuntoColegio_(colegio) {
  return 'Generaciones 2026 · Su ficha está lista — ' + colegio;
}

// Revisa si pulse@ ya está listo para enviar desde esta cuenta (no envía nada)
function revisarPulse() {
  const cuenta = Session.getActiveUser().getEmail().toLowerCase();
  const alias = GmailApp.getAliases().map(function (a) { return a.toLowerCase(); });
  Logger.log('El script corre en: ' + cuenta);
  Logger.log('Alias "Enviar como": ' + (alias.length ? alias.join(', ') : 'ninguno'));
  Logger.log(cuenta === COLEGIOS_FROM || alias.indexOf(COLEGIOS_FROM) !== -1
    ? 'pulse@ listo: los envíos de colegios salen desde ' + COLEGIOS_FROM
    : 'pulse@ NO está listo: los envíos de colegios se van a detener.');
}

// Prueba: manda los 5 a tu correo, desde pulse@, en una sola ejecución
function probarColegios() {
  const yo = 'juanluis.contreras@gmail.com';
  enviarColegio_('colegios-nc-cdmx', yo, asuntoColegio_('NC School CDMX'));
  enviarColegio_('colegios-humboldt', yo, asuntoColegio_('Colegio Alemán Humboldt'));
  enviarColegio_('colegios-greengates', yo, asuntoColegio_('Greengates School'));
  enviarColegio_('colegios-williams', yo, asuntoColegio_('Colegio Williams'));
  enviarColegio_('colegios-durkheim', yo, asuntoColegio_('Colegio Inglés Durkheim'));
}

function enviarNC() {
  enviarColegio_('colegios-nc-cdmx', 'admisiones@ncschool.mx', asuntoColegio_('NC School CDMX'));
}

function enviarHumboldt() {
  enviarColegio_('colegios-humboldt', 'contacto@humboldt.edu.mx', asuntoColegio_('Colegio Alemán Humboldt'));
}

function enviarGreengates() {
  enviarColegio_('colegios-greengates', 'ggcommunications@greengates.edu.mx', asuntoColegio_('Greengates School'));
}

function enviarWilliams() {
  enviarColegio_('colegios-williams', 'social@colegiowilliams.edu.mx', asuntoColegio_('Colegio Williams'));
}

function enviarDurkheim() {
  enviarColegio_('colegios-durkheim', 'dnp@inglesdurkheim.edu.mx', asuntoColegio_('Colegio Inglés Durkheim'));
}

// ─── Generaciones 2026 · colegios (tanda 2) ─────────────────────────────
function probarTanda2() {
  const yo = 'juanluis.contreras@gmail.com';
  enviarColegio_('colegios-aim', yo, asuntoColegio_('American Institute of Monterrey'));
  enviarColegio_('colegios-anglia', yo, asuntoColegio_('Anglia Institute'));
  enviarColegio_('colegios-ccm-contadero', yo, asuntoColegio_('Colegio Ciudad de México · Contadero'));
  enviarColegio_('colegios-ccm-polanco', yo, asuntoColegio_('Colegio Ciudad de México · Polanco'));
  enviarColegio_('colegios-madrid', yo, asuntoColegio_('Colegio Madrid'));
}

function enviarAIM() {
  enviarColegio_('colegios-aim', 'escolar.hs.aps@aim.edu.mx, escolar.ms.aps@aim.edu.mx', asuntoColegio_('American Institute of Monterrey'));
}

function enviarAnglia() {
  enviarColegio_('colegios-anglia', 'welcome@anglia.edu.mx', asuntoColegio_('Anglia Institute'));
}

function enviarCCMContadero() {
  enviarColegio_('colegios-ccm-contadero', 'pr.cont@colegiociudad.edu.mx', asuntoColegio_('Colegio Ciudad de México · Contadero'));
}

function enviarCCMPolanco() {
  enviarColegio_('colegios-ccm-polanco', 'pr.polanco@colegiociudad.edu.mx', asuntoColegio_('Colegio Ciudad de México · Polanco'));
}

function enviarMadrid() {
  enviarColegio_('colegios-madrid', 'admisiones@colmadrid.edu.mx', asuntoColegio_('Colegio Madrid'));
}

// ─── Lunes · los 10 colegios (tandas 1 y 2) ─────────────────────────────
// Prueba: los 10 a tu correo, desde pulse@
function probarDiez() {
  probarColegios();
  probarTanda2();
}

// Envío real: los 10 colegios en una sola ejecución
function enviarDiez() {
  enviarNC();
  enviarHumboldt();
  enviarGreengates();
  enviarWilliams();
  enviarDurkheim();
  enviarAIM();
  enviarAnglia();
  enviarCCMContadero();
  enviarCCMPolanco();
  enviarMadrid();
}

// ─── Generaciones 2026 · colegios (tanda 3) ─────────────────────────────
// Prueba: los 7 a tu correo, desde pulse@
function probarTanda3() {
  const yo = 'juanluis.contreras@gmail.com';
  enviarColegio_('colegios-cumbres', yo, asuntoColegio_('Cumbres International School México'));
  enviarColegio_('colegios-heraldos', yo, asuntoColegio_('Colegio Heraldos de México'));
  enviarColegio_('colegios-highlands', yo, asuntoColegio_('Highlands International School México'));
  enviarColegio_('colegios-inhumyc', yo, asuntoColegio_('Inhumyc'));
  enviarColegio_('colegios-euro-valle', yo, asuntoColegio_('Euroamerican Valle'));
  enviarColegio_('colegios-euro-campestre', yo, asuntoColegio_('Euroamerican Campestre'));
  enviarColegio_('colegios-euro-sur', yo, asuntoColegio_('Euroamerican Sur'));
}

function enviarCumbres() {
  enviarColegio_('colegios-cumbres', 'admisiones@cumbresmexico.com', asuntoColegio_('Cumbres International School México'));
}

function enviarHeraldos() {
  enviarColegio_('colegios-heraldos', 'informes@hdm.edu.mx', asuntoColegio_('Colegio Heraldos de México'));
}

function enviarHighlands() {
  enviarColegio_('colegios-highlands', 'school@highlands.edu.mx', asuntoColegio_('Highlands International School México'));
}

function enviarInhumyc() {
  enviarColegio_('colegios-inhumyc', 'admisiones@inhumyc.edu.mx', asuntoColegio_('Inhumyc'));
}

function enviarEuroValle() {
  enviarColegio_('colegios-euro-valle', 'dcavazos@euroamericano.edu.mx', asuntoColegio_('Euroamerican Valle'));
}

function enviarEuroCampestre() {
  enviarColegio_('colegios-euro-campestre', 'admisiones@eurocampestre.edu.mx', asuntoColegio_('Euroamerican Campestre'));
}

function enviarEuroSur() {
  enviarColegio_('colegios-euro-sur', 'register@euroamericanosur.edu.mx', asuntoColegio_('Euroamerican Sur'));
}

// Envío real: los 7 de la tanda 3 en una sola ejecución
function enviarTanda3() {
  enviarCumbres();
  enviarHeraldos();
  enviarHighlands();
  enviarInhumyc();
  enviarEuroValle();
  enviarEuroCampestre();
  enviarEuroSur();
}

// ─── Generaciones 2026 · colegios (tanda 4) ─────────────────────────────
// Prueba: los 5 a tu correo, desde pulse@
function probarTanda4() {
  const yo = 'juanluis.contreras@gmail.com';
  enviarColegio_('colegios-irish', yo, asuntoColegio_('Irish Institute México'));
  enviarColegio_('colegios-lfm', yo, asuntoColegio_('Liceo Franco-Mexicano'));
  enviarColegio_('colegios-nc-celaya', yo, asuntoColegio_('Colegio Nuevo Continente Celaya'));
  enviarColegio_('colegios-nc-juriquilla', yo, asuntoColegio_('Colegio Nuevo Continente Juriquilla'));
  enviarColegio_('colegios-nc-leon', yo, asuntoColegio_('Colegio Nuevo Continente León'));
}

function enviarIrish() {
  enviarColegio_('colegios-irish', 'kpacheco@irishmexico.com, admisiones@irishmexico.com', asuntoColegio_('Irish Institute México'));
}

function enviarLFM() {
  enviarColegio_('colegios-lfm', 'info@lfm.edu.mx', asuntoColegio_('Liceo Franco-Mexicano'));
}

function enviarNCCelaya() {
  enviarColegio_('colegios-nc-celaya', 'celaya@nuevocontinentecelaya.edu.mx', asuntoColegio_('Colegio Nuevo Continente Celaya'));
}

function enviarNCJuriquilla() {
  enviarColegio_('colegios-nc-juriquilla', 'juriquilla@nuevocontinentejuriquilla.edu.mx, informesncj@nuevocontinentequeretaro.edu.mx', asuntoColegio_('Colegio Nuevo Continente Juriquilla'));
}

function enviarNCLeon() {
  enviarColegio_('colegios-nc-leon', 'contacto@nuevocontinenteleon.edu.mx', asuntoColegio_('Colegio Nuevo Continente León'));
}

// Envío real: los 5 de la tanda 4 en una sola ejecución
function enviarTanda4() {
  enviarIrish();
  enviarLFM();
  enviarNCCelaya();
  enviarNCJuriquilla();
  enviarNCLeon();
}

// ─── Generaciones 2026 · colegios (tanda 5) ─────────────────────────────
// Prueba: los 5 a tu correo, desde pulse@
function probarTanda5() {
  const yo = 'juanluis.contreras@gmail.com';
  enviarColegio_('colegios-nc-queretaro', yo, asuntoColegio_('Colegio Nuevo Continente Querétaro'));
  enviarColegio_('colegios-peterson', yo, asuntoColegio_('Peterson School'));
  enviarColegio_('colegios-suizo', yo, asuntoColegio_('Colegio Suizo de México'));
  enviarColegio_('colegios-ce-morelos', yo, asuntoColegio_('Centro Educativo Morelos'));
  enviarColegio_('colegios-cipres', yo, asuntoColegio_('Colegio Ciprés'));
}

function enviarNCQueretaro() {
  enviarColegio_('colegios-nc-queretaro', 'contacto@nuevocontinentequeretaro.edu.mx', asuntoColegio_('Colegio Nuevo Continente Querétaro'));
}

function enviarPeterson() {
  enviarColegio_('colegios-peterson', 'comunicadoscuajimalpa@peterson.mx, admisiones_cuajimalpa@peterson.mx', asuntoColegio_('Peterson School'));
}

function enviarSuizo() {
  enviarColegio_('colegios-suizo', 'cdmx.info@csm.edu.mx', asuntoColegio_('Colegio Suizo de México'));
}

function enviarCEMorelos() {
  enviarColegio_('colegios-ce-morelos', 'informes@cemorelos.edu.mx', asuntoColegio_('Centro Educativo Morelos'));
}

function enviarCipres() {
  enviarColegio_('colegios-cipres', 'lourdes.munoz@colegiocipres.edu.mx, nelly.delgado@colegiocipres.edu.mx, norma.delgado@colegiocipres.edu.mx', asuntoColegio_('Colegio Ciprés'));
}

// Envío real: los 5 de la tanda 5 en una sola ejecución
function enviarTanda5() {
  enviarNCQueretaro();
  enviarPeterson();
  enviarSuizo();
  enviarCEMorelos();
  enviarCipres();
}

// ─── Revisión de envíos y rebotes (corre en la cuenta pulse@) ───────────
// No envía nada: lista lo enviado hoy y cualquier rebote de los últimos 2 días.
function revisarRebotes() {
  const enviados = GmailApp.search('in:sent subject:"Generaciones 2026" newer_than:1d');
  Logger.log('Enviados hoy con asunto Generaciones 2026: ' + enviados.length);
  enviados.forEach(function (h) {
    const m = h.getMessages()[0];
    Logger.log('  → ' + m.getTo() + ' · ' + m.getDate());
  });
  const rebotes = GmailApp.search('newer_than:2d (from:mailer-daemon OR from:postmaster OR subject:"Delivery Status Notification" OR subject:Undeliverable OR subject:"no se pudo entregar" OR subject:"No se ha podido entregar")');
  Logger.log('Rebotes encontrados: ' + rebotes.length);
  rebotes.forEach(function (h) {
    const m = h.getMessages()[0];
    const cuerpo = m.getPlainBody();
    const dir = (cuerpo.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || [])
      .filter(function (d) { return d.indexOf('wemakenoisenotdigital.com') === -1 && d.indexOf('google') === -1; });
    Logger.log('  ✕ ' + m.getSubject() + ' · ' + m.getDate() + ' · ' + (dir.length ? dir.join(', ') : 'sin dirección legible'));
  });
}

function enviarColegio_(pagina, para, asunto) {
  const url = 'https://wemakenoisenotdigital.com/' + pagina + '.html';
  const res = UrlFetchApp.fetch(url + '?v=' + Date.now(), { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) {
    throw new Error('No se pudo leer ' + url + ' (código ' + res.getResponseCode() + ')');
  }
  const opciones = {
    htmlBody: res.getContentText('UTF-8'),
    name: COLEGIOS_NAME,
    replyTo: COLEGIOS_REPLY
  };
  const cuenta = Session.getActiveUser().getEmail().toLowerCase();
  const alias = GmailApp.getAliases().map(function (a) { return a.toLowerCase(); });
  if (cuenta !== COLEGIOS_FROM) {
    if (alias.indexOf(COLEGIOS_FROM) === -1) {
      throw new Error('No se envió nada: el script corre en ' + cuenta + ' y ' + COLEGIOS_FROM + ' no está en su "Enviar como". Abre script.google.com con la cuenta ' + COLEGIOS_FROM + '.');
    }
    opciones.from = COLEGIOS_FROM;
  }
  GmailApp.sendEmail(para, asunto, 'wmn/nd · Generaciones 2026. Ver en navegador: ' + url, opciones);
  Logger.log('Enviado a ' + para + ' · ' + url);
}

function enviar_(pagina, para, asunto) {
  const url = 'https://wemakenoisenotdigital.com/' + pagina + '.html';
  const res = UrlFetchApp.fetch(url + '?v=' + Date.now(), { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) {
    throw new Error('No se pudo leer ' + url + ' (código ' + res.getResponseCode() + ')');
  }
  const html  = res.getContentText('UTF-8');
  const texto = 'Juan Luis Contreras. Ver en navegador: ' + url;
  GmailApp.sendEmail(para, asunto, texto, {
    htmlBody: html,
    name: 'Juan Luis Contreras'
  });
  Logger.log('Enviado a ' + para + ' · ' + url);
}

// ── Estándar · correo ligero (sin ficha publicada; la ficha se pide por respuesta) ──
function asuntoEstandar_(colegio) {
  return 'Generaciones 2026 · Por dónde empezaríamos — ' + colegio;
}

const ESTANDAR_1 = [
  ['colegios-cipreses', 'cesar.hernandez@colegiocipreses.com, colegiocipreses@colegiocipreses.edu.mx, marisol.pacheco@colegiocipreses.com', 'Colegio Cipreses'],
  ['colegios-florencia-nightingale', 'msanchez@cfn.edu.mx', 'Colegios Florencia Nightingale'],
  ['colegios-lakeside', 'contacto@colegiolakeside.edu.mx', 'Colegio Lakeside'],
  ['colegios-romera', 'admision@romera.edu.mx', 'Colegio Romera'],
  ['colegios-yaocalli', 'comunicacion@yaocalli.edu.mx', 'Colegio Yaocalli']
];

// Test send: the 5 emails to Juan Luis only, with the real subject
function probarEstandar1() {
  const yo = 'juanluis.contreras@gmail.com';
  ESTANDAR_1.forEach(function (c) { enviarColegio_(c[0], yo, asuntoEstandar_(c[2])); });
}

function enviarEstandar1() {
  ESTANDAR_1.forEach(function (c) { enviarColegio_(c[0], c[1], asuntoEstandar_(c[2])); });
}

const ESTANDAR_2 = [
  ['colegios-escuela-continental', 'luzlopez@escuelacontinental.edu.mx, contacte@escuelacontinental.edu.mx, admisiones@escuelacontinental.edu.mx', 'Escuela Continental'],
  ['colegios-frances-pasteur', 'primariacfp@colegiofrancespasteur.edu.mx', 'Colegio Francés Pasteur'],
  ['colegios-franco-espanol', 'info@cfe.edu.mx, luis.nunez@cfe.edu.mx', 'Colegio Franco Español'],
  ['colegios-santacruz', 'administracion@santacruz.com.mx', 'Colegio Ing. Armando I. Santacruz'],
  ['colegios-michael-faraday', 'infoanahuac@cimf.edu.mx, info@cimf.edu.mx', 'Colegio Inglés Michael Faraday']
];

// Test send: the 5 emails to Juan Luis only, with the real subject
function probarEstandar2() {
  const yo = 'juanluis.contreras@gmail.com';
  ESTANDAR_2.forEach(function (c) { enviarColegio_(c[0], yo, asuntoEstandar_(c[2])); });
}

function enviarEstandar2() {
  ESTANDAR_2.forEach(function (c) { enviarColegio_(c[0], c[1], asuntoEstandar_(c[2])); });
}

const ESTANDAR_3 = [
  ['colegios-ingles-mexicano', 'admisiones@iim.edu.mx', 'Instituto Inglés Mexicano'],
  ['colegios-regina', 'admisiones@imr.edu.mx', 'Instituto Mexicano Regina'],
  ['colegios-nursia', 'comunicacion@institutonursia.edu.mx', 'Instituto Nursia'],
  ['colegios-olimpia', 'atencionapadres@olimpia.edu.mx', 'Instituto Olimpia'],
  ['colegios-mexico-bachillerato', 'admisiones@cmb.edu.mx', 'Colegio México Bachillerato']
];

// Test send: the 5 emails to Juan Luis only, with the real subject
function probarEstandar3() {
  const yo = 'juanluis.contreras@gmail.com';
  ESTANDAR_3.forEach(function (c) { enviarColegio_(c[0], yo, asuntoEstandar_(c[2])); });
}

function enviarEstandar3() {
  ESTANDAR_3.forEach(function (c) { enviarColegio_(c[0], c[1], asuntoEstandar_(c[2])); });
}

// One run: the 15 Estándar emails (E1 + E2 + E3), in order, with a 2 s pause between sends
function enviarEstandar123() {
  const todos = ESTANDAR_1.concat(ESTANDAR_2, ESTANDAR_3);
  todos.forEach(function (c, i) {
    enviarColegio_(c[0], c[1], asuntoEstandar_(c[2]));
    if (i < todos.length - 1) Utilities.sleep(2000);
  });
  Logger.log('Listo: ' + todos.length + ' correos enviados.');
}

const ESTANDAR_4 = [
  ['colegios-mimos', 'administracion@mimos.org.mx, info@mimos.edu.mx', 'Mimos Mi Primer Cole'],
  ['colegios-motolinia-cedee', 'info@cedee.mx', 'Centro Escolar Dolores Echeverría'],
  ['colegios-ofarrill', 'contacto@colegiofarrill.edu.mx, informes@colegiofarrill.edu.mx, ofarrill.admisiones@gmail.com, admisiones.ofarrill@gmail.com', 'Colegio O’Farrill'],
  ['colegios-oliverio-tlalpan', 'coord.admisiones.t@oliverio.edu.mx, contacto@oliverio.edu.mx', 'Colegio Oliverio Cromwell Tlalpan'],
  ['colegios-oliverio-xochimilco', 'admin.x@oliverio.edu.mx', 'Colegio Oliverio Cromwell Xochimilco']
];

const ESTANDAR_5 = [
  ['colegios-domingo-savio', 'admision@institutodomingosavio.edu.mx', 'Instituto Salesiano Domingo Savio'],
  ['colegios-santa-julia', 'admisiones@colegiosalesiano.com.mx, contacto@colegiosalesiano.mx', 'Colegio Salesiano Santa Julia'],
  ['colegios-civilizacion', 'colegiosalesianocivilizacion@gmail.com', 'Colegio Salesiano Civilización y Cultura'],
  ['colegios-cio', 'ciocontabilidad@gmail.com', 'Colegio CIO de México'],
  ['colegios-escuela-del-sur', 'institutoescuelaa@gmail.com', 'Instituto Escuela del Sur']
];

// Test send: the 10 emails (E4 + E5) to Juan Luis only, with the real subject
function probarEstandar45() {
  const yo = 'juanluis.contreras@gmail.com';
  ESTANDAR_4.concat(ESTANDAR_5).forEach(function (c) { enviarColegio_(c[0], yo, asuntoEstandar_(c[2])); });
}

// One run: the 10 emails (E4 + E5), with a 2 s pause between sends
function enviarEstandar45() {
  const todos = ESTANDAR_4.concat(ESTANDAR_5);
  todos.forEach(function (c, i) {
    enviarColegio_(c[0], c[1], asuntoEstandar_(c[2]));
    if (i < todos.length - 1) Utilities.sleep(2000);
  });
  Logger.log('Listo: ' + todos.length + ' correos enviados.');
}

// ── Industria · Lote 5 (10-dic-2026) ── first address in To, the rest in CC
function enviarIndustria_(pagina, para, asunto) {
  const url = 'https://wemakenoisenotdigital.com/' + pagina + '.html';
  const res = UrlFetchApp.fetch(url + '?v=' + Date.now(), { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) {
    throw new Error('No se pudo leer ' + url + ' (código ' + res.getResponseCode() + ')');
  }
  const lista = para.split(',').map(function (s) { return s.trim(); }).filter(String);
  const opciones = { htmlBody: res.getContentText('UTF-8'), name: COLEGIOS_NAME, replyTo: COLEGIOS_REPLY };
  if (lista.length > 1) opciones.cc = lista.slice(1).join(', ');
  const cuenta = Session.getActiveUser().getEmail().toLowerCase();
  if (cuenta !== COLEGIOS_FROM) {
    const alias = GmailApp.getAliases().map(function (a) { return a.toLowerCase(); });
    if (alias.indexOf(COLEGIOS_FROM) === -1) {
      throw new Error('No se envió nada: el script corre en ' + cuenta + ' y ' + COLEGIOS_FROM + ' no está en su "Enviar como".');
    }
    opciones.from = COLEGIOS_FROM;
  }
  GmailApp.sendEmail(lista[0], asunto, 'wmn/nd. Ver en navegador: ' + url, opciones);
  Logger.log('Enviado a ' + lista[0] + (opciones.cc ? ' (CC ' + opciones.cc + ')' : '') + ' · ' + url);
}

const INDUSTRIA_5 = [
  ['industria-humbrall', 'marketing@humbrall.com, asistentedg@humbrall.com', 'ChatGPT recomienda a Humbrall; Gemini no la nombra'],
  ['industria-fariel', 'contacto@fariel.com.mx, diana.rus@fariel.com.mx', 'ChatGPT pone a Fariel primero, con un teléfono equivocado'],
  ['industria-la-hacienda', 'gerencia.general@clubdegolflahacienda.com, gabriela.avila@hacienda.club', 'ChatGPT y Gemini recomiendan La Hacienda; su sitio no dice cómo ser socio'],
  ['industria-vallescondido', 'cguerrero@clubvallescondido.com, amunoz@clubvallescondido.com', 'Vallescondido aparece en ChatGPT y Gemini, pero su sitio sigue en construcción'],
  ['industria-zentrix', 'jurodriguez@assatex.com', 'La versión en español de Zentrix está en inglés'],
  ['industria-piessa', 'contacto@piessa.com, info@piessa.com', 'Grupo Piessa ya tiene tienda en su sitio, pero no vende']
];

// Test send: the 6 emails to Juan Luis only, with the real subject
function probarIndustria5() {
  INDUSTRIA_5.forEach(function (c) { enviarIndustria_(c[0], 'juanluis.contreras@gmail.com', c[2]); });
}

// One run: the 6 emails, 2 s apart
function enviarIndustria5() {
  INDUSTRIA_5.forEach(function (c, i) {
    enviarIndustria_(c[0], c[1], c[2]);
    if (i < INDUSTRIA_5.length - 1) Utilities.sleep(2000);
  });
  Logger.log('Listo: ' + INDUSTRIA_5.length + ' correos enviados.');
}

const INDUSTRIA_6 = [
  ['industria-ferroenvases', 'ventas@ferroenvases.com', 'Ferroenvases no aparece cuando buscan tambores para químicos'],
  ['industria-peliculas-plasticas', 'contacto@peliculasplasticas.com.mx', 'Películas Plásticas no aparece cuando buscan empaque flexible en bobina'],
  ['industria-setohe', 'contacto@setohe.com', 'Setohe no aparece cuando buscan mobiliario para punto de venta'],
  ['industria-gti', 'fmendez@gtimex.com.mx, rsanchez@gtimex.com.mx', 'Un sitio que todavía pide Adobe Flash'],
  ['industria-chiluca', 'asistentededireccion@chiluca.com.mx, hreveles@chiluca.com.mx', 'ChatGPT y Gemini mandan a clubchiluca.com, y dice «Under Construction»'],
  ['industria-bellavista', 'coordinacion@cgb.mx, club@prodigy.net.mx', 'Para las marcas que activan en Bellavista'],
  ['industria-servicios', 'ventas@acerosturia.com.mx', 'Para el equipo de Aceros Turia'],
  ['industria-servicios', 'ventas@europlast.com.mx', 'Para el equipo de Europlast'],
  ['industria-servicios', 'info@BriggsEquipmentMexico.com, arocha@yalemex.com.mx', 'Para el equipo de Briggs Equipment México'],
  ['industria-vallescondido', 'ventas@clubvallescondido.com', 'Vallescondido aparece en ChatGPT y Gemini, pero su sitio sigue en construcción']
];

// Test send: the 10 emails to Juan Luis only, with the real subject
function probarIndustria6() {
  INDUSTRIA_6.forEach(function (c) { enviarIndustria_(c[0], 'juanluis.contreras@gmail.com', c[2]); });
}

// One run: the 10 emails, 2 s apart (lote 6 + pending Vallescondido ventas@)
function enviarIndustria6() {
  INDUSTRIA_6.forEach(function (c, i) {
    enviarIndustria_(c[0], c[1], c[2]);
    if (i < INDUSTRIA_6.length - 1) Utilities.sleep(2000);
  });
  Logger.log('Listo: ' + INDUSTRIA_6.length + ' correos enviados.');
}

// ── Generaciones 2026 · Tanda 6 (14-dic-2026): 14 Tier A con ficha + 5 ligeros ──
const TANDA6_FICHA = [
  ['colegios-asfm', 'contact@asfm.edu.mx', 'American School Foundation of Monterrey'],
  ['colegios-cap', 'admisiones@cap.edu.mx', 'Colegio Americano de Puebla'],
  ['colegios-celta', 'contacto@celta.edu.mx, luis.altamirano@celta.edu.mx, arlin.villarreal@celta.edu.mx', 'Colegio Celta Internacional'],
  ['colegios-cip', 'info@cip.edu.mx', 'Colegio Inglés de Puebla'],
  ['colegios-miraflores-leon', 'admisiones@mirafloresleon.edu.mx, informacion@mirafloresleon.edu.mx', 'Colegio Miraflores León'],
  ['colegios-peterson-lomas', 'admisiones_lomas@peterson.mx', 'Peterson School — Lomas'],
  ['colegios-peterson-pedregal', 'admisiones_pedregal@peterson.mx', 'Peterson School — Pedregal'],
  ['colegios-jfk', 'admissions@jfk.edu.mx, gasanchez@jfk.edu.mx, ghgarcia@jfk.edu.mx', 'John F. Kennedy School'],
  ['colegios-cingles', 'admissions@cingles.edu.mx, school.information@cingles.edu.mx', 'Colegio Inglés'],
  ['colegios-irish-mty', 'irish@irishmonterrey.com', 'Irish Monterrey'],
  ['colegios-liceo-blueridge', 'admisiones@liceo.edu.mx', 'Liceo de Monterrey Blueridge'],
  ['colegios-liceo-rosemont', 'admisiones@liceodemtyrosemont.edu.mx', 'Liceo de Monterrey Rosemont'],
  ['colegios-liceo-redwood', 'admisiones@liceodemonterrey.edu.mx', 'Liceo de Monterrey Redwood'],
  ['colegios-mater', 'admisiones@mater.edu.mx', 'Mater International Institute']
];
const TANDA6_LIGERO = [
  ['colegios-lincoln-ags', 'contacto@colegiolincoln.edu.mx', 'Colegio Lincoln'],
  ['colegios-alamo-ags', 'direccion.academica@colegio-alamo.edu.mx', 'Colegio Nueva Era Álamo'],
  ['colegios-guadalupe-victoria', 'informes@guadalupevictoria.com.mx', 'Instituto Guadalupe Victoria'],
  ['colegios-patria-ags', 'patria.ags@hotmail.com', 'Colegio Patria Aguascalientes'],
  ['colegios-patria-merida', 'info@instituto-patria.edu.mx', 'Instituto Patria']
];

// Prueba: manda una pieza con ficha y una ligera a pulse@ (no toca colegios)
function probarTanda6() {
  enviarColegio_(TANDA6_FICHA[0][0], COLEGIOS_FROM, '[PRUEBA] ' + asuntoColegio_(TANDA6_FICHA[0][2]));
  enviarColegio_(TANDA6_LIGERO[4][0], COLEGIOS_FROM, '[PRUEBA] ' + asuntoEstandar_(TANDA6_LIGERO[4][2]));
}

// Envío real: 19 correos, 2 segundos entre cada uno
function enviarTanda6() {
  TANDA6_FICHA.forEach(function (c) { enviarColegio_(c[0], c[1], asuntoColegio_(c[2])); Utilities.sleep(2000); });
  TANDA6_LIGERO.forEach(function (c) { enviarColegio_(c[0], c[1], asuntoEstandar_(c[2])); Utilities.sleep(2000); });
}

// ── Generaciones 2026 · Early Start (contacted 13-Aug from the personal account) ──
function probarEarlyStart() {
  enviarColegio_('colegios-early-start', 'juanluis.contreras@gmail.com', asuntoEstandar_('Early Start School'));
}
function enviarEarlyStart() {
  enviarColegio_('colegios-early-start', 'informacion@earlystart.com.mx', asuntoEstandar_('Early Start School'));
}

// ─── 2026-12-16 · Royal Holiday (wmn/nd, desde pulse@) ─────────────────
const ASUNTO_RH = 'Agencia para Royal Holiday · producción, estrategia y audiovisual — wmn/nd';
function probarRoyalHoliday() {
  enviarIndustria_('industria-royal-holiday', 'juanluis.contreras@gmail.com', ASUNTO_RH);
}
function enviarRoyalHoliday() {
  enviarIndustria_('industria-royal-holiday', 'gpina@royal-holiday.com', ASUNTO_RH);
}

// ─── 2026-12-16 · Postulaciones (desde tu Gmail personal) ──────────────
const ASUNTO_KITCHEN = 'Postulación · Creativo Sr. — Juan Luis Contreras';
const ASUNTO_SALOMON = 'Postulación remota · Social Media Coordinador — Juan Luis Contreras';
function probarPostulacionesDic() {
  const yo = 'juanluis.contreras@gmail.com';
  enviar_('kitchenco', yo, ASUNTO_KITCHEN);
  enviar_('salomon', yo, ASUNTO_SALOMON);
}
function enviarKitchen() {
  enviar_('kitchenco', 'hola@kitchenco.mx', ASUNTO_KITCHEN);
}
function enviarSalomon() {
  enviar_('salomon', 'amir.takla@salomon.com', ASUNTO_SALOMON);
}

// ─── 2026-12-17 · Capitán → Lago Baikal (wmn/nd, desde pulse@) ─────────
const ASUNTO_CAPITAN = 'Dos salones, un solo sistema: cómo se opera un salón de eventos en 2026';
function probarCapitanBaikal() {
  enviarIndustria_('capitan-baikal', 'juanluis.contreras@gmail.com', ASUNTO_CAPITAN);
}
function enviarCapitanBaikal() {
  enviarIndustria_('capitan-baikal', 'ventas@salonbaikal.com.mx', ASUNTO_CAPITAN);
}

// ─── 2026-12-26 · Postulación Curadores (desde tu Gmail personal) ──────
// Subject is the one the ad asks for. No attachments: iPhone Mail stacks them under the footer.
const ASUNTO_CURADORES = 'Diseño Gráfico | Curadores';
function probarCuradores() {
  enviar_('curadores', 'juanluis.contreras@gmail.com', ASUNTO_CURADORES);
}
function enviarCuradores() {
  enviar_('curadores', 'danielaurdi31@gmail.com', ASUNTO_CURADORES);
}

// ─── 2026-12-28 · Postulación Oxfam México (desde tu Gmail personal) ──────
// The call requires CV and cover letter as documents, so both go attached.
const ASUNTO_OXFAM = 'Coordinación de Diseño · Juan Luis Contreras';
function probarOxfam() { enviarOxfam_('juanluis.contreras@gmail.com'); }
function enviarOxfam() { enviarOxfam_('rrhh@oxfammexico.org'); }
function enviarOxfam_(para) {
  const sitio = 'https://wemakenoisenotdigital.com/';
  const leer = function (ruta) {
    const r = UrlFetchApp.fetch(sitio + ruta + '?v=' + Date.now(), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) {
      throw new Error('No se pudo leer ' + sitio + ruta + ' (código ' + r.getResponseCode() + ')');
    }
    return r;
  };
  const html = leer('oxfam.html').getContentText('UTF-8');
  const cv = leer('docs/strategic-framework.pdf').getBlob().setName('Juan Luis Contreras - CV.pdf');
  const carta = leer('docs/carta-oxfam.pdf').getBlob().setName('Juan Luis Contreras - Carta de motivos.pdf');
  GmailApp.sendEmail(para, ASUNTO_OXFAM,
    'Juan Luis Contreras. Ver en navegador: ' + sitio + 'oxfam.html', {
    htmlBody: html,
    name: 'Juan Luis Contreras',
    attachments: [cv, carta]
  });
  Logger.log('Enviado a ' + para + ' con CV y carta');
}
