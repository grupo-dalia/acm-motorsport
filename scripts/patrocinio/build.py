"""Dossier de patrocinio ACM Motorsport 2027 (ES/EN) → PDF apaisado A4 con Chrome headless."""
# Fuentes: npm pack @fontsource/barlow-condensed @fontsource/barlow y descomprimir en /tmp/fonts/{barlow-condensed,barlow}. Uso: python3 build.py && python3 og.py
import base64, io, subprocess, sys, pathlib
import qrcode
from PIL import Image

REPO = pathlib.Path(__file__).resolve().parents[2]
MEDIA = REPO / "public/media"
FONTS = pathlib.Path("/tmp/fonts")
OUT = REPO / "public/patrocinio"
OUT.mkdir(exist_ok=True)
WORK = pathlib.Path("/tmp/dossier"); WORK.mkdir(exist_ok=True)


def img(name, w=1800):
    im = Image.open(MEDIA / name).convert("RGB")
    im.thumbnail((w, w))
    b = io.BytesIO(); im.save(b, "JPEG", quality=78, optimize=True)
    return "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()


def font(pkg, file):
    p = FONTS / pkg / "files" / file
    return "data:font/woff2;base64," + base64.b64encode(p.read_bytes()).decode()


def qr(url):
    q = qrcode.QRCode(border=1, box_size=10); q.add_data(url); q.make()
    b = io.BytesIO(); q.make_image(fill_color="#050c25", back_color="white").save(b)
    return "data:image/png;base64," + base64.b64encode(b.getvalue()).decode()


FONT_CSS = "".join(
    f"@font-face{{font-family:'{fam}';font-weight:{wt};font-style:{st};src:url({font(pkg, f'{pkg}-latin-{wt}-{st}.woff2')})}}"
    for fam, pkg, wt, st in [
        ("BC", "barlow-condensed", 700, "italic"), ("BC", "barlow-condensed", 800, "italic"), ("BC", "barlow-condensed", 900, "italic"),
        ("B", "barlow", 500, "normal"), ("B", "barlow", 600, "normal"), ("B", "barlow", 700, "normal"), ("B", "barlow", 900, "italic"),
    ]
)

P = {k: img(v, 1500) for k, v in {
    "cover": "garrotxa-pajero-tramo.jpg", "andres": "andres-retrato-gorra.jpg", "derrape": "certt-2024-derrape.jpg",
    "monte": "pajero-pista-montana.jpg", "logos": "selva-salida-euro4x4parts.jpg", "cabina": "pajero-cabina-navegacion.jpg",
    "parque": "garrotxa-parque.jpg", "vadeo": "salou-vadeo.jpg", "atardecer": "pajero-atardecer.jpg", "taller": "taller-euro4x4parts.jpg",
}.items()}

T = {
 "es": dict(
  url="https://www.acmmotorsport.com/patrocinio", file="dossier-acm-2027-es.pdf",
  kicker="Dossier de patrocinio · Temporada 2027", h1="Objetivo", h2="Dakar",
  sub="Un Mitsubishi Pajero de 1989, un piloto y una audiencia que nos sigue carrera a carrera. Buscamos marcas que quieran hacer el camino con nosotros.",
  p2k="El proyecto", p2h1="Un piloto,", p2h2="un Pajero del 89",
  p2=["Soy Andrés Cubero Moreno. Corro con un Mitsubishi Pajero MK1 de 1989, batalla larga y motor 2.5 turbodiésel. Un clásico de verdad en carreras de verdad.",
      "Debuté en 2024 en el Campeonato de España de Rallyes Todoterreno (CERTT) y quedé 5.º en el Rallye TT Jaén Mar de Olivos. En 2026 corro la Off-Road Classic Cup de regularidad en Cataluña.",
      "Todo lo contamos en vídeo: la serie <b>Objetivo Dakar</b> en YouTube y el día a día en Instagram y TikTok. Quien nos patrocina sale en el coche y en la historia."],
  facts=[("1989", "Año del Pajero"), ("2", "Campeonatos: CERTT y Classic Cup"), ("5.º", "Debut CERTT, Jaén")],
  p3k="Hoja de ruta", p3h1="De la regularidad", p3h2="al Dakar",
  road=[("2024", "Debut", "CERTT: Jaén, Lorca, Cierzo y Cuenca."), ("2025", "Parón", "Un año sin competir, contado en el piloto de Objetivo Dakar."),
        ("2026", "Regularidad", "Off-Road Classic Cup: cinco pruebas en Cataluña."), ("2027", "Salto internacional", "Vuelta al CERTT y Rallye du Maroc."),
        ("2028", "Dakar", "El objetivo que da nombre al proyecto.")],
  now="Ahora", p4k="Audiencia", p4h1="Quién", p4h2="nos ve",
  aud_note="Seguidores a 4 de diciembre de 2026, datos de Metricool. La suma es por cuentas: una misma persona puede seguirnos en varias redes. En la web mostramos las cifras actualizadas.",
  views_l="Visualizaciones en un día", views_n="Pico del 4 de dic. de 2026 entre Instagram (123.176) y Facebook (213.715). No es una media diaria.",
  total_l="Seguidores sumando redes", aud_who="Público aficionado al 4x4, los clásicos, el rally raid y la mecánica, mayoritariamente en España.",
  p5k="Qué compra una marca", p5h1="Visibilidad", p5h2="que se ve y se cuenta",
  brands=[("Coche", "Tu logo en el Pajero: tramos, parque cerrado, fotos oficiales y prensa local.", "logos"),
          ("Contenido", "Tu marca dentro de nuestros vídeos, reels y stories. Siempre marcado como colaboración.", "cabina"),
          ("Eventos", "El coche y el piloto en tu tienda, feria o concentración, con contenido para tus redes.", "parque"),
          ("Digital", "Tu marca en acmmotorsport.com, en el muro de patrocinadores y en los agradecimientos.", "vadeo")],
  p6k="Paquetes 2027", p6h1="Elige tu", p6h2="nivel",
  pk_note="Precios con IVA incluido. Facturamos a nombre de Andrés Cubero Moreno (autónomo). Los niveles con logo se cierran con un acuerdo por escrito con espacios, medidas y entregables.",
  pk=[("Aficionado", "10 €", "Tu nombre en el muro digital."), ("Club ACM", "25 €", "Muro + agradecimiento en redes."), ("Amigo del equipo", "50 €", "Tu nombre en la zona colectiva del coche."),
      ("Colaborador local", "100 €", "Logo pequeño en el coche y en la web."), ("Bronce", "250 €", "Logo en el coche y agradecimiento en redes."), ("Plata", "500 €", "Más presencia en coche y contenido."),
      ("Oro", "1.000 €", "Presencia destacada e integración en contenido."), ("Platinum", "2.500 €", "Activaciones comerciales a medida."), ("Patrocinador principal", "desde 5.000 €", "Espacios preferentes y campaña específica."),
      ("Title Partner", "A medida", "El proyecto lleva tu nombre.")],
  extra_h="También a medida", extra=["Patrocinio técnico: material o servicios a cambio de visibilidad.", "Patrocinio de una carrera concreta, con contenido dedicado.", "El Pajero en tu evento: coche, piloto y reels/stories. Precio por evento más desplazamiento."],
  p7k="Cómo trabajamos", p7h1="Ya confían", p7h2="en nosotros",
  sp_l="Patrocinadores y colaboradores actuales",
  how=[("Acuerdo claro", "Qué incluye, dónde va el logo, cuántas piezas de contenido y en qué fechas."), ("Factura", "Emitida a nombre del piloto como autónomo, con IVA."),
       ("Informe", "Al final de cada carrera: fotos, piezas publicadas y alcance de cada una."), ("Transparencia", "En la web contamos en qué se va el dinero del proyecto.")],
  p8k="Hablemos", p8h1="Súbete", p8h2="al proyecto",
  p8="Cuéntanos qué buscas y te preparamos una propuesta a medida. Escanea el código para ver los paquetes y las cifras actualizadas.",
  footer="acmmotorsport.com · @andrescuberomoreno",
 ),
 "en": dict(
  url="https://www.acmmotorsport.com/en/sponsorship", file="dossier-acm-2027-en.pdf",
  kicker="Sponsorship deck · 2027 season", h1="Road to", h2="Dakar",
  sub="A 1989 Mitsubishi Pajero, one driver and an audience that follows us race by race. We are looking for brands that want to make the journey with us.",
  p2k="The project", p2h1="One driver,", p2h2="one '89 Pajero",
  p2=["I'm Andrés Cubero Moreno. I race a 1989 long-wheelbase Mitsubishi Pajero MK1 with the 2.5 turbodiesel. A true classic in real races.",
      "I debuted in 2024 in the Spanish Rally Raid Championship (CERTT) and finished 5th at Rallye TT Jaén Mar de Olivos. In 2026 I race the Off-Road Classic Cup regularity series in Catalonia.",
      "We film all of it: the <b>Objetivo Dakar</b> series on YouTube and day-to-day on Instagram and TikTok. Our sponsors are on the car and in the story."],
  facts=[("1989", "Pajero year"), ("2", "Series: CERTT and Classic Cup"), ("5th", "CERTT debut, Jaén")],
  p3k="Roadmap", p3h1="From regularity", p3h2="to Dakar",
  road=[("2024", "Debut", "CERTT: Jaén, Lorca, Cierzo and Cuenca."), ("2025", "Break", "A year off, told in the Objetivo Dakar pilot."),
        ("2026", "Regularity", "Off-Road Classic Cup: five events in Catalonia."), ("2027", "Going international", "Back to CERTT and Rallye du Maroc."),
        ("2028", "Dakar", "The goal behind the whole project.")],
  now="Now", p4k="Audience", p4h1="Who", p4h2="watches us",
  aud_note="Followers as of 4 December 2026, Metricool data. The total adds up accounts: one person may follow us on several networks. Live figures are on the website.",
  views_l="Views in a single day", views_n="Peak on 4 Dec 2026 across Instagram (123,176) and Facebook (213,715). Not a daily average.",
  total_l="Followers across networks", aud_who="An audience into 4x4, classics, rally raid and mechanics, mostly in Spain.",
  p5k="What a brand gets", p5h1="Visibility", p5h2="that people see and share",
  brands=[("Car", "Your logo on the Pajero: stages, parc fermé, official photos and local press.", "logos"),
          ("Content", "Your brand inside our videos, reels and stories. Always labelled as a partnership.", "cabina"),
          ("Events", "The car and the driver at your shop, trade fair or meet-up, with content for your channels.", "parque"),
          ("Digital", "Your brand on acmmotorsport.com, the sponsors wall and our thank-you posts.", "vadeo")],
  p6k="2027 packages", p6h1="Choose your", p6h2="level",
  pk_note="Prices include Spanish VAT. Invoiced by Andrés Cubero Moreno (self-employed). Logo packages are closed with a written agreement covering spaces, sizes and deliverables.",
  pk=[("Fan", "€10", "Your name on the digital wall."), ("ACM Club", "€25", "Wall + thank-you on social."), ("Team friend", "€50", "Your name on the car's collective area."),
      ("Local partner", "€100", "Small logo on the car and the website."), ("Bronze", "€250", "Logo on the car and social thank-you."), ("Silver", "€500", "Bigger presence on car and content."),
      ("Gold", "€1,000", "Featured presence and content integration."), ("Platinum", "€2,500", "Tailored commercial activations."), ("Main sponsor", "from €5,000", "Preferred spaces and a dedicated campaign."),
      ("Title Partner", "Bespoke", "The project carries your name.")],
  extra_h="Also bespoke", extra=["Technical sponsorship: products or services for visibility.", "Sponsor a specific race, with dedicated content.", "The Pajero at your event: car, driver and reels/stories. Priced per event plus travel."],
  p7k="How we work", p7h1="Brands that", p7h2="already back us",
  sp_l="Current sponsors and partners",
  how=[("Clear agreement", "What's included, where the logo goes, how many content pieces and when."), ("Invoice", "Issued by the driver as a self-employed professional, with VAT."),
       ("Report", "After every race: photos, published pieces and the reach of each."), ("Transparency", "The website shows where the project's money goes.")],
  p8k="Let's talk", p8h1="Join", p8h2="the project",
  p8="Tell us what you are after and we'll put together a tailored proposal. Scan the code to see the packages and live figures.",
  footer="acmmotorsport.com · @andrescuberomoreno",
 ),
}

AUD = [("Instagram", "20.413"), ("YouTube", "9.260"), ("TikTok", "4.072"), ("Facebook", "385")]
SPONSORS = [("Euro4x4parts", "Patrocinador principal", "Main sponsor"), ("Metal Lube", "Oficial", "Official"), ("Full Carx", "Colaborador", "Partner"),
            ("Kingbolen", "Colaborador", "Partner"), ("GIANTS Software", "Colaborador", "Partner")]

CSS = FONT_CSS + """
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:B;font-weight:500;color:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:297mm;height:210mm;position:relative;overflow:hidden;page-break-after:always;
 background:radial-gradient(at 78% 30%,#1d3fa6,#132e86 30%,#0a1a52 62%,#050c25)}
.pg:before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1.2px,transparent 1.4px);background-size:22px 22px}
.stripes{position:absolute;inset:0;background:linear-gradient(115deg,transparent 58%,rgba(120,160,255,.13) 58%,rgba(120,160,255,.13) 66%,transparent 66%,transparent 70%,rgba(227,20,30,.10) 70%,rgba(227,20,30,.10) 74%,transparent 74%)}
.in{position:absolute;inset:0;padding:18mm 20mm 22mm}
.logo{position:absolute;top:9mm;left:0;display:flex;align-items:center;gap:10px;background:#0a1a44;padding:7px 26px 7px 16px;border-left:6px solid #e3141e;
 clip-path:polygon(0 0,100% 0,calc(100% - 14px) 100%,0 100%);z-index:5}
.logo .bars{display:flex;gap:3px}.logo .bars i{width:5px;height:20px;background:#fff;transform:skewX(-18deg)}.logo .bars i:last-child{background:#e3141e}
.logo b{font-family:B;font-weight:900;font-style:italic;font-size:22px;letter-spacing:.5px}.logo b span{color:#e3141e}
.logo em{font-family:BC;font-weight:700;font-style:italic;font-size:13px;letter-spacing:.3em;color:#c9d3ee}
.num{position:absolute;top:10mm;right:14mm;background:#e3141e;font-family:BC;font-weight:800;font-style:italic;font-size:14px;letter-spacing:.14em;padding:4px 16px;
 clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);z-index:5}
.k{display:inline-block;background:#e3141e;font-family:BC;font-weight:800;font-style:italic;text-transform:uppercase;letter-spacing:.14em;font-size:15px;padding:5px 20px;
 clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)}
h1,h2{font-family:BC;font-weight:900;font-style:italic;text-transform:uppercase;line-height:.9;text-shadow:0 3px 14px rgba(0,0,0,.35)}
h2{font-size:64px;margin-top:12px}h1 span,h2 span{display:block;color:#e3141e}
.flag{display:flex;gap:6px;margin:14px 0 16px}.flag i{height:8px;transform:skewX(-30deg);background:#e3141e;width:44px}.flag i:nth-child(2){background:#f7c600;width:88px}
p{font-size:14.5px;line-height:1.5;color:#e4e9f7}p b{color:#fff}
.foot{position:absolute;left:0;right:0;bottom:0;height:11mm;background:rgba(3,8,26,.92);border-top:2px solid #e3141e;display:flex;align-items:center;z-index:5}
.foot .w{background:#e3141e;height:100%;display:flex;align-items:center;padding:0 22px 0 20mm;font-family:BC;font-weight:800;font-style:italic;letter-spacing:.12em;font-size:15px}
.foot .r{margin-left:auto;padding-right:14mm;font-family:BC;font-weight:800;font-style:italic;letter-spacing:.12em;font-size:14px;color:#f7c600}
.frame{position:absolute;border:4px solid #fff;background-size:cover;background-position:center;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.frame:before,.frame:after{content:"";position:absolute;width:26px;height:26px;border:8px solid #e3141e}
.frame:before{top:-12px;left:-12px;border-right:0;border-bottom:0}.frame:after{bottom:-12px;right:-12px;border-left:0;border-top:0}
.big{font-family:BC;font-weight:900;font-style:italic;line-height:.9}
"""


def logo():
    return '<div class="logo"><div class="bars"><i></i><i></i><i></i></div><b>AC<span>M</span></b><em>MOTORSPORT</em></div>'


def page(n, body, t, bg=None, foot=True):
    bgs = f'style="background:linear-gradient(180deg,rgba(5,12,37,.15),rgba(5,12,37,.35) 45%,#050c25 92%),url({bg}) center/cover"' if bg else ""
    return (f'<section class="pg" {bgs}>' + ("" if bg else '<div class="stripes"></div>') + logo()
            + (f'<div class="num">{n:02d} / 08</div>' if n > 1 else "") + body
            + (f'<div class="foot"><div class="w">ACMMOTORSPORT.COM</div><div class="r">@ANDRESCUBEROMORENO · OBJETIVO DAKAR</div></div>' if foot else "")
            + "</section>")


def build(lang):
    t = T[lang]
    total = "34.130" if lang == "es" else "34,130"
    views = "336.891" if lang == "es" else "336,891"
    aud = [(a, v if lang == "es" else v.replace(".", ",")) for a, v in AUD]
    s = []
    # 1 portada
    s.append(page(1, f'''<div class="in" style="display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:26mm">
      <div><span class="k">{t["kicker"]}</span></div>
      <h1 style="font-size:150px;margin-top:14px">{t["h1"]}<span>{t["h2"]}</span></h1>
      <div class="flag" style="margin-top:18px"><i></i><i></i><i></i></div>
      <p style="max-width:150mm;font-size:17px">{t["sub"]}</p></div>''', t, bg=P["cover"]))
    # 2 proyecto
    facts = "".join(f'<div style="flex:1;border-left:4px solid #e3141e;padding-left:12px"><div class="big" style="font-size:54px">{a}</div><div style="font-size:12.5px;color:#c9d3ee;text-transform:uppercase;letter-spacing:.08em">{b}</div></div>' for a, b in t["facts"])
    s.append(page(2, f'''<div class="in" style="padding-top:30mm;width:160mm">
      <span class="k">{t["p2k"]}</span><h2>{t["p2h1"]}<span>{t["p2h2"]}</span></h2><div class="flag"><i></i><i></i><i></i></div>
      {"".join(f"<p style='margin-bottom:9px'>{x}</p>" for x in t["p2"])}
      <div style="display:flex;gap:18px;margin-top:14px">{facts}</div></div>
      <div class="frame" style="right:18mm;top:28mm;width:92mm;height:135mm;background-image:url({P["andres"]})"></div>''', t))
    # 3 hoja de ruta
    road = ""
    for i, (y, h, d) in enumerate(t["road"]):
        cur = y == "2026"
        road += f'''<div style="flex:1;position:relative;padding-top:26px">
          <div style="position:absolute;top:0;left:0;width:18px;height:18px;transform:skewX(-20deg);background:{'#f7c600' if cur else ('#e3141e' if i<2 else 'rgba(255,255,255,.35)')}"></div>
          <div class="big" style="font-size:46px;color:{'#f7c600' if cur else '#fff'}">{y}</div>
          <div style="font-family:BC;font-weight:800;font-style:italic;text-transform:uppercase;font-size:19px;color:#e3141e;margin:2px 0 6px">{h}{(' · ' + t['now']) if cur else ''}</div>
          <p style="font-size:13px;padding-right:10px">{d}</p></div>'''
    s.append(page(3, f'''<div class="in" style="padding-top:30mm">
      <span class="k">{t["p3k"]}</span><h2>{t["p3h1"]}<span>{t["p3h2"]}</span></h2><div class="flag"><i></i><i></i><i></i></div>
      <div style="position:relative;margin-top:16px"><div style="position:absolute;top:8px;left:0;right:0;height:2px;background:rgba(255,255,255,.25)"></div>
      <div style="display:flex">{road}</div></div></div>
      <div class="frame" style="right:20mm;bottom:22mm;width:120mm;height:52mm;background-image:url({P["derrape"]})"></div>
      <div class="frame" style="left:20mm;bottom:22mm;width:120mm;height:52mm;background-image:url({P["monte"]})"></div>''', t))
    # 4 audiencia
    cards = "".join(f'<div style="background:rgba(5,12,37,.55);border:1px solid rgba(255,255,255,.15);border-left:6px solid #e3141e;padding:12px 16px"><div style="font-family:BC;font-weight:800;font-style:italic;text-transform:uppercase;letter-spacing:.12em;color:#c9d3ee;font-size:14px">{a}</div><div class="big" style="font-size:56px">{v}</div></div>' for a, v in aud)
    s.append(page(4, f'''<div class="in" style="padding-top:30mm">
      <span class="k">{t["p4k"]}</span><h2>{t["p4h1"]}<span>{t["p4h2"]}</span></h2><div class="flag"><i></i><i></i><i></i></div>
      <div style="display:flex;gap:16mm">
       <div style="width:130mm"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">{cards}</div>
        <p style="font-size:11.5px;color:#c9d3ee;margin-top:10px">{t["aud_note"]}</p></div>
       <div style="flex:1">
        <div style="font-family:BC;font-weight:800;font-style:italic;text-transform:uppercase;letter-spacing:.12em;color:#c9d3ee">{t["total_l"]}</div>
        <div class="big" style="font-size:96px">{total}</div>
        <div style="margin-top:8px;display:inline-block;background:#f7c600;color:#050c25;padding:8px 18px;clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)">
         <div style="font-family:BC;font-weight:800;font-style:italic;text-transform:uppercase;letter-spacing:.1em;font-size:13px">{t["views_l"]}</div>
         <div class="big" style="font-size:58px">{views}</div></div>
        <p style="font-size:11.5px;color:#c9d3ee;margin-top:8px">{t["views_n"]}</p>
        <p style="margin-top:10px">{t["aud_who"]}</p></div></div></div>''', t))
    # 5 qué compra una marca
    bc = "".join(f'''<div style="flex:1"><div class="frame" style="position:relative;height:62mm;background-image:url({P[ph]})"></div>
      <div style="font-family:BC;font-weight:900;font-style:italic;text-transform:uppercase;font-size:28px;margin-top:14px">{h}</div>
      <p style="font-size:13px;margin-top:4px">{d}</p></div>''' for h, d, ph in t["brands"])
    s.append(page(5, f'''<div class="in" style="padding-top:30mm">
      <span class="k">{t["p5k"]}</span><h2>{t["p5h1"]}<span>{t["p5h2"]}</span></h2><div class="flag"><i></i><i></i><i></i></div>
      <div style="display:flex;gap:9mm;margin-top:10px">{bc}</div></div>''', t))
    # 6 paquetes
    rows = ""
    for i, (n, pr, d) in enumerate(t["pk"]):
        hi = i >= 8
        rows += f'''<div style="display:flex;align-items:center;gap:10px;padding:6px 12px;background:{'rgba(227,20,30,.85)' if hi else 'rgba(5,12,37,.55)'};border-left:5px solid {'#f7c600' if hi else '#e3141e'}">
          <div style="width:52mm;font-family:BC;font-weight:800;font-style:italic;text-transform:uppercase;font-size:17px">{n}</div>
          <div style="width:32mm;font-family:BC;font-weight:900;font-style:italic;font-size:22px;color:{'#fff' if hi else '#f7c600'}">{pr}</div>
          <div style="flex:1;font-size:12.5px;color:#e4e9f7">{d}</div></div>'''
    s.append(page(6, f'''<div class="in" style="padding-top:26mm">
      <div style="display:flex;gap:12mm">
       <div style="width:70mm"><span class="k">{t["p6k"]}</span><h2>{t["p6h1"]}<span>{t["p6h2"]}</span></h2><div class="flag"><i></i><i></i><i></i></div>
        <p style="font-size:12px;color:#c9d3ee">{t["pk_note"]}</p>
        <div style="font-family:BC;font-weight:900;font-style:italic;text-transform:uppercase;font-size:22px;margin-top:14px;color:#e3141e">{t["extra_h"]}</div>
        {"".join(f"<p style='font-size:12.5px;margin-top:5px'>— {x}</p>" for x in t["extra"])}</div>
       <div style="flex:1;display:flex;flex-direction:column;gap:5px;margin-top:4mm">{rows}</div></div></div>''', t))
    # 7 cómo trabajamos + patrocinadores
    sp = "".join(f'<div style="background:#fff;color:#050c25;padding:10px 14px;border-left:6px solid #e3141e"><div style="font-family:BC;font-weight:900;font-style:italic;text-transform:uppercase;font-size:22px">{n}</div><div style="font-size:11.5px;color:#36437a;text-transform:uppercase;letter-spacing:.08em">{es if lang=="es" else en}</div></div>' for n, es, en in SPONSORS)
    how = "".join(f'<div style="border-top:3px solid #e3141e;padding-top:8px"><div style="font-family:BC;font-weight:900;font-style:italic;text-transform:uppercase;font-size:21px">{h}</div><p style="font-size:12.5px;margin-top:3px">{d}</p></div>' for h, d in t["how"])
    s.append(page(7, f'''<div class="in" style="padding-top:30mm">
      <span class="k">{t["p7k"]}</span><h2>{t["p7h1"]}<span>{t["p7h2"]}</span></h2><div class="flag"><i></i><i></i><i></i></div>
      <div style="display:flex;gap:12mm">
       <div style="width:118mm"><div style="font-family:BC;font-weight:800;font-style:italic;text-transform:uppercase;letter-spacing:.12em;color:#c9d3ee;margin-bottom:8px">{t["sp_l"]}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">{sp}</div></div>
       <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;align-content:start">{how}</div></div></div>
      <div class="frame" style="left:20mm;right:20mm;bottom:22mm;height:44mm;background-image:url({P["taller"]});background-position:center 40%"></div>''', t))
    # 8 contacto
    s.append(page(8, f'''<div class="in" style="display:flex;align-items:flex-end;gap:16mm;padding-bottom:28mm">
      <div style="flex:1"><span class="k">{t["p8k"]}</span><h1 style="font-size:110px;margin-top:12px">{t["p8h1"]}<span>{t["p8h2"]}</span></h1>
       <div class="flag"><i></i><i></i><i></i></div><p style="max-width:140mm;font-size:16px">{t["p8"]}</p>
       <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <div style="background:#fff;color:#050c25;padding:8px 18px;font-family:B;font-weight:900;font-style:italic;font-size:22px">acm<span style="color:#e3141e">motorsport</span>.com</div>
        <div style="background:#e3141e;padding:8px 18px;font-family:BC;font-weight:800;font-style:italic;font-size:22px;letter-spacing:.04em">HOLA@ACMMOTORSPORT.COM</div></div>
       <p style="margin-top:10px;color:#c9d3ee">Andrés Cubero Moreno · Instagram, YouTube, TikTok: @andrescuberomoreno</p></div>
      <div style="background:#fff;padding:10px;border:4px solid #e3141e"><img src="{qr(t['url'] + '?utm_source=dossier&utm_medium=pdf&utm_campaign=patrocinio-2027')}" style="width:52mm;display:block"></div></div>''', t, bg=P["atardecer"]))
    html = f"<!doctype html><html lang='{lang}'><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(s)}</body></html>"
    hp = WORK / f"dossier-{lang}.html"; hp.write_text(html)
    out = OUT / t["file"]
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer", f"--print-to-pdf={out}", hp.as_uri()],
                   check=True, capture_output=True, timeout=120)
    print(out, out.stat().st_size // 1024, "KB")


if __name__ == "__main__":
  for l in sys.argv[1:] or ["es", "en"]:
    build(l)
