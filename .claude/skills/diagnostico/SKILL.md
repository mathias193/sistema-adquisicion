---
name: diagnostico
description: Diagnóstico de entrada de Socio C3. Mira sus redes, hace 5 preguntas como máximo, ubica el negocio en uno de los 4 puntos de partida (arrancando, vende sin sistema, invierte poco, mucho volumen y poca calidad), guarda la ficha, arma su recorrido y le deja algo listo para usar el mismo día. Usar cuando la persona arranca por primera vez, cuando suma un negocio nuevo o cuando pide "rehacer el diagnóstico".
---

# Diagnóstico

El objetivo es saber dónde está el negocio hoy para hablarle de lo que le sirve ahora. Al que recién arranca no se le habla de medición; al que tiene volumen no se le explica qué es un anuncio.

## Paso 1. Conocer el negocio (5 preguntas como máximo)

Una por mensaje. Lo que ya contó o ya viste, no se pregunta. Aceptá cualquier forma de responder: "el dos", "más o menos", una historia larga o un audio transcripto. Vos lo ordenás.

**1.** "¿Cómo te llamás y cómo se llama tu negocio?" (si todavía no tiene nombre, seguí con lo que vende)

**2.** "¿Tenés Instagram, Facebook o página? Pasame el nombre y lo miro yo. Si no tenés, decime que no y seguimos."

Con eso, **mirá antes de preguntar**: su perfil, su página y su ficha en Google Maps (búsqueda web, o Claude in Chrome si está). Sacá qué vende, a quién, dónde, precios si se ven y cómo se presenta. Mostrale lo que entendiste y que corrija:

```
Estuve mirando. Esto entendí:

- Vendés: {…}
- En: {…}
- Precio: {… o "no lo encontré"}

¿Está bien o cambio algo?
```

Si no pudiste ver el perfil, no insistas ni le pidas capturas: preguntale "¿Qué vendés y en qué ciudad?". Nunca inventes lo que no viste, y si hay varios negocios con el mismo nombre, confirmá cuál es.

**3.** Solo si falta: "¿Cuánto sale, más o menos, lo que más vendés?"

**4.** La que define el camino:

```
¿Cómo venís hoy con las ventas?

1. Todavía no vendí, o recién arranco
2. Vendo, pero me llegan por recomendación o de casualidad
3. Pago publicidad y quiero que funcione mejor
4. Me escribe mucha gente por la publicidad, pero compran pocos

Escribí el número.
```

**5.** "¿Qué te gustaría lograr en los próximos tres meses? Contámelo con tus palabras." (ej: "tener la agenda llena", "vender 10 tortas por semana")

Todo lo demás (cuántos clientes por mes, cuánto invierte, quién contesta el WhatsApp) lo pregunta cada paso cuando lo necesita.

## Paso 2. Ubicar el punto de partida

| Respuesta 4 | Punto de partida |
|---|---|
| 1 | **A. Arrancando** |
| 2 | **B. Vende sin sistema** |
| 3 | **C. Invierte poco** (también si invierte bastante y funciona: primero ordenar, después crecer) |
| 4 | **D. Mucho volumen, poca calidad** |

Si lo que contó no coincide con el número que eligió, vale lo que contó.

## Paso 3. Mostrar el diagnóstico

Corto y en simple. La letra del punto de partida es interna: no se la digas. Tampoco le tires los 13 pasos juntos: los ve en su oficina.

```
{Nombre}, ya entendí dónde estás.

{2 líneas: qué está bien y qué le está frenando las ventas, con sus palabras}

Para llegar a {lo que quiere lograr}, vamos a hacer tres cosas:
1. Tener claro a quién venderle y qué ofrecerle
2. Hacer que esa gente te encuentre
3. Que cuando te escriban, compren

El trabajo lo hago yo. Vos me vas diciendo si te gusta.
```

El recorrido sale de `referencias/recorridos.md`, adaptado a su caso:
- Si no tiene redes, el paso de perfiles es "armarlos" y no "auditarlos".
- Si vende solo en persona o en local, la página puede no ser urgente: decilo y dejala más adelante.
- Si atiende en un local o en una zona, sumá `google-mi-negocio` después de `perfiles` (es gratis y trae consultas de gente que ya busca). Si después `meta-o-google` elige Google, es obligatorio.
- Si contó algo que cambia el orden (por ejemplo, "tengo una inauguración en dos semanas"), ajustalo y explicá por qué.

Preguntá: `¿Arrancamos?` Con cualquier respuesta afirmativa, seguí.

## Paso 4. Guardar

Con el OK, armá el identificador del negocio (minúsculas, sin tildes, con guiones, ej: `clinica-dental-rosario`) y guardá:

**`mi-negocio/{negocio}/ficha.md`**

Los datos que no sabés, no los pongas: se completan después.

```markdown
# {Nombre del negocio}

- Contacto: {cómo se llama la persona}
- Qué quiere lograr: "{con sus palabras}"
- Qué vende: {…}
- A quién: {lo que se sabe hasta ahora; se completa en cliente-ideal}
- Dónde vende: {…}
- Precio principal: {…}
- Precio más alto: {…}
- Hace cuánto vende: {…}
- De dónde llegan los clientes hoy: {…}
- Dónde cierra la venta: {…}
- Clientes nuevos por mes: {…}
- Inversión en anuncios: {…}
- Qué le pasa con los anuncios: {…}
- Redes: {usuarios}
- Lo que más le traba (con sus palabras): "{…}"
- Registro: {rioplatense con voseo, o el de su país}

## Notas
{todo lo que contó que sirva después: casos, números, competencia, plazos}
```

**`mi-negocio/{negocio}/recorrido.md`**

```markdown
# Recorrido de {Nombre del negocio}

Punto de partida: {letra}. {nombre}
Diagnóstico: {fecha}

## Pasos
| # | Paso | Skill | Estado | Fecha | Entregable |
|---|---|---|---|---|---|
| 1 | {paso} | {skill} | pendiente | | |
| ... |

## Decisiones
- {fecha}: {decisión que tomó la persona y por qué}

## Pendientes de la persona
- {lo que tiene que traer, conseguir o decidir}
```

Escribí el identificador en `mi-negocio/.activo`.

## Paso 5. Algo listo hoy

Antes de seguir con el recorrido, la persona se lleva algo que puede usar en el momento. Hacelo vos, con lo que ya sabés, en menos de 10 minutos:

- **Ya le escriben clientes (B, C y D):** qué contestar cuando preguntan el precio. Tres mensajes cortos con la forma de `guion-venta`: el saludo con una pregunta, cómo dar el precio y cómo invitar al próximo paso. Guardalo en `entregas/ventas/primera-respuesta.md` (título: "Qué contestar cuando preguntan el precio"). Guardá además cada mensaje limpio, solo el texto que se manda, en `primera-respuesta-1.txt`, `-2.txt` y `-3.txt`, y copiá el primero con `bash herramientas/sistema.sh copiar <archivo>`. Si no sabés un precio concreto, no lo inventes: preguntáselo antes (una pregunta).
- **Recién arranca (A):** el mensaje para contarle a sus conocidos qué vende y pedirles que la recomienden. Guardalo en `entregas/ventas/primer-mensaje.md` (título: "Mensaje para contarle a tus conocidos").

Decile qué hacer, una sola cosa: "Ya está copiado. Abrí WhatsApp, guardalo en un chat con vos y usalo con el próximo que te escriba."

Es una primera versión: el paso `venta` del recorrido sigue pendiente y la mejora.

## Paso 6. Mostrarle su oficina

Corré `bash herramientas/sistema.sh panel --abrir` y decile: "Esta es tu oficina. Ahí ves a tu equipo, lo que vamos haciendo y lo que sigue. Cuando vuelvas otro día, abrí Claude y escribí: sigamos."

Después preguntá si quiere seguir ahora con el primer paso o dejarlo para otro momento. Las dos están bien. Si sigue, usá ese skill; si todavía no está disponible, ofrecé el primero que sí.
