"""Build a Generaciones school email from the approved NC School CDMX page.

Usage: python3 build_correo.py correos/KEY.json [...]
Every school-specific string comes from the JSON; the rest is the approved copy.
Observations must come from verified quotes in the school's evidence register.
"""
import json, re, sys, pathlib, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[2]
BASE = (ROOT / "colegios-nc-cdmx.html").read_text()

ROW = '''<td width="42" valign="top" class="f-mono lens-n" style="padding:0 0 26px; font-size:12px; color:#ff5e00; letter-spacing:1px;">{n}</td>
                  <td valign="top" style="padding:0 0 26px;">
                    <p class="f-mono" style="margin:0 0 8px; font-size:12px; color:#bebbb6; text-transform:uppercase; letter-spacing:2px;">{title}</p>
                    <p class="f-body" style="margin:0; font-size:16px; line-height:1.55; color:#938f8a;">{text}</p>
                  </td>'''

def one(s, old, new):
    if s.count(old) != 1:
        raise SystemExit(f"anchor not unique ({s.count(old)}): {old[:70]}")
    return s.replace(old, new)

def ligero(s, n):
    """Light variant: no score, no published ficha; the ficha is offered on request by reply."""
    s = one(s, "Su ficha de Generaciones 2026 está lista. Lo que vimos", "Generaciones 2026. Lo que vimos")
    s = one(s, " Su ficha está lista y es gratis.</p>", " Si quiere su ficha, se la preparamos sin costo.</p>")
    s = re.sub(r'(>)Su ficha(</h2>)\s*<p class="f-display"[^>]*>55<span[^>]*>&nbsp;/ 100</span></p>', r'\1Su ficha, si la pide\2', s, count=1)
    if "Su ficha, si la pide" not in s:
        raise SystemExit("ligero: score block not found")
    s = one(s, "Cada calificación trae su evidencia y su fuente.</p>", "Cada calificación trae su evidencia y su fuente. Respóndanos y se la preparamos.</p>")
    subj = urllib.parse.quote(f"Quiero mi ficha · {n['label']}")
    s = one(s, 'href="https://wemakenoisenotdigital.com/g/ficha-nc-cdmx-67f3dac1.html"', f'href="mailto:pulse@wemakenoisenotdigital.com?subject={subj}"')
    s = one(s, "Ver su ficha gratis &rarr;", "Pedir mi ficha &rarr;")
    return s

def build(d):
    s = BASE
    n = d["name"]
    s = one(s, "<title>Generaciones 2026 · NC School CDMX — wmn/nd</title>", f"<title>Generaciones 2026 · {n['label']} — wmn/nd</title>")
    s = one(s, "Lo que vimos en NC School CDMX y por dónde empezaríamos.", f"Lo que vimos en {n['en']} y por dónde empezaríamos.")
    s = one(s, ">Generaciones 2026 · NC School CDMX</p>", f">Generaciones 2026 · {n['label']}</p>")
    s = one(s, "Revisamos lo que NC School CDMX muestra hoy", f"Revisamos lo que {n['sentence']} muestra hoy")
    s = one(s, ">Observación · NC School CDMX</p>", f">Observación · {n['label']}</p>")
    obs_old = re.search(r'(<p class="f-mono"[^>]*>Observación · [^<]*</p>\s*)(<p class="f-body".*?</p>\s*<p class="f-body".*?</p>\s*<p class="f-body".*?</p>)', s, re.S)
    o = d["observations"]
    p_mid = '<p class="f-body" style="margin:0 0 16px; font-size:17px; line-height:1.62; color:#bebbb6;">{}</p>'
    p_last = '<p class="f-body" style="margin:0; font-size:17px; line-height:1.62; color:#bebbb6;">{}</p>'
    if not 1 <= len(o) <= 3:
        raise SystemExit(f"{d['page']}: 1 to 3 observations")
    obs_new = "\n                  ".join([p_mid.format(x) for x in o[:-1]] + [p_last.format(o[-1])])
    s = s[:obs_old.start(2)] + obs_new + s[obs_old.end(2):]
    of = d["offer"]
    s = one(s, "Museografía permanente<br>y laboratorio en su jornada</h2>", of["h2"] + "</h2>")
    s = one(s, "Su open house ya existe. Proponemos dos piezas para que cuente lo que el colegio produce.", of["intro"])
    a = s.index('<td width="42" valign="top" class="f-mono lens-n" style="padding:0 0 26px; font-size:12px; color:#ff5e00; letter-spacing:1px;">05</td>')
    b = s.index('</td>', s.index('el colegio observa y evalúa.</p>')) + 5
    r1, r2 = of["rows"]
    s = s[:a] + ROW.format(**r1) + "\n                </tr>\n                <tr>\n                  " + ROW.format(**r2) + s[b:]
    if d.get("ligero"):
        s = ligero(s, n)
    else:
        s = one(s, 'color:#bebbb6;">55<span', f'color:#bebbb6;">{d["score"]}<span')
        s = one(s, "g/ficha-nc-cdmx-67f3dac1.html", f"g/{d['ficha']}.html")
    s = one(s, "lo que hace único a NC School CDMX:", f"lo que hace único {n['a']}:")
    s = one(s, "wemakenoisenotdigital.com/colegios-nc-cdmx.html", f"wemakenoisenotdigital.com/{d['page']}.html")
    rest = s  # strip this school's own strings, then look for leftovers from the NC CDMX base
    for v in sorted([str(x) for x in n.values()] + d["observations"] + [d["offer"]["intro"]] + [r["text"] for r in d["offer"]["rows"]], key=len, reverse=True):
        rest = rest.replace(v, "")
    left = [x for x in ("NC School", "Nuevo Continente", "Guerrero", "ncschool", "67f3dac1") if x in rest]
    if left:
        raise SystemExit(f"{d['page']}: NC strings left: {left}")
    (ROOT / f"{d['page']}.html").write_text(s)
    print(f"{d['page']}.html")

for f in sys.argv[1:]:
    build(json.loads(pathlib.Path(f).read_text()))
