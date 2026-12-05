# Pau Urbina Balagueró

Portfolio profesional en ingeniería, inversión y tecnología. Incluye la cronología «My Way», el laboratorio cuantitativo, una biblioteca de formación y un CV imprimible. [Abrir el portfolio](https://fufupauu.github.io/)

## Desarrollo local

Requiere Node.js 24 y npm.

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

La aplicación utiliza React, TypeScript y Vite. La escena orbital y las demostraciones tridimensionales se dibujan en Canvas 2D con proyección en perspectiva. Los gráficos financieros usan SVG. El laboratorio se carga al acercarse a su sección. Los modelos utilizan datos sintéticos.

## Actualizar el portfolio

| Cambio | Archivo |
| --- | --- |
| Presentación, universidad, experiencia, contacto y enlaces del CV | `src/content.ts` |
| Estado de CFA y MiFID II | `financialExams` en `src/content.ts` |
| Cursos, horas, módulos y diplomas | `credentials` en `src/content.ts` |
| Capítulos y estado de cada hito | `src/journey.ts` |
| Ilustraciones, textos alternativos y retrato | `public/journey/`, `src/journey-media.ts` y `public/about/`. [Prompts de ImageGen](docs/imagenes.md) |
| Viñetas de «Sobre mí» | `src/about-story.tsx` |
| Proyecto destacado y publicaciones | `featured`, `research.entries` y `articles` en `src/content.ts` |
| Copia de respaldo de proyectos públicos | `backup` en `src/projects.tsx` |
| Textos de interfaz | `l(es, ca, en)` en el componente correspondiente |
| Título y descripción al compartir | `index.html` y `public/social-card.png` |

El CV web y la versión de impresión comparten los datos de formación, experiencia y proyectos. El menú «Imprimir o guardar como PDF» abre el diálogo de impresión del navegador. Si se facilita un CV oficial, añade el archivo a `public/` y su ruta en `profile.officialCv`.

Para incorporar un diploma, guarda una copia pública en `public/diplomas/` y añade su ruta en `credential.diploma.pdf`. Si añades una vista previa WebP con el mismo nombre, puedes usar `publishedDiploma` para vincular ambos archivos. Antes de subirlos, elimina números de serie y datos ajenos a la credencial. Los totales se calculan a partir de los certificados de cursos.

Los repositorios públicos se sincronizan desde la API de GitHub sin autenticación. La página conserva una copia local durante 30 minutos y puede mostrar una copia anterior cuando la API no está disponible. Actualiza el proyecto destacado en `src/content.ts` cuando cambie el repositorio principal.

## Publicación

GitHub Pages usa **Settings → Pages → Source → GitHub Actions**. El workflow de `.github/workflows/pages.yml` compila y publica los cambios integrados en `main`. Las ejecuciones también se pueden iniciar manualmente desde la pestaña **Actions**. La compilación genera el sitio estático en `dist/`.
