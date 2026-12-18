---
name: semana
description: La rutina de la semana del Método C3, por bloques (crear, publicar, responder y revisar), que se ve en la oficina en "Mi semana". Cada semana le deja listo el contenido de la semana; cuando la persona graba y le pasa los videos, los edita y programa todo en Metricool con su "sí". Tiene el modo semana mala (solo lo mínimo que no se corta) y las fechas de la revisión semanal y la del mes. Usar cuando el recorrido llega a la rutina, al empezar cada semana, o cuando la persona diga "¿qué me toca hoy?", "armame la semana", "esta semana no puedo", "semana complicada", "ya grabé".
---

# Tu semana

Lo que no tiene lugar en la semana, se posterga. Por eso el sistema se ordena en bloques fijos, siempre iguales, para que no dependa de las ganas. Sale de las clases del Módulo 6:
- "Tu rutina semanal y mensual por bloques": https://www.skool.com/cashflow-digital-mc3-3327/classroom/034577b1?md=a4a2a2e9bad349a8bc2ca6864e5e72af
- "El sistema mínimo que se sostiene en las semanas malas": https://www.skool.com/cashflow-digital-mc3-3327/classroom/034577b1?md=94f14c4f6c3a4a4b8d46dc6ade6f4fcc
Pasale la que corresponda, una sola, cuando tenga dudas.

## 1. Armar la rutina (la primera vez)

Leé `ficha.md`, `recorrido.md`, `entregas/contenido/estrategia.md` (frecuencia) y `entregas/campanas/`. Preguntá solo lo que falta, una pregunta por mensaje:
1. "¿Qué día de la semana tenés una hora tranquila para grabar?" (es el día de crear)
2. "¿Y qué día te queda mejor para sentarnos 15 minutos a mirar cómo fue la semana?" (es el día de revisar)

Los cuatro bloques del curso:
- **Crear** (un solo día): grabar todos los videos de la semana con el teleprompter. Los guiones, las imágenes y los textos los hace el sistema.
- **Publicar** (al día siguiente): el sistema edita los videos y programa todo en Metricool; si hay anuncios nuevos, los deja en pausa. Ella solo dice que sí.
- **Responder** (todos los días, un rato): contestar a los que escriben, escribirles a los seguidores nuevos, agendar, mandar propuestas y hacer seguimiento.
- **Revisar** (un día fijo): los números de la semana con `revision-semanal`.

Guardá `mi-negocio/{negocio}/semana.md` con este formato (la oficina lo muestra en "Mi semana" y marca el día de hoy; respetá la primera columna con el nombre del día):
```markdown
# Tu semana

Modo: normal

## Lo que toca cada día
| Día | Bloque | Qué hacés vos | Tiempo |
|---|---|---|---|
| Lunes | Crear | Grabar los 3 videos de la semana con el teleprompter | 1 hora |
| Martes | Publicar | Decirme que sí a lo que dejé programado | 5 minutos |
| Miércoles | Responder | Contestar mensajes y escribirles a los seguidores nuevos | 20 minutos |
| Jueves | Responder | Lo mismo, y hacer seguimiento a los que no contestaron | 20 minutos |
| Viernes | Revisar | Mirar conmigo cómo fue la semana | 15 minutos |
| Sábado | Responder | Contestar mensajes | 10 minutos |
| Domingo | Descanso | Nada | |

## El contenido de esta semana
| Fecha | Publicación | Para qué | Cómo va |
|---|---|---|---|
| Martes 22/12 | {título} | {para qué, letras de RETINA} | Falta grabar |

## Si la semana viene mala
{lo mínimo, ver el paso 4}

## Revisiones
- Revisión de la semana: los {día}.
- Revisión del mes: el primer {día} de cada mes.
```
Los días y los tiempos se ajustan a lo que ella dijo y a su frecuencia de publicación. Las tablas van con el nombre del día escrito completo.

Mostrale solo lo que le toca hoy y mañana (dos líneas) y decile: "La ves completa en tu oficina, en Mi semana." Anotá en `recorrido.md`.

## 2. El contenido de cada semana

Al empezar cada semana (o cuando `inicio` detecta que la tabla de contenido ya pasó), armá el contenido de la semana siguiendo el calendario (`calendario`) y la estrategia: los guiones con `reels`, los carruseles con `carruseles` y las historias con `historias`, cada pieza con su línea de para qué y letras de RETINA. Completá la tabla "El contenido de esta semana" y dejale lo que tiene que grabar, con los guiones listos para el teleprompter.

Decile una sola cosa: "Ya está el contenido de la semana. El {día de crear} grabás {N} videos; cuando los tengas, pasámelos y yo me encargo del resto."

## 3. Cuando trae lo grabado

Cuando diga "ya grabé" o te pase los videos:
1. Editalos con `editar-video`, uno por uno, y mostráselos.
2. Con su aprobación, armá la programación de toda la semana en Metricool (`calendario`, con el conector de Metricool): cada pieza con su día, su hora y su descripción. Si Metricool no está conectado, primero `conectar-metricool`.
3. Antes de programar, el resumen y la pregunta:
```
Dejo programado esto en Metricool:
- {día y hora}: {publicación}
- ...

1. Sí, programalo
2. Quiero cambiar algo
```
4. Con el "sí", programalo. Actualizá la columna "Cómo va" a "Programado" y, cuando salga, "Publicado".

## 4. Modo semana mala

Si dice que esta semana no puede, que está con mucho lío o que no tiene ganas: no se discute, se simplifica. Cambiá en `semana.md` la línea a `Modo: semana mala` y dejá en la tabla solo lo mínimo, los tres pilares del curso:
- **Presencia:** que el negocio se siga viendo. Lo que publica normalmente en una semana, o 3 si publica más, aunque sean simples (si hay piezas guardadas de semanas buenas, se usan esas; si no, carruseles e historias que no necesitan grabar), y la campaña activa sigue activa.
- **Flujo:** responder a los que escriben. No dejar a nadie colgado.
- **Revisión:** mirar qué pasó, sin juicio, aunque sea 10 minutos.

Todo lo demás se suspende esa semana sin culpa. **En una semana mala no se cambia nada:** ni la oferta, ni el mensaje, ni los anuncios, ni se apaga lo que anda. Si te pide cambiar todo, recordale con calma que esas decisiones se toman en una semana buena.

Decile: "Listo, esta semana queda solo lo mínimo. Lo ves en tu oficina." Cuando vuelva a poder, volvé la línea a `Modo: normal`. En las semanas buenas, sugerí grabar de más para tener piezas guardadas para la próxima semana mala.

## 5. La revisión del mes

El primer día de revisar de cada mes, en lugar de la revisión común, va la del mes (`revision-semanal`, parte "La revisión del mes"; en una semana mala se hace igual, más corta, y sin cambios). Anotala en `semana.md`, en "Revisiones".

## Qué se automatiza y qué no

Se automatiza lo que no necesita a la persona: escribir, diseñar, editar, programar y medir. No se automatiza lo que necesita su criterio o su voz: hablarle a cada cliente, decidir la plata y aprobar lo que sale en su nombre. Clase, si pregunta: "Qué automatizar y qué no, sin perder control": https://www.skool.com/cashflow-digital-mc3-3327/classroom/034577b1?md=a9a270cce23347ec9a88d314a8fac1d2
