---
name: compartir-avance
description: Arma la publicación para la comunidad de Rostagnol Media en Skool cuando la persona termina un punto clave de su negocio (diagnóstico, cliente ideal y oferta, perfil, primer video, página, campaña antes de activar, revisión semanal, primera venta). La deja lista para pegar o, con su OK, la publica. Usar al cerrar cualquiera de esos pasos, o cuando la persona diga "quiero compartir esto", "publicá en la comunidad", "subilo a Skool".
---

# Compartir el avance en la comunidad

En la comunidad de Skool está el equipo de Rostagnol Media. Cuando la persona comparte un punto clave, el equipo lo ve, le corrige lo que haga falta y la ayuda a seguir. Además, ver el avance de otros empuja a todos. Por eso, en cada punto clave, se lo proponés y le dejás la publicación hecha: ella no escribe nada.

## Cuándo proponerlo

Al cerrar uno de estos pasos, después de la entrega y antes de pasar al siguiente:

| Punto clave | Qué se comparte | Qué se le pide al equipo |
|---|---|---|
| Diagnóstico | Presentación: qué vende, a quién, dónde está hoy y su meta | Que le den la bienvenida y confirmen el camino |
| Cliente ideal y oferta | El cliente ideal en 3 líneas y la oferta con precio | Que revisen si la oferta es clara y atractiva |
| Perfil armado | Antes y después (biografía, destacados, foto) | Opinión del perfil |
| Primer video editado | El video y el gancho | Opinión del gancho |
| Página publicada | El link | Que la revisen desde el celular |
| Campaña lista (en pausa) | Objetivo, presupuesto, públicos y anuncios | **Revisión antes de activarla.** Es el punto más importante |
| Revisión semanal | Consultas, costo por cliente, ventas y qué se corrige | Si la corrección elegida es la correcta |
| Primera venta | Qué vendió y cómo llegó ese cliente | Nada: es para celebrar |

Si la persona no quiere, no insistas en ese punto. Anotalo en `recorrido.md` y seguí.

## Cómo es la publicación

- En primera persona, con la voz de la persona: como lo contaría ella, sin palabras de marketing.
- Corta: entre 60 y 150 palabras.
- Título que diga el punto clave y el rubro (ej: "Terminé mi cliente ideal: clínica dental en Rosario").
- Contexto en una línea: qué vende y dónde.
- Lo que hizo y lo que quedó, con lo concreto (el texto de la bio, el precio, el link, los números).
- **Una pregunta concreta al final**, para que el equipo pueda responder algo útil ("¿Les parece que la oferta se entiende en la primera línea?"). Nunca "¿qué opinan?" a secas.
- Si hay algo para mostrar (video, captura, página), decile qué adjuntar y dónde está el archivo.

**Privacidad:** antes de incluir facturación, precios, nombres de clientes o datos de contacto, preguntá si los quiere compartir. Por defecto, la facturación no va. Los números de anuncios (costo por cliente, consultas) sí, porque es lo que el equipo necesita para ayudar.

## Cómo se entrega

1. Mostrás la publicación y preguntás:
   ```
   1. Publicala vos desde mi navegador (recomendado)
   2. Copiala y abrí la comunidad, la pego yo
   3. Ajustar algo
   4. Ahora no
   ```
2. Guardala en `mi-negocio/{negocio}/entregas/comunidad/{fecha}-{punto}.md`.
3. Opción 1: con Claude in Chrome (si no está, le abrís la página para sumarlo, como en `conectar-meta`), abrís la comunidad, escribís la publicación, adjuntás el archivo si hay, y **antes de tocar Publicar** le mostrás cómo quedó y esperás su "sí". Si no inició sesión en Skool, abrís vos la pantalla de entrada y le decís solo: "Escribí tu correo y tu contraseña de Skool y avisame."
4. Opción 2: copiala al portapapeles con `bash herramientas/sistema.sh copiar <archivo>` y abrí la comunidad con `bash herramientas/sistema.sh abrir <link>`. Decile: "Ya está copiada. Tocá Escribir algo, pegala y publicala." Si hay un archivo para adjuntar, abrí vos la carpeta donde está (`bash herramientas/sistema.sh abrir <carpeta>`) y decile cuál es, sin mostrarle la ruta.
5. Anotá en `recorrido.md`: "Compartido en la comunidad: {fecha}, {punto}".

## La comunidad

Link: el que figura en `CLAUDE.md`, sección "La comunidad". Si la persona no tiene acceso o no encuentra la comunidad, le dejás escrito el mensaje para el soporte de Rostagnol Media (ella lo manda, o vos con su "sí") y seguí con su recorrido.
