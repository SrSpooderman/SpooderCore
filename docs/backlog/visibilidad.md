# Visibilidad

No se ha consultado la posición en buscadores. VI-07 permite medirla antes y después.

## VI-01 · Imagen al compartir enlaces

**Error · Prioridad alta** · `src/layouts/BaseLayout.astro`

**Estado (25/12/2026):** Hecho para el sitio, con una imagen por idioma en `public/brand/og/`. Falta una por proyecto.

`og:image` es un SVG, formato que las principales redes no muestran en sus vistas previas. Crear un PNG de 1200 × 630 con nombre y especialidad, y usar `summary_large_image`. Después, una imagen por proyecto. `apple-touch-icon` también necesita PNG.

## VI-02 · Títulos y descripciones

**Mejora · Prioridad alta**

**Estado (25/12/2026):** Hecho. El `<h1>` de la portada se mantiene solo con el nombre.

- La portada se titula «Francisco Valencia — Desarrollador de software — SpooderCore». Propuesta: «Francisco Valencia | Desarrollador de software backend», sin anclarlo a un lenguaje.
- Las fichas se titulan «ReHuse — SpooderCore», sin nombre ni tema. Propuesta: «ReHuse: API de fisioterapia con FastAPI | Francisco Valencia».
- «SpooderServer MK1» no indica que sea un homelab.
- El `<h1>` de la portada puede incluir la especialidad.

## VI-03 · Datos estructurados

**Mejora · Prioridad alta** · `src/layouts/BaseLayout.astro`

**Estado (25/12/2026):** Hecho.

No hay JSON-LD. Añadir `ProfilePage` con `Person` en la portada (nombre, alias, profesión, GitHub y LinkedIn en `sameAs`) y `SoftwareSourceCode` en las fichas. Ayuda a los buscadores a relacionar tu nombre, el alias y los perfiles.

## VI-04 · Una sola dirección por página

**Mejora · Prioridad media** · `deploy/nginx.conf.template`, `astro.config.mjs`

- El dominio sin `www` sirve el sitio en lugar de redirigir. La canonical lo compensa en parte. La redirección debe respetar `/demo/spiderfinance/`, que está enlazada sin `www`.
- `/projects` y `/projects/` responden 200 las dos.
- `/es/...` redirige con HTML y `meta refresh`; usar 301 en Nginx.
- El paso de HTTP a HTTPS usa 302; cambiarlo a permanente en el proxy.
- ER-03 y ER-05 ya han eliminado contenido duplicado o vacío.

## VI-05 · Enlaces de la portada a las fichas propias

**Mejora · Prioridad alta** · `src/components/pages/HomePage.astro`

**Estado (25/12/2026):** Hecho.

Los cuatro proyectos envían a GitHub y sacan al visitante del portfolio. Enlazar a `/projects/<slug>` y dejar GitHub como enlace secundario. También refuerza las fichas en buscadores.

## VI-06 · Sitemap e idiomas

**Mejora · Prioridad baja** · `src/pages/sitemap.xml.ts`

**Estado (25/12/2026):** Hecho `x-default`. `lastmod` queda fuera: no hay una fecha de contenido fiable.

Añadir `hreflang="x-default"` y `lastmod` con una fecha real de contenido.

## VI-07 · Alta en buscadores

**Tarea · Prioridad alta** · Gestión tuya

1. Verificar el dominio en Google Search Console y Bing Webmaster Tools.
2. Enviar `https://www.spoodercore.com/sitemap.xml`.
3. Anotar impresiones y posición de tu nombre, tu alias y los proyectos.
4. Repetir la medición al mes de aplicar los cambios.

## VI-08 · Perfil y repositorios de GitHub

**Tarea · Prioridad alta** · Gestión tuya

- El campo de sitio web del perfil está vacío: añadir el portal.
- SpiderFinance, CliponomiconAPI, SpiderToMP3, SpiderAwake, Portfolio y SpooderCore no tienen descripción, web ni temas. Añadir una frase, la URL de su ficha y temas como `python` o `fastapi`.
- Fijar en el perfil los proyectos destacados.
- Revisar la licencia: GitHub no detecta ninguna en esos seis repositorios.

## VI-09 · LinkedIn

**Tarea · Prioridad media** · Gestión tuya

Usar el mismo nombre, titular y especialidad que en el portal, enlazar el sitio y añadir los proyectos como destacados. No se ha revisado el contenido del perfil.

## VI-10 · Casos técnicos

**Idea · Prioridad media**

Escribir uno o dos artículos sobre problemas resueltos, por ejemplo la cola de procesamiento de vídeo de Cliponomicon o la previsión de saldo de SpiderFinance: contexto, decisión, alternativas y resultado. Dan contenido propio que los buscadores pueden mostrar.
