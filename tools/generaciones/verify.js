// Verify a Generaciones evidence register against the live sites.
// Every quote must appear (whitespace- and case-insensitive) in the rendered text of its URL.
// Image evidence is re-captured as a PNG for human review (text checks cannot read images).
// Usage: node verify.js KEY [KEY...]   → writes fichas/registro/KEY.verified.json and capturas/
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, 'fichas', 'registro');
const norm = (s) => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const cache = {};
  const textOf = async (url) => {
    if (cache[url] !== undefined) return cache[url];
    try { await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); }
    catch (e) { try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 }); await page.waitForTimeout(4000); } catch (e2) { return (cache[url] = null); } }
    let t = '';
    for (let i = 0; i < 4; i++) {  // interstitial pages ("Checking your browser") resolve on their own; wait, never interact
      t = await page.evaluate(() => document.body ? document.body.innerText : '');
      if (!/checking your browser|just a moment/i.test(t)) break;
      await page.waitForTimeout(5000);
    }
    // Hidden carousels, counters and accordions are in the DOM but not in innerText: keep both.
    const src = await page.evaluate(() => document.body ? document.body.textContent : '');
    const hrefs = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.href).join(' '));
    return (cache[url] = { visible: norm(t), source: norm(src), hrefs: hrefs.toLowerCase() });
  };
  let failed = 0;
  for (const key of process.argv.slice(2)) {
    const reg = JSON.parse(fs.readFileSync(path.join(DIR, `${key}.json`), 'utf8'));
    const out = { key, name: reg.name, checked: new Date().toISOString(), criteria: {} };
    fs.mkdirSync(path.join(DIR, 'capturas'), { recursive: true });
    for (const [crit, c] of Object.entries(reg.criteria)) {
      const res = { level: c.level, quotes: [], images: [] };
      for (const q of c.quotes || []) {
        const t = await textOf(q.url);
        const n = norm(q.text);
        // q.href: the evidence is a link on the page (e.g. a virtual-tour URL), not visible text
        const vis = t !== null && (q.href ? t.hrefs.includes(n) : t.visible.includes(n));
        const ok = vis || (t !== null && !q.href && t.source.includes(n));
        if (!ok) failed++;
        res.quotes.push({ ...q, ok, reason: t === null ? 'page did not load' : vis ? '' : ok ? 'in page source, not visible on load (carousel, counter or collapsed block)' : 'quote not found' });
      }
      for (const [i, im] of (c.images || []).entries()) {
        const file = `capturas/${key}-${crit}-${i}.png`;
        let ok = false;
        try { await page.goto(im.url, { waitUntil: 'networkidle', timeout: 45000 }); const el = await page.$(im.selector); if (el) { await el.screenshot({ path: path.join(DIR, file) }); ok = true; } } catch (e) {}
        if (!ok) failed++;
        res.images.push({ ...im, file, ok, reason: ok ? 'captured: needs human review' : 'element not found' });
      }
      out.criteria[crit] = res;
    }
    fs.writeFileSync(path.join(DIR, `${key}.verified.json`), JSON.stringify(out, null, 1));
    const bad = Object.values(out.criteria).flatMap(c => [...c.quotes, ...c.images]).filter(x => !x.ok);
    console.log(`${bad.length ? 'FAIL' : 'OK  '} ${key}${bad.length ? ' · ' + bad.map(b => `"${(b.text || b.selector).slice(0, 40)}" (${b.reason})`).join('; ') : ''}`);
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
