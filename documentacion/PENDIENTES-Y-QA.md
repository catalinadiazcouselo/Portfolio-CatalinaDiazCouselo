# Pendientes y verificación
- Modelo casa, personajes, texturas, geometría e implementación todavía no existen. Los renders son referencias. No prometer acabado exacto automáticamente.
- Confirmar correspondencia de los dos YouTube y permiso embed; comprobar reproducción y fallback.
- Confirmar año/rol/asignatura/software pendientes de Brutal, Ocampo, F1 y 3D; contribución individual MNAD y piezas de Dictador. No publicar campos inventados ni “pendiente”.
- Elegir obras iPad y datos de pinturas. Revisar selección de imágenes de las galerías. Los assets son una preselección, no obligación de usar todos.
- Verificar CV público sin teléfono y permisos de publicación de piezas grupales, datos de investigación UX y fotos personales. Recortar diagramas si aparecen datos sensibles; no publicar memorias completas.
- Verificar fuentes Adobe, URLs Figma, nombre exacto de grados, enlaces y títulos. Identificar fuentes gráficas de iconos propios si se recortan; archivo actual es lámina, no SVG individual.
- El briefing requiere nombre, qué hace, pieza representativa, >=4 páginas con año/contexto/proceso, índice/galería navegable, sobre mí/contacto/skills, 2 familias máximo, responsive, sitio público, imágenes <=2000 px aprox, documentación de IA. Mantener una descripción profesional breve accesible en Home/bienvenida para cubrir el requisito sin añadir gran titular. La casa y menú funcionan como índice, confirmar con docente si necesita índice plano separado antes de cambiar diseño.
- Dossier final PDF: 3 portfolios de referencia analizados (no confundir mockups IA con referencias externas), mapa, wireframes, pantallas diseñadas desktop/tablet/mobile, sistema, herramienta, prompts y capturas antes/después, enlace público, capturas publicación y reflexión. Este kit NO es el dossier final.

## QA por pantalla
- 1440x900, 768x1024, 390x844, 320x568: casa completa inicial con buzón/sol/sótano; no overflow; filtros y menú legibles. Probar orientación horizontal tablet y cambio de viewport.
- Teclado, touch y mouse: abrir menú y proyectos, seleccionar habitación, zoom/pan/reset, día/noche, OR filtros, contacto, cerrar con Escape, volver desde proyecto y recuperar cámara. Probar prefers-reduced-motion y WebGL desactivado.
- Cada proyecto: imagen correcta, créditos, año, proceso, enlaces, sin texto ficticio. Vídeos no se descargan hasta clic. Mobile imágenes legibles, sin cortes de títulos ni scroll horizontal.
- Rendimiento: medir red y FPS en móvil real o emulación, reducir DPR y sombras/luces si necesario; lazy load; verificar no 404 en GitHub Pages con subruta. Capturar resultados reales, no inventar puntuaciones.
- No publicar fuentes privadas, OBJ pesado, referencias IA ni archivos no usados. Revisar Git antes del push y abrir la URL pública sin sesión.
