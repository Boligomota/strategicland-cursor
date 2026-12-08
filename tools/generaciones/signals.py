"""Print evidence signals per rubric criterion from a crawled site (fichas/evidencia/KEY).

Usage: python3 signals.py KEY [--all]
Reads every crawled page (blog posts last). Patterns are deliberately broad: a missed
founding line ("inició sus actividades en 1972", "tenemos 65 años") cost a wrong ficha.
Every hit is a lead to read in context, not evidence by itself.
"""
import glob, os, re, sys

P = {
 "memoria": r"inici[oó]|abri[oó]|naci[oó]|fund[aó]|fundador|establecid|desde (19|20)\d\d|en (19[4-9]\d|20[0-2]\d)\b|aniversario|\b\d{1,3} años (de|formando|educando|experiencia|trayectoria|historia)|d[eé]cadas|trayectoria|historia|hist[oó]rico|museo|archivo|galer[ií]a",
 "admision": r"open ?house|open ?school|open ?day|puertas abiertas|jornada|sesi[oó]n(es)? informativa|junta informativa|visita|cita|recorrido|tour|360|colegiatura|cuota|inscripci[oó]n|\$ ?\d|costo|tarifa|tuition|fee",
 "egresados": r"egresad|exalumn|ex-alumn|alumni|graduad|generaci[oó]n|universidad|prepa(ratoria)? (a la|donde)|aceptad|beca",
 "proyecto": r"proyecto|feria|exposici|muestra|concurso|ganador|primer lugar|segundo lugar|tercer lugar|medalla|olimpiada|model(o)? (de )?(naciones|united)|\bmun\b|robótica|torneo|festival",
 "comunicacion": r"noticias|news|blog|revista|gaceta|anuario|yearbook|bolet[ií]n|newsletter|peri[oó]dico|informe",
}
key = sys.argv[1]; show_all = "--all" in sys.argv
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fichas", "evidencia", key, "pages")
files = sorted(glob.glob(d + "/*.txt"), key=lambda f: ("/blog" in open(f).readline(), f))
for crit, pat in P.items():
    print(f"## {crit}")
    seen = set()
    for f in files:
        t = open(f).read(); url = t.split("\n")[0][5:]
        body = re.sub(r"\s+", " ", t[t.find("\n\n"):])
        for m in re.finditer(pat, body, re.I):
            s = body[max(0, m.start() - 80):m.end() + 120]
            k = re.sub(r"\W", "", s[60:140].lower())
            if k in seen: continue
            seen.add(k)
            print(f"  [{os.path.basename(f)[:2]}] {url.split('//')[-1][:50]} :: …{s}…")
