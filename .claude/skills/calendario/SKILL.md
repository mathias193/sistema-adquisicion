---
name: calendario
description: Arma el calendario de contenido del negocio (semanal o mensual) con lo que se publica cada día en cada red, qué hay que grabar y cuándo, y lo que ya está listo. Si Metricool está conectado, programa las publicaciones con el OK de la persona. Usar cuando el recorrido llega a calendario, o cuando la persona diga "armame el calendario", "qué publico esta semana", "programá esto", "organizame el contenido".
---

# Calendario

Publicar seguido le gana a publicar perfecto. El calendario saca la decisión de "qué subo hoy" y concentra el esfuerzo en un día de grabación.

## 0. Contexto

Leé `entregas/contenido/estrategia.md` (frecuencia, formatos, pilares, ideas) y lo que ya está hecho en `entregas/contenido/` (reels editados en `videos/*/salida/`, carruseles en `carruseles/*/salida/`, historias). Mirá si Metricool está conectado (si sus herramientas responden).

Preguntá:
```
¿Qué calendario armamos?

1. Esta semana
2. Las próximas 2 semanas (recomendado)
3. El mes
```

## 1. Armar

- Respetá la frecuencia de la estrategia y los pesos de los pilares en el período.
- Usá primero lo que ya está listo; después las ideas de la estrategia.
- Días y horarios: si Metricool está conectado, sus datos dicen cuándo responde más la audiencia; si no, de base: martes a jueves, entre las 12 y las 13 o entre las 19 y las 21 de su zona horaria.
- No más de una publicación por día en el feed. Las historias, aparte.
- Cada reel va a Instagram, TikTok, Facebook y YouTube Shorts (las que tenga armadas), el mismo día o el siguiente.
- **Día de grabación:** marcá uno (por ejemplo, el lunes) con la lista de guiones a grabar, al menos 5 días antes de que se publiquen. Los guiones salen de `reels`.
- Fechas especiales del rubro y temporadas (del estudio de mercado): anotalas y ajustá.

## 2. Entrega

Guardá `mi-negocio/{negocio}/entregas/contenido/calendario-{desde}.md`:

```markdown
# Calendario {desde} al {hasta}

| Día | Hora | Red | Formato | Tema | Pilar | Estado | Archivo |
|---|---|---|---|---|---|---|---|
| Mar 9 | 19:00 | IG, TT, FB, YT | Reel | … | Problema | Listo | videos/…/salida/….mp4 |
| Mié 10 | 12:30 | IG, FB | Carrusel | … | Prueba | Falta generar | |
| Lun 8 | | | Grabación | Reels 3, 4 y 5 | | Pendiente | reels/…-tanda.md |

## Historias
{el plan de historias de la semana, o "ver historias/{fecha}/plan.md"}

## Lo que tenés que hacer vos
- {día}: grabar {N} reels con el teleprompter (los guiones están en …)
- {día}: sacar estas fotos: …
```

Estados: Listo, Falta generar, Falta grabar, Programado, Publicado.

```
1. Aprobar
2. Quiero ajustar algo
```

## 3. Programar

Si Metricool está conectado, ofrecé:
```
¿Programo en Metricool lo que ya está listo?

1. Sí, programá todo lo listo
2. Mostrame uno por uno
3. No, lo subo yo
```
- Publicar o programar en su nombre necesita su "sí": esta pregunta es ese "sí", y vale solo para lo que está en la lista.
- En lo que ve ella (el calendario guardado y el chat), cada pieza se nombra por su título, nunca por el nombre del archivo.
- Por cada publicación: red, fecha y hora, archivo, descripción (`descripcion.txt` o la del guion). Usá las herramientas del conector de Metricool para programar. Si el conector no puede subir un archivo de la computadora, abrí el planificador de Metricool con Claude in Chrome y subilo desde ahí, o decile exactamente qué arrastrar y dónde.
- Al terminar, marcá cada una como "Programado" en el calendario.

Si Metricool no está conectado: proponé conectarlo (`conectar-metricool`): es gratis y le ahorra subir todo a mano.

Anotá en `recorrido.md`. Al terminar cada semana, si Metricool está conectado, ofrecé mirar qué funcionó (alcance, guardados, mensajes) y ajustar el próximo calendario: lo que trajo mensajes de clientes vale más que lo que juntó me gusta.
