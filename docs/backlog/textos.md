# Textos

Criterio: frases que digan qué hace el proyecto, qué parte hiciste y con qué tecnologías. Se evitan preguntas al lector, metáforas y valoraciones. Las propuestas usan solo información que ya está en el repositorio. Cada cambio se aplica en `es` y `en`.

## TX-01 · Portada: sustituir las frases promocionales

**Tarea · Prioridad alta** · `src/i18n/messages/*/home.json`

**Estado (25/12/2026):** Hecho.

La redacción vigente está en los catálogos. La presentación no debe mencionar lenguajes ni frameworks.

| Clave                 | Ahora                                                                                    | Propuesta (es)                                                                                           | Propuesta (en)                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `hello`               | Hola, soy                                                                                | Quitar la línea                                                                                          | Quitar la línea                                                                             |
| `profileRole`         | Desarrollador de software                                                                | Desarrollador de software backend                                                                        | Backend software developer                                                                  |
| `bioFocus*`           | Me centro en el backend: crear APIs, poner servicios en marcha y pensar la arquitectura… | Diseño y desarrollo APIs, servicios backend e integraciones entre sistemas.                              | I design and develop APIs, backend services and system integrations.                        |
| `bioWorkflow`         | Disfruto de todo el proceso: diseñar la arquitectura…                                    | Mi trabajo abarca el diseño de la arquitectura, el modelo de datos, el desarrollo y el despliegue.       | My work covers architecture design, data modelling, development and deployment.             |
| `projectsHeading`     | Proyectos en los que he trabajado.                                                       | Proyectos destacados                                                                                     | Selected projects                                                                           |
| `projectsIntro`       | Desde APIs y procesamiento de vídeo hasta finanzas personales…                           | APIs, procesamiento de vídeo, finanzas personales y aplicaciones de escritorio.                          | APIs, video processing, personal finance and desktop applications.                          |
| `architectureHeading` | Del código al despliegue.                                                                | Arquitectura y despliegue                                                                                | Architecture and deployment                                                                 |
| `architectureIntro`   | Además de programar, me ocupo de… Busco soluciones fáciles de entender…                  | Además del desarrollo, me encargo del despliegue, la automatización y el mantenimiento de los servicios. | Alongside development, I handle the deployment, automation and maintenance of the services. |
| `contactHeading`      | ¿Tienes un proyecto en mente?                                                            | Contacto                                                                                                 | Contact                                                                                     |

`contactHeading` puede completarse con una línea de disponibilidad cuando decidas qué buscas.

**Hecho cuando:** los dos idiomas están actualizados y la portada no repite el mismo rótulo en el antetítulo y el título.

## TX-02 · Fichas de proyecto: tono descriptivo

**Tarea · Prioridad alta** · `src/i18n/messages/*/projects.json`

**Estado (25/12/2026):** Hecho, funcionalidades incluidas. La redacción final está en los catálogos.

| Clave                      | Problema                                                    | Propuesta (es)                                                                                                                                   |
| -------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `spiderfinanceSummary`     | «mantener el control de tus datos»                          | Aplicación web de finanzas personales para planificar pagos recurrentes y prever el saldo.                                                       |
| `spiderfinanceDescription` | «nació para», «forman una sola historia», «bajo tu control» | Sustituye una hoja de cálculo. Programa pagos recurrentes, calcula su efecto en el saldo futuro y vincula cada previsión con el movimiento real. |
| `cliponomiconApiSummary`   | Largo; no dice que es una API                               | API y plataforma privada de vídeo que convierte cada clip a varias calidades en segundo plano.                                                   |
| `rehuseSummary`            | «Ayuda al profesional de…»                                  | API para gestionar pacientes, ejercicios y rutinas de fisioterapia, con generación de PDF y envío por correo.                                    |
| `rehuseDescription`        | «acompaña al fisioterapeuta»                                | A partir de una plantilla de ejercicios, permite adaptar y asignar una rutina a cada paciente. Después genera un PDF y lo envía por correo.      |
| `spidertomp3Summary`       | «de una vez»                                                | Aplicación de escritorio para descargar el audio de listas de YouTube, con selección de calidad y carpeta.                                       |
| `spiderawakeSummary`       | Solo dice que está abandonado                               | Alarma para Android con retos y minijuegos para apagarla. Proyecto finalizado, sin mantenimiento.                                                |
| `spiderportfolioSummary`   | «su siguiente etapa aún está por decidir»                   | CMS con editor visual para crear y publicar portfolios.                                                                                          |
| `otherIntro`               | «experimentos que también puedes explorar»                  | Proyectos sin desarrollo activo.                                                                                                                 |
| `lede`                     | «Aquí puedes ver…»                                          | Descripción, tecnologías y código fuente de cada proyecto.                                                                                       |

Las funcionalidades usan imperativos dirigidos a un cliente («Sube clips», «Elige ejercicios»). Conviene pasarlas a sustantivos: «Subida y organización de clips por categorías y etiquetas».

## TX-03 · Mostrar tu aportación en cada proyecto

**Error · Prioridad alta** · `src/components/pages/ProjectDetailPage.astro`, `src/data/projects.ts`

**Estado (25/12/2026):** Hecho. La ficha muestra la aportación y los commits de ejemplo.

Los textos `spiderfinanceContribution`, `cliponomiconApiContribution`, `spidertomp3Contribution` y `rehuseContribution` están escritos en los dos idiomas, pero ninguna página los muestra. Falta asignar `contributionKey` en las fichas y pintar la sección. Es lo más relevante de un portfolio para quien evalúa tu trabajo.

- Añadir «Mi aportación» justo después del resumen.
- Reescribirlos sin «Mis commits incluyen…»: «Desarrollé…», «Coordiné…».
- Enlazar los commits de `contributionSources`, que tampoco se muestran.

**Hecho cuando:** los cuatro proyectos con texto muestran la sección en `es` y `en`, y un test comprueba las claves.

## TX-04 · Estados de proyecto homogéneos

**Mejora · Prioridad media** · `projects.json`, `src/data/projects.ts`

**Estado (25/12/2026):** Hecho. Estados en uso: Estable, Descontinuado y Refactorización pendiente. `statusKey` es obligatorio.

Los estados mezclan información interna: «Solo está previsto cambiar el logo», «v2 en espera de requisitos», «Sin prioridad activa». ReHuse aparece como «Destacado» en el listado y «En el catálogo» en su ficha.

- Usar una lista cerrada: En desarrollo, Estable, En mantenimiento, Finalizado.
- Quitar la versión escrita a mano (`v0.15`); la ficha ya muestra la última release.
- Eliminar `spidertomp3Interesting` y `spiderawakeInteresting`: bajo «Aspectos destacables» hablan del logo y del abandono.

## TX-05 · Información profesional que falta

**Mejora · Prioridad media**

El sitio no incluye experiencia, formación, idiomas, ubicación ni CV. Propuesta: una sección breve de trayectoria en la portada y un CV descargable en PDF, sin teléfono ni dirección. Requiere que aportes los datos.

## TX-06 · Revisar la lista de tecnologías

**Mejora · Prioridad baja** · `src/components/pages/HomePage.astro`

- «Monolith» está sin traducir en español y no es una tecnología.
- Confirmar si «AngularJS» es correcto o se refiere a Angular.
- Valorar si las 23 etiquetas ayudan; quitar las que no respalde ningún proyecto o experiencia.

## TX-07 · Rótulos

**Mejora · Prioridad baja**

**Estado (25/12/2026):** Hecho.

- «¿Por qué se hizo?» encabeza textos que no siempre explican el motivo. Usar «Descripción».
- «Quién hizo qué», «AHORA MISMO» y «Probar demo»: usar «Equipo», «Estado» y «Ver demo».
- El título de los apartados termina en punto («Otros proyectos.»); quitarlo salvo que sea una decisión de marca.

## TX-08 · Sustituir Cliponomicon por el proyecto nuevo

**Tarea · Prioridad alta** · `src/data/projects.ts`, `projects.json`

El repositorio CliponomiconAPI se va a borrar y lo reemplaza otro proyecto. Antes de borrarlo hay que retirar del portal lo que depende de él: el enlace al repositorio, los tres documentos, los tres commits de ejemplo y el README que se carga al compilar. Los datos del proyecto nuevo están pendientes.
