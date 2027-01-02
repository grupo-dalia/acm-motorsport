# Diario de trabajo · marketing, SEO y tienda

Memoria del día a día: qué se hizo, por qué y con qué números. Lo más nuevo, arriba.
Palabras clave que se vigilan (rotar 6-10 al día): camisetas 4x4 · camiseta rally · ropa offroad · pajero mk1 ·
dakar 2027 fechas · starlink mini coche · regalo para piloto de rally · camiseta 4x4 regalo · 4x4 t-shirt ·
camisola 4x4 · t-shirt 4x4 · maglietta 4x4 · 4x4 T-Shirt · starlink mini en movimiento · ropa offroad camisetas · t-shirt 4x4 rallye ·
4x4 T-Shirt Geschenk · camiseta sin plomo 98 · camiseta rally regalo · camiseta rally todoterreno · cómo leer un roadbook ·
Starlink Mini 12V Auto · dorsales dakar 2027 · dakar 2027 entry list · Dakar 2027 Startnummern · liste engagés dakar 2027 · cómo leer un roadbook dakar · how to read a rally roadbook · qué es un rally de regularidad · rali de regularidade ·
rallye de régularité · rally di regolarità · Gleichmäßigkeitsrallye · dakar 2027 portimão · dónde ver el dakar 2027 algarve · dakar 2027 almería puerto · requisitos para correr el dakar ·
camiseta rally todoterreno · Starlink Mini voiture · Starlink Mini Auto Empfehlungslink · Starlink Mini carro Portugal · sudaderas 4x4 · sweat 4x4 homme · 4x4 hoodie · felpa 4x4 · acmmotorsport camisetas · pajero mk1 camiseta · rally di regolarità · dakar 2027 fechas etapas · acmmotorsport · regalos 4x4 · cadeaux 4x4 · 4x4 Geschenke · regali 4x4 · españoles dakar 2027 · Spanish drivers Dakar 2027 · espagnols dakar 2027 · dakar 2027 dazn horario · dakar 2027 zonas de público portugal.

---

## 2027-01-02 (sábado) · en el móvil, la barra roja tapaba el principio de la tienda. Arreglado antes del Dakar

### Cómo vamos
- **Ventas (Stripe):** las 9 sesiones de siempre (última, 7/12), **todas pruebas internas**. **0 ventas y 0 carritos abandonados
  de clientes reales.**
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Solo la factura mensual de Google Ads (cosa de Andrés). Solo leído.
- **Instagram (Metricool):** 21.481 (29/12) → 21.478 (30-31/12) → **21.481** (1/1); 4 publicaciones contadas el 1/1. Sin tocar nada
  (orden de Andrés).
- **WebSearch (resultados de EE. UU.):** no salimos en camiseta rally (manda la tienda de la FIFA con su "Rally T-shirt"), pajero mk1,
  dakar 2027 fechas, maglietta 4x4, starlink mini coche ni dakar 2027 zonas de público portugal (manda portugalresident.com y
  visitportugal.com).
- **Vercel Analytics / Search Console (panel):** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **Barra superior de una línea en el móvil, en los 6 idiomas** (este PR). Recorriendo ficha → talla → cesta → carrito en un
   iPhone simulado (build local), la barra roja de "¿Llega tarde para Reyes?…" ocupaba **3 líneas** (53-71 px) y la cabecera fija
   medía 124 px, pero las fichas, el carrito, el checkout y las noticias solo dejan 96 px arriba: **la cabecera tapaba las migas y el
   principio de la página** en cada visita desde el móvil. Pasaba también con las barras de diciembre y habría pasado con la del
   Dakar (9-23/1) en los 6 idiomas, justo en la quincena que más gente va a entrar.
   - Cada barra tiene ahora una versión corta para móvil (≤ 44 caracteres): hoy "Tarjeta regalo · envío gratis hasta el 6/1";
     del 9/1, "Dakar: −10 % en todo hasta el 23 de enero" y sus versiones en EN, PT, FR, IT y DE. Desde tablet, la larga de siempre.
   - Medido con Playwright a 320, 360 y 390 px: todas caben en una línea y la cabecera queda en 92 px (antes 124).
   - Test nuevo que no deja pasar una barra corta de más de 44 caracteres en Reyes ni en el Dakar.
2. Revisado el resto del camino de compra en móvil: talla obligatoria con aviso claro, fecha de entrega y envío gratis junto al
   botón, carrito vacío con vuelta a la tienda. Nada más que arreglar ahí. (En local no se ven las camisetas que vienen de Printful,
   como Sin Plomo 98 o Suprimo, porque no hay clave de Printful: no es un fallo de la web.)

### Qué espero
- Que quien entra desde el móvil (casi todo Instagram y buena parte de Google) vea el nombre, las migas y la foto sin que nada
  los tape; y que la barra del Dakar se lea de un vistazo del 9 al 23/1.

### Mañana (domingo 3)
- Stripe. Últimos 4 días del envío gratis.
- **5 de enero: zonas de público exactas de Portugal** en "ver el Dakar" (6 idiomas). Horarios de Teledeporte en cuanto salgan.
- 7/1: decidir qué hacer con `/navidad` (redirigir a `/tienda/regalos`).

---

## 2027-01-01 (viernes) · "Españoles en el Dakar 2027" ya sale en los 6 idiomas, y la barra avisa de que el envío gratis acaba el 6

### Cómo vamos
- **Ventas (Stripe):** las 9 sesiones de siempre (última, 7/12), **todas pruebas internas**. **0 ventas y 0 carritos abandonados
  de clientes reales.**
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Lo único nuevo de la web es el correo de Search Console de los
  250 clics (ya apuntado ayer). Resto, cosas de Andrés (MakerMade, Shapers, pedidos de Bambu Lab y Filamentor). Solo leído.
- **Instagram (Metricool):** 21.481 (29/12) → 21.478 (30/12) → **21.478** (31/12); 6 publicaciones contadas el 31/12. Sin tocar
  nada (orden de Andrés).
- **WebSearch (resultados de EE. UU.):** no salimos en camisetas 4x4, camiseta rally todoterreno, españoles dakar 2027, Spanish drivers
  Dakar 2027, espagnols dakar 2027, dakar 2027 dazn horario, regalo de última hora reyes piloto rally ni acmmotorsport. En
  "españoles dakar 2027" y "Spanish drivers Dakar 2027" manda betbrothers.es (en español incluso para la búsqueda en inglés): **no hay
  una página en inglés que lo cuente**, hueco que hoy tapamos.
- **Vercel Analytics / Search Console (panel):** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **"Españoles en el Dakar 2027" en EN, PT, FR, IT y DE** (este PR). Era lo único nuevo que seguía solo en español (regla fija de
   Andrés) y quedan 8 días para la salida. Las tablas (22 motos, camiones, SSV, Challenger, Stock, 9 Dakar Classic, Mission 1000)
   van igual, con las fuentes de la española; los enlaces llevan a la versión de cada idioma de dorsales, Dakar Classic, Almería,
   Santana y hoja de ruta. En PT, una línea sobre el paso por Alentejo y Algarve. `updated: 2027-01-01` para que IndexNow las mande.
2. **La guía de dorsales (la más leída del Dakar) enlaza a este artículo en los 6 idiomas**, justo después de los favoritos.
   Antes no había enlace en ningún sentido entre las dos.
3. **Barra de la tienda en España:** del 1 al 6/1 dice "envío gratis **solo hasta el 6 de enero**". Es verdad (el envío gratis
   acaba el 6 y la rebaja del Dakar no empieza hasta el 9) y es el único motivo real para no esperar. Sigue llevando a la tarjeta regalo.
   Test nuevo.

### Qué espero
- Que las versiones en inglés y francés recojan algo de "Spanish riders Dakar 2027" / "espagnols Dakar 2027" en la semana de carrera.
- Algún pedido del 1 al 6/1 por el fin del envío gratis. Si no hay ni un checkout, el problema está en la ficha o el carrito, no en la barra.

### Mañana (sábado 2)
- Stripe. Revisar la ficha de producto y el carrito en móvil (captura con Playwright de la build local) buscando fricción.
- **5 de enero: zonas de público exactas de Portugal** en "ver el Dakar" (6 idiomas). Horarios de Teledeporte en cuanto salgan.
- 7/1: decidir qué hacer con `/navidad` (redirigir a `/tienda/regalos`).

---

## 2026-12-31 (jueves) · Google sí nos manda gente: 250 clics en 28 días. La guía de "ver el Dakar", al día en 6 idiomas

### Cómo vamos
- **Ventas (Stripe):** las 9 sesiones de siempre (última, 7/12), **todas pruebas internas**. **0 ventas y 0 carritos abandonados
  de clientes reales.**
- **Search Console (correo de Google, 31/12):** **250 clics desde la Búsqueda de Google en los 28 días previos al 29/12.** Corrige lo
  que veníamos apuntando: WebSearch (resultados de EE. UU., no de Google España) no es buen medidor; Google sí nos trae gente.
  Con 250 clics y 0 sesiones de pago, el problema no es solo de tráfico, es de que **la visita de guía no llega a la tienda ni al
  carrito**. Sin Search Console ni Vercel Analytics no sé qué páginas reciben esos clics.
- **WebSearch:** nuestra guía en inglés "How to watch the Dakar 2027" sale en los resultados de "Dakar 2027 Teledeporte horario
  resumen diario RTVE" (7.º resultado). No salimos en acmmotorsport (marca), pajero mk1, dorsales dakar 2027 españoles, regalos 4x4,
  Starlink Mini voiture, cómo leer un roadbook dakar ni felpa 4x4.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Lo de Search Console arriba. Correos de Andrés con MakerMade
  (colaboración CNC, 30/12), Shapers (vídeo para Seguros El Corte Inglés, ya enviado por Andrés) y pedidos suyos de Bambu Lab y
  Filamentor. Solo leído.
- **Instagram (Metricool):** 21.481 (29/12) → **21.478** (30/12); 1 publicación contada el 30/12. Sin tocar nada (orden de Andrés).
- **Vercel Analytics / Search Console (panel):** sin navegador del ordenador de Andrés; no los he mirado. Tampoco he podido abrir la
  web en vivo desde aquí (la lectura de acmmotorsport.com pide un permiso que nadie contesta en una sesión programada).

### Qué he hecho y por qué
1. **"Dónde ver el Dakar 2027" al día, en los 6 idiomas** (este PR). Faltan 9 días para el prólogo y es la búsqueda que más va a
   crecer; la guía decía "los horarios aún no están publicados". Añadido, con fuentes del 26-30/12 en el frontmatter:
   - **DAZN** (de pago) emite cada día **Zona Dakar a las 21:00** hora peninsular desde el 9/1 (resúmenes, no directo íntegro).
     RTVE (Teledeporte y RTVE Play, gratis) sigue sin publicar horarios a 31/12; lo digo con fecha. Race Center para tiempos.
   - **Portugal:** el prólogo y la etapa 1 pasan por Ourique, Almodôvar, Alcoutim y Loulé (ACP vía ODigital); **18 zonas de
     público** (5 + 13), zona de Ourique y Santana da Serra (IC1), acampada y *fan zone* en Ourique desde el 8/1. Ubicación exacta, el 5/1.
   - Nota de km: la prensa portuguesa más reciente da 115 km para la especial de la etapa 1.
   - ES: seoDescription con "DAZN" y "zonas de público en Portugal" (145 caracteres), pregunta frecuente nueva "¿Dónde ver el Dakar
     2027 en DAZN y a qué hora?" (sale como FAQ en Google), y el bloque de la sudadera enlaza también a la colección Sudaderas.
   - `updated: 2026-12-31` en los 6, para que Google vea que está al día.

### Qué espero
- Que la guía de "ver el Dakar" gane clics del 1 al 9/1 con "dazn dakar 2027", "dakar 2027 horario tv" y "dakar 2027 ourique /
  zonas de público". Del 9 al 23/1, el cierre de la guía ya cuenta el −10 % de la campaña del Dakar.

### Mañana (viernes 1)
- Stripe. Si sigue a cero con 250 clics al mes, revisar el camino guía → ficha → carrito en las guías del Dakar (las más leídas).
- Traducir **"Españoles en el Dakar 2027"** (PR #111, solo en ES; adaptado a cada idioma o con la tabla de su país) o decidir con
  Andrés si se queda solo en español por ser de España.
- **5 de enero: zonas de público exactas de Portugal** en "ver el Dakar" (6 idiomas). Horarios de Teledeporte en cuanto salgan.

---

## 2026-12-30 (miércoles) · los regalos ya tienen su página, en los 6 idiomas

### Cómo vamos
- **Ventas (Stripe):** las 9 sesiones de siempre (última, 7/12), **todas pruebas internas**. **0 ventas y 0 carritos abandonados
  de clientes reales**; nadie ha llegado al pago en los 4 días que lleva la web de vuelta.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. WildTrack (29/12) pide fecha para el reel; Andrés les ha
  propuesto el 11 o el 12/1. Metricool avisa de que el plan gratis ha llegado a las 20 publicaciones del mes. Solo leído.
- **Instagram (Metricool):** 21.479 (28/12) → **21.481** (29/12); 4 publicaciones contadas el 29/12. Sin tocar nada (orden de Andrés).
- **Buscadores (WebSearch, resultados de EE. UU.):** seguimos sin salir ni por la marca ("acmmotorsport" da ACME, ACI…). Tampoco en
  camisetas 4x4, regalo para piloto de rally, dakar 2027 etapas fechas, camisola 4x4 todo-o-terreno ni 4x4 Hoodie Geschenk. En
  "regalo para piloto de rally" mandan las guías de regalos (Diariomotor, Carwow, Motor16); en "4x4 Hoodie Geschenk", fichas de eBay.
- No he podido abrir la web desde aquí (la lectura de páginas no tenía permiso en esta sesión): no he comprobado en vivo robots, sitemap
  ni la clave de IndexNow. Vercel no ha mandado avisos de fallo.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **Colección "Regalos" en los 6 idiomas** (este PR): `/tienda/regalos`, `/en|pt|fr|it|de/shop/gifts`. Las búsquedas de regalo
   ("regalo para piloto de rally", "camiseta 4x4 regalo", "4x4 T-Shirt Geschenk", "cadeaux 4x4") las responden guías de regalos y
   páginas de categoría, y nosotros solo teníamos `/navidad`, de temporada y solo en español. La nueva sirve todo el año
   (cumpleaños, Día del Padre) y agrupa las prendas por tipo de persona: el del 4x4, el del Dakar, el del motor y sudaderas para el frío.
   Lleva la tarjeta regalo imprimible (para Reyes de última hora), "se la puedes mandar a su casa", tallas y cambios, FAQ con datos
   estructurados, ItemList, migas, hreflang, sitemap e IndexNow. Sin el producto de nombre de piloto. Envío con cifras solo en español.
2. Tarjeta "Regalos" en la tienda de cada idioma (debajo de Sudaderas) y enlace en el pie de todas las páginas.

### Qué espero
- Corto plazo (hasta el 6/1): que la tarjeta de la tienda y el pie lleven a quien entra buscando regalo a una página con la tarjeta
  imprimible a mano. Largo plazo: posicionar "regalos 4x4" y equivalentes cuando Google vuelva a rastrearnos.

### Mañana (jueves 31)
- Stripe y marca en buscadores. Si sigue sin salir nada, insistir a Andrés con Search Console (es lo único que acelera Google).
- Después del 6/1 quitar de `/navidad` lo de Reyes o redirigirla a `/tienda/regalos` (decidir el 7/1).
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-29 (martes) · Bing ya no tendrá que esperar, y el cierre de cada guía contará la rebaja del Dakar

### Cómo vamos
- **Ventas (Stripe):** las mismas 9 sesiones de siempre (última, 7/12), **todas pruebas internas**. **0 ventas y 0 carritos
  abandonados de clientes reales** en los 3 días que lleva la web de vuelta.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Ruthless Talent (Unpack) contesta a Andrés (28/12): piden
  10.000 visualizaciones por vídeo para colaborar. Solo leído.
- **Instagram (Metricool):** 21.478 (27/12) → **21.479** (28/12); 5 publicaciones contadas el 28/12. Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos ni por la marca ("acmmotorsport"), ni en camiseta rally, dakar 2027 fechas,
  starlink mini coche, maglietta 4x4, dónde ver el dakar 2027 portimão ni t-shirt 4x4 homme. En "dónde ver el Dakar Portimão" manda
  visitportugal.com en todos sus idiomas y portugalresident.com; en "dakar 2027 fechas", prensa en inglés. Seguimos sin indexar.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **IndexNow** (este PR). Tres días después de volver, ningún buscador nos saca ni por la marca. Sin Search Console no puedo pedirle
   a Google que rastree, pero sí avisar a Bing (que alimenta DuckDuckGo, Ecosia, Yahoo y el buscador de ChatGPT), Yandex, Seznam y
   Naver: clave publicada en `/1b2a948b240853c06977bf2d177ce510.txt` y cron diario `/api/indexnow` (07:23 UTC, solo producción).
   Hasta el 31/12 manda la web entera (vuelta tras la caída); después, solo artículos publicados o actualizados en 3 días y, el día
   que empieza o acaba una campaña o el envío gratis, portada, tienda y colecciones de los 6 idiomas. Gratis y sin cuenta.
2. **El cierre de tienda de todas las guías cuenta la campaña del Dakar en su idioma** (9-23/1): "Mientras dure el Dakar, −10 % en
   toda la tienda" y botón a la tienda de ese idioma. Hasta ahora, en esas dos semanas el lector de una guía del Dakar (lo que más se
   lee) veía el cierre de siempre y solo se enteraba de la rebaja por la barra de arriba. Textos en `campaigns[].pick` de
   `pricing.ts`; sin envío gratis en ningún idioma (test). Cambia solo: la página se rehace al empezar la campaña.

### Qué espero
- Que Bing empiece a sacarnos por la marca y por las guías del Dakar en días, no semanas. Lo mido mañana con la marca.
- Del 9 al 23/1, más clics de guía → tienda que de barra → tienda (sin analítica, solo lo veré en checkouts de Stripe).

### Mañana (miércoles 30)
- Stripe y marca en buscadores. Si el cron de IndexNow falla, saldrá en los logs de Vercel (no los veo; lo miraré si tengo navegador).
- Revisar que la portada y la tienda no se queden con "regalo de última hora" más allá del 6/1.
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-28 (lunes) · cada guía, en sus 6 idiomas, ya lleva a camisetas 4x4 y sudaderas

### Cómo vamos
- **Ventas (Stripe):** 9 sesiones en la cuenta, la última del 7/12, **todas pruebas internas**. **0 ventas y 0 carritos abandonados
  de clientes reales**, también en los dos días que lleva la web de vuelta.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. KnowledgeDP confirma a Andrés (28/12) lo que autorizó para su
  directorio. Vercel avisa de un **preview fallido** de la rama `codigo-acmtv10-borrador` (27/12): no es mía y no afecta a producción;
  main sigue "Deployment has completed" (27/12).
- **Instagram (Metricool):** 21.477 (26/12) → **21.478** (27/12); 7 publicaciones contadas el 27/12. Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camisetas 4x4, pajero mk1 camiseta, 4x4 hoodie, camisola 4x4,
  rally di regolarità, dakar 2027 fechas etapas ni por la marca ("acmmotorsport"). `site:acmmotorsport.com` tampoco devuelve nada en
  este buscador: tras 12 días caída hay que esperar a que Google vuelva a rastrear (y pedirlo en Search Console).
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.
- PR #111 (españoles en el Dakar 2027), #103 y #85/#2 abiertos desde la cuenta del grupo: no son míos, no los toco.

### Balance de la semana (21-27/12 frente a 14-20/12)
- Ventas: 0 y 0. La web estuvo caída del 14 al 26/12, así que la semana real de tienda abierta son 2 días.
- Instagram: +27 seguidores (21.451 → 21.478) frente a +16 la anterior, sin publicar nosotros nada.
- Trabajo: 15 PRs fusionados en la semana (hasta el #110): campaña Dakar programada (9-23/1), Starlink en 6 idiomas, colecciones de
  camisetas 4x4 y sudaderas, club traducido. Todo lo de diciembre ya está en la calle desde el 26/12.

### Qué he hecho y por qué
1. **El cierre de tienda de todos los artículos enlaza a las dos colecciones** (este PR). Debajo de "Ver la tienda", una línea
   "Por prenda: Camisetas 4x4 · Sudaderas" en el idioma de la guía (EN "Shop by type", PT "Por peça", FR "Par article", IT "Per capo",
   DE "Nach Art"). Las guías son casi todo lo que publicamos y su lector, si quiere comprar, aterrizaba en la tienda general; ahora
   tiene un enlace con la palabra que buscamos subir. Los nombres salen de un único sitio (`src/i18n/collections.ts`), que usa también el pie.
2. **Pajero MK1 y regularidad, en los 6 idiomas, enlazan a las colecciones dentro del texto** (lo que quedó pendiente ayer): el Pajero
   a camisetas 4x4 junto a la camiseta de la ficha técnica; la de regularidad, a sudaderas y camisetas 4x4 en el cierre. En español la
   regularidad no tenía ni una frase antes del producto. Test nuevo que lo vigila en los 6 idiomas.

### Qué espero
- Más clics de guía → colección que de guía → tienda general, y que Google entienda antes de qué van las colecciones (enlaces con la
  palabra clave desde ~100 páginas en su idioma). Sin analítica no lo podré medir hasta tener el navegador o Search Console.

### Mañana (martes 29)
- Stripe y si Google ya nos vuelve a sacar por la marca.
- Mirar qué guías tienen más tirón (Dakar) y si conviene meter la campaña de enero en su cierre a partir del 9/1.
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-27 (domingo) · la web vuelve a estar en la calle; sudaderas con página propia y el club deja de hablar solo español

### Cómo vamos
- **✅ Vercel funciona otra vez.** El despliegue de main del 26/12 (13:13) terminó bien y la web responde: comprobado `/tienda`,
  la portada y la colección `/tienda/camisetas-4x4` con el catálogo real de Printful: **19 prendas** (17 camisetas y 2 sudaderas),
  también en `/en/shop/4x4-t-shirts`. La tienda enseña 38 productos y el aviso de "última hora" para Reyes.
- **Ventas (Stripe, vuelve a funcionar):** 9 sesiones de pago en total en la cuenta y **todas son pruebas internas**
  (hola@ / la cuenta de Andrés; la última, el 7/12). **0 ventas y 0 carritos abandonados de clientes reales**, también desde que la
  web volvió ayer. Nadie ha llegado al pago todavía.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos. Solo el recibo de Vercel Pro (26/12) y el aviso de inicio de sesión.
- **Instagram (Metricool):** 21.470 (25/12) → **21.477** (26/12); 3 publicaciones contadas el 26/12. Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camisetas 4x4, sudaderas 4x4, pajero mk1, camisola 4x4, sweat 4x4 homme,
  dónde ver el dakar 2027 portimão ni "acmmotorsport camisetas" (tampoco por marca: Google aún no ha vuelto a pasar tras 12 días caída).
  En "sudaderas 4x4" y "sweat 4x4 homme" vuelven a salir solo páginas de categoría (Decathlon, Zalando, Redbubble, Polaris).
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **Colección "Sudaderas" en los 6 idiomas** ([PR #110](https://github.com/grupo-dalia/acm-motorsport/pull/110)): `/tienda/sudaderas`, `/en|pt|fr|it|de/shop/hoodies`. Es enero y lo que
   se compra para el frío es sudadera, pero las 5 que tenemos solo salían mezcladas en la tienda. Ahora tienen su página por idioma,
   con la búsqueda en el título ("sudaderas 4x4", "4x4 hoodies", "sweatshirts 4x4", "sweats 4x4", "felpe 4x4", "4x4 Hoodies"),
   FAQ con datos estructurados, ItemList, migas, hreflang y sitemap. Las de todoterreno salen primero. Datos de la prenda sacados de
   las fichas (Cotton Heritage M2580); envío con cifras solo en español. Tarjeta en la tienda de cada idioma (debajo de la de camisetas
   4x4) y enlace desde la colección de camisetas.
2. **El pie de todas las páginas enlaza a las dos colecciones**, en su idioma. Enlazado interno desde las ~200 páginas de la web, que es
   lo que más ayuda a que Google las coja rápido.
3. **El formulario del club ya no está en español en los otros idiomas.** Un francés veía "Tu correo", "Acepto la política de
   privacidad" y los mensajes en español. Ahora va en los 6 idiomas (y avisa de que el correo de confirmación y la política son en
   español). La API devuelve además un código para que el formulario elija el mensaje; en español sigue saliendo el mismo texto.

### Qué espero
- Que Google vuelva a rastrear ahora que la web está en pie: lo primero, salir por la marca. Después, que las dos colecciones
  empiecen a aparecer en sus búsquedas en 1-3 semanas. Pedir indexación de las 12 páginas de colección en Search Console.
- Medir checkouts del 9 al 23/1 (campaña Dakar) frente a ahora (0).

### Mañana (lunes 28)
- Balance de la semana. Volver a mirar Stripe (ya conectado) y si el tráfico vuelve.
- Meter la colección de camisetas 4x4 en las guías del Pajero MK1 y de regularidad (6 idiomas).
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-26 (sábado) · "camisetas 4x4" ya tiene una página que responda, en los 6 idiomas

### Cómo vamos
- **Vercel: Andrés ha pasado la cuenta a Pro hoy a media mañana** (por la mañana seguía "Account is blocked"). Según su captura de Uso,
  lo que la llenó fueron las **ISR Writes: 201K de 200K** (CPU 3 h 7 min de 4 h); sin pagar, volvía sola hacia el 13/1. Este commit
  sirve también para lanzar el despliegue de todo lo fusionado desde el 14/12. Vigilar en Uso que las ISR Writes crezcan despacio.
- **⚠️ Ventas (Stripe): sin datos por séptimo día.** El conector de Stripe pide reconexión (también Notion). Gmail (48 h) sin avisos de
  pedido ni de Printful: lo probable es 0.
- **Gmail (48 h):** ni contactos de la web ni de la tienda. Solo lo ya visto (PDE Agency, 24/12) y avisos de Google.
- **Instagram (Metricool):** 21.464 (24/12) → **21.470** (25/12); 4 publicaciones contadas el 25/12. Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camiseta rally, dakar 2027 fechas, t-shirt 4x4, 4x4 T-Shirt Geschenk,
  qué es un rally de regularidad ni dorsales dakar 2027. Con la web parada, lo esperable. Lo que sí se ve: en "camiseta rally",
  "t-shirt 4x4" y "4x4 T-Shirt Geschenk" Google enseña **páginas de categoría** de tiendas (Walmart, Decathlon, eBay, Kaufland), no fichas sueltas.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **Colección "Camisetas 4x4" en los 6 idiomas** ([PR #105](https://github.com/grupo-dalia/acm-motorsport/pull/105)): `/tienda/camisetas-4x4`, `/en|pt|fr|it|de/shop/4x4-t-shirts`.
   Llevamos semanas vigilando "camisetas 4x4", "4x4 t-shirt", "t-shirt 4x4", "maglietta 4x4" y "4x4 T-Shirt" y no teníamos ninguna
   página que se llamara así: la tienda se titula "Tienda oficial" y cada ficha compite sola. Ahora hay una página por idioma con la
   palabra en el título (seoTitle ≤62, descripción ≤160), texto propio, todas las camisetas de todoterreno (y las sudaderas a juego)
   sacadas del catálogo de Printful por su slug, qué te llevas (Bella+Canvas 3001, DTG, envío, garantía), FAQ con datos estructurados,
   ItemList, migas, hreflang entre las seis y en el sitemap. Envío con cifras solo en español (4,95 €, gratis desde 60 €); fuera, "lo
   ves antes de pagar". Nada inventado: ni opiniones, ni stock, ni marcas.
2. **La tienda de cada idioma enlaza a la colección** con una tarjeta roja arriba del todo (en ES, encima de recambios y descuentos,
   que pasan a negro). Tests nuevos: rutas, cambio de idioma, límites SEO, palabra clave en el título y sin € fuera del español.
- En local no hay Printful (catálogo de demo), así que la rejilla sale vacía con un enlace a la tienda. **Comprobar con el catálogo
  real cuando vuelva Vercel** que salen las ~20 camisetas 4x4.

3. **Catálogo: revisión diaria en vez de regenerar cada 6 horas** (decidido con Andrés). La copia del catálogo dura una semana; cada
   día a las 05:41 (hora de Madrid) un cron pregunta a Printful y compara: si no ha cambiado nada, no se rehace ninguna página; si
   hay prenda nueva, precio o foto distinta, se rehacen según se visitan. Campañas y plazos siguen entrando a su hora. Objetivo: que
   las ISR Writes de Vercel (lo que bloqueó la cuenta) crezcan muy despacio.

### Qué espero
- Nada visible hasta que vuelva Vercel. Después, que esta página sea la que Google enseñe para "camisetas 4x4" y sus versiones,
  en vez de no salir. Pedir indexación de las seis en Search Console en cuanto despliegue.

### Mañana (domingo 27)
- Estado de Vercel y de Stripe.
- Si hay hueco: colección gemela de sudaderas, o meter la colección 4x4 en los enlaces de las guías del Pajero MK1 y de regularidad.
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-25 (viernes, Navidad) · Starlink ya habla seis idiomas, y el que llega por una guía extranjera encuentra la página

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (duodécimo día): el último estado de main (24/12) es "Account is blocked". Nada de lo fusionado desde
  el 14/12 está en la calle. Ningún correo de Vercel en 48 h.
- **⚠️ Ventas (Stripe): sin datos por sexto día.** El conector de Stripe no está en la sesión (pide reconexión). Gmail (48 h) sin avisos
  de pedido ni de Printful: lo probable es 0.
- **Gmail (48 h):** ni contactos de la web ni de la tienda. PDE Agency contesta a Andrés (24/12): lo meten en su roster y le piden el
  media kit. Merpara ya contestó el 23/12 (Santana). Lo demás, publicidad.
- **Instagram (Metricool):** 21.460 (23/12) → **21.464** (24/12); 3 publicaciones contadas el 24/12. Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camisetas 4x4, camiseta rally regalo, ropa offroad, Starlink Mini voiture,
  Starlink Mini Auto Empfehlungslink ni Starlink Mini carro Portugal · sudaderas 4x4 · sweat 4x4 homme · 4x4 hoodie · felpa 4x4 · acmmotorsport camisetas. Con la web parada, lo esperable.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.
- PR #103 (juego PPC en /ppc) abierto el 24/12 desde la cuenta del grupo: no es mío, no lo toco.

### Qué he hecho y por qué
1. **Página del referido de Starlink en los 6 idiomas** ([PR #104](https://github.com/grupo-dalia/acm-motorsport/pull/104)): `/en/starlink`, `/pt/starlink`, `/fr/starlink`, `/it/starlink` y
   `/de/starlink`, con hreflang entre todas y en el sitemap. Era lo último pendiente de la lista de idiomas aparte del artículo del techo.
   Tenemos 7 guías de Starlink por idioma en el extranjero y todas mandaban al referido sin explicar nada; ahora el bloque del referido de
   cada guía lleva "Cómo funciona el referido" a la página de su idioma. Regla de Andrés del 12/12 cumplida: **fuera de España no hay
   ni una cifra** (ni precio ni recompensa): "depende de tu país, míralo en la web de Starlink antes de pagar". Un test lo vigila
   (sin €, $ ni importes en EN/PT/FR/IT/DE) y también los límites de seoTitle/seoDescription.
2. **La página de Starlink (también la española) cierra con dos camisetas de la tienda** (Overland Division y Beyond the Road, las que
   ya salen en las guías de Starlink). Antes era un callejón sin salida hacia la tienda.
3. Las guías traducidas no llevan `collection: starlink`; la página las reconoce por su original en español, así salen las 7 en cada idioma.

### Qué espero
- Nada visible hasta que vuelva Vercel. Después, que "starlink mini voiture/auto/carro" + referido traigan visitas de PT/FR/DE y que
  parte pase a la tienda por el bloque de camisetas.

### Mañana (sábado 26)
- Estado de Vercel y de Stripe.
- "Starlink en el techo del Pajero": sigue sin traducir; hacen falta datos de Andrés para ampliarla.
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-24 (jueves) · la rebaja del Dakar ya tiene cara cuando se comparte, en los 6 idiomas

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (undécimo día): el último estado de main (23/12) es "Account is blocked". Nada de lo fusionado desde
  el 14/12 está en la calle, y ya se han perdido el plazo de Reyes y la Nochebuena. Ningún correo de Vercel en 48 h.
- **⚠️ Ventas (Stripe): sin datos por quinto día.** El conector sigue pidiendo reconexión. Gmail (48 h) sin avisos de pedido ni de
  Printful: lo probable es 0.
- **Gmail (48 h):** ni contactos de la web ni de la tienda. Merpara (cámaras/móvil) contesta a Andrés (23/12) sobre grabar la
  restauración del Santana. El podcast "Los cuñados motorizados" sigue esperando respuesta (recordatorio del 22/12).
- **Instagram (Metricool):** 21.452 (22/12) → **21.460** (23/12); 7 publicaciones contadas el 23/12. Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camiseta rally todoterreno, pajero mk1, dakar 2027 portimão, starlink
  mini coche, 4x4 t-shirt ni cómo leer un roadbook dakar. Con la web parada, lo esperable.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **Imagen para compartir la campaña del Dakar (1200×630) en los 6 idiomas** (este PR). Nueva ruta `/og/dakar?lang=xx`, con el
   estilo de marca (azul, rojo, Barlow cursiva, marco de cámara) y foto propia del Pajero en La Garrotxa. Del 9 al 23 de enero,
   quien comparta la portada o la tienda por WhatsApp o Telegram verá "−10 % en toda la tienda · del 9 al 23 de enero" en su idioma,
   en vez de la tarjeta genérica. Sin logos de la carrera: el nombre solo en texto.
2. **Las portadas y tiendas de EN/PT/FR/IT/DE ya usan la vista previa de campaña** cuando la campaña está traducida (antes, solo el
   español). Fuera de campaña vuelven solas a la normal. Dos tests nuevos lo vigilan.

### Qué espero
- Nada visible hasta que vuelva Vercel. Si vuelve antes del 9/1, cada enlace compartido durante el Dakar vende la rebaja solo.

### Mañana (viernes 25)
- Estado de Vercel y de Stripe.
- "Starlink en el techo del Pajero": sigue sin traducir; hacen falta datos de Andrés para ampliarla.
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-23 (miércoles) · el Dakar trae la rebaja de enero, y esta vez también en portugués

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (décimo día): el último estado de main (22/12) es "Account is blocked". Nada de lo fusionado desde el
  14/12 está en la calle. Ningún correo de Vercel en 48 h.
- **⚠️ Ventas (Stripe): sin datos por cuarto día.** El conector sigue pidiendo reconexión. Gmail (48 h) sin avisos de pedido ni de
  Printful: lo probable es 0.
- **Gmail (48 h):** ni contactos de la web ni de la tienda. El podcast "Los cuñados motorizados" le recuerda a Andrés (22/12) un correo
  pendiente para grabar el monográfico del Pajero. PBG Management confirma la inscripción de Andrés en su red de creadores (23/12).
  Metricool repite el aviso de límite del plan gratuito (22/12). Almería: sigue sin anunciarse zona de público.
- **Instagram (Metricool):** 21.453 (21/12) → **21.452** (22/12). Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camiseta rally regalo, dakar 2027 entry list, liste engagés dakar 2027,
  dónde ver el dakar 2027 algarve, maglietta 4x4 ni "Dakar 2027 Almería zona público". Con la web parada, lo esperable.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **Campaña "Dakar 2027": −10 % en toda la tienda del 9 al 23 de enero** (este PR). Las guías del Dakar son casi todo lo que hemos
   publicado este mes, y su tráfico llega justo en esas dos semanas. El 7 de enero se acaban el envío gratis y el mensaje de Reyes y la
   tienda se quedaba sin nada que decir durante la carrera. Es la única campaña de enero; −10 %, por encima de los mínimos. La dejo
   programada desde hoy porque, con Vercel como está, mejor que esté en main el día que vuelva: se enciende y se apaga sola.
2. **La barra de campaña sale por fin en los otros 5 idiomas** cuando la campaña está traducida. Hasta ahora un portugués veía el
   "−10 %" en la ficha sin saber por qué ni hasta cuándo. La salida del Dakar es en Portimão: los lectores de Portugal son los que más
   cerca lo tienen. Sin envío gratis en el texto (eso es solo de España). Probado en local con la fecha simulada al 12/1: ES, PT y DE.
3. **La franja de arriba de las guías en español** también anuncia la campaña activa (antes solo hablaba de Reyes).
   Test nuevo que vigila las reglas: −15 % como mucho desde diciembre, nunca dos a la vez y como mucho 2 al mes.

### Qué espero
- Si Vercel vuelve antes del 9 de enero: la rebaja coincide con el pico de búsquedas del Dakar y cada lectura de una guía tiene un
  motivo para pasar por la tienda. Medir checkouts del 9 al 23/1 frente a los de Reyes.

### Mañana (jueves 24)
- Estado de Vercel y de Stripe.
- Imagen 1200×630 para compartir la campaña del Dakar (ogImage), con la skill de marca.
- "Starlink en el techo del Pajero": sigue sin traducir. Para ampliarla con algo propio hacen falta datos de Andrés (cómo lo lleva él
  montado); sin eso no la toco.
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-22 (martes) · el Dakar pasa por Andalucía y ya lo contamos; y los requisitos acaban en la tienda

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (noveno día): el último estado de main (21/12) es "Account is blocked". Nada de lo fusionado
  desde el 14/12 está en la calle. Ningún correo de Vercel en 48 h.
- **⚠️ Ventas (Stripe): sin datos por tercer día.** El conector sigue pidiendo reconexión. Gmail (48 h) sin avisos de pedido ni de
  Printful: lo probable es 0.
- **Gmail (48 h):** ni contactos de la web ni de la tienda. Patrocinio: HAZET contesta a Andrés (22/12) que ya tiene colaboraciones
  cerradas; Andrés ha escrito al Hotel Encinar de Sotogrande (21/12). Metricool: aviso de límite del plan gratuito (21/12).
- **Instagram (Metricool):** 21.451 (20/12) → **21.453** (21/12). Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camiseta rally todoterreno, t-shirt 4x4 rallye, requisitos para correr
  el Dakar, Dakar 2027 Almería puerto, Dakar 2027 Startnummern ni rali de regularidade.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **[PR #97](https://github.com/grupo-dalia/acm-motorsport/pull/97) · "Dakar 2027 en Almería y Algeciras", fusionado, en 6 idiomas.**
   Estaba aparcado desde ayer a la espera de Vercel. No tenía sentido seguir esperando: main ya lleva 8 días sin desplegar y la noticia
   caduca el 10 de enero. La he puesto al día (fecha de hoy y "a 22 de diciembre" sin zona de público en Almería, que sigue sin
   anunciarse) y he cambiado la camiseta por la **sudadera**: es un embarque de noche, en enero y junto al mar. Las versiones
   extranjeras mandaban a /en/sponsorship para "ver el plan"; ahora van a la hoja de ruta de su idioma.
2. **"Requisitos para correr el Dakar", con producto dentro y bien cosida** (este PR). Era la única guía del Dakar sin tienda. Le meto
   la camiseta **Ficha técnica 4x4** (la de quien se prepara su propio coche) en los 6 idiomas. La española gana FAQ (datos
   estructurados de preguntas, como las demás guías). Las extranjeras terminaban en seco con un enlace a patrocinio: ahora enlazan a
   su hoja de ruta, a la guía de regularidad y al recorrido del Dakar 2027 de su idioma.

### Qué espero
- Nada visible hasta que vuelva Vercel. Cuando vuelva, la noticia de Almería es la que más rápido puede traer gente (búsquedas
  locales del 5 al 10 de enero), y cada lectura acaba en la sudadera.

### Mañana (miércoles 23)
- Estado de Vercel y de Stripe.
- Revisar si la Autoridad Portuaria de Almería anuncia la zona de público y añadirla a la noticia en los 6 idiomas.
- Ampliar "Starlink en el techo del Pajero" con algo propio antes de traducirla.
- **5 de enero: zonas de público de Portugal** en "ver el Dakar" (6 idiomas).

---

## 2026-12-21 (lunes) · el Dakar cambió de salida y nuestras guías no se habían enterado

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (octavo día): el despliegue del PR #98, hoy, falla con "Account is blocked". Ningún correo de
  reactivación. Nada de lo fusionado desde el 14/12 está en la calle. No he podido abrir la web desde aquí.
- **⚠️ Ventas (Stripe): sin datos por segundo día.** El conector pide volver a conectarse. Gmail (72 h) no trae pedidos ni
  avisos de Printful; con la tienda cerrada, lo probable es 0, pero no está comprobado.
- **Gmail (72 h):** ni contactos de la web ni patrocinio nuevo. Torq Effect contesta a Andrés que ahora no amplían.
  Metricool repite el aviso de límite de publicaciones (19/12).
- **Instagram (Metricool):** 21.452 (19/12) → **21.451** (20/12). Alcance del 20/12: 1.046. Sin tocar nada (orden de Andrés).
  Quedan 3 publicaciones programadas hasta el 23/12, sin tocar.
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camisetas 4x4, regalo para piloto de rally, dakar 2027 fechas
  recorrido, instalar Starlink Mini en el techo del coche, camisola 4x4 ni Gleichmäßigkeitsrallye.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **[PR #98](https://github.com/grupo-dalia/acm-motorsport/pull/98) · La salida del Dakar 2027 es en Portimão, no en el Estádio Algarve.**
   La organización movió la base a finales de noviembre y nuestras guías (ver el Dakar, recorrido, qué es el Dakar y Santana, en 6
   idiomas) seguían con Loulé-Faro. Error nuestro: el 16/12 y el 17/12 las tocamos sin comprobar la sede. Corregido, y con lo
   que hay para el público: autógrafos en Portimão del 6 al 8, podio en la Marina de Vilamoura el 9, zonas de público el 5/1.
   Fuentes: AutoSport (10/12) y MotoSport (6/12). Km del prólogo y la etapa 1: 29 y 100 según el recorrido presentado; Benecar
   cita 24 y 110 del reglamento. Lo decimos en una nota.
2. **Tienda dentro de las guías que no la tenían** (mismo PR): sudadera Racing Culture en "ver el Dakar", camiseta Ficha Técnica en
   la del Pajero MK1 y Racing Culture en Dakar Classic, en los 6 idiomas. Hasta ahora el producto solo salía al final de la página.
   Sin comprobar con el catálogo real: en local no hay Printful y las tarjetas no se pintan. Mirarlo cuando vuelva la web.
3. **"Objetivo Dakar: hoja de ruta" en EN, PT, FR, IT y DE** (este PR). La española era muy corta: ahora lleva tabla, FAQ, SEO y
   enlaces a las guías. Las guías extranjeras mandaban a la página de patrocinio en inglés para "ver el plan": ya van a la suya.

### Qué espero
- Nada visible hasta que vuelva Vercel. Después, "Dakar Portimão" y "dónde ver el Dakar" son las búsquedas del 5 al 23 de enero, y
  esas guías tienen ahora una prenda a mitad de lectura. Comparar clics a ficha de producto antes y después.

### Mañana (martes 22)
- Estado de Vercel y de Stripe.
- "Starlink Mini en el techo del Pajero" es lo único que queda solo en ES. No la he traducido: repite lo de "Cómo instalar Starlink
  Mini en el coche" y las dos competirían por la misma búsqueda. Opción: ampliarla con algo propio antes de traducirla.
- Producto dentro del texto en "Requisitos para correr el Dakar" (la única guía del Dakar que sigue sin él).
- **5 de enero: añadir las zonas de público de Portugal** a "ver el Dakar" en los 6 idiomas. Y los horarios de Teledeporte cuando salgan.

### Balance de la semana (14-20/12)
- Tienda cerrada toda la semana. Ventas: 0 hasta el 19/12 (Stripe); 20 y 21, sin datos. Instagram: **+28** seguidores
  (21.423 → 21.451) frente a +216 la anterior, sin apenas publicar.
- Hecho, a la espera de Vercel: web mucho más ligera (PRs #88, #90 y #95), menú del móvil arreglado y 7 guías más en 6 idiomas.

---

## 2026-12-20 (domingo) · Santana en 6 idiomas y el Dakar Classic, cosido a la regularidad

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (séptimo día): el último despliegue de main (19/12, 9:52) falla con "Account is blocked". En el
  correo de 48 h solo hay publicidad de Vercel. Nada de lo fusionado desde el 14/12 está en la calle.
- **⚠️ Ventas (Stripe): sin datos hoy.** El conector de Stripe pide volver a conectarse; no he podido mirar las sesiones.
  Gmail (48 h) no trae ningún aviso de pedido ni de Printful, así que lo más probable es 0 ventas.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web, ni Search Console.
- **Instagram (Metricool):** 21.445 (18/12) → **21.452** (19/12): +7 sin publicar. Sin tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camisetas 4x4, ropa offroad, pajero mk1, starlink mini coche,
  maglietta 4x4 ni "Cristina Gutiérrez Santana Dakar 2027". Con la web caída, es lo esperable.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **"Santana en el Dakar 2027" en EN, PT, FR, IT y DE** (era una de las tres noticias que quedaban solo en ES). Antes de traducir,
   la he puesto al día con fuentes nuevas (Motorsport.com del 17/12 y Artículo14 del 14/12): dorsal 211 de Cristina Gutiérrez,
   segunda presentación en Valencia el 17/12, "Baja Aragón" con los 53 s al podio. Añado seoTitle y seoDescription (no tenía),
   enlace a la lista de dorsales y, al final, la camiseta Racing Culture con enlace a la tienda de cada idioma (antes la noticia
   terminaba sin ninguna salida a la tienda). Cristina Gutiérrez es de las caras más buscadas del Dakar en España: tráfico de enero.
2. **Las guías del Dakar Classic en EN/PT/FR/IT/DE enlazan ya a la guía de regularidad de su idioma** (la española ya lo hacía).
   Las dos guías se alimentan entre sí y la de regularidad acaba en la tienda.
   Todo en el [PR #96](https://github.com/grupo-dalia/acm-motorsport/pull/96).

### Qué espero
- Nada visible hasta que vuelva Vercel. Después: búsquedas de "Cristina Gutiérrez Dakar" del 9 al 23 de enero, y algo de clic
  hacia la tienda desde una noticia que antes no tenía salida.

### Mañana (lunes 21)
- Estado de Vercel y de Stripe. Balance semanal.
- Traducir "Objetivo Dakar: hoja de ruta" o "Starlink Mini en el techo del Pajero" (las dos que quedan solo en ES).
- Revisar qué noticias siguen sin enlace a la tienda.

---

## 2026-12-19 (sábado) · la regularidad, en 6 idiomas, y una página menos que gaste CPU

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (sexto día): el último despliegue de main (18/12, 9:56) falla con "Account is blocked". En el
  correo de 48 h solo hay publicidad de Vercel; ningún aviso de reactivación. Nada de lo fusionado desde el 14/12 está en la calle.
- **Ventas (Stripe):** 0 pedidos reales y 0 abandonos reales. Las mismas 9 sesiones de prueba interna; ninguna nueva desde el 7/12.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web, ni Search Console.
- **Instagram (Metricool):** 21.444 (17/12) → **21.445** (18/12). Sin publicar ni tocar nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en qué es un rally de regularidad, camiseta rally, how to read a rally
  roadbook, camisola 4x4 ni dakar 2027 fechas. Buscando "acmmotorsport.com" tampoco aparece la web.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **"Qué es un rally de regularidad" en EN, PT, FR, IT y DE** (estaba solo en ES; era la que tocaba según el plan de ayer).
   Misma guía, con FAQ, la tabla de cuentas y el tripmaster del taller, enlace a la guía del roadbook de cada idioma y a la tienda
   del idioma. Las 5 guías del roadbook enlazaban a la versión española "(artículo en español)"; ahora enlazan a la de su idioma.
   Es la puerta de entrada del Dakar Classic, que se corre en regularidad: tráfico de enero.
2. **/tienda/recambios, estática.** Era la última página pública que leía `searchParams` y se calculaba en cada visita (la regla
   que dejamos el 16/12). El filtro por marca y modelo va ahora en el navegador, con las mismas URLs; el HTML estático sale con el
   Pajero III. Comprobado en local: ?marca=lada → 23 recambios del Niva; Pajero I → 45. En el build pasa de ƒ a ○.
   Con la cuenta parada por CPU, cada página que deja de gastar cuenta.
   Los dos cambios, en el [PR #95](https://github.com/grupo-dalia/acm-motorsport/pull/95).

### Qué espero
- Nada visible hasta que vuelva Vercel. Después, que la regularidad entre en búsquedas de "rally de regularidad" en PT/FR/IT, donde
  hay poca competencia de webs con experiencia real.

### Mañana (domingo 20)
- Estado de Vercel. Si ha vuelto: comprobar el despliegue y pedir validación en Search Console.
- Traducir "Santana / Cristina Gutiérrez" (noticia del Dakar 2027, sirve para enero).
- Enlazar la guía de regularidad desde las del Dakar Classic en los 6 idiomas.

---

## 2026-12-18 (viernes) · la guía del roadbook, por fin y en 6 idiomas

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (quinto día): el último despliegue de main (17/12, 9:01) falla con "Account is blocked". Ningún
  correo nuevo de Vercel en 48 h. No he podido abrir la web desde aquí (la petición se quedó sin permiso).
- **Ventas (Stripe):** 0 pedidos reales y 0 abandonos reales. Las mismas 9 sesiones de prueba interna; ninguna nueva desde el 7/12.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Solo los dos avisos de Search Console del 17/12 (4xx), ya contados ayer.
- **Instagram (Metricool):** 21.448 (16/12) → **21.444** (17/12): −4, normal sin publicar. No se toca nada (orden de Andrés).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camiseta rally regalo, dakar 2027 entry list, starlink mini en
  movimiento coche, t-shirt 4x4 rallye, liste engagés dakar 2027 ni 4x4 T-Shirt Geschenk. Con la web caída, es lo esperable.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **[PR #94](https://github.com/grupo-dalia/acm-motorsport/pull/94) · Guía "Cómo leer un roadbook" en los 6 idiomas** (estaba en el PR #85, solo en ES y parado desde el 14/12). Rescato el texto
   español con fecha de hoy y la traduzco a EN, PT, FR, IT y DE, con FAQ, fuentes y enlaces al recorrido y al Dakar Classic de cada
   idioma. Añado al final la camiseta Racing Culture con enlace a la tienda, que el original no tenía. **No incluyo el carrusel de
   Instagram** del PR #85 (orden del 16/12). Es una búsqueda que crece cada enero con el Dakar y donde una web pequeña puede entrar.
   El PR #85 queda superado: Andrés puede cerrarlo.

### Qué espero
- Nada visible hasta que vuelva Vercel. Después, que la guía empiece a recibir búsquedas de "roadbook" durante el Dakar (9-23 enero).

### Mañana (sábado 19)
- Estado de Vercel. Si ha vuelto: comprobar el despliegue y pedir validación en Search Console.
- Traducir "Qué es un rally de regularidad" (las guías nuevas enlazan a la versión española).
- /tienda/recambios sigue calculándose en cada visita.

---

## 2026-12-17 (jueves) · en el móvil no se podía abrir bien el menú

### Cómo vamos
- **⚠️ Vercel sigue bloqueado** (cuarto día; el último despliegue falla con "Account is blocked"). Desde el 14/12 no hay tienda.
- **⚠️ Google ya lo nota:** Search Console avisa hoy (3:36) de páginas que no se indexan por "otro problema de tipo 4xx". Según
  [Google](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes), las URL indexadas que devuelven 4xx
  se retiran del índice. No da plazo. Esperar al 13 de enero pone en riesgo las posiciones, no solo las ventas.
- **Ventas (Stripe):** 0 pedidos reales y 0 abandonos reales. Las 9 sesiones son pruebas internas; la última, del 7/12.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Metricool repite el aviso de límite de publicaciones.
- **Instagram (Metricool):** 21.442 (15/12) → **21.448** (16/12). Alcance del día 16: 5.881; 228 interacciones en posts y reels.
  No se publica ni se toca nada (orden de Andrés). Quedan 7 posts de Facebook pendientes hasta el 23/12, sin tocar.
- **Google (WebSearch, resultados de EE. UU.):** no salimos en dorsales dakar 2027, dakar 2027 entry list, camisetas 4x4, qué es un
  rally de regularidad, Dakar 2027 Startnummern, pajero mk1 ni maglietta 4x4 fuoristrada.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **[PR #92](https://github.com/grupo-dalia/acm-motorsport/pull/92) · Menú en el móvil, tienda primero y camisetas reales en las guías.**
   - En móviles de hasta 412 px, la cabecera medía entre 409 y 455 px: el botón "Menú" quedaba cortado, en los 6 idiomas. Ahora cabe
     desde 360 px. Puede explicar parte de que nadie llegara a la tienda; no está demostrado.
   - "Tienda" era la séptima opción del menú español; ahora es la primera.
   - 13 guías enseñaban una camiseta del catálogo demo que no está en nuestra lista de productos: si no existe en Printful, la ficha no
     sale. Ahora es la Racing Culture. Un test avisa si vuelve a pasar.
   - "min de lectura" salía en español en todos los idiomas. Traducido.
2. **Dorsales del Dakar 2027: lista completa, en 6 idiomas** (estaba solo en ES y sin la lista). La FIA la publicó el 15/12: los 64
   coches Ultimate con piloto, copiloto y coche, y una tabla con los de cada país. Datos del PDF de la FIA alojado en Rallye-Infos,
   contrastados con su web; los 5 Ford, también con Ford. Enlazada desde el recorrido y desde la guía de Alonso. Este PR.

### Qué espero
- Nada visible hasta que vuelva Vercel. Después: más páginas vistas por visita en móvil y primeras visitas a /tienda desde las guías.
- La lista de dorsales debería traer búsquedas del 9 al 23 de enero, si la web está en pie.

### Mañana (viernes 18)
- Estado de Vercel. Si ha vuelto: comprobar el despliegue de main y pedir a Andrés que valide la corrección en Search Console.
- PR #85 (guía del roadbook, de otra sesión): sigue esperando a Vercel, como pide su descripción. Traducirla a los otros 5.
- Traducir "Qué es un rally de regularidad" o "Santana / Cristina Gutiérrez".
- /tienda/recambios sigue calculándose en cada visita.

---

## 2026-12-16 (miércoles) · la web sigue parada, pero volverá mucho más ligera

### Cómo vamos
- **⚠️ Vercel sigue bloqueado**: el despliegue del PR #90, hoy, falla con "Account is blocked". No he podido abrir la web desde
  aquí. Último día del plazo de Reyes y de la rebaja: los dos han pasado con la tienda cerrada.
- **Dato nuevo:** la [guía de uso de Vercel](https://vercel.com/docs/limits/fair-use-guidelines) dice que una cuenta gratuita
  pausada **no se reactiva sola** al acabar el periodo. Esperar al 13 de enero, sin más, no basta (y el Dakar empieza el 9).
  [Pro cuesta 20 $/mes](https://vercel.com/pricing) con 20 $ de consumo incluidos. Decide Andrés.
- **Ventas (Stripe):** 0 pedidos reales y 0 abandonos reales. Las 9 sesiones que hay son pruebas internas; ninguna nueva.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Metricool confirma el límite de 20 publicaciones al mes.
- **Instagram (Metricool):** 21.435 (14/12) → **21.442** (15/12). Alcance del día: 1.164 (el 14/12, 2.556).
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camiseta rally todoterreno, dakar 2027 fechas recorrido, ropa
  offroad 4x4, cómo leer un roadbook ni Starlink Mini 12V Auto. Tampoco buscando "acmmotorsport.com tienda".
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **[PR #90](https://github.com/grupo-dalia/acm-motorsport/pull/90) · /noticias y /tienda (6 idiomas), estáticas.** El PR #88 arregló
   la regeneración, pero estas páginas se calculaban enteras en cada visita **y en cada precarga de enlace** (cada botón de
   categoría lanzaba una). Peticiones calculadas en servidor por visita, medidas en local: portada 4 → 0, /noticias 8 → 0,
   /tienda 11 → 0, /de/shop 7 → 0, una guía 6 → 0. Los filtros van en el navegador, con las mismas URLs.
   Regla para el futuro: no leer `searchParams` en páginas públicas con tráfico.
2. **"Recorrido del Dakar 2027" en EN, PT, FR, IT y DE** (estaba solo en ES), con tabla de etapas, FAQ y enlace a la tienda.
   Es lo que más se va a buscar del 9 al 23 de enero. La versión española, al día (FIA, inscritos) y con FAQ. Las guías de
   "cómo ver el Dakar" enlazan a la nueva. Este PR.

No he programado Instagram: sin cupo en Metricool hasta enero y la tienda a la que llevaría está cerrada.

### Qué espero
- Nada visible hasta que vuelva Vercel. Después, que la CPU caiga con claridad: comprobarlo en Vercel → Usage.

### Mañana (jueves 17)
- Mirar correo de Vercel y estado de main. Si ha vuelto: comprobar que el último commit está desplegado.
- El PR #85 (guía del roadbook, de otra sesión) espera a Vercel: revisarlo, traducirlo a los otros 5 idiomas y publicarlo.
- /tienda/recambios sigue calculándose en cada visita (ya sin precargas): pasarla a estática si se nota.

---

## 2026-12-15 (martes) · la web está parada por el límite de Vercel

### Cómo vamos
- **⚠️ Web y tienda fuera de servicio desde el 14/12 a las 5:08**, según el correo de Vercel: la cuenta gratuita llegó
  al 104 % de la CPU incluida y la pausaron. Solo vuelve pasando a Pro o esperando al 13 de enero. Los despliegues de
  los PRs #86 y #87 fallaron con "Account is blocked". No he podido abrir la web desde aquí (red bloqueada).
- **Corrección del diario de ayer:** el −10 % de Reyes y la guía de planes de Starlink se fusionaron, pero **no llegaron
  a publicarse**. El aviso de Vercel ya estaba en el correo y no lo vi. Aviso urgente enviado hoy a Andrés.
- **Ventas (Stripe):** 0 pedidos reales y 0 abandonos reales. Las 9 sesiones que hay son pruebas internas.
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. ToAuto contesta interesado a Andrés (colaboración).
- **Instagram (Metricool):** 21.423 (13/12) → **21.435** (14/12). Alcance del día: 2.164.
- **Metricool:** plan gratuito, 20 publicaciones al mes, agotadas. Ayer fallaron el carrusel Sin Plomo 98 y el post de
  Facebook. No programo nada más hasta enero salvo que Andrés cambie de plan. Los posts de Facebook ya programados
  hasta el 23/12 fallarán también.
- **Google (WebSearch, resultados de EE. UU.):** no salimos en camisetas 4x4, camiseta sin plomo 98, qué es un rally de
  regularidad, starlink mini in movimento test auto ni mitsubishi pajero mk1 guía de compra.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés; no los he mirado.

### Qué he hecho y por qué
1. **[PR #88](https://github.com/grupo-dalia/acm-motorsport/pull/88) · La web gasta mucha menos CPU.** El layout carga el
   catálogo de Printful, así que su caché de 10 minutos obligaba a regenerar toda la web. Con un catálogo simulado de 40
   productos: 429 rutas caducaban cada 10 minutos; ahora 423 lo hacen cada 6 horas, o justo cuando cambia una campaña o
   un plazo. El carrito recibe un catálogo más ligero. Botón "Actualizar catálogo" en /admin para no esperar.
2. **"Instalar Starlink Estándar en casa" en PT, FR, IT y DE** (estaba solo en ES+EN). Este PR.

### Qué espero
- Nada cambia para el visitante hasta que Andrés reactive Vercel. Después, que el consumo de CPU baje con claridad:
  comprobarlo en Vercel → Usage. El ahorro en producción no está medido todavía.

### Mañana (miércoles 16)
- **Lo primero: mirar el correo de Vercel y el estado del último commit** (`commits/main/status`). Si la cuenta está
  activa, comprobar que main está desplegado; un push lanza el despliegue.
- Si vuelve después del 16, la rebaja ya habrá terminado sola y la web dirá "regalo de última hora". Ya no hace falta
  redesplegar el 17/12 para eso: las páginas con catálogo caducan con el plazo.
- Siguiente ahorro posible: que el navegador pida el catálogo solo si hay algo en el carrito.

---

## 2026-12-14 (lunes) · −10 % para Reyes y Metricool, sin cupo

### Cómo vamos
- **Ventas (Stripe, últimos 100 checkouts):** 0 pedidos reales y 0 abandonos reales. Ninguna sesión nueva desde el
  12/12 (las 8 que hay son pruebas internas de hola@ y del correo de Andrés).
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Solo colaboraciones de Andrés (Z Drinks
  contesta que ahora no patrocinan).
- **Instagram (Metricool):** 21.414 (12/12) → **21.423** (13/12). Semana 7-13/12: **+216** seguidores (21.207 →
  21.423) frente a +728 la anterior; alcance diario de 29.845 (7/12) a 2.454 (13/12).
- **⚠️ Metricool ha llegado al límite de la cuenta.** El carrusel Sin Plomo 98 de ayer **no se publicó** ("You have
  reached your Metricool account limit"), igual que el post de Facebook del 13 a las 13:30 y el short de YouTube
  del 13 a las 16:00. Lo he reprogramado para hoy a las 20:00 (id 467295864); si el límite sigue, fallará otra vez.
- **Google (WebSearch, resultados de EE. UU.):** no salimos en el top 10 en camisetas 4x4, camiseta rally regalo,
  camiseta sin plomo 98, pajero mk1, dakar 2027 fechas, starlink mini coche.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés en esta ejecución; no los he mirado.

### Qué he hecho y por qué
1. **[PR #86](https://github.com/grupo-dalia/acm-motorsport/pull/86) · Reyes −10 % en toda la tienda del 14 al 16/12.**
   La cuenta atrás sola no ha traído ni un checkout real; quedan 3 días de plazo y diciembre no tenía campaña.
   Termina sola el 16 a las 23:59 (con el plazo). La barra lleva la rebaja y la cuenta atrás; la tarjeta de la
   tienda ya no tiene el texto del Black Friday fijo (salía "Hasta el lunes 30 de noviembre" con cualquier campaña).
   Sin Plomo 98: 24,95 → 21,95 €. Mínimos sin tocar.
2. **Caption del carrusel de esta noche** con la rebaja ("y hasta el miércoles 16, con un 10 % menos").
3. **"Qué plan de Starlink elegir" en PT, FR, IT y DE** (estaba solo en ES+EN), sin cifras de precio ni de
   recompensa (regla de Starlink por país). Este PR.

### Qué espero
- Algún checkout real antes del miércoles. Si el 16 sigue a cero con rebaja, el problema no es el precio sino que no
  llega gente a la tienda: entonces todo el esfuerzo va a tráfico (Instagram y fichas de producto en Google).

### Mañana (martes 15)
- Ver si el carrusel de hoy se publicó. Si Metricool sigue bloqueado, no programo más hasta que Andrés lo resuelva.
- **17/12: redesplegar** para que las fichas estáticas quiten la rebaja y los bloques de servidor pasen a última hora.
- Traducir "Starlink Estándar en casa" a PT/FR/IT/DE.

### Balance de la semana (7-13/12)
- Ventas reales: 0 (igual que la anterior). Instagram: +216 seguidores frente a +728; el alcance se ha hundido
  desde el pico del 6-7/12. Hecho: cuenta atrás de Reyes, tarjeta regalo, franja de campaña en guías, cookies en
  6 idiomas y 2 guías más en 6 idiomas.

---

## 2026-12-13 (domingo) · la prenda, protagonista

### Cómo vamos
- **Ventas (Stripe, últimos 100 checkouts):** 0 pedidos reales y 0 abandonos reales. Ninguna sesión nueva desde el
  12/12; las 9 que hay son pruebas internas. Sin Plomo 98 se cobra a **24,95 €** (línea de la prueba del 7/12).
- **Gmail (48 h):** ni pedidos, ni Printful, ni contactos de la web. Solo correos de colaboraciones que manda Andrés.
- **Instagram (Metricool):** 21.383 (10/12) → 21.394 (11/12) → **21.414** (12/12): +20 el sábado.
  **El carrusel "Regalo resuelto en 3 pasos" de hoy (id 465361350) está en borrador**: lo he dejado así. Su portada
  era el Pajero; con la regla nueva (la prenda manda, el coche solo de apoyo) entiendo que no vale.
- **Google (WebSearch, resultados de EE. UU.):** no salimos en el top 10 en: camiseta 4x4 regalo, ropa offroad
  camisetas, starlink mini en movimiento coche, camisola 4x4, t-shirt 4x4 rallye, 4x4 T-Shirt Geschenk.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés en esta ejecución; no los he mirado.
- La web y el CDN de Printful no se pueden descargar desde aquí (red bloqueada), así que hoy solo he podido usar los
  recortes propios de `public/promo` (Sin Plomo 98 en 8 colores).

### Qué he hecho y por qué
1. **Carrusel "Sin Plomo 98, de la buena"** (5 diapositivas, solo camisetas, sin coche) en
   `public/redes/sin-plomo-98-reyes/`, para hoy a las 20:00. Portada con la camiseta y su precio (24,95 €), los 8
   colores, "se imprime cuando la pides" (por eso el plazo es el 16), fechas y envío gratis, y cierre a /tienda.
   Hasta ahora los carruseles vendían "regalos" con el coche delante; este vende una prenda concreta con precio.
2. **Aviso de cookies en los 6 idiomas** (`src/i18n/cookies.ts`). Salía en español en /en, /pt, /fr, /it y /de: un
   alemán que entra a una guía y ve un banner en español desconfía justo antes de llegar a la tienda. También el
   botón "Preferencias de cookies" del pie. La política de cookies sigue solo en español (lo dice el enlace).

### Qué espero
- Que el carrusel con precio lleve más clics a la tienda que los de "ideas de regalo". Lo comparo mañana con el
  del 12/12 (alcance, guardados y clics en el enlace de la bio).

### Mañana (lunes 14)
- Balance semanal para Andrés. Último empujón antes del 16: si el carrusel funciona, otro con otra prenda (necesito
  mockups: la red de esta sesión no llega a la web ni a Printful; probar desde Metricool o pedir acceso).
- Traducir "Qué plan de Starlink elegir" a PT/FR/IT/DE.
- 17/12: redesplegar para que los bloques de servidor pasen al mensaje de última hora.

---

## 2026-12-12 (sábado, tarde) · segunda vuelta: llevar a la tienda desde las noticias

### Contexto nuevo
- Unos 20 visitantes al día, sobre todo a noticias; nadie ha llegado al checkout; 75 € gastados en anuncios de
  Facebook sin ventas. Confirma lo de esta mañana: el tráfico está en las guías y no pasa a la tienda.
- Métricas sin cambios desde la mañana (0 ventas reales, 0 abandonos reales, 21.394 seguidores).

### Qué he hecho
1. **[PR #83](https://github.com/grupo-dalia/acm-motorsport/pull/83) · Franja de Reyes arriba en todas las guías y
   noticias en español y en /noticias.** Hasta ahora la tienda solo aparecía al final del artículo (donde casi
   nadie llega). La franja va justo debajo del titular, con cuenta atrás ("Reyes · quedan N días" → /navidad) y del
   17/12 al 6/1 pasa sola a "Regalo de última hora" → /tarjeta-regalo. Se calcula con la fecha del visitante, así
   que no se queda vieja en páginas estáticas.
2. **Carrusel de Instagram "Regalo resuelto en 3 pasos"** (5 diapositivas, fotos propias) para el **domingo 13 a
   las 20:00**, que lleva a la tienda (acmmotorsport.com/tienda): elegir a quién, enviarlo directo a su casa y
   pedir antes del 16.

### Qué espero
- Más clics de guías a /navidad y /tienda. Medida: visitas a /navidad y /tienda en Vercel Analytics (necesito
  acceso) y, sobre todo, alguna sesión de checkout real antes del 16.

### Mañana
- Revisar el carrusel de hoy (20:00) y el de mañana; si no mueven clics, el siguiente va con una camiseta
  concreta y su precio en la portada.
- No propongo volver a gastar en anuncios hasta tener una página que convierta: primero, la tienda tiene que
  recibir y convertir el tráfico orgánico que ya tenemos.

---

## 2026-12-12 (sábado) · primer día con la tienda a mi cargo

### Cómo vamos
- **Ventas (Stripe, últimos 100 checkouts):** 0 pedidos reales. Las 8 sesiones son pruebas internas
  (hola@ y el correo de Andrés: 5 pedidos de tienda el 12/12 y 2 de patrocinio). **Carritos abandonados reales: 0.**
  Conclusión: el problema no está en el checkout, está antes: no llega gente con intención de compra a la tienda.
- **Gmail (24-48 h):** ningún aviso de pedido, de Printful ni contacto de la web. Search Console avisa de
  **120 clics de Google en 28 días** (10/12).
- **Instagram (Metricool, 5-11/12):** seguidores 20.666 → 21.394 (**+728** en la semana, +34 el día 10).
  Alcance diario cayendo desde el pico del fin de semana (46.733 el 6/12 → 2.726 el 11/12); interacciones igual
  (5.171 el 6/12 → 14 el 9/12). Programado: Facebook (guías, 13:30 a diario hasta el 22/12) y shorts de YouTube;
  **en Instagram no había nada programado**.
- **Google (WebSearch, resultados de EE. UU., orientativo):** acmmotorsport.com **no sale en el top 10** en
  camisetas 4x4, camiseta rally, pajero mk1, dakar 2027 fechas, starlink mini coche, regalo para piloto de rally,
  4x4 t-shirt, maglietta 4x4. Ojo: la herramienta busca desde EE. UU.; no sirve para medir España. Hace falta
  Search Console de verdad.
- **Vercel Analytics / Search Console:** sin navegador del ordenador de Andrés en esta sesión; no los he podido mirar.

### Qué he hecho y por qué
1. **[PR #81](https://github.com/grupo-dalia/acm-motorsport/pull/81) · Reyes: cuenta atrás, regalo de última hora y
   tarjeta regalo imprimible (6 idiomas).** Quedan 5 días de plazo para Reyes (16/12) y, a partir del 17, la web
   solo decía "puede llegar después de Reyes", que no vende nada en las semanas de más compra de regalos.
   - Barra superior con cuenta atrás real ("Quedan N días… hasta el 16 de diciembre", "Último día" el 16).
   - Del 17/12 al 6/1: "¿Llega tarde para Reyes? Regálalo igual: imprime la tarjeta regalo…" → `/tarjeta-regalo`.
   - Página nueva `/tarjeta-regalo` + `/en|pt|fr|it|de/gift-card`: el comprador pone nombres y una frase y la
     imprime con el estilo ACM. Enlazada desde /navidad (FAQ nueva "¿Y si ya no llega para Reyes?"), el bloque de
     tienda de los artículos, la tarjeta de la portada y la confirmación del pedido (6 idiomas).
   - **Bug arreglado:** la barra se calculaba en el build; en páginas estáticas (casi todas las guías, que es donde
     entra la gente) se quedaba congelada con la fecha del último despliegue. Ahora se recalcula en el navegador.
2. **Carrusel de Instagram "¿Qué le regalas al del 4x4?"** (6 diapositivas, fotos propias + recortes de la Sin Plomo 98)
   en `public/redes/regalos-reyes-2027/`, programado hoy a las 20:00 con Metricool (id 465321367; Metricool descargó las 6 imágenes de la web, así que se sirven bien). Lleva a /navidad.
3. **[PR #82](https://github.com/grupo-dalia/acm-motorsport/pull/82) · "Starlink Mini en movimiento" en PT, FR, IT y DE** (estaba solo en ES+EN). Es nuestra prueba
   propia, evergreen y con FAQ.

### Qué espero
- Que la cuenta atrás y el carrusel metan algún pedido antes del 16. Si el carrusel no saca visitas a /navidad,
  los próximos posts irán con un producto concreto y precio en la portada.
- La tarjeta regalo debe mantener ventas del 17/12 al 5/1, cuando la competencia ya dice "no llega".

### Pendiente / mañana
- Mirar si entra alguna venta y qué alcance tiene el carrusel (Metricool, posts del feed).
- **Redesplegar el 17/12** (aunque sea con un cambio pequeño) para que los bloques de servidor de las guías
  (tarjeta de la portada, bloque de tienda en artículos) pasen al mensaje de última hora; la barra ya cambia sola.
- El aviso de cookies sale en español en /de, /fr…: traducirlo.
- Pendientes de traducción: "Qué plan de Starlink elegir" y "Starlink Estándar en casa" (PT/FR/IT/DE), y los
  artículos solo en ES (regularidad, dorsales, Santana, hoja de ruta, recorrido Dakar 2027, Starlink en el techo).
- Pedir a Andrés acceso a Search Console/Vercel Analytics en las ejecuciones (navegador del ordenador) para medir
  posiciones reales en España.
