import base64,glob
import os; F=os.environ.get('FONTS_DIR','node_modules/@fontsource/')  # npm i @fontsource/archivo @fontsource/space-grotesk @fontsource/ibm-plex-mono
def face(n,pkg,w): 
    d=base64.b64encode(open(f'{F}{pkg}/files/{pkg}-latin-{w}-normal.woff2','rb').read()).decode()
    return f"@font-face{{font-family:'{n}';font-weight:{w};src:url(data:font/woff2;base64,{d}) format('woff2');}}"
faces=''.join([face('Archivo','archivo',w) for w in(700,800)]+[face('Space Grotesk','space-grotesk',w) for w in(400,500,700)]+[face('IBM Plex Mono','ibm-plex-mono',w) for w in(400,500)])
css=faces+'''
@page{size:Letter;margin:15mm 17mm 14mm}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Space Grotesk',Arial,sans-serif;font-size:10pt;line-height:1.42;color:#080807;-webkit-print-color-adjust:exact}
a{color:inherit;text-decoration:none}
h1{font-family:'Archivo';font-weight:800;font-size:30pt;line-height:.95;letter-spacing:-.02em;text-transform:uppercase}
.m{font-family:'IBM Plex Mono',monospace;font-size:8pt;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;color:#524d47}
.o{color:#c94a00}
h2{font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:8.5pt;letter-spacing:.08em;text-transform:uppercase;border-top:1px solid #080807;padding-top:7px;margin:15px 0 9px;break-after:avoid}
h3{font-family:'Space Grotesk';font-weight:700;font-size:10.5pt;line-height:1.25}
.g{display:grid;grid-template-columns:1fr 1fr;gap:10px 26px}
.g>div,.x{break-inside:avoid}
.x{display:grid;grid-template-columns:34mm 1fr;padding:5.5px 0;border-top:1px solid #dedcd6}
.x.f{border-top:0;padding-top:0}
.x p{color:#3a3631}
.x p.o{color:#c94a00;padding-top:1.5px}
.r{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 12px}.r .m{color:#524d47}
'''
def page(t,b,extra=''): return f'<!doctype html><html lang="es"><meta charset="utf-8"><title>{t}</title><style>{css}{extra}</style><body>{b}</body></html>'
contact='CDMX &nbsp;·&nbsp; <a href="tel:+525514993121">55 1499 3121</a> &nbsp;·&nbsp; <a href="mailto:juanluis.contreras@gmail.com" style="text-transform:none">juanluis.contreras@gmail.com</a><br><a style="text-transform:none" href="https://www.linkedin.com/in/juanluiscontreras/">linkedin.com/in/juanluiscontreras</a> &nbsp;·&nbsp; <a style="text-transform:none" href="https://wemakenoisenotdigital.com">wemakenoisenotdigital.com</a>'
head=f'<header><h1>Juan Luis<br>Contreras</h1><p class="m o" style="margin-top:9px">Dirección creativa · Estrategia de marca · Diseño</p><p class="m" style="margin-top:3px">{contact}</p></header>'
bio='Soy director creativo y diseñador gráfico, con más de 25 años de trabajo en publicidad, medios digitales y arte. Sigo de cerca las nuevas tendencias y las convierto en estrategia creativa. Concibo la idea, superviso su ejecución y cuido que la marca sea coherente en cada pieza. Dirijo equipos creativos, presento a clientes y combino el oficio del diseño con comunicación y pensamiento estratégico.'
cap=[('Coherencia y continuidad conceptual','Metas alcanzables de largo plazo, piezas que se conectan entre sí y evaluación constante para que la identidad se sostenga.'),
('Planeación y organización proactiva','Tareas divididas y calendarizadas, seguimiento continuo y ajustes cuando cambian las circunstancias.'),
('Potencialización y crecimiento','Dirección clara, comunicación abierta, retroalimentación y desarrollo de las fortalezas de cada persona del equipo.'),
('Plataformas digitales','Arquitectura de información, diseño UX/UI, prototipado y desarrollo de sitios y plataformas a la medida.')]
pro=[('Love Academy','Desde 2014 · Marca y plataforma','Dirección creativa de la marca, su ecosistema de siete marcas propias, el sitio y los minisitios para talento internacional. Para Papaya Playa Project, Immersion: más de 300 eventos entre 2020 y 2022.'),
('Street Trees by Absolut','2019 · Intervención urbana','Dirección creativa con Anonymous Society. Obras de Boamistura, Revost y Seher One en la Ciudad de México. Seis shortlists en Cannes Lions y El Ojo de Iberoamérica.'),
('The Beauty Project','2017–2020 · Arte en espacio público','Dirección de arte en colaboración con Sagmeister &amp; Walsh. Tres intervenciones en la Ciudad de México, con Retna, Olivia Steele y AEC Interesni Kazki.'),
('IKAL Restaura','2026 · Festival en Tepoztlán','Identidad, sitio bilingüe y señalética, con un sello para cada escenario: Fuego, Tierra, Agua y Aire.'),
('ETHOS','Portal y micrositios','Diseño del portal de un think tank de políticas públicas y de sus micrositios.'),
('Proyectos editoriales','Informes, revistas y catálogos','Informes anuales de Ford (2006–2009), revista Horizontes de Banamex, El Mundo del Café, Autoexplora y catálogos de promoción turística de SECTUR.')]
exp=[('2019 / Actual','wmn/nd · We Make Noise // Not Digital','Socio Director','Consultoría creativa interdisciplinaria: marca, plataformas digitales y productos propios.'),
('Nov 14 / Dic 26','Anonymous Society','Director Creativo Digital // Remoto','Proyectos y experiencias que cruzan arte, música, tecnología y cultura: Love Academy, Mano de Obra, The Beauty Project y Resonance Talent House.'),
('Jul 12 / Nov 14','SUMA+ MKT','Director Creativo','Dirección de las divisiones de Creatividad y Diseño. Coca Zero, Nike, Calvin Klein, Grupo Modelo, Pernod Ricard, Diageo y Heineken.'),
('Oct 13 / Oct 14','CONECT','Director Creativo Digital','Ecosistemas digitales para Nissan, Pepsi, Calvin Klein y American Eagle. Más de 50 activaciones interactivas; 40% más ventas para Calvin Klein con un web hub y campaña en redes.'),
('Ene 11 / Jul 12','A/B The Line Solutions / Educa','Director Creativo Asociado','Acciones BTL para Energizer, Eveready, Banana Boat, TV Azteca Monterrey y Editorial Televisa.'),
('Oct 08 / Dic 10','Kontrabando / Arts &amp; Crafts México','Creativo / Producción','Estrategia digital y producción de propiedades creativas como Indie-O Fest.'),
('Feb 07 / Ago 08','One To One','Director de Arte Sr.','Mercadotecnia directa para Chanel, Sodexho, AMEX, Honda, Ford y Bancomer.'),
('May 05 / Feb 07','Grupo Autofin México','Director de Arte Sr. / Coord. Proyectos Especiales',''),
('May 04 / May 05','Leo Burnett México','Director de Arte Jr.','Aeroméxico.'),
('Ene 04 / Abr 04','Ad Mirabile! Comunication Group','Trainee Creativo',''),
('Feb 00 / Ene 04','Burós de diseño','Salamandra Diseñadores: Diseñador Gráfico Sr. · Studio Sinopsis: Socio Director · Más Diseño: Diseñador Gráfico Jr.','')]
doc=head+f'<h2>Perfil</h2><p style="font-size:11pt;line-height:1.45">{bio}</p>'
doc+='<h2>Capacidades</h2><div class="g">'+''.join(f'<div><h3>{a}</h3><p>{b}</p></div>' for a,b in cap)+'</div>'
doc+='<h2>Proyectos seleccionados</h2><div class="g">'+''.join(f'<div><h3>{a}</h3><p class="m o">{m}</p><p>{b}</p></div>' for a,m,b in pro)+'</div>'
doc+='<p style="margin-top:9px"><b>También:</b> KIBOU, ARENA Tulum, PLOT México, Chronic Life y Art Walk México (30,000 asistentes, 2014).</p>'
doc+='<h2 style="break-before:page;margin-top:0">Experiencia profesional</h2>'+''.join(f'<div class="x{" f" if i==0 else ""}"><p class="m o">{d}</p><div><div class="r"><h3>{p}</h3><p class="m">{r}</p></div>{f"<p>{t}</p>" if t else ""}</div></div>' for i,(d,p,r,t) in enumerate(exp))
doc+='''<div class="g" style="gap:0 26px"><div><h2>Reconocimientos</h2><p><b>Cannes Lions 2019</b> · 3 shortlists, Street Trees by Absolut: Media, Design y Objetivos de Desarrollo Sostenible (Ciudades Sostenibles).</p><p style="margin-top:4px"><b>El Ojo de Iberoamérica</b> · 3 shortlists: Design, Sustentable y Vía Pública.</p><h2>Herramientas</h2><p>Photoshop, Illustrator, Acrobat Pro, edición de video y Cursor.</p></div>
<div><h2>Formación</h2><p><b>Diseñador Gráfico</b>, Universidad del Valle de México (1999).</p><p style="margin-top:4px">Performance Coaching (2015–2020) · Creatividad y Pensamiento Estratégico (2014) · Administración de Proyectos (2008) · Talleres Creativos, Leo Burnett (2004) · Visualización Creativa (2001).</p></div></div>'''
open('strategic.html','w').write(page('Juan Luis Contreras · Dirección creativa y estrategia de marca',doc))
P=['Me postulo a la Coordinación de Diseño. Soy diseñador gráfico y director creativo, con más de 25 años de trabajo en publicidad, medios digitales y arte. Concibo ideas, superviso su ejecución y cuido que cada pieza responda a los objetivos de la organización y a su identidad.',
'Trabajo con tres principios:',
'<b>Coherencia.</b> Fijo metas alcanzables y de largo plazo, y conecto cada pieza con las demás para que la identidad se sostenga.',
'<b>Planeación.</b> Divido y calendarizo las tareas, les doy seguimiento y ajusto cuando cambian las circunstancias.',
'<b>Crecimiento.</b> Me comunico con apertura, doy retroalimentación y apoyo técnico, y ayudo a que cada persona desarrolle sus fortalezas.',
'Así trabajé en los informes anuales de Ford, en el portal de ETHOS, un think tank de políticas públicas, y en Street Trees by Absolut, intervención urbana en los shortlists de Cannes Lions 2019.',
'Creo en un diseño que conecta a las personas y provoca cambios. No por accidente, sino por diseño. Por eso me interesa trabajar con ustedes.','Gracias por su tiempo.']
let=head+'<div style="border-top:1px solid #080807;margin-top:20px;padding-top:9px" class="m">Carta de motivos · Coordinación de Diseño</div><div class="l"><p>Equipo de Oxfam México:</p>'+''.join(f'<p>{p}</p>' for p in P)+'<p style="margin-top:26px"><b>Juan Luis Contreras</b></p></div>'
open('carta.html','w').write(page('Carta de motivos · Juan Luis Contreras',let,'.l{max-width:150mm;margin-top:34px;font-size:11.5pt;line-height:1.55}.l p{margin:0 0 12px}'))
