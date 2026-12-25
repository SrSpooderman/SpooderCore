# Estilos

## ES-01 · Usar variables de color en ambos temas

**Mejora · Prioridad alta** · `src/styles/`

**Estado (25/12/2026):** Hecho. Quedan fijas las sombras y el fondo del visor de imágenes, iguales en ambos temas.

Los componentes llevan colores hexadecimales fijos y `theme.css` los corrige uno a uno con reglas `:root[data-theme='light']`. Cada omisión produce un fallo como ER-01. Definir en `tokens.css` un conjunto corto (texto, texto secundario, texto tenue, borde, superficie, acento) y retirar las correcciones.

**Hecho cuando:** los componentes no contienen colores fijos y `theme.css` solo redefine variables.

## ES-02 · Contraste del tema oscuro

**Mejora · Prioridad alta**

**Estado (25/12/2026):** Hecho.

- Botón principal, blanco sobre `#f04438`: 3,76. Usar para el fondo un rojo más oscuro; el del tema claro, `#c93228`, da 5,29.
- `#77766f` sobre el fondo: 4,14. Afecta a «Tecnologías y herramientas» y a la línea de cabecera de las páginas.
- Revisar también los números `#6f6d66` y las flechas `#625e56`.

## ES-03 · Tamaños de letra

**Mejora · Prioridad media**

**Estado (25/12/2026):** Hecho. Ocho tamaños en `tokens.css`, con un mínimo de 12 px.

Hay textos de 9, 10 y 11 px y unas 40 medidas distintas. Fijar una escala de 6 a 8 tamaños, con un mínimo de 12 px.

## ES-04 · Quitar `zoom: 1.2`

**Mejora · Prioridad media** · `src/styles/base.css`

**Estado (25/12/2026):** Hecho. Las medidas están en `rem`, con una base del 120 % por encima de 680 px.

La página entera se amplía un 20 % por encima de 680 px, lo que altera las medidas respecto a los puntos de corte y al ancho máximo. Pasar el aumento a la escala tipográfica y al espaciado. Conviene hacerlo con ES-03 y comparar capturas.

## ES-05 · Tarjetas del listado de proyectos

**Mejora · Prioridad media** · `src/components/pages/ProjectsIndexPage.astro`

**Estado (25/12/2026):** Hecho.

La tarjeta de Cliponomicon es mucho más alta y deja un hueco junto a SpiderFinance. Mover el equipo a la ficha y dar a todas la misma estructura: resumen, aportación, tecnologías y enlaces.

## ES-06 · Densidad de la portada

**Mejora · Prioridad media** · `src/components/pages/HomePage.astro`, `src/styles/profile.css`

**Estado (25/12/2026):** Hecho.

- Los proyectos quedan detrás de las tecnologías; subirlos justo después de la presentación.
- «Forma de trabajar» y «Contacto» ocupan mucha altura para una frase. Reducir títulos y márgenes.
- Las etiquetas de áreas repiten lo que ya dicen el texto y las tecnologías.
- Cada proyecto muestra dos flechas iguales; dejar una.

## ES-07 · Imagen de perfil

**Idea · Prioridad media**

La tarjeta principal muestra un avatar ilustrado y el alias. Para un uso profesional, valorar una fotografía o reducir su peso. Servir la imagen desde el propio sitio en lugar de GitHub.

## ES-08 · Significado de las flechas

**Mejora · Prioridad baja**

**Estado (25/12/2026):** Hecho. Los enlaces de correo no llevan flecha.

`↗` se usa para enlaces externos, internos y «Volver a proyectos». Reservarla para los externos, usar `→` en los internos y `←` al volver.

## ES-09 · Imágenes de los proyectos

**Mejora · Prioridad media**

Solo SpiderFinance tiene una captura. Añadir dos o tres por proyecto y logo, o quitar la zona de imagen donde no exista.
