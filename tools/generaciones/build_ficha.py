#!/usr/bin/env python3
"""Build the free Generaciones 'ficha' page for one or more schools.

Usage:
  python3 tools/generaciones/build_ficha.py tools/generaciones/fichas/*.json --out _envios/generaciones

Each school JSON holds, per criterion: level (0-3 or null when not reviewed),
evidence (one line), source (URL) and checked (YYYY-MM-DD); plus findings and
missing. Output is a self-contained HTML page per school (noindex).
"""
import argparse, html, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
RUBRIC = json.load(open(os.path.join(HERE, "rubric.json"), encoding="utf-8"))
MAILBOX = "pulse@wemakenoisenotdigital.com"
WA = "525514993121"


# Fichas are read by the school: channel names only. No account handles, post codes,
# internal evidence tags, tool names or review-method notes.
FORBIDDEN = [
    (r"\[(dato|inferencia|supuesto)[^\]]*\]", "evidence tag"),
    (r"Juan Luis|Gemini|auditor[ií]a|NotebookLM|Claude", "internal source"),
    (r"revisad[oa] hasta|\b404\b|sin sesi[oó]n", "review-method note"),
    (r"\breel\b", "post type"),
    (r"(?<![A-Za-z0-9])D[A-Za-z0-9_-]{10}(?![A-Za-z0-9_-])", "post code"),
    (r"(Instagram|Facebook|TikTok|YouTube)\s+@?[a-z0-9_.]*[_.0-9][a-z0-9_.]*", "account handle"),
    (r"\(@?[a-z0-9]+[_.][a-z0-9_.]+\)", "account handle"),
    (r"(Instagram|Facebook)\s+[a-z][a-z0-9_.]{3,}:", "account handle"),
]

def check_public(school):
    import re
    texts = [school.get("name", "")] + school.get("findings", []) + school.get("missing", [])
    texts += [d.get("evidence", "") for d in school["criteria"].values()]
    bad = [(label, m.group(0)) for t in texts for pat, label in FORBIDDEN for m in re.finditer(pat, t)]
    if bad:
        raise SystemExit(f"{school.get('slug')}: not for the school's eyes: {bad}")

def esc(s): return html.escape(str(s or ""))

def score(school):
    total, reviewed = 0.0, 0
    for c in RUBRIC["criteria"]:
        lv = school["criteria"].get(c["key"], {}).get("level")
        if lv is None: continue
        total += lv / 3 * c["weight"]; reviewed += c["weight"]
    return round(total), reviewed

def bar(level):
    cells = "".join(
        f'<td width="25%" style="height:6px; background:{"#ff5e00" if level is not None and i < level else "#262421"}; font-size:0; line-height:0;">&nbsp;</td>'
        + ('<td width="4" style="font-size:0;">&nbsp;</td>' if i < 2 else "")
        for i in range(3))
    return f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:10px 0 0;"><tr>{cells}</tr></table>'

def build(school):
    pts, reviewed = score(school)
    rows = ""
    for c in RUBRIC["criteria"]:
        d = school["criteria"].get(c["key"], {})
        lv = d.get("level")
        lvl_txt = "Sin revisar" if lv is None else f"Nivel {lv} de 3 · {c['levels'][lv]}"
        src = d.get("source")
        src_html = f' · <a href="{esc(src)}" style="color:#938f8a;">fuente</a>' if src else ""
        rows += f'''
        <tr><td style="padding:22px 0; border-top:1px solid #262421;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td class="f-mono" style="font-size:11px; color:#bebbb6; text-transform:uppercase; letter-spacing:1px;">{esc(c['label'])}</td>
            <td align="right" class="f-mono" style="font-size:10px; color:#6b645c; letter-spacing:1px;">Peso {c['weight']}%</td></tr></table>
          {bar(lv)}
          <p class="f-mono" style="margin:10px 0 6px; font-size:10px; color:#ff5e00; text-transform:uppercase; letter-spacing:1px;">{esc(lvl_txt)}</p>
          <p class="f-body" style="margin:0; font-size:14px; line-height:1.5; color:#938f8a;">{esc(d.get('evidence','—'))}</p>
          <p class="f-mono" style="margin:6px 0 0; font-size:9px; color:#6b645c;">Revisado {esc(d.get('checked',''))}{src_html}</p>
        </td></tr>'''
    findings = "".join(f'<tr><td class="f-body" style="padding:6px 0; font-size:15px; line-height:1.55; color:#bebbb6;"><span style="color:#ff5e00;">—</span>&nbsp; {esc(f)}</td></tr>' for f in school.get("findings", []))
    missing = "".join(f'<tr><td class="f-body" style="padding:4px 0; font-size:14px; line-height:1.5; color:#938f8a;">· {esc(m)}</td></tr>' for m in school.get("missing", []))
    partial = "" if reviewed == 100 else f'<p class="f-mono" style="margin:8px 0 0; font-size:10px; color:#6b645c;">Calificación parcial: {reviewed}% de los criterios revisados.</p>'
    subject = f"Corrección ficha Generaciones · {school['name']}"
    return f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow"><title>Generaciones 2026 · {esc(school['name'])}</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Space+Grotesk:wght@400;500&family=IBM+Plex+Mono:wght@400&display=swap" rel="stylesheet">
<style>body{{margin:0;background:#080807;}} a{{color:#ff5e00;}} .f-display{{font-family:'Archivo','Arial Narrow',Arial,sans-serif;}} .f-body{{font-family:'Space Grotesk',Arial,sans-serif;}} .f-mono{{font-family:'IBM Plex Mono',Menlo,Consolas,'Courier New',monospace;}}
@media screen and (max-width:600px){{.container{{width:100% !important;}} .px{{padding-left:24px !important; padding-right:24px !important;}} .h1{{font-size:32px !important;}} .card{{padding-left:22px !important; padding-right:22px !important;}}}}</style></head>
<body><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#080807;"><tr><td align="center">
<table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" style="width:600px;">
  <tr><td class="px" style="padding:28px 40px; border-bottom:1px solid #393632;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td class="f-display" style="font-size:18px; font-weight:800; color:#bebbb6;">wmn/nd</td>
      <td align="right" class="f-mono" style="font-size:10px; color:#938f8a; text-transform:uppercase; letter-spacing:2px;">{esc(RUBRIC['study'])} · Ficha</td></tr></table></td></tr>
  <tr><td class="px" style="padding:52px 40px 36px;">
    <p class="f-mono" style="margin:0 0 20px; font-size:11px; color:#ff5e00; text-transform:uppercase; letter-spacing:3px;">Estudio anual de colegios privados</p>
    <h1 class="f-display h1" style="margin:0 0 22px; font-size:40px; line-height:1.04; font-weight:800; color:#bebbb6; text-transform:uppercase;">{esc(school['name'])}</h1>
    <p class="f-body" style="margin:0; font-size:16px; line-height:1.6; color:#938f8a;">Lo que una familia puede ver hoy de su colegio desde fuera, medido con cinco criterios públicos. No califica la calidad pedagógica.</p>
  </td></tr>
  <tr><td class="px" style="padding:0 40px 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#141413; border:1px solid #393632; border-radius:4px;"><tr><td class="card" style="padding:30px 32px;">
      <p class="f-mono" style="margin:0 0 6px; font-size:10px; color:#938f8a; text-transform:uppercase; letter-spacing:2px;">Calificación</p>
      <p class="f-display" style="margin:0; font-size:56px; font-weight:800; color:#ff5e00; letter-spacing:-2px; line-height:1;">{pts}<span style="font-size:20px; color:#6b645c; letter-spacing:0;"> / {reviewed}</span></p>
      {partial}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:18px;">{rows}</table>
    </td></tr></table></td></tr>
  <tr><td class="px" style="padding:0 40px 36px;">
    <p class="f-mono" style="margin:0 0 14px; font-size:10px; color:#938f8a; text-transform:uppercase; letter-spacing:2px;">[Hallazgos]</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">{findings}</table></td></tr>
  <tr><td class="px" style="padding:0 40px 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #393632;"><tr><td style="padding-top:30px;">
      <p class="f-mono" style="margin:0 0 12px; font-size:10px; color:#938f8a; text-transform:uppercase; letter-spacing:2px;">Para la evaluación a fondo</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">{missing}</table>
      <p class="f-body" style="margin:18px 0 22px; font-size:15px; line-height:1.6; color:#bebbb6;">La evaluación a fondo revisa estos puntos con evidencia del propio colegio y pasa por jurado. Cuesta $15,000 MXN y se descuenta completo si el colegio contrata cualquier servicio de wmn/nd.</p>
      <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border:1px solid #ff5e00; border-radius:4px;">
        <a href="https://wa.me/{WA}" class="f-mono" style="display:inline-block; padding:13px 26px; font-size:11px; color:#ff5e00; text-decoration:none; text-transform:uppercase; letter-spacing:1px;">Pedir la evaluación a fondo &rarr;</a></td></tr></table>
    </td></tr></table></td></tr>
  <tr><td class="px" style="padding:32px 40px 40px; background:#0b0b0a; border-top:1px solid #393632;">
    <p class="f-mono" style="margin:0; font-size:9px; line-height:1.9; color:#6b645c;">Datos públicos revisados por wmn/nd al {esc(school.get('as_of',''))}. Esta ficha es solo para {esc(school['name'])}: no se publica ni se compara con nombres de otros colegios. Si un dato está mal o incompleto, <a href="mailto:{MAILBOX}?subject={html.escape(subject).replace(' ','%20')}" style="color:#938f8a;">escríbanos</a> y lo corregimos antes de cerrar el estudio.</p>
  </td></tr>
</table></td></tr></table></body></html>'''

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("files", nargs="+"); ap.add_argument("--out", required=True)
    a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
    for f in a.files:
        s = json.load(open(f, encoding="utf-8"))
        check_public(s)
        p = os.path.join(a.out, f"ficha-{s['slug']}.html")
        open(p, "w", encoding="utf-8").write(build(s)); print(p, score(s))

if __name__ == "__main__": main()
