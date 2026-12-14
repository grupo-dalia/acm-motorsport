# Diario de trabajo · marketing, SEO y tienda

Memoria del día a día: qué se hizo, por qué y con qué números. Lo más nuevo, arriba.
Palabras clave que se vigilan (rotar 6-10 al día): camisetas 4x4 · camiseta rally · ropa offroad · pajero mk1 ·
dakar 2027 fechas · starlink mini coche · regalo para piloto de rally · camiseta 4x4 regalo · 4x4 t-shirt ·
camisola 4x4 · t-shirt 4x4 · maglietta 4x4 · 4x4 T-Shirt · starlink mini en movimiento · ropa offroad camisetas · t-shirt 4x4 rallye ·
4x4 T-Shirt Geschenk · camiseta sin plomo 98 · camiseta rally regalo.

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
