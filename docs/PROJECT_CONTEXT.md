# Contexto del proyecto Malibú FC

Fecha de consolidación: 2026-10-07.

## Función de este documento

Este documento reúne el contexto funcional y las decisiones confirmadas del proyecto. El repositorio `ivansotobarber-dominio/malibufc-web` es la fuente de verdad técnica, documental y operativa. Una afirmación no se considera confirmada por aparecer en una versión anterior de la web.

El mandato y la dirección estratégica se mantienen en `docs/MASTER_PLAN.md`, y su secuencia de implantación en `docs/ROADMAP.md`. Las decisiones se registran con detalle, fecha y origen en `docs/DECISIONS.md`. Las tareas se mantienen en `docs/BACKLOG.md` y la información que debe aportar o validar Iván se concentra en `docs/CONTENT_PENDING.md`.

## Contexto funcional confirmado

Actualización deportiva del 03/12/2026, autorizada por Iván. Contrastados en las fichas públicas de MyGol los diez resultados de Hacendado y los nueve del FC. Balance vigente calculado desde los marcadores: Hacendado, 10 PJ, 8 victorias, 0 empates, 2 derrotas, 43 GF y 18 GC; FC, 9 PJ, 6 victorias, 1 empate, 2 derrotas, 45 GF y 24 GC. Sustituye los balances históricos de octubre y noviembre que se conservan debajo como antecedentes. No se han importado estadísticas individuales de MyGol, porque existen correcciones oficiales del club y faltan actas completas.

Resultados incorporados: Malibú FC 4–3 CAD FC7 (05/11, partido 17975); FC Sin Dar Rodeos F7 2–8 Malibú FC (12/11, 17979); Atlético Norte F7 1–6 Malibú Hacendado (19/11, 17504); Se Queda F7 1–5 Malibú Hacendado (26/11, 17489). Se Queda deja de estar aplazado: se jugó en El Tablero I a las 20:30, conservando el identificador y la fecha originalmente prevista como referencia histórica. Corregidos el local/visitante y el nombre vigente de Porto en el calendario, la hora y campo de Canary Island y el campo de Mil Leches. Las crónicas ya aprobadas se conservan.

Próximos partidos de Hacendado verificados: Dream Team F7, 03/12 a las 21:30 en Las Delicias II (17511); La Vaskita Tejina F7, 10/12 a las 21:30 en El Tablero II (17519); Marrero Team FT Obras y Servicios F7, 17/12 a las 20:30 en El Tablero I (17526). Horas de Canarias, UTC+00:00 en esas fechas. No hay próximos partidos del FC publicados en su ficha al consultar. Se conservan las claves internas al reprogramar y el calendario se ordena por fecha real. Fuentes: https://futbol7amistad.mygol.es/tournaments/208/teams/3396 y https://futbol7amistad.mygol.es/tournaments/250/teams/3604, pestañas de partidos programados y finalizados. El próximo partido del 03/12 sigue sin marcador; no computa como disputado.

Actualización deportiva del 12/11/2026, fuente: Iván, información oficial del club. Malibú Hacendado ganó 5–3 a Servicios Unión F7 el martes 10/11. Goles: Iván Soto (Wiwi), Nacho Arias (Nay), Ginés y Fer Rizo x2. Nay es Nacho Arias, identificado en la plantilla existente como Ignacio Arias Arias; no se crea otro jugador. Esta corrección del club prevalece sobre la atribución de goleadores de MyGol para este encuentro. MVP: Ginés. Crack: Nay por su actuación por la izquierda. El liderazgo de Fer en goles y MVPs se atribuye al club, no a una comprobación actual de las tablas de MyGol. Balance recalculado: ocho partidos, seis victorias, dos derrotas, 32 goles a favor y 16 en contra. Datos individuales aún parciales; no se incrementan PJ individuales sin lista completa de participantes.

El objetivo inmediato es desarrollar, publicar y mantener la web oficial del Malibú FC con coste fijo mínimo. El Malibú FC es un equipo de fútbol de Tenerife, Canarias. El dominio principal confirmado es `malibufc.es`, registrado en OVHcloud, y la publicación se realizará mediante GitHub Pages.

La primera versión debe permitir presentar el club y, cuando exista información validada, su plantilla pública, calendario, partidos, patrocinadores y catálogo de productos. Los pedidos se iniciarán mediante WhatsApp, serán confirmados manualmente por el club y se pagarán posteriormente por Bizum.

La web no formaliza automáticamente la venta, no almacena pedidos y no publica datos de pago. El seguimiento de pedidos y los datos personales deben mantenerse fuera del repositorio, en un entorno restringido.

El primer equipo se denomina públicamente «Malibú Hacendado» y el otro equipo se identifica como «Malibú FC». Ambos utilizan las mismas equipaciones y el mismo catálogo de productos. Los patrocinadores confirmados de la primera equipación son Giroenviro y La Laguna Gran Hotel. Los patrocinadores confirmados de la segunda equipación son Alianza BIM y Envite Canario. Peakland permanece como colaborador. El correo oficial de contacto es `info@malibufc.es`. Los canales confirmados son Instagram, en `https://www.instagram.com/malibufc__/?hl=es`, YouTube, en `https://www.youtube.com/@malibufc_tenerife`, y el archivo audiovisual de Veo, en `https://app.veo.co/clubs/malibu-fc/teams/malibu-fc/recordings/`. El equipo compite en MyGol dentro de `TORNEO - SENIOR + 1ª DIVISIÓN` como MALIBU HACENDADO, torneo 208, y `TORNEO - SENIOR + 2ª DIVISIÓN \"B\"` como MALIBU FC, torneo 250. El equipo juega en la Liga de la Amistad y se enlazan su web, Instagram y Facebook oficiales desde la portada. La web pública incorpora una estructura profesional para plantilla, calendario y entradas gratuitas; mientras falten datos autorizados, la plantilla permanecerá en preparación y las entradas se identificarán expresamente como demostración sin reserva real.

## Decisiones confirmadas

1. El repositorio será la fuente de verdad técnica, documental y operativa del proyecto.
2. La primera versión cubrirá web oficial, dominio propio, catálogo, pedidos por WhatsApp y pagos posteriores por Bizum.
3. La arquitectura utilizará HTML, CSS y JavaScript puro.
4. Inicialmente no habrá backend, base de datos, registro de usuarios ni pasarela de pago.
5. La solución priorizará el coste fijo mínimo.
6. El alojamiento será GitHub Pages, con `malibufc.es` como dominio principal y `www.malibufc.es` como variante secundaria.
7. El diseño será responsive.
8. Los datos operativos modificables se centralizarán en `js/config.js`.
9. No se inventará información y se separarán hechos confirmados, pendientes y placeholders.
10. La arquitectura se mantendrá portable para una migración futura.
11. El número o alias de Bizum se comunicará de forma privada después de confirmar el pedido y nunca se almacenará en el repositorio público.

## Arquitectura actual

Publicado y verificado el 2026-11-04, commit `7284212`, Pages run `41873471649`: `/` contiene una portada 3D sin scroll; la página editorial anterior se conserva en `/inicio/`. Las rutas de las páginas existentes permanecen estables. Los antiguos fragmentos `/#…` se resuelven mediante `js/entrada-route.js`. Configuración en `MALIBU_CONFIG.entrance`, escena en `js/entrada-scene.js`, carga progresiva en `js/entrada.js` y estilos aislados en `css/entrada.css`. Ver `PORTADA_3D.md` para límites, dependencia y pruebas. El dominio muestra la nueva portada; evidencia en `PORTADA_3D.md`.

La actualidad editorial adicional a las crónicas se centraliza en `js/config.js`, colección `news`. La noticia del 2026-10-28 sobre Bruno, Fernando Rizo, Rubén Pitu y Daniel Fernández en la primera preselección de Tenerife se publica en `/noticias/preseleccion-tenerife-2027/` y se destaca en «Últimas noticias». Fuente: anuncio del club en `https://www.instagram.com/malibufc__/p/DfDCLoiuvOw/`, leído el 2026-10-28. El anuncio se refiere al Campeonato Nacional AEMF de Fútbol 6 en Valladolid 2027; la convocatoria definitiva está pendiente.

`inicio/index.html` contiene el resumen editorial del ecosistema público en la rama local de la portada 3D. `plantilla/index.html`, `calendario/index.html` y `tienda/index.html` contienen páginas independientes con URL propia. `css/styles.css` y `css/review.css` contienen el sistema visual compartido, los puntos de ruptura responsive y los ajustes de accesibilidad. `js/config.js` contiene los datos operativos. `js/app.js` genera catálogo, alianzas y redes sociales, configura los enlaces de contacto y controla el menú móvil.

`aviso-legal.html`, `privacidad.html` y `condiciones-pedido.html` son borradores. El escudo oficial, el favicon derivado, las fotografías del club y las imágenes de referencia del catálogo están almacenados en `assets/images/` y publicados con autorización expresa de Iván. Los archivos provisionales se conservan temporalmente, pero ya no se utilizan en la portada.

La indexación está bloqueada temporalmente mediante `robots.txt`. El archivo `CNAME` ya declara `malibufc.es`. El sitemap se conserva como `sitemap.pending.xml` hasta cerrar el resto de bloqueos de publicación. La configuración operativa del dominio se mantiene en `docs/DOMAIN_AND_DEPLOYMENT.md`.

## Modelo operativo previsto

GitHub alojará el código y GitHub Pages servirá los archivos estáticos desde la raíz de `main`. `malibufc.es` será el nombre canónico y `www.malibufc.es` redirigirá al dominio raíz cuando los DNS y el certificado estén activos.

`js/config.js` será el punto de actualización de temporada, dominio, contactos, productos, patrocinadores, colaboradores y redes sociales. La equipación oficial puede mostrarse como referencia visual, pero el pedido permanecerá desactivado hasta confirmar precio, tallas, variantes, disponibilidad y condiciones. Las entidades y enlaces confirmados pueden mostrarse; sus logotipos solo se incorporarán cuando se aporten archivos autorizados.

Cada producto con `orderEnabled: true` podrá abrir WhatsApp con un mensaje asociado. El club deberá confirmar disponibilidad, características, importe, plazo y entrega antes de facilitar los datos de Bizum por privado.

## Sistema interno de control deportivo

MyGol es la fuente externa de verificación de competición para calendario, resultados, clasificación y estadísticas públicas. Verificación del 2026-10-28: Malibú Hacendado suma siete partidos, cinco victorias, dos derrotas y balance 27–13, coincidente con la clasificación. Malibú FC suma seis partidos, tres victorias, un empate, dos derrotas y balance 29–17 calculado desde sus seis marcadores. La clasificación de Segunda indica 29–18: discrepancia pendiente de conciliación, visible en la nota de estadísticas. El partido Txema F7 3–5 Malibú FC ya aparece corregido en MyGol y coincide con lo confirmado por Iván. Fuentes: torneos 208 y 250, pestañas calendario y clasificación, jornadas 5 a 7; en Segunda se han revisado también las jornadas 1 a 4 para conciliar el balance. Resultados añadidos: Kortatu AFC 1–7 Malibú Hacendado (13/10), Malibú Hacendado 2–3 Tumberos F7 (19/10), Malibú FC 2–6 Nottingham Prisas F7 (22/10, partido 17966), Malibú Hacendado 5–1 Maximal Padel F.C. F7 (27/10, partido 17481). Se corrige el marcador invertido del 29/09: Platense 4–2 Malibú Hacendado. La crónica, goles y asistencia de Tumberos proceden de Iván (20/10); los totales individuales siguen siendo parciales. Las crónicas y reconocimientos editoriales pueden incorporar información aportada por Iván, sin inferir premios ni goleadores desde el marcador.

Actualización del 2026-11-04, fuente: confirmación directa de Iván. Atalaya F7 2–4 Malibú FC, disputado el 29/10. Segunda suma siete partidos, cuatro victorias, un empate y dos derrotas, 33 goles a favor y 19 en contra según sus marcadores. Goleadores, asistencias y crónica de Atalaya pendientes. Se Queda F7 – Malibú Hacendado, previsto el 03/11, aplazado por el luto en la liga tras el fallecimiento de Jesús de Miguel. Sin nueva fecha, sin resultado ni cómputo en estadísticas; conservada la fecha original como referencia. No se incluye entre próximos partidos programados.

El club dispone de una hoja privada de Google Sheets como fuente operativa confirmada para plantilla, eventos, disponibilidad, convocatorias y asistencia. El Excel local asociado es una referencia privada y queda excluido del repositorio.

La integración futura utilizará un frontend estático separado de la web pública, una API de Google Apps Script y Google Sheets. No habrá conexión directa desde el navegador a la hoja. La fase 1 funciona exclusivamente con datos simulados; la conexión real requiere aprobar previamente autenticación, permisos por rol, retención, catálogos y corrección de la zona horaria. El cuadro de mando interno queda preparado para calcular agregados de plantilla, renovaciones, asignación, posiciones, captación, eventos, disponibilidad, convocatorias y asistencia mediante la API, sin incorporar nombres ni datos personales al repositorio.

El diagnóstico funcional y técnico se mantiene en `docs/malibu-control-system.md`. El modelo canónico y el mapeo de las hojas actuales se mantienen en `docs/malibu-sheets-data-model.md`.

## Información pendiente de validación

Los siguientes datos aparecen en antecedentes o recursos iniciales, pero no cuentan todavía con confirmación documental:

1. Municipio o ubicación concreta dentro de Tenerife.
2. Modalidad de fútbol 7.
3. Existencia de dos equipos.
4. Ascenso a Primera en la Liga Clausura 2026.
5. Temporada 2026/27.
6. Lema “Más que un sentimiento, una familia”.
7. Precio, tallas, opciones de personalización, disponibilidad y condiciones comerciales de la equipación oficial.
8. WhatsApp y correo oficiales.
9. Identidad del responsable de la web y del vendedor.

Estos elementos no deben publicarse como hechos ni activar funcionalidades hasta que Iván o la directiva los confirmen. El detalle requerido se mantiene en `docs/CONTENT_PENDING.md`.

## Estado de preparación

La base técnica es adecuada para el alcance inicial y no necesita dependencias ni proceso de compilación. La publicación definitiva continúa bloqueada por información legal, comercial, deportiva y de contacto. La identidad visual, las primeras imágenes oficiales, los patrocinadores, los colaboradores y el Instagram oficial ya están incorporados. El dominio, GitHub Pages, el certificado para el dominio raíz y `www`, y el forzado de HTTPS están operativos.

El repositorio público `ivansotobarber-dominio/malibufc-web` está operativo. `main` publica desde `/(root)`. `https://malibufc.es/` responde correctamente y `https://www.malibufc.es/` redirige al dominio principal. La indexación y la publicación funcional definitiva permanecen bloqueadas hasta cerrar los contenidos y revisiones P0.
