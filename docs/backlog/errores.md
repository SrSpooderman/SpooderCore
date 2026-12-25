# Errores

## ER-01 · Textos casi invisibles en el tema claro

**Error · Prioridad alta** · `src/styles/profile.css`, `src/styles/projects.css`, `src/styles/theme.css`

**Estado (25/12/2026):** Hecho. Contraste de 4,5 o más en los textos del tema claro, medido en las páginas renderizadas. El tema oscuro sigue en ES-02.

Varios colores del tema oscuro no tienen equivalente claro. El contraste mínimo recomendado (WCAG AA) es 4,5.

- `.profile-bio strong`, la frase principal de la portada: 1,28.
- `.project-detail-features ul`, las funcionalidades de cada ficha: 1,7.
- `.project-resource-link`, «Ver todas las versiones»: 2,2.

Los tres se ven en capturas del sitio público. El mismo análisis del CSS señala otros por revisar en pantalla: `.project-interesting`, títulos `h4` a `h6`, enlaces, citas y cabeceras de tabla del README, `.lab-spec-row dt`, `.release-version`, `.release-prerelease`, `.release-item-heading time` y `.not-found-description`.

**Hecho cuando:** todo el texto alcanza 4,5 en ambos temas. ES-01 evita que se repita.

## ER-02 · El repositorio de ReHuse devuelve 404

**Error · Prioridad alta** · `src/data/projects.ts`, `src/components/pages/HomePage.astro`

**Estado (25/12/2026):** Hecho. Enlace retirado; la portada lleva a la ficha. Al publicar el repositorio, volver a añadir `repository`.

Se enlaza desde la portada, el listado y la ficha. Puede ser privado o no existir. Hay que publicarlo o quitar `repository` y dejar la ficha sin enlace. El resto de enlaces de proyectos respondió 200.

## ER-03 · `/proyectos` está publicado sin estilos y duplica contenido

**Error · Prioridad alta** · `src/pages/proyectos/`, `src/components/ProjectCard.astro`

**Estado (25/12/2026):** Hecho. Rutas eliminadas, con redirección 301 a su equivalente en `/projects`.

- Usa clases sin CSS (`shell`, `project-grid`, `project-card`, `tags`, `lede`): texto pegado al borde y logos a tamaño original.
- Sus fichas repiten las de `/projects`, sin README ni releases y con canonical propia. Los buscadores ven dos páginas por proyecto.

Propuesta: eliminar esas rutas y `ProjectCard.astro`, y redirigir con 301 `/proyectos` y `/proyectos/<slug>` a `/projects`.

## ER-04 · La actividad de GitHub queda desfasada

**Error · Prioridad alta** · `src/components/pages/HomePage.astro`

**Estado (25/12/2026):** Hecho. Las cifras se piden al visitar la página con el componente `<github-stats>` (Lit) y Nginx las guarda una hora. Si una fuente falla, se omite su parte.

Se calcula al compilar. El 25 de diciembre, el sitio público rotula «Últimos 28 días» para el periodo del 9 de octubre al 5 de noviembre y muestra los 28 días a cero. Transmite inactividad cuando sí la hay.

- **Recomendado:** quitar las estadísticas. Un total de contribuciones y una racha de 2025 aportan poco a un perfil profesional, y se elimina la dependencia de `streak-stats.demolab.com`.
- **Alternativa:** compilar cada día de forma programada.

Si se conserva, corregir también «1 eventos».

## ER-05 · `/demos` dice que no hay demos

**Error · Prioridad media** · `src/components/pages/DemosPage.astro`

**Estado (25/12/2026):** Hecho. Página eliminada, con redirección 301 a `/projects`.

SpiderFinance enlaza una demo que responde, pero `/demos` indica «Aún no hay demos». La página no está en el menú y sí en el sitemap. Eliminarla o listar los proyectos que tengan `demoUrl`.

## ER-06 · Clave de texto inexistente en ReHuse

**Error · Prioridad baja** · `src/data/projects.ts`, `src/data/projects.test.ts`

**Estado (25/12/2026):** Hecho. Referencia retirada y test ampliado.

`interestingKey: 'rehuseInteresting'` no existe en los catálogos, así que la sección se omite sin aviso. El test no comprueba `interestingKey`, `interestingTitleKey` ni las `labelKey` de `technologyGroups`. Quitar la referencia y ampliar el test.

## ER-07 · Estructura HTML de las fichas

**Error · Prioridad media** · `src/components/pages/ProjectDetailPage.astro`, `src/data/releases.ts`

**Estado (25/12/2026):** Hecho. Los títulos del README bajan dos niveles.

- Hay un `<main>` dentro de otro: el de la ficha debe ser un `<div>`.
- El README incrustado añade un segundo `<h1>`. Rebajar sus títulos un nivel o más al sanearlo.
- Los apartados usan `<p class="eyebrow">` en lugar de `<h2>`, así que lectores de pantalla y buscadores no los ven como secciones.

## ER-08 · Destello del tema oscuro

**Error · Prioridad baja** · `src/layouts/BaseLayout.astro`

**Estado (25/12/2026):** Hecho.

El tema se aplica en un script al final de la página, por lo que quien usa el claro puede ver antes el oscuro. Deducido del código, sin medir. Moverlo a un script breve `is:inline` en `<head>`.

## ER-09 · El saneado de los README no retiraba atributos

**Error · Prioridad alta** · `src/data/releases.ts`

**Estado (25/12/2026):** Hecho, con test.

`allowAttributes` de `ultrahtml` no elimina los atributos que no figuran en la lista, así que `onclick` y similares pasaban. No había ninguno en los README publicados, porque GitHub los limpia antes.
