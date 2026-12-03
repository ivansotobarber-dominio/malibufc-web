# Backlog del ecosistema digital Malibú FC

Fecha de revisión: 2026-10-07.

Este documento contiene únicamente trabajo ejecutable. La estrategia se mantiene en `docs/MASTER_PLAN.md` y la secuencia de fases en `docs/ROADMAP.md`.

## Trabajo completado en la auditoría 2026-08-16

Se ha auditado el inventario del repositorio, corregido el estado histórico del roadmap, separado PR-13 y PR-14, creado el canon operativo, el registro de riesgos, el registro de assets, la Visual Bible, el Design System, los workflows y la ficha histórica. La revisión de publicación, los datos públicos y la integración real de la operación deportiva siguen siendo tareas pendientes, no se marcan como cerradas.

Prioridades: P0 bloquea un hito comprometido, P1 aporta valor inmediato, P2 mejora una capacidad existente y P3 requiere validación previa.

## Ahora

### RES-20261203, calendario y balances al día

PUBLICADO Y VERIFICADO EN LIVE el 03/12/2026: commit `1b81d04`, Pages run `47114762614` finalizado correctamente. Configuración, JavaScript y las tres páginas afectadas responden HTTP 200 y coinciden con la versión local. Calendario y estadísticas comprobados en el dominio mediante navegador, con 19 resultados finales y los balances 43–18 y 45–24. La verificación en dominio cierra el pendiente de publicación descrito en la preparación siguiente.

Autorizado por Iván: actualizar calendario y estadísticas con todos los resultados conocidos mientras completa las crónicas. Implementados cuatro resultados adicionales, el cierre del aplazado de Se Queda, las tres fechas programadas de diciembre y la corrección horaria de Canarias. Diecinueve resultados finales conciliados con los balances de ambos equipos; nueve crónicas pendientes. Procedencia y estado vigente en `PROJECT_CONTEXT.md`, aportaciones pendientes en `CONTENT_PENDING.md`. Conservados los datos individuales confirmados y señalada su cobertura parcial. Sin cambios en pagos, vestuario privado, comercio, permisos o indexación. Pruebas automáticas de sumas, unicidad, fechas, resultados, crónicas y 175 enlaces correctas. Revisados calendario y estadísticas en navegador, resumen de portada y vista móvil 390x844 sin desbordamiento ni errores de consola observados. Veredicto acotado: READY WITH EXPLICIT RISKS, con los bloqueos históricos de lanzamiento general abiertos y sin ampliar funcionalidades. Publicación pendiente de verificar en el dominio. Reversión mediante revert del commit de esta actualización.

### RES-20261112, Servicios Unión

PUBLICADO y verificado el 03/12/2026, autorizado por Iván. Commit de contenido `0cb3f2d`, Pages run `47112051971` completado correctamente. URL pública: `https://malibufc.es/inicio/#cronica-2026-11-10-servicios-union`. Crónica enlazada desde calendario y últimas noticias, con los cinco goles oficiales del club. Entrega aislada de la rama del vestuario privado. Corregida la animación de entrada de secciones largas para evitar crónicas invisibles en móvil. Pruebas: sintaxis JS, resultados, rutas y 175 enlaces locales, render escritorio y móvil 390x844 sin desbordamiento, ausencia de errores de consola observados y lectura del contenido público tras despliegue. Veredicto del cambio acotado: READY WITH EXPLICIT RISKS; continúan los bloqueos históricos de lanzamiento general, sin activar comercio ni indexación. No se actualizan aquí los demás resultados pendientes ni se presenta el balance parcial como una conciliación completa de diciembre. Reversión posible mediante revert de los commits de esta entrega, sin tocar el vestuario privado.

Preparado localmente: resultado 5–3 de Malibú Hacendado ante Servicios Unión F7, crónica y balance de ocho partidos. Reparto oficial del club incorporado sin sustituirlo por MyGol; procedencia en `PROJECT_CONTEXT.md`. Pendientes asistencias y participantes completos en `CONTENT_PENDING.md`. Verificación: sintaxis JS, `tools/check-results.mjs`, `tools/check-entry.mjs` y `git diff --check` correctos; sin prueba visual nueva. Publicación no realizada en este bloque.

### WEB-20261104, portada 3D sin scroll

Responsable: Codex; revisión funcional: Iván. Alcance confirmado en D-032. Implementación en rama `feat/portada-3d`, aprobada visualmente y autorizada para publicación por Iván el 2026-11-04. Entrada con escudo en relieve, dos equipaciones procedurales de referencia, giro por arrastre, pausa y fallback estático. Portada editorial movida a `/inicio/`, enlaces internos y crónicas actualizados. Brief, procedencia, límites y verificación en `PORTADA_3D.md`. Conectividad recuperada; backend TLS del repositorio corregido a Schannel. PUBLICADO en `7284212`, Pages run `41873471649` completado con éxito y verificación LIVE realizada. Ver evidencia en `PORTADA_3D.md`. Se incorporan además el 2–4 de Atalaya y el aplazamiento de Se Queda confirmados por Iván el 04/11, con balance de Segunda recalculado y aplazados excluidos del próximo encuentro. No activar comercio, datos internos ni P0 de lanzamiento general.

### RES-20261028, resultados hasta la jornada 7

Actualización autorizada por Iván. Completados los resultados de Kortatu (1–7), Tumberos (2–3), Nottingham (2–6) y Maximal (5–1); corregido el orden del 4–2 de Platense. Balance de ambos equipos conciliado con los marcadores. Txema ya consta 3–5 en MyGol; la clasificación de Segunda sigue mostrando un gol encajado adicional, documentado en la web. Crónica de Tumberos basada exclusivamente en la información aportada por Iván el 20/10. Estadísticas individuales parciales expresamente etiquetadas. Sin cambios de indexación ni activación comercial.

### PUB-20261028, noticia de la primera preselección de Tenerife

Responsable: Codex. Autorización: petición expresa de Iván de leer Instagram y publicar la noticia en la web. Alcance: contenido editorial público, cartel corregido, página propia y acceso destacado desde portada. Estado: implementación y revisión local completadas el 2026-10-28, autorizada para despliegue. Nombres y condición de primera preselección contrastados con el anuncio del club, cartel íntegro, enlace desde portada y menú móvil comprobados, cuatro fichas renderizadas, sin errores de consola ni desbordamiento horizontal a 390 px. JavaScript y diff validados. Los P0 de lanzamiento funcional, comercio e indexación permanecen abiertos y no se activan en esta actualización editorial. Reversión: revertir únicamente el commit de esta noticia.

| ID | Prioridad | Tarea | Responsable | Dependencia | Criterio de aceptación |
|---|---|---|---|---|---|
| AH-03 | P0 | Confirmar responsable de la web y vendedor | Iván y directiva | Datos legales | Identidad y datos mínimos disponibles para textos legales |
| AH-04 | P0 | Validar información deportiva y corporativa existente | Iván y directiva | Fuente autorizada | Cada dato pendiente de `PROJECT_CONTEXT.md` queda confirmado, corregido o retirado |
| AH-06 | P1 | Confirmar número de WhatsApp y probar correo oficial | Iván | Canales oficiales | WhatsApp configurado y `info@malibufc.es` probado |
| AH-07 | P0 | Definir productos y condiciones comerciales | Iván y directiva | Proveedor y operativa | Precio, impuestos, variantes, disponibilidad, entrega, cambios e incidencias confirmados |
| AH-08 | P0 | Completar aviso legal, privacidad y condiciones de pedido | Responsable legal por confirmar | AH-03 y AH-07 | Textos sin marcadores pendientes y coherentes con la operación |
| AH-09 | P0 | Sustituir placeholders y activar datos públicos confirmados | Codex | AH-04 a AH-08 | La web solo muestra información confirmada |
| AH-10 | P0 | Ejecutar revisión final de publicación | Codex | AH-09 | Responsive, teclado, enlaces, consola, SEO, privacidad y secretos validados |
| AH-11 | P0 | Habilitar indexación tras la revisión final | Codex e Iván | AH-10 | HTTPS ya operativo; `robots.txt` y sitemap definitivos habilitados tras aprobar la publicación |
| AH-12 | P1 | Asignar responsables funcionales y aprobador final | Directiva | Acuerdo organizativo | Responsables y suplencias documentados |
| AH-13 | P0 | Confirmar plantilla publicable y permisos de imagen | Iván y directiva | Consentimientos y datos deportivos | Solo aparecen jugadores autorizados con nombre, dorsal, posición y fotografía validados |
| AH-14 | P0 | Confirmar calendario público y operativa de entradas gratuitas | Iván y responsable deportivo | Calendario oficial y decisión de aforo | Partidos trazables y entradas sin promesas ni reservas ficticias |
| AH-16 | P0 | Completar los metadatos oficiales de la jornada del 14 al 20 de septiembre de 2026 | Iván y responsable deportivo | Fixture oficial de ambos equipos | Resultados 3–1 y 11–1 ya registrados; quedan número oficial de jornada y condición local o visitante. No bloquear la publicación de resultados confirmados cuando se habilite el despliegue |

## Próximo

| ID | Prioridad | Tarea | Responsable | Dependencia | Criterio de aceptación |
|---|---|---|---|---|---|
| PR-01 | P1 | Definir el modelo mínimo de producto | Responsable de productos por asignar | AH-07 | Campos, reglas y responsable documentados |
| PR-02 | P1 | Implantar un registro privado de pedidos | Responsable de pedidos por asignar | PR-01 | Herramienta, permisos, estados y copia de seguridad probados |
| PR-03 | P1 | Documentar el procedimiento de pedido, cobro y entrega | Responsable de pedidos por asignar | PR-02 | Flujo operable por un suplente sin instrucciones externas |
| PR-04 | P1 | Definir proceso de actualización y recuperación de la web | Responsable web por asignar | AH-01 y AH-12 | Frecuencia, revisión, copia y restauración documentadas |
| PR-05 | P1 | Verificar indexación y sitemap | Responsable web por asignar | AH-11 | Sitemap enviado y estado de indexación comprobado |
| PR-06 | P2 | Crear guía de identidad con activos confirmados | Responsable de comunicación por asignar | Activos oficiales publicados | Usos, colores, tipografías, tono y formatos documentados |
| PR-07 | P2 | Crear plan de contenidos y plantillas iniciales | Responsable de comunicación por asignar | AH-12 y PR-06 | Flujo editorial y plantillas reutilizables aprobados |
| PR-08 | P0 | Corregir zona horaria de la hoja de control a `Atlantic/Canary` | Iván o administrador de Sheets | Confirmación de impacto y copia de seguridad | Zona horaria verificada y fechas existentes conciliadas |
| PR-09 | P0 | Aprobar usuarios, roles, autenticación, permisos y retención del control deportivo | Iván y dirección deportiva | `docs/malibu-control-system.md` | Matriz nominal aprobada y prueba de acceso no autorizado superada |
| PR-10 | P1 | Aprobar catálogos y modelo canónico del control deportivo | Responsable deportivo por asignar | `docs/malibu-sheets-data-model.md` | Campos, estados, claves y reglas de integridad confirmados |
| PR-11 | P1 | Migrar Google Sheets y completar Apps Script fase 2 | Codex y responsable deportivo | PR-08 a PR-10 | Copia, migración conciliada, API validada y auditoría activa |
| PR-12 | P1 | Pilotar el ciclo evento, disponibilidad, convocatoria y asistencia | Responsable deportivo por asignar | PR-11 | Un ciclo real autorizado cerrado sin errores críticos y con conciliación manual |
| PR-13 | P1 | Conectar y reconciliar el cuadro de mando con Google Sheets | Codex y responsable deportivo | PR-08 a PR-11 | Métricas agregadas coinciden con la hoja, aplican filtros y no exponen datos restringidos |
| PR-14 | P1 | Aprobar la arquitectura operativa de agentes, canales y comunidad | Iván y directiva | docs/AGENT_SYSTEM_MALIBU.md, docs/SOCIAL_CHANNEL_ARCHITECTURE.md, docs/WHATSAPP_COMMUNITY.md | Responsables, suplencias, grupos y reglas de publicación confirmados |
| PR-15 | P1 | Ejecutar rediseño editorial de portada y páginas públicas | Codex | docs/WEB_REDESIGN_BRIEF.md, AH-04 | Nueva jerarquía visual probada en móvil y escritorio, sin placeholders presentados como hechos |
| PR-16 | P1 | Crear y verificar el canal oficial de YouTube Malibú FC | Iván y Codex | Verificación avanzada de YouTube | Canal creado, URL e ID canónico confirmados y documentados |
| PR-17 | P1 | Definir perfil, plantillas y calendario editorial de Instagram | Iván y responsable de comunicación | PR-06, PR-07 | Bio, destacados, pilares, formatos, cadencia y aprobador confirmados |
| PR-18 | P1 | Crear canal de YouTube Malibú FC bajo la cuenta de Iván | Iván | Cuenta Google disponible | Cuenta de marca, identificador y URL canónica confirmados |
| PR-18 | P1 | Asignar línea telefónica exclusiva para WhatsApp Business del club | Iván y directiva | Decisión de continuidad y titularidad | Número verificado, recuperación documentada y perfil del club configurado |
| PR-19 | P1 | Pilotar convocatorias de primer y segundo equipo con Sheets + Apps Script | Codex y dirección deportiva | PR-08 a PR-12, WHATSAPP_COMMUNITY.md | Un ciclo completo de disponibilidad, convocatoria y asistencia cerrado sin errores críticos |
| PR-20 | P1 | Ejecutar la primera semana operativa según docs/OPERATING_WEEK.md | Iván, responsables de equipo y Codex | Responsables, zona horaria y datos de prueba | Resumen semanal cerrado con incidencias, tiempos y mejoras registradas |

## Más adelante

| ID | Prioridad | Tarea | Responsable | Dependencia | Criterio de aceptación |
|---|---|---|---|---|---|
| MA-03 | P2 | Implantar sistema de comunicación y archivo de contenidos | Responsable de comunicación por asignar | PR-07 | Publicaciones trazables por objetivo, activo, fecha, estado y resultado |
| MA-04 | P2 | Centralizar activos visuales oficiales | Responsable de comunicación por asignar | PR-06 | Versiones, procedencia, autorizaciones y usos registrados |
| MA-05 | P2 | Definir modelo y seguimiento de patrocinadores | Responsable comercial por asignar | AH-12 | Compromisos, vigencia, activos y renovaciones trazables |
| MA-06 | P3 | Evaluar una plataforma más profesional | Responsable web por asignar | Volumen o limitación demostrada | Informe de requisitos, costes, riesgos y umbral de migración aprobado |

## En espera

| ID | Prioridad | Tarea | Responsable | Dependencia | Criterio de aceptación |
|---|---|---|---|---|---|
| ES-01 | P3 | Evaluar base de datos y panel de administración | Por asignar | Uso recurrente no cubierto manualmente | Caso de negocio y privacidad aprobados |
| ES-02 | P3 | Evaluar stock en tiempo real y pago con tarjeta | Por asignar | Volumen de ventas suficiente | Coste total, margen y operación justifican la inversión |
| ES-03 | P3 | Evaluar área privada, socios o abonados | Por asignar | Necesidad y usuarios definidos | Alcance, identidad, permisos y mantenimiento aprobados |
| ES-04 | P3 | Evaluar automatización de convocatorias, calendario y redes | Por asignar | Procesos manuales medidos | Ahorro esperado y criterio de éxito cuantificados |
| ES-05 | P3 | Evaluar analítica y almacenamiento profesional de medios | Por asignar | Objetivo de uso y política de privacidad | Herramienta, coste, retención y permisos aprobados |

## Descartado para el alcance actual

| ID | Prioridad | Tarea | Responsable | Dependencia | Criterio de reconsideración |
|---|---|---|---|---|---|
| DE-01 | P3 | Aplicación móvil propia | No asignado | Ninguna | Uso recurrente que la web responsive no pueda cubrir |
| DE-02 | P3 | Comercio electrónico avanzado o sistema de pago propio | No asignado | Ninguna | Volumen que haga insuficiente el flujo manual |
| DE-03 | P3 | Red social, chat interno o streaming | No asignado | Ninguna | Necesidad estratégica aprobada y recursos de operación |
| DE-04 | P3 | Estadísticas deportivas complejas o IA integrada en la web | No asignado | Ninguna | Problema definido, datos suficientes y retorno demostrable |
| DE-05 | P3 | Infraestructura de servidor propia | No asignado | Ninguna | Requisito técnico que no pueda resolverse con servicios gestionados y portables |
