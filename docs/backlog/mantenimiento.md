# Mantenimiento

## MA-01 · Optimizar imágenes

**Mejora · Prioridad media** · `public/brand/`

El PNG del homelab pesa 1,4 MB, el logo de SpiderFinance 884 KB y el de Cliponomicon 416 KB. Pasarlos a `src/assets` y usar `astro:assets` para generar WebP o AVIF al tamaño mostrado. Quitar espacios de los nombres de archivo.

## MA-02 · Alojar la tipografía

**Mejora · Prioridad media** · `src/layouts/BaseLayout.astro`

La fuente Geom se pide a Google en cada visita. Servirla desde el sitio evita conexiones externas y no comparte la IP del visitante. Comprobar antes su licencia.

## MA-03 · Cabeceras de seguridad

**Mejora · Prioridad media** · `deploy/nginx.conf.template`

El sitio público no envía `Content-Security-Policy` ni `Strict-Transport-Security`. Hacerlo después de MA-02 simplifica la política. Empezar la CSP en modo de solo informe.

## MA-04 · Caché de archivos sin huella

**Mejora · Prioridad baja** · `deploy/nginx.conf.template`

Los logos se sirven con `immutable` durante 7 días aunque su nombre no cambie al editarlos. Reservarlo para `/_astro/`, con un plazo mayor.

## MA-05 · Eliminar código sin uso

**Tarea · Prioridad media**

**Estado (25/12/2026):** Hecho el CSS. Falta `deploy/nginx.conf`.

- Unas 30 clases de CSS sin referencia, sobre todo en `projects.css` (`project-hero*`, `detail-team-*`, `project-release*`).
- `deploy/nginx.conf`, que el `Dockerfile` no copia.

## MA-06 · Una sola fuente para los proyectos

**Mejora · Prioridad media** · `HomePage.astro`, `projects.ts`, `astro.config.mjs`

**Estado (25/12/2026):** Hecho. `astro.config.mjs` importa los proyectos de `projects.ts`.

La portada repite nombre, número y enlace de cuatro proyectos, y las redirecciones repiten los slugs. Generarlos desde `projects.ts`. La conversión de slug a prefijo de clave también está copiada en tres componentes y un test.

## MA-07 · Comprobaciones automáticas

**Mejora · Prioridad media** · `.github/workflows/build.yml`

- Revisión programada de enlaces externos; habría detectado ER-02.
- Prueba de contraste y accesibilidad en ambos temas; habría detectado ER-01.
- Actualización automática de dependencias.

## MA-08 · Documentar `releases.ts`

**Tarea · Prioridad baja** · `src/data/releases.ts`

`getProjectReleases`, `getReleasesFromPage`, `getProjectPageContent`, `getReadmeFromRepositoryPage` y `sanitizeReadme` no tienen TSDoc. Explicar por qué existe la lectura alternativa del HTML de GitHub.

## MA-10 · Dependencias con avisos de seguridad

**Hallazgo · Prioridad media** · `package-lock.json`

`npm audit` avisa de Astro, `svgo`, `css-select`, `css-what` y `domutils`, uno de ellos con gravedad alta. Ya estaban antes de añadir Lit. Afectan a la compilación o a funciones que un sitio estático no usa en producción, según su descripción; conviene confirmarlo. Aplicar `npm audit fix` y repetir las comprobaciones.

## MA-09 · Datos publicados

**Hallazgo · Prioridad media**

- Confirmar que las otras dos personas del equipo de Cliponomicon aceptan aparecer con nombre completo.
- `/lab` publica la versión exacta del sistema operativo y métricas en directo. Valorar mostrar solo «Ubuntu LTS».
- El correo aparece en texto plano. Es útil para el contacto, pero puede atraer spam.
