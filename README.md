# Kit de reels ACM (curiosidades con monigote + cara de Andrés)

Restaurar en un chat nuevo (rutas absolutas /home/claude/...):

```bash
cd /home/claude && git clone -b reels-kit --single-branch https://github.com/grupo-dalia/acm-motorsport.git kit
bash kit/restore.sh
```

Contenido:
- st/        lib.py (stick(), text, paper), main.py (captions, main_pose), fuentes Barlow
- bf/        common.py (setup, run, hit, SH), asr.py (sherpa-onnx whisper base), mix.py
- reel2/sfx.py, st3/sfx2.py  efectos (impact, whoosh, popu, ding, clank)
- v14/       ÚLTIMA plantilla: scene.py (reel "mismo coche, otro nombre" con fotos, banderas, expediente, camiseta, teaser, CTA, bucle y variantes de gancho), helpers.py (cover, car, flag incl. pk/id/th/tr/ro, slam, whip, counter), mkaudio.py (recorte de pausas 0.16->0.08 + atempo 1.08), audio.py (mezcla voz 0.85 + sfx 0.16), stitch.py (unir tiles de captura)
- v13/src/   hd_*.png = 8 cabezas de Andrés con borde blanco (neutro, sonrisa, habla, wow, esceptico, enfadado, risa, explica); logos Ford/Nissan
- faces/     recortes completos de las 8 caras
- thumbs/    miniaturas (th.py + th9..th14)

Flujo: ver claude/reels-briefing.md en el proyecto ACM MOTORSPORT.
Render: `cd v14/<var> && V=<var> python3 ../scene.py check 1.0 5.0` (fotogramas) o `render` (vídeo -> out.v.mp4); luego `V=<var> python3 ../audio.py` y ffmpeg -c:v libx264 -crf 24 para ~8 MB.
Captura de fotos: navegador integrado, pestaña con funciones guardadas en localStorage (EXC, SHJ, TJ) en google.com; tiles 760x560 a W=1300, zoom [0,0,800,600] a escala 1.
