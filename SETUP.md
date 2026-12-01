# SETUP: cómo manejar la landing de KAPLA

Guía para vos, dueño del proyecto. No hace falta ser experto. Seguí los pasos en orden.

## 1. Requisitos previos

1. Instalá **Node.js** (versión LTS) desde https://nodejs.org. Verificá en una terminal: `node -v` (tiene que mostrar un número de versión).
2. Instalá **Git** desde https://git-scm.com. Verificá: `git --version`.
3. En la carpeta del proyecto, corré una sola vez: `npm install`.

## 2. Correr el sitio en tu computadora y verlo en el celular

1. En la carpeta del proyecto: `npm run dev`.
2. Abrí http://localhost:4321 en el navegador.
3. Para verlo en el celular: conectá el celular a la misma red WiFi, corré `npm run dev -- --host` y abrí en el celular la dirección "Network" que muestra la terminal (algo como `http://192.168.x.x:4321`).
4. En desarrollo ves cuadros punteados que dicen "Pendiente": son el contenido que falta. En el sitio publicado no aparecen.

## 3. Contenido pendiente (TODO-CONTENIDO)

Buscá `TODO-CONTENIDO` en el código para ver todos. Resumen:

| Qué | Dónde | Qué hacer |
|---|---|---|
| Capturas de proyectos | `src/assets/projects/` | Ya están cargadas. Para cambiarlas, reemplazá el archivo con el mismo nombre (`<id>-desktop-<pantalla>.jpg`, `<id>-celular-<pantalla>.jpg`). La tarjeta de la home usa la primera captura de computadora (`-desktop-hero`). |
| Texto del fundador | `src/data/content.ts` > `founder.bio` | Texto en primera persona de la página `/nosotros`. Mientras esté vacío, la sección Fundador de esa página no aparece. La sección Nosotros de la home usa `sections.about` (título y texto) y `founder.name` / `founder.role`. |
| Foto del fundador | `src/assets/founder.jpg` | Ya está cargada. Si la cambiás: foto de al menos 640 px (jpg, png o webp). En la home se recorta vertical (4:5) desde arriba, así que dejá la cara en la parte superior. |
| Respuestas de FAQ | `src/data/content.ts` > `faq` | Reemplazar los `answer: null` por la respuesta real. No poner precios ni plazos si no son reales. |
| Alcance de la gestión de redes | `src/data/content.ts` > `services` | Definir qué incluye (plataformas, frecuencia). |
| Línea de apoyo del hero | `src/data/content.ts` > `hero.support` | Aprobar o cambiar el texto propuesto. |
| Textos de Servicios | `src/data/content.ts` > `services` | Aprobar o cambiar las descripciones propuestas. |
| Meta description | `src/data/content.ts` > `meta.description` | Aprobar o cambiar el texto propuesto. |
| Logo | `src/assets/kapla-logo-white.png` (usado por `src/components/Logo.astro`) | Para cambiarlo, reemplazá ese archivo (versión blanca, fondo transparente). |
| Opiniones de clientes | `src/data/site.ts` > `testimonials` | Solo opiniones reales y con permiso. Mientras esté vacío, la sección no aparece. |
| Alcance del Mantenimiento | `src/data/content.ts` > `process.steps` | Confirmar qué incluye. |
| Tarjeta de flujo del hero | `src/data/content.ts` > `hero.flow` | Es un ejemplo ilustrativo (lo dice debajo). Si querés otro ejemplo, cambiá la consulta y los tres pasos en los dos idiomas. |
| Revisión legal | `src/pages/privacidad.astro` | Que un abogado revise el aviso de privacidad. |

Para agregar un proyecto nuevo: sumá un bloque en `projectBase` (`src/data/site.ts`), sus textos en español e inglés en `projects` (`src/data/content.ts`) y las capturas en `src/assets/projects/` con el nombre `<id>-desktop-<pantalla>.jpg` y `<id>-celular-<pantalla>.jpg`. No hay que tocar componentes.

**Idiomas:** el sitio está en español (`/`) y en inglés (`/en/`). Todo el texto vive en `src/data/content.ts`, con un bloque `es` y otro `en`: al cambiar un texto, cambialo en los dos. El selector de idioma ("ES · EN") está en el menú y lleva a la misma página en el otro idioma. Las pendientes de la tabla de arriba valen para ambos idiomas.

## 4. WhatsApp (contacto)

El sitio no tiene formulario: el contacto es por WhatsApp y email.

1. El número está en `src/data/site.ts` > `site.whatsapp` (formato internacional, solo dígitos, por ejemplo `5491126944636`).
2. El mensaje precargado está en `whatsappUrl` (mismo archivo). Se define una sola vez y lo usan todos los botones.
3. Probá: abrí el sitio, tocá "Quiero una auditoría" y verificá que se abra WhatsApp con el mensaje escrito.
4. Si tenés un archivo `.env` de la versión anterior con `PUBLIC_FORMSPREE_ID`, ya no se usa: podés borrar esa línea.

## 5. Variables de entorno

Hoy el sitio **no necesita ninguna**. Si en el futuro se suma alguna, se documenta acá (nombre, para qué sirve, dónde se obtiene), sin valores reales.

| Nombre | Para qué sirve | Dónde se obtiene |
|---|---|---|
| (ninguna) | | |

## 6. Build y Lighthouse

1. `npm run build` genera el sitio en la carpeta `dist/`.
2. `npm run preview` lo sirve en http://localhost:4321.
3. Abrí esa dirección en Chrome, abrí las herramientas de desarrollo (F12), pestaña **Lighthouse**, elegí **Mobile** y tocá "Analyze". Objetivo: 95 o más en las cuatro categorías.
4. Chequeo de tipos: `npx astro check` (tiene que decir 0 errores).

## 7. Publicar en Vercel y conectar el dominio

1. Subí el proyecto a un repositorio de GitHub.
2. En https://vercel.com creá una cuenta, elegí "Add New Project" e importá el repositorio. Vercel detecta Astro solo; no cambies nada y tocá "Deploy".
3. Los headers de seguridad ya están en `vercel.json`; Vercel los aplica solo.
4. Dominio: en Vercel, Project > Settings > Domains, agregá `kaplatech.com.ar` y `www.kaplatech.com.ar`. La versión principal es **`www`**: el dominio sin www tiene que redirigir a `www` (así está hoy). Si algún día cambiás eso, cambiá también `SITE_URL` en `astro.config.mjs`, porque el canonical, el sitemap y los datos para Google salen de ahí y tienen que coincidir con la versión que carga.
5. En tu proveedor del dominio (NIC Argentina o donde lo tengas), configurá los DNS que te indica Vercel (registro A para el dominio y CNAME para `www`). Puede tardar hasta 24 horas.
6. Verificá que `https://www.kaplatech.com.ar` cargue con candado (HTTPS) y que `kaplatech.com.ar` te lleve ahí.
7. Las URLs no terminan en `/` (por ejemplo `/nosotros`, no `/nosotros/`). Si alguien entra con la barra, Vercel redirige solo.

## 8. Checklist antes de lanzar

- [ ] Todos los botones de WhatsApp abren el chat con el mensaje.
- [ ] El email del footer y del contacto es el correcto.
- [ ] Los enlaces de Instagram, LinkedIn y TikTok abren los perfiles.
- [ ] "Ver en vivo" de cada proyecto abre el sitio correcto en pestaña nueva.
- [ ] Capturas de proyectos de página completa cargadas.
- [ ] Textos pendientes resueltos (sección 3).
- [ ] Se ve bien en el celular (menú, pestañas de proyectos, FAQ).
- [ ] Lighthouse móvil de 95 o más.
- [ ] Probá el enlace en WhatsApp y LinkedIn: tiene que verse la imagen de KAPLA (`public/og-image.png`). Si cambiás la imagen, WhatsApp puede tardar en actualizarla.
- [ ] Aviso de privacidad revisado.
- [ ] Verificaste la licencia de General Sans en https://www.fontshare.com/terms.

## 8 bis. Google Search Console

1. En https://search.google.com/search-console usá la propiedad de dominio `kaplatech.com.ar` (o la de prefijo `https://www.kaplatech.com.ar/`). El archivo `public/google853d7286cd2d0d94.html` es la verificación: no lo borres.
2. **Sitemaps**: enviá `https://www.kaplatech.com.ar/sitemap.xml`. Si había uno viejo sin www, eliminalo de la lista.
3. **Inspección de URLs**: pegá `https://www.kaplatech.com.ar/`, tocá "Probar URL publicada" y fijate que "Canónica declarada por el usuario" sea esa misma URL. Después, "Solicitar indexación". Repetí con `/en`, `/proyectos` y `/nosotros`.
4. **Indexación de páginas**: en el aviso "Página alternativa con etiqueta canónica adecuada", tocá "Validar corrección". Google tarda de días a un par de semanas.
5. Es normal que aparezcan las URLs sin www, con `http` o con barra final como "Página con redirección": no es un error.

## 9. Problemas comunes

- **`npm` no se reconoce:** reinstalá Node.js y abrí una terminal nueva.
- **El puerto 4321 está ocupado:** cerrá la otra terminal con `npm run dev` o corré `npm run dev -- --port 4322`.
- **Cambié un texto y no se ve:** guardá el archivo y recargá. Si sigue igual, frená el servidor (Ctrl+C) y volvé a correr `npm run dev`.
- **Una captura de proyecto no aparece:** revisá que el nombre sea exacto (`<id>-desktop.png`) y esté en `src/assets/projects/`.
- **El build falla:** corré `npx astro check` y leé el primer error; suele indicar el archivo y la línea.
- **El menú no resalta la sección:** solo funciona con JavaScript activado; sin JavaScript los enlaces igual navegan.

## 10. Reglas de seguridad para vos

- No compartas ni subas a GitHub archivos `.env`. Si algún día hay claves, van en las variables de entorno de Vercel.
- No pegues contraseñas, tokens ni claves en el código ni en chats.
- Si una clave se filtra: generá una nueva en el servicio que la emitió, reemplazala en Vercel (Settings > Environment Variables), volvé a desplegar y revocá la anterior.
- Activá la verificación en dos pasos en GitHub, Vercel y tu proveedor de dominio.
- No agregues scripts de terceros (analítica, chats, pixels) sin revisarlo: rompen la política de seguridad y la privacidad del sitio.
