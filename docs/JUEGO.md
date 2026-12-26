# Juego "Etapa del día" (`/juego`, `/en/game`, `/pt|fr|it|de/game`)

Rally raid de navegador: conduces el Pajero con roadbook. Todo corre en el móvil del jugador; para Vercel es una página estática.
Three.js solo se descarga al pulsar "Correr la etapa".

## Dónde está cada cosa
| Qué | Archivo |
|---|---|
| Etapas (fechas, ciudades, km, terreno, camiseta) | `src/domain/juego/stages.ts` |
| Trazado, viñetas, waypoints y relieve | `src/domain/juego/course.ts` |
| Conducción, penalizaciones y piloto automático de pruebas | `src/domain/juego/sim.ts` |
| Gráficos, Pajero, colores por zona | `src/components/juego/view.ts`, `pajero.ts`, `look.ts` |
| Pantalla de juego y resultado | `src/components/juego/play.tsx` |
| Textos en 6 idiomas | `src/i18n/juego.ts` |

## Cómo funciona
- **Las 13 etapas (prólogo + 12) ya están hechas** y se abren solas en su fecha, a medianoche de Madrid. No hay que publicar nada cada día.
- Los días sin etapa (antes del 9/1, el 11, el 17 y después del 23) sale un **entrenamiento distinto por fecha**.
- Si la organización cambia ciudades o km, se corrige la línea en `stages.ts`. Ojo: tocar `seed` o `length` cambia el recorrido, así que mejor no hacerlo con la etapa ya abierta.
- Fuera de acmmotorsport.com (vistas previas y local) están **todas abiertas** para probarlas.
- Penalizaciones: waypoint 30 s, volver a la ruta 15 s, 2 s por segundo a más de 55 km/h en la aldea.
- Los tests hacen que un piloto automático acabe las 13 etapas y 40 entrenamientos: si algo deja una etapa imposible, fallan.

## Qué se puede decir y qué no
- El trazado real no es público. El juego dice siempre "recorrido aproximado, inspirado en…".
- El nombre de la carrera solo aparece en esa explicación y en la primera pregunta frecuente (lo vigila `src/i18n/juego.test.ts`). Nada de logos ni marcas de terceros.
- Prohibido usar imágenes de satélite de Google/Esri o el seguimiento en directo de la organización.

## Ranking (como una recreativa)
- Tres iniciales, sin registro. Tabla `juego_tiempos` y función `juego_guardar` en `supabase/migrations/0010_juego_ranking.sql`; API en `src/app/api/juego/route.ts`.
- **Hay que ejecutar esa migración una vez** (Supabase → SQL Editor → pegar → Run). Mientras no esté, el juego funciona igual y la tabla no se enseña.
- Ocupa muy poco: 100 tiempos por etapa y los entrenamientos se borran a los 8 días. La CDN responde las lecturas (20 s de caché).
- El servidor rechaza etapas cerradas y tiempos imposibles. No es a prueba de tramposos con ganas.
- Las vistas previas guardan con el prefijo `prueba:` y no tocan la tabla de verdad.

## Historias de Instagram
- "Subir a historias" crea una imagen 1080×1920 con tu coche y tu tiempo, copia el enlace y abre el menú de compartir del móvil.
- Instagram **no** deja que una web meta el enlace pulsable: lo pone el jugador con el sticker "Enlace" (ya lo lleva copiado). La dirección va también escrita en la imagen.

## Pendiente
- **Relieve real** (Copernicus DEM GLO-30 / SRTM + pistas de OpenStreetMap, citando las fuentes): hace falta permitir `overpass-api.de` y `copernicus-dem-30m.s3.amazonaws.com` en claude.ai → Configuración → Capacidades. Entraría sustituyendo `rawHeight` en `course.ts` por un mapa de alturas estático por etapa.
