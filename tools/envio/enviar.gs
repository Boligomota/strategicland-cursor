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
