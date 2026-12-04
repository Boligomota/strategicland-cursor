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
// Everything wmn/nd goes out FROM pulse@. Gmail only allows it if pulse@ is a
// "Send mail as" alias of the account running this script; if it is not, the
// script stops before sending anything (it never falls back to another account).
const COLEGIOS_FROM  = 'pulse@wemakenoisenotdigital.com';
const COLEGIOS_REPLY = 'pulse@wemakenoisenotdigital.com';
const COLEGIOS_NAME  = 'Juan Luis Contreras · wmn/nd';

function asuntoColegio_(colegio) {
  return 'Generaciones 2026 · Su ficha está lista — ' + colegio;
}

// Revisa si pulse@ ya está listo para enviar desde esta cuenta (no envía nada)
function revisarPulse() {
  const alias = GmailApp.getAliases();
  Logger.log('Alias "Enviar como" en esta cuenta: ' + (alias.length ? alias.join(', ') : 'ninguno'));
  Logger.log(alias.map(function (a) { return a.toLowerCase(); }).indexOf(COLEGIOS_FROM) === -1
    ? 'pulse@ NO está listo: los envíos de colegios se van a detener.'
    : 'pulse@ listo: los envíos de colegios salen desde ' + COLEGIOS_FROM);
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
  const alias = GmailApp.getAliases().map(function (a) { return a.toLowerCase(); });
  if (alias.indexOf(COLEGIOS_FROM) === -1) {
    throw new Error('No se envió nada: ' + COLEGIOS_FROM + ' no está configurado como "Enviar como" en esta cuenta de Gmail.');
  }
  opciones.from = COLEGIOS_FROM;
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
