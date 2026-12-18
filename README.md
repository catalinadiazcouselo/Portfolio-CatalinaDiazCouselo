# Catalina Díaz Couselo — Portfolio 2026

Portfolio estático en HTML, CSS y JavaScript. La casa interactiva usa Three.js desde un módulo CDN. Las páginas editoriales se pueden servir desde cualquier servidor estático y están preparadas para GitHub Pages en la raíz del proyecto.

## Desarrollo local

Desde la raíz del repositorio, ejecutá `python3 -m http.server 8000` y abrí `http://localhost:8000`. La escena 3D necesita acceso al módulo Three.js y a los recursos WebP. Si WebGL o el CDN no están disponibles, se mantiene accesible el menú y la navegación editorial.

## Publicación y privacidad

El workflow de GitHub Pages arma el sitio en un directorio temporal con las páginas y los recursos usados. No incluye `fuentes-privadas`, documentación, referencias visuales ni archivos originales que no utiliza el sitio. Para publicar, activá GitHub Pages con GitHub Actions en la configuración del repositorio.

Las familias Kuhlman y Neulis Sans se solicitan desde el kit Adobe Fonts `eqh6sfv`. Si el kit no tiene permiso de publicación para el dominio final, el sitio conserva tipografías de respaldo.

## Alcance actual

Las siete fichas muestran recursos propios y los textos base disponibles. Los metadatos marcados como pendientes en `documentacion/CONTENIDOS.md` se omiten. Las miniaturas de video no reproducen contenido hasta confirmar qué enlace corresponde a cada proyecto. Esta primera versión no incluye CV público.
