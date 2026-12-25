# AGENTS.md

Instrucciones para agentes que trabajen en este repositorio. La descripción general, el uso con Docker y la ubicación del contenido están en el [README](README.md).

## Proyecto

Portal web estático hecho con Astro y TypeScript. Requiere Node.js 24. En producción, Nginx sirve el resultado de la compilación desde un contenedor.

## Comandos

```sh
npm ci                # instalar las dependencias fijadas
npm run dev           # servidor de desarrollo
npm test              # tests unitarios (Vitest)
npm run format:check  # formato (Prettier)
npm run build         # catálogos de idioma, tipos y compilación
```

Antes de dar por terminado un cambio, ejecuta los tres últimos en ese orden, que es el del CI. `npm run format` corrige el formato.

## Estructura

- `src/pages/`: rutas. Las páginas delegan en una vista y no duplican su contenido.
- `src/components/pages/`: vistas, compartidas por todos los idiomas.
- `src/layouts/BaseLayout.astro`: estructura común de las páginas.
- `src/data/`: fichas de proyectos y consultas de releases y README a GitHub.
- `src/i18n/`: configuración de idiomas y textos.
- `src/styles/`: estilos, importados desde `global.css`. El orden de importación afecta a la cascada. Los colores y los tamaños de letra son variables de `tokens.css`; `theme.css` solo redefine los colores del tema claro. Las medidas van en `rem`.
- `src/components/islands/`: web components con Lit para los datos que se cargan en el navegador. Se dibujan sin Shadow DOM para usar los estilos globales; sus cálculos van en `src/utils/`, con tests.
- Los tests están junto al módulo que prueban, como `*.test.ts`.

## Idiomas

- El español es el idioma predeterminado y no lleva prefijo; el inglés usa `/en`.
- Los textos visibles van en `src/i18n/messages/<locale>/<grupo>.json`, no en los componentes.
- Toda clave debe existir en todos los idiomas. `npm run check:i18n` lo comprueba.
- Los enlaces internos se crean con `localizedPath`.
- Un grupo de textos nuevo requiere ampliar `MessageGroup` en `src/i18n/locales.ts` y la lista de `src/i18n/locales.test.ts`.
- Una página nueva necesita su ruta en `src/pages/`, su equivalente en `src/pages/[locale]/` y su entrada en `src/pages/sitemap.xml.ts`.

## Añadir un proyecto

1. Crear la ficha en `src/data/projects.ts` con `slug` y `number` únicos.
2. Añadir sus textos a `projects.json` en cada idioma. `src/data/projects.test.ts` indica las claves obligatorias.

El sitemap, las redirecciones, la portada (si `featured` es `true`) y las páginas de detalle se generan a partir de la ficha.

La imagen para compartir enlaces está en `public/brand/og/<locale>.png` y su plantilla en `scripts/og-template.html`.

## Datos externos

- La compilación consulta GitHub para obtener releases y README. Un fallo de red no debe interrumpirla: se muestra la página sin esos datos.
- El HTML de los README es contenido ajeno. Debe pasar por `sanitizeReadme` antes de mostrarse; no amplíes su lista de elementos o atributos sin justificarlo.
- Las estadísticas de GitHub de la portada llegan por `/api/github/streak` y `/api/github/events/<página>`, proxies de Nginx con caché de una hora (`deploy/github-proxy.conf`). No reenvían datos del visitante ni los errores de la fuente. `npm run dev` usa el proxy de `astro.config.mjs`.
- Las métricas del homelab llegan por `/api/metrics/summary`, un proxy de Nginx configurado con `METRICS_INTERNAL_URL`.

## Despliegue

- Un push a `main` ejecuta el CI y, si los secretos de Coolify están configurados, despliega en producción.
- La configuración de Nginx que usa la imagen es `deploy/nginx.conf.template`. Incluye las redirecciones 301 de las rutas retiradas (`/proyectos` y `/demos`).

## Normas de trabajo

- Presenta un plan y espera su aprobación antes de implementar. Debe decir qué cambia, dónde, cómo se comprobará y qué queda fuera.
- Limita los cambios a la tarea. Comunica los fallos ajenos a ella como hallazgos, sin arreglarlos, salvo que impidan terminarla.
- Añade o actualiza los tests en el mismo cambio que el código.
- Documenta con TSDoc, en inglés, las funciones complejas o cuya razón de existir no sea evidente. Incluye un párrafo `Why it exists:` con la razón, las reglas especiales y los errores que lanza. Las funciones obvias no llevan docstring.
- No hagas commits ni push, ni cambies versiones o el changelog, si no se pide.
- Los diagramas se escriben en Mermaid.

## Estilo y privacidad

- Usa lenguaje neutral, directo y descriptivo, sin frases promocionales ni eslóganes. Se aplica al sitio y a la documentación.
- No incluyas en el repositorio credenciales, IP internas, nombres de host, dominios privados, rutas personales ni referencias a notas privadas.
