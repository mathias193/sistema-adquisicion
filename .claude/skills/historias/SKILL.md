---
name: historias
description: Planifica y arma las historias de Instagram (y Facebook) del negocio para la semana, con el método RETINA (cada día dice para qué es y qué letras lleva): detrás de escena, preguntas y encuestas que califican al cliente, prueba, respuestas a objeciones y llamado a escribir. Deja el plan día por día con qué grabar o sacar, y las historias de texto listas como imágenes (1080x1920). También arma las historias para las destacadas del perfil. Usar cuando la persona pregunte "qué subo a historias", "no sé qué mostrar", o cuando el recorrido o el calendario lleguen a historias.
---

# Historias

Las historias son donde el que ya sigue al negocio termina de confiar y escribe. No necesitan producción: celular, algo real y un texto. Lo que vende es la constancia y que cada semana tenga un camino que termina en "escribinos".

## 0. Contexto

Leé `cliente-ideal.md`, `oferta.md`, `entregas/contenido/estrategia.md` (cuántos días por semana) y `ficha.md` (colores, usuario).

## 1. La semana de historias

Cada semana sigue este camino (se adapta a los días que tenga).

| Día | Qué | Ejemplo |
|---|---|---|
| 1 | **Detrás de escena** | El lugar, el equipo, preparando un trabajo. Foto o video corto con una línea de texto |
| 2 | **Pregunta o encuesta que califica** | "¿Hace cuánto te falta esa pieza?" (menos de un año / más). Las respuestas dicen quién está listo |
| 3 | **Prueba** | Una reseña, un trabajo terminado, un mensaje de un cliente (sin datos personales) |
| 4 | **Objeción** | La frase textual de un cliente y la respuesta, en 2 o 3 historias de texto |
| 5 | **Oferta y llamado** | Qué incluye, cómo empezar, botón o sticker de enlace a WhatsApp |
| 6 y 7 | **Lo que pasó en la semana** | Algo real y corto. Si no hay, nada: mejor no subir que subir cualquier cosa |

Si tiene dudas de para qué sirve cada tipo, en una línea: "Si querés ver cómo funciona, mirá esta clase: https://www.skool.com/cashflow-digital-mc3-3327/classroom/034577b1?md=d40492ea45d842b28805f114dc961f28".

Las encuestas y preguntas sirven además para escribirle por privado al que respondió que está listo: anotalo en el plan ("a los que votaron 'más de un año', escribiles: …", con el mensaje armado).

Lo que la persona tiene que grabar o fotografiar, decíselo concreto: "Una foto de tu sillón con la luz de la mañana", "10 segundos tuyos preparando el instrumental, sin hablar".

## 2. Historias de texto

Las que son solo texto (preguntas largas, objeciones, oferta) las generás como imágenes con el mismo motor de los carruseles, en formato historia. Carpeta `mi-negocio/{negocio}/entregas/contenido/historias/{fecha}/`, `pieza.json` con `"formato": "historia"` y una lámina por historia (tipos: texto, lista, dato, cita, comparacion, cierre, foto). Generá con `bash herramientas/sistema.sh imagenes <carpeta>` y revisá las imágenes.

Las encuestas, preguntas y enlaces no van en la imagen: se agregan con los stickers de Instagram al subirla. En el plan, decí cuál va en cada historia y dónde ubicarlo: en el tercio de abajo, que la imagen deja libre a propósito (el texto va arriba).

## 3. Destacadas

Las destacadas son parte del perfil: ayudan a que el que entra entienda rápido qué hace el negocio y a quién ayuda. Si `perfiles` dejó destacadas pendientes, armá sus historias acá: Resultados (reseñas y trabajos, una por historia), Cómo trabajamos (el proceso de la oferta, un paso por historia), Preguntas (las de antes de comprar, pregunta y respuesta), Nosotros. Y una portada simple para cada una (lámina `texto` con solo el ícono, o el color de la marca).

## 4. Entrega

Guardá `plan.md` en la carpeta de la semana: día por día, qué se sube, la línea `Para qué: … Letras: …` (ej: `Para qué: que vean que hay un lugar y gente real detrás. Letras: R (que te sientan cerca).`), qué tiene que grabar o fotografiar ella, qué sticker va, y los mensajes armados para los que respondan.

```
Listo: el plan de historias de esta semana y {N} historias de texto. Lo ves en tu oficina.
Cada día dice para qué es y qué letras lleva.
1. Aprobar
2. Quiero ajustar algo
```

Las historias se suben desde el celular (son lo más rápido de hacer en el momento). Si Metricool está conectado, las de texto se pueden programar desde acá, con su "sí". Anotá en `recorrido.md`.
