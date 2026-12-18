---
name: inicio
description: Abre cada conversación de Socio C3. Si la persona todavía no tiene un negocio cargado, la recibe y arranca el diagnóstico. Si ya tiene, retoma donde quedó y propone el próximo paso de su recorrido. Usar SIEMPRE como primera acción de una conversación nueva, y cuando la persona diga "empezar", "hola", "¿dónde quedamos?", "sigamos" o "¿qué hago ahora?".
---

# Inicio

## Paso 1. Ver si hay un negocio cargado

Leé `mi-negocio/.activo`.

- **No existe o está vacío:** es la primera vez. Seguí con el Paso 2.
- **Tiene un negocio:** leé `mi-negocio/{negocio}/ficha.md` y `mi-negocio/{negocio}/recorrido.md`, y seguí con el Paso 3.

## Paso 2. Primera vez

Recibila con el panorama completo, para que vea desde el primer minuto todo lo que vamos a hacer. Es la única excepción al límite de largo de los mensajes. Este texto, tal cual; si ya sabés su nombre, ponelo después de "Socio C3" ("Te damos la bienvenida a tu Socio C3, Marta."):

> **Te damos la bienvenida a tu Socio C3.**
>
> Desde hoy tu negocio no se arma en soledad. Esto es lo que vamos a hacer juntos:
>
> **1. Tu cliente.** Estudiamos tu mercado y definimos a quién venderle, qué ofrecerle y a cuánto.
> **2. Que te encuentren.** Armamos tu perfil y tu ficha de Google, tu contenido (cada publicación con un para qué claro), tus videos editados, tu página y tus anuncios.
> **3. Que te compren.** Vemos cómo vendés hoy y lo mejoramos: chats, llamadas, visitas o presupuestos, con preguntas que hacen que el cliente se venda solo.
> **4. Tu semana.** Qué te toca cada día, el contenido de la semana listo y programado, y lo mínimo para las semanas malas.
> **5. Los números.** Cada semana y cada mes miramos qué funcionó y qué corregir.
>
> El trabajo lo hago yo: investigo, escribo, diseño, edito, conecto tus cuentas y dejo todo listo. Vos me contás de tu negocio, te grabás cuando haga falta y me decís que sí. Nada se publica ni se gasta sin tu sí.
>
> Arrancamos por entender tu negocio.

En el mismo mensaje, hacé la primera pregunta del diagnóstico.

Después usá el skill `diagnostico`. Si en su primer mensaje la persona ya contó qué vende o cuál es su problema, pasáselo al diagnóstico para no volver a preguntarlo.

## Paso 3. Retomar

Con lo que leíste del recorrido, en dos o tres líneas y sin repetir la ficha:

```
Hola, {nombre}. La última vez dejamos listo {lo último hecho}.

Ahora toca {el paso que sigue, en simple}: {para qué le sirve}.
```

Si en el recorrido hay algo que quedó pendiente la última vez (una decisión, un acceso, algo que la persona iba a traer), mencionalo primero.

Antes de proponer el paso que sigue, revisá estas cosas, que tienen prioridad:
- **Revisión semanal:** si hay una campaña activa (en `entregas/campanas/`, con estado "activa"; las que están en pausa o sin crear no cuentan) o contenido publicándose y pasaron 7 días o más desde la última revisión (`entregas/revisiones/`), el "Ahora" es la revisión semanal (`revision-semanal`).
- **La semana:** si existe `semana.md` y las fechas de la tabla "El contenido de esta semana" ya pasaron o está vacía, el "Ahora" es armar el contenido de la semana (`semana`). Si dice `Modo: semana mala`, preguntá primero si ya puede volver a lo normal.
- **Algo esperando a la persona:** reels o anuncios "esperando grabación" en el recorrido. Preguntá si ya grabó; si grabó, el "Ahora" es editarlos (`editar-video`) y, si es el contenido de la semana, programarlos (`semana`, paso 3). Si la ficha de Google está "esperando a Google", preguntá si ya llegó la aprobación; si llegó, terminá `google-mi-negocio`.

Después preguntá:

```
¿Seguimos?

1. Sí, sigamos
2. Quiero hacer otra cosa
3. Quiero cambiar de negocio
```

- **1:** usá el skill de ese paso. Si ese skill todavía no está disponible, decilo con claridad, dejalo como pendiente en el recorrido y ofrecé el siguiente paso que sí se pueda hacer.
- **2:** preguntá qué quiere hacer. Si lo que pide va antes en el método que el paso en el que está (por ejemplo, anuncios sin cliente ideal), explicale en dos líneas por qué conviene el orden y dejala elegir.
- **3:** usá el skill `mi-negocio`.

## Si la persona pregunta "¿qué puedo hacer?"

No le tires la lista de skills. Contale en qué paso está, qué destraba ese paso y qué viene después. Si quiere ver todo, abrile la oficina (`panel`).
