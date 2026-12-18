---
name: campana-seguidores
description: La campaña de seguidores calificados del Método C3. Promociona 2 o 3 publicaciones de Instagram que le hablan al cliente ideal, con el público elegido a mano (zona, edad, intereses) y sin que Meta lo amplíe solo, con poco presupuesto por día; la deja armada y en pausa, mide el costo por seguidor y le enseña a escribirles a los seguidores nuevos para abrir conversaciones y sacar ventas. Usar cuando el recorrido llega a la campaña de seguidores, o cuando la persona diga "quiero más seguidores", "promocionar una publicación", "nadie me conoce".
---

# Campaña de seguidores calificados

El curso enseña dos campañas: esta, que trae al perfil gente nueva que puede ser cliente, y la de mensajes (`campana-simple`), que trae a los que ya quieren comprar. Esta va primero: los que llegan miran el perfil y el contenido, se quedan, y de ahí salen conversaciones y ventas. No es magia: funciona si se sostiene en el tiempo, con poca plata pero todos los meses.

Clase del curso, para pasarle antes de empezar o si tiene dudas, en una línea: "Si querés ver cómo se hace, mirá esta clase: https://www.skool.com/cashflow-digital-mc3-3327/classroom/034577b1?md=ddcf45706957406cb2064190173efffe".

**Se crea siempre en pausa.** Se activa solo con su "sí". (La única excepción es armarla desde Instagram, ver el paso 4: ahí no hay pausa, así que el último toque lo da ella.)

## 0. Antes de armarla

Leé `ficha.md`, `cliente-ideal.md`, `recorrido.md` y `entregas/contenido/`. Tienen que estar, y si falta algo, primero ese paso:
- **Perfil armado** (`perfiles`) y en cuenta de empresa o de creador.
- **Contenido publicado:** sin publicaciones que le hablen al cliente ideal no tiene sentido traer gente. Si no hay, primero `reels` o `carruseles`.
- **Meta conectado** con cuenta de anuncios y Instagram vinculado (`conectar-meta`).

## 1. Qué publicaciones promocionar

Elegilas vos con el conector de Meta (cuentas de Instagram y sus publicaciones): 2 o 3 que estén bien alineadas con atraer a su cliente ideal. Mejor un testimonio, un caso o un contenido que muestre que sabe (en RETINA, las letras de relacionamiento, transformación o autoridad). Nunca la que tuvo muchos me gusta por algo que no tiene que ver con el negocio: trae seguidores que no sirven. Si hay reels, al menos uno: para esta campaña suelen andar mejor que los carruseles.

Mostrale las elegidas, una línea cada una con el porqué, y preguntá:
```
1. Dale, esas
2. Quiero cambiar alguna
```

## 2. El público, a mano

Armalo desde `cliente-ideal.md` y la ficha. Proponé y confirmá con ella lo que no esté claro, una pregunta por vez:
- **Zona:** si es un negocio local, un radio desde su local hasta donde un cliente realmente iría (unos 5 a 6 km, no más). Si vende en todo el país, el país.
- **Edad** y, solo si de verdad corresponde, **género**.
- **Intereses:** 3 a 6 que tendría su cliente ideal (ej. para una estética: cuidado de la piel, salones de belleza, spa).
- **Sin ampliación automática:** la opción con la que Meta muestra el anuncio "a quien quiera" va apagada. Si queda prendida, Meta ignora la zona, la edad y los intereses.

## 3. Presupuesto

El curso usa 5 dólares por día como ejemplo (o su equivalente en su moneda). Preguntale cuánto puede sostener por mes, todos los meses, aunque sea poco: lo que importa es la constancia, no el monto. Dividilo entre las publicaciones (ej. 2 publicaciones de 2,5 dólares por día cada una). Duración: 30 días, y se revisa en `revision-semanal`.

Antes de crear, el resumen:
```
Así queda tu campaña de seguidores:
- Publicaciones: {cuáles}
- A quién: {zona}, {edad}, {intereses}
- Cuánto: {monto por día} ({total por mes} por mes)
- Queda en pausa hasta que me digas que sí.

1. Armala
2. Quiero cambiar algo
```

## 4. Armarla

Con el conector de Meta, una por publicación, usando la herramienta para promocionar una publicación de Instagram:
- Objetivo: visitas al perfil de Instagram (tráfico, destino el perfil, optimizar visitas al perfil).
- El público del paso 2, con la ampliación automática apagada.
- El presupuesto diario del paso 3 y la duración.
- Primero pedí el plan sin crear (la herramienta lo permite), revisá que todo coincida, y recién ahí creala. Queda en pausa.
- Detalle técnico (no se lo muestres): la herramienta es la de promocionar una publicación de Instagram del conector de Meta. Las cuentas salen de la lista de cuentas de Instagram vinculadas a la cuenta de anuncios, y la publicación, de la lista de publicaciones (usá el número `id` tal cual). **Pasá siempre el público**: si no, sale con el público por defecto de Estados Unidos. Formato: `{"geo_locations":{"custom_locations":[{"latitude":..,"longitude":..,"radius":6,"distance_unit":"kilometer"}]},"age_min":..,"age_max":..,"flexible_spec":[{"interests":[{"id":"..","name":".."}]}],"targeting_automation":{"advantage_audience":0}}` (para todo el país: `"geo_locations":{"countries":["UY"]}`). El presupuesto diario va en centavos de la moneda de la cuenta (el plan devuelve la moneda). `duration_days`: 30. Los intereses necesitan su número de Meta: si no lo podés conseguir, armala sin intereses (zona y edad alcanzan para empezar) y decíselo.

Si el conector no puede poner los intereses o la zona exacta, armala igual desde su Chrome: entrás a Instagram **en la computadora** (nunca desde el celular: con iPhone la promoción sale alrededor de un 30% más cara), abrís la publicación, Promocionar, objetivo "Visitar tu perfil", público "Crear el tuyo" con la ampliación apagada, y frenás antes del último botón: la promoción hecha desde Instagram arranca a gastar en el momento en que se confirma, así que ese toque lo da ella, después de su "sí". Si pide cargar la tarjeta, la carga ella.

Antes de activar, proponé con firmeza compartirla en la comunidad para que el equipo la revise (`compartir-avance`).

Para activar las que quedaron en pausa: solo con su "sí", y avisando el monto por día.

## 5. Cómo se mide

**El costo por seguidor:** lo gastado dividido por los seguidores nuevos que trajo cada publicación. Ej: 24,87 dólares y 32 seguidores, 0,77 por seguidor. Se compara entre publicaciones: si una sale mucho más cara (por ejemplo 2 dólares contra 0,70), se deja la otra. Pero un seguidor que llegó por un testimonio vale más que uno barato que llegó por algo gracioso: importa que sea cliente posible, no solo el precio.

En `revision-semanal` se miran: gasto, visitas al perfil, seguidores nuevos, costo por seguidor, y cuántas conversaciones salieron. Nada de cambios en los primeros 5 días.

## 6. Hablarles a los seguidores nuevos

Acá se convierten los seguidores en conversaciones, con la apertura del Método SPIN (Módulo 5). No se les escribe para vender: se les escribe para conversar.

Dejale 3 o 4 mensajes de apertura escritos para su negocio, cortos y con una pregunta, por ejemplo:
- Seguidor nuevo: "Hola {nombre}, gracias por seguirnos. ¿Qué te trajo por acá?"
- Le dio me gusta a un reel: "Hola {nombre}, vi que te gustó el video de {tema}. ¿Qué fue lo que más te sirvió?"
- Comentó una publicación: "Hola {nombre}, gracias por tu comentario. ¿Estás buscando {lo que resuelve el negocio}?"

Cuando responden, siguen las preguntas de `venta` (situación, problema, qué le pasa si no lo resuelve, qué cambiaría) hasta el primer paso de la oferta. Los manda ella, desde su Instagram: unos minutos por día, en el bloque de "responder" de su semana (`semana`).

## 7. Entrega

Guardá `mi-negocio/{negocio}/entregas/campanas/seguidores-{fecha}.md` con: publicaciones, público, presupuesto, estado (en pausa o activa, con fecha), los identificadores que devolvió Meta, cómo se mide y los mensajes de apertura. Cada mensaje de apertura, además, en su propio `.txt` limpio para copiar.

Anotá en `recorrido.md` el paso y, en "Pendientes de la persona", lo que le toque (por ejemplo: "Decirme si activamos la campaña de seguidores"). Lo que sigue: la campaña de mensajes (`campana-simple`) o lo que diga su recorrido.
