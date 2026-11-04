# Portada 3D, 2026-11-04

Estado: PUBLICADO y verificado el 2026-11-04. Commit de código `72842120958ad955fe1a8397d351fac30e463e42`, Pages run `41873471649`, conclusión success. Responsable funcional: Iván. Git local corregido a Schannel sin desactivar TLS.

Verificación LIVE en `https://malibufc.es/`: escena 3D y dados separados, clic del escudo a `/inicio/`, calendario directo con Atalaya 2–4 y Se Queda aplazado, resumen con dos últimos y dos próximos programados, fragmento antiguo de Tumberos conservado y consola sin errores/avisos en las rutas comprobadas. Móvil 390x844 sin desbordamiento ni scroll. Captura local excluida de Git: `.audit/portada-live-20261104.jpg`. Gate del alcance aprobado: READY WITH EXPLICIT RISKS; siguen vigentes los límites de dispositivos físicos, analítica remota y P0 generales documentados abajo. Los estados locales y el bloqueo siguientes son evidencia histórica previa a este despliegue.

## Intento de publicación, 2026-11-04

Las comprobaciones geométricas, de rutas y activos pasan de nuevo. `main` remoto confirmado mediante el conector GitHub en `a68916cff6f61c0f0bcea77eea80ed7bad539445`, coincide con la base local. Git HTTPS falla con conexión reiniciada; GitHub CLI, curl y navegador tampoco consiguen acceder a GitHub. Se prueban HTTP/1.1, el backend TLS nativo y una segunda resolución DNS sin modificar ajustes persistentes. El conector permite lectura pero rechaza la creación de blobs con 403, `Resource not accessible by integration`. No se cambian permisos ni se actualiza ninguna referencia remota. No hay despliegue nuevo. El dominio sigue mostrando la portada editorial anterior, comprobado en Chrome. Reanudar desde el commit local cuando vuelva la conexión o exista una vía autorizada con escritura; comprobar otra vez la cabeza remota antes del envío.

## Dirección visual

Escena de vestuario de noche, azul profundo, oro y marfil. Dos equipaciones de volumen real flanquean un escudo con canto dorado. El escudo es el único acceso principal. Tipografía condensada ya utilizada por el club, encabezado breve y fondo con líneas de campo. Sin tienda, marcador ni noticias en esta antesala. No usar una pantalla de carga bloqueante.

Referencias revisadas: VB&M (`../Codex ChatGPT/VBM Web/landing-3d.html`, fuente local), escena aislada con fallback y CTA HTML; Envite Canario (`https://envitecanario.es/`, referencia indicada por Iván, no verificable con el buscador en esta sesión); Nike (`https://www.nike.com/`), jerarquía de campaña y producto; adidas (`https://www.adidas.es/`), producto como protagonista; FC Barcelona (`https://www.fcbarcelona.es/es/`), separación entre entrada de marca y páginas operativas. No se copian sus activos ni composiciones. Three.js (`https://threejs.org/`) aporta la implementación 3D, no una plantilla visual.

## Recorrido y estados

- `/` y `/index.html`: siempre portada, incluso después de haber entrado. Sin cookies ni almacenamiento de visita.
- `/inicio/`: contenido completo que antes estaba en la raíz.
- Las páginas existentes conservan URL y acceso directo.
- Los enlaces antiguos `/#seccion` y `/index.html#seccion` se envían a `/inicio/#seccion` para no romper crónicas compartidas. Un fragmento explícito se considera una dirección directa.
- CTA HTML disponible desde el primer render, incluso sin JavaScript o WebGL. Carga fallida: conservar escudo y alternativa estática. Sin bucles de redirección.

## Sistema y activos

Colores: noche #06121c, azul #102b3d, oro #e5b52d, marfil #f5eed8, gris #a9b5ba, negro #101317. Espaciado 8/16/24/40/64; controles de 44 px como mínimo, bordes finos, sin tarjetas redondeadas. Se mantiene Barlow Condensed y sans del sistema.

Modelos procedurales originales de camiseta y pantalón, con cuello, mangas, pliegues y escudos. Son recreaciones de referencia, no patrones de fabricación ni modelos escaneados. Logotipos oficiales del repositorio aplicados sin redibujarlos. Los datos variables de temporada, rutas, equipaciones y patrocinadores viven en `js/config.js`.

Única dependencia nueva: Three.js 0.180.0, MIT, copia local de los módulos ya usados en VB&M. Sin CDN en ejecución, backend, coste recurrente ni compilación. Una fotografía inclinada no satisface el volumen solicitado; WebGL nativo elevaría innecesariamente el coste de mantenimiento. Licencia y procedencia en `assets/vendor/three/`.

## Responsive, movimiento y aceptación

Escritorio: tres objetos en paralelo. Móvil vertical: prendas algo más pequeñas y escudo central a otra altura para mantener la entrada legible. Móvil horizontal: reducir cabecera y etiquetas. Usar altura dinámica y áreas seguras. Giro leve con puntero y flotación lenta; botón para pausar, respetar movimiento reducido y suspender render al ocultar la pestaña. Limitar resolución y frecuencia del canvas.

Comprobar escritorio, tableta, 390 y 320 px y horizontal; teclado, ausencia de scroll/solapamientos, acceso sin 3D, entrada con clic y enlaces directos. No cambiar indexación ni comercio. No hay analítica remota nueva; evento local `malibu:enter` disponible para futura integración consentida. Revisión visual de Iván antes del despliegue. Reversión mediante el commit de esta rama, sin cambios DNS.

## Evidencia local y gate, 2026-11-04

Revisión 3: corregido el solapamiento señalado por Iván. Dados a escala 0,58, centros horizontales -0,46/+0,46, misma profundidad base y giro del escudo limitado mediante `CREST_MOTION`. Puntero acotado para que arrastrar fuera del canvas no exceda ese rango. Regresión geométrica: separación proyectada mínima 0,077 unidades en 1.281 combinaciones de inclinación, superior al margen de aceptación de 0,07. Inspección visual en Chrome escritorio y 390x844, sin solapamiento visible y acceso a `/inicio/` comprobado. Captura `.audit/escudo-relieve-v3.jpg`. Sin publicación.

Revisión 2 a petición de Iván: el centro deja de ser una imagen sobre un soporte y pasa a geometría escultórica en `js/entrada-crest.js`. Marco multicapa, seis letras con extrusión de 0,095 unidades, dos dados con volumen real y seis caras decoradas con corazones. Luz direccional con sombras locales; giro del conjunto hasta aproximadamente 30 grados para revelar profundidad sin dificultar la lectura. Se conserva el PNG oficial sin modificación como fallback y textura de camisetas. Prueba estructural de letras, caras y profundidad incorporada a `tools/check-entry.mjs`. Continúa exclusivamente en local.

`node tools/check-entry.mjs`: PASS, 12 páginas y 175 enlaces/activos locales, fragmentos antiguos, ausencia de cookies de visita, preferencia de movimiento reducido y activación voluntaria. Sintaxis validada con Node; diff sin errores, avisos CRLF únicamente.

Chrome real: escritorio 1536x791, móvil 390x844, estrecho 320x568, tableta 768x1024 y horizontal 844x390. CTA visible, sin scroll de documento. Tableta ajustada a composición vertical. Verificados clic y Enter hasta `/inicio/`, calendario directo, vuelta a raíz que muestra portada y enlace antiguo de Tumberos con contenido renderizado. Ninguna imagen rota en `/inicio/`. Giro por arrastre muestra el reverso de la camiseta; pausa cambia de estado. Consola sin avisos ni errores en las rutas comprobadas.

Corregidos CTA partido en móvil, enlaces legales tras la migración, proporción del dorsal, composición de tableta y desplazamiento interno al enfocar pausa. Con `overflow: clip`, scroll de página, body y entrada a cero tras pulsar pausa. Fallback comprobado mediante copia sin scripts en `.audit/entry-fallback.html`, excluida de Git, con acceso HTML funcional.

Capturas: `.audit/portada-3d-escritorio.jpg` y `.audit/portada-3d-movil.jpg`, excluidas de Git. Revisión visual: composición, jerarquía, tipografía, espaciado, coherencia, interacción, responsive e identidad, 4/5. Modelos conceptuales, no fotorrealismo: fidelidad de las equipaciones pendiente de aprobación de Iván.

Gate del alcance visual aprobado: READY WITH EXPLICIT RISKS. Iván autoriza «Publica» tras revisar la corrección del solapamiento. Las pruebas locales no acreditan publicación: se verificará el despliegue y el dominio. Pendientes: Safari/iOS y Android físicos; pérdida real de contexto GPU no inducida; no se ha instalado analítica remota. P0 legales/comerciales previos abiertos, fuera de este alcance. Sin cambios DNS, robots, comercio o resultados. Reversión: revertir el commit de portada y desplegar de nuevo.
