// Render a school site in Chromium (JS included) and save page text + screenshots
// as evidence for Generaciones. Output stays in tools/generaciones/fichas/ (gitignored).
// Usage: node crawl.js KEY URL [maxPages] [pathScope]
// Scope: same root domain incl. subdomains (blog.x); pathScope limits to a path prefix (e.g. a school inside a group site).
const { chromium } = require('playwright');
let host = null;
const inScope = (u) => { try { const x = new URL(u); const h = x.host.replace(/^www\./, ''); return (h === host || h.endsWith('.' + host)) && (!scope || x.pathname.replace(/^\/(es|en)(?=\/)/, '').startsWith(scope)); } catch { return false; } };
const fs = require('fs'), path = require('path');

const [key, start, maxArg, scope] = process.argv.slice(2);
const MAX = parseInt(maxArg || '30', 10);
const OUT = path.join(__dirname, 'fichas', 'evidencia', key);
const PRIORITY = /conoc|historia|trayectoria|fundad|admis|inscrip|nosotros|quienes|qui[eé]nes|historia|history|about|egresad|exalumn|alumni|noticia|news|blog|galer|tour|recorrido|virtual|costo|colegiatura|cuota|tuition|modelo|proyecto|vida|comunidad|aniversario|revista|anuario|informe|open|puertas/i;
const SKIP = /application-form|enquiry|\/form|\/login|\/cart|\.(pdf|jpe?g|png|webp|svg|zip|docx?|xlsx?|mp4)(\?|$)|aviso|privacidad|privacy|wp-login|mailto:|tel:|whatsapp|facebook|instagram|youtube|linkedin|twitter|tiktok/i;

(async () => {
  fs.mkdirSync(path.join(OUT, 'pages'), { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36' });
  const page = await ctx.newPage();
  const seen = new Set(), queue = [start], index = [];
  while (queue.length && index.length < MAX) {
    const url = queue.shift().split('#')[0].split('?')[0];
    if (seen.has(url)) continue; seen.add(url);
    let res;
    try { res = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); }
    catch (e) { try { res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 }); await page.waitForTimeout(3000); } catch (e2) { index.push({ url, error: String(e2).slice(0, 120) }); continue; } }
    const final = page.url();
    if (!host) host = new URL(final).host.replace(/^www\./, '');
    if (!inScope(final)) continue;
    const n = String(index.length).padStart(2, '0');
    const text = await page.evaluate(() => document.body ? document.body.innerText : '');
    const title = await page.title();
    fs.writeFileSync(path.join(OUT, 'pages', `${n}.txt`), `URL: ${final}\nTITLE: ${title}\nSTATUS: ${res ? res.status() : '?'}\n\n${text}`);
    try { await page.screenshot({ path: path.join(OUT, 'pages', `${n}.jpg`), fullPage: true, type: 'jpeg', quality: 45 }); } catch (e) {}
    index.push({ n, url: final, title, status: res ? res.status() : null, chars: text.length });
    const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => ({ href: a.href, t: (a.innerText || '').trim() })));
    const fresh = links.filter(l => inScope(l.href) && !SKIP.test(l.href))
      .map(l => ({ u: l.href.split('#')[0].split('?')[0], p: /\/(blog|noticias|news|novedades)\/[^/]+/i.test(l.href) ? 2 : PRIORITY.test(l.href + ' ' + l.t) ? 0 : 1 }))
      .filter(l => !seen.has(l.u) && !queue.includes(l.u));
    fresh.sort((a, b) => a.p - b.p);
    for (const l of fresh) (l.p === 0 ? queue.splice(0, 0, l.u) : queue.push(l.u));
  }
  fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify({ key, start, host, crawled: new Date().toISOString(), pages: index }, null, 1));
  console.log(key, host, index.length, 'pages');
  await browser.close();
})();
