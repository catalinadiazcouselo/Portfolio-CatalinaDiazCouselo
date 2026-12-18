# Dirección de arte y especificación funcional
## Concepto
Casa en construcción continua: cada ampliación representa nuevas formas de crear. Casa habitable, no menú disfrazado de museo. Paisaje atmosférico de capas de papel, pasto, colinas, nubes, árboles discretos, camino y sol. Luz diurna cálida, nocturna azulada con luces interiores cálidas. Cámara frontal de corte, ligera profundidad. Dejar espacio negativo en desktop y evitar que el paisaje compita.

## Arquitectura (inventario obligatorio, posiciones orientativas)
| Espacio | Función | Objetos identificadores |
|---|---|---|
| Ático | Sobre mí, habilidades, CV | Catalina gigante, sentada/recostada, piernas dobladas, demasiado grande para el cuarto (inspiración Alicia, NO personaje Alicia); pelo oscuro raya al medio, camiseta crema, jeans anchos, bailarinas; libros, lápices |
| Biblioteca | MNAD | Revistas reales, atril, biblioteca y escalera |
| Despacho | MNF | Escritorio, planos, tren miniatura, ordenador, diagramas UX |
| Sala de música | Brutal | Tocadiscos violeta, disco, parlantes, fotogramas reales |
| Living | El gran dictador | Tele vintage con frame del vídeo propio, sillón, Teo completamente negro, ojos ámbar y orejas laterales, collar verde, patas colgando; objetos personales |
| Cocina | Ocampo | Tres botellas reales rosa/negro/verde, mate, pava, heladera |
| Garaje | Velocidad & supervivencia | Monoplazas de papel, herramientas, gráficos propios; anexo abierto a ras de suelo |
| Sótano | Laboratorio de científico loco | Consola CRT y set de química inspirados en sus renders propios, luces cian/rosa; corte visible bajo suelo |
| Atelier | Pinturas | Caballete, lienzo azul y figura violeta/amarillo, útiles |
| Taller | Ilustraciones y exploraciones gráficas | Mesa, dibujos, iconografía propia |
| Baño | Lúdico | Azulejos, bañera, patito |
| Ampliación | En construcción | Vigas, andamios, escalera, sin proyecto ficticio |
| Buzón exterior | Contacto | Rojo, sobre de papel, camino |

Propuesta de apilado para blockout (no es planta aprobada): ático arriba, biblioteca/despacho desfasados, atelier/sala música, living/baño pequeño saliente, cocina/taller, garaje a nivel de césped, sótano debajo; ampliación en un lateral superior. Variar alturas, anchos y desplazamientos; no alinear todas las losas. Mantener huecos y escaleras. Hacer revisión de geometría antes de decorar.

## Paletas provisionales aprobadas
Casa: blanco #FFFFFF, papel #F2E6D0, cartón #BD946B, tinta #252522; bermellón #C34D3C, amarillo #EBC348, ultramar #4566AC, verde #78975A, lavanda #AC94CF, coral #E4989D. Día cielo #92B8CE / #E7E2CB, colinas #A8B88B / #78975A / #526D43. Noche #20283F / #666781, terreno #515E66 / #3C504E / #293B39, luz #FFDA86. Evitar marrón dominante; papel auténtico y colores diferenciados por habitación.
Editorial: #FFFFFF fondo, #222222 tinta, #DE4436 rojo, #F8D630 amarillo, #2349BF azul, #AEC94C verde, #A488DC lavanda, #E983AD rosa; crema como acento. Contraste de texto verificar; usar negro sobre colores claros, blanco solo si cumple.

## Tipografía y sistema editorial
`<link rel="stylesheet" href="https://use.typekit.net/eqh6sfv.css">` en head. Kuhlman display, Neulis Sans Regular cuerpo; confirmar family names desde CSS real, no asumir. Retícula 1440: 12 cols/margen 64/gutter 24; 768: 8/32/20; 390: 4/20/16. Usar CSS Grid fluida, no coordenadas absolutas rígidas. Mucho blanco; títulos muy grandes escalados con clamp; papel solo en aperturas, titulares y transiciones. Imágenes grandes, colores originales, sin recortes destructivos. Páginas con scroll vertical, no carruseles horizontales. Módulos portada, ficha año/rol/contexto, obra protagonista, proceso, detalles, siguiente/anterior y volver a casa. En móvil apilar, imágenes full bleed cuando aporte, texto legible y márgenes; no animaciones dependientes del scroll.

## Interacción
- Carga: nombre grande + Portfolio 2026, pequeña casa construyéndose a partir de las piezas reales (SVG/PNG/WebP ligero, pasos stop-motion), avance real de recursos esenciales, sin demora artificial; en error mostrar navegación alternativa.
- Bienvenida breve primera visita: “¡Hola, soy Cata! Bienvenido a mi portfolio. Cada habitación de esta casa representa una parte de mi universo creativo. Explorá, acercate y descubrí qué hay dentro.” Botón cerrar/Explorar. No tutorial largo. No bloquear escena. Opción de volver a mostrar desde ayuda si se implementa.
- Vista inicial: fit de casa completa más sótano, buzón y sol en viewport usable, usar bounding box/cámara ortográfica o equivalente, dvh y safe areas. Desktop movimiento de cursor leve; rueda/pinch zoom, drag pan, límites, reset. Móvil no scroll obligatorio; no reorganizar habitaciones. Al hover/focus nombre; táctil indicadores + grandes hit areas. Al elegir, zoom a habitación y tarjeta intro con “Explorar proyecto”; no saltar inmediatamente a otra página. Permitir volver.
- Filtros desktop en línea inferior, centrados; categorías diseño gráfico, editorial, packaging, tipografía, ilustración, motion graphics, UX/UI (incluye UX research), infografía, 3D, arte; Todos limpia. Adaptar tipografía/espaciado; si no cabe pasar a pill sin scroll horizontal. Mobile pill centrada desplegable. Multiselección OR. Mostrar nombres opcional. Aplicar a proyectos y galerías; personal/contacto siguen disponibles.
- Día/noche: tocar sol/luna, cambiar fondo, luces, estrellas, materiales iluminados; persistencia opcional; sin botón extra. Mantener controles accesibles al hacer zoom.
- Teo: mueve orejas/cola al tocar, posible mensaje “Soy Teo, supervisor oficial de todos los proyectos de Cata. Mi especialidad es dormir.” Opcional si rendimiento permite. No introducir interacciones complejas imprescindibles para entrega.
- Menú pantalla completa blanco, títulos grandes, desplegables según AGENTS. Contacto: sobre que se abre en carta, email e Instagram clicables, copiar mail, cerrar/restaurar foco. No formulario.
- Transiciones: casa→proyecto, zoom + papel que se despliega; proyecto→proyecto, hoja entra; proyecto→casa, papel recoge y recuperar cámara. 300–500 ms para papel, cámara puede durar más si es fluida; respetar reduced motion, móvil simplificado. No retrasar navegación.

## Prioridad técnica
Geometría comprobable → materiales y luz → objetos identificadores → navegación → páginas → microinteracciones. Usar geometría simple con biseles y pequeñas extrusiones de papel, mallas compartidas/instancing, texturas procedurales o propias pequeñas, evitar miles de luces dinámicas; medir rendimiento antes de aumentar detalle. Reducir DPR en mobile, cargar imágenes diferidas y vídeo por clic. No usar OBJ original como casa; es solo referencia de un objeto. Mantener fallback navegable si WebGL falla. No afirmar que el nivel de calidad de los renders IA está alcanzado hasta comprobarlo visualmente.
