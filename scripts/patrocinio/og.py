import subprocess, pathlib, io
from PIL import Image
import build as B  # reutiliza fuentes, CSS y fotos
OUT=B.REPO/"public/og"
TX={"es":("Patrocinio · Temporada 2027","Objetivo","Dakar","Paquetes desde 10 € · Marcas, eventos y contenido","34.130 seguidores en redes"),
    "en":("Sponsorship · 2027 season","Road to","Dakar","Packages from €10 · Brands, events and content","34,130 followers across networks")}
for lang,(k,h1,h2,sub,aud) in TX.items():
    html=f"""<!doctype html><meta charset=utf-8><style>{B.CSS}
    body{{width:1200px;height:630px;overflow:hidden}}
    .pg{{width:1200px;height:630px;background:linear-gradient(90deg,rgba(5,12,37,.95) 0,rgba(5,12,37,.75) 42%,rgba(5,12,37,.05) 75%),url({B.P['cover']}) 70% center/cover}}
    </style><section class=pg>{B.logo()}
    <div style="position:absolute;left:64px;top:120px">
     <span class=k style="font-size:24px">{k}</span>
     <h1 style="font-size:150px;margin-top:18px">{h1}<span>{h2}</span></h1>
     <div class=flag style="margin-top:20px"><i></i><i></i><i></i></div>
     <div style="font-family:B;font-weight:600;font-size:30px;color:#e4e9f7">{sub}</div></div>
    <div style="position:absolute;right:40px;top:30px;background:#f7c600;color:#050c25;padding:8px 22px;font-family:BC;font-weight:900;font-style:italic;font-size:30px;clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)">{aud}</div>
    <div class=foot style="height:58px"><div class=w style="padding-left:64px;font-size:26px">ACMMOTORSPORT.COM</div><div class=r style="font-size:24px">{'PATROCINA EL PAJERO' if lang=='es' else 'SPONSOR THE PAJERO'} →</div></div>
    </section>"""
    hp=B.WORK/f"og-{lang}.html"; hp.write_text(html); png=B.WORK/f"og-{lang}.png"
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--hide-scrollbars","--window-size=1200,630",f"--screenshot={png}",hp.as_uri()],check=True,capture_output=True)
    out=OUT/f"patrocinio-{lang}.jpg"; Image.open(png).convert("RGB").save(out,"JPEG",quality=84,optimize=True,progressive=True)
    print(out,out.stat().st_size//1024,"KB")
