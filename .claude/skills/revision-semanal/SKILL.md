---
name: revision-semanal
description: La revisión de cada semana del Triángulo C3. Junta los números (cuántos escribieron, cuánto se gastó, cuántos agendaron, cuántos compraron, costo por cliente), los compara con la semana anterior, dice en qué lado del triángulo está el problema (cliente, captación o conversión) y propone de 1 a 3 cambios concretos. Usar una vez por semana (el día fijado con la persona), cuando ella diga "revisemos la semana", "¿cómo vamos?", "¿funcionan los anuncios?", o cuando inicio detecta que pasaron 7 días desde la última revisión con una campaña activa.
---

# Revisión semanal

Una vez por semana se mira quién llegó, cuánto costó y cuántos compraron, y se decide qué corregir. Sin esto, los anuncios se cambian a ciegas cada vez que la semana viene floja, y casi nunca el problema está donde se ve.

**Lo que importa es el costo por cliente, no el costo por mensaje.**

## 0. Contexto

Leé `ficha.md`, `recorrido.md`, la última revisión en `entregas/revisiones/` y `entregas/campanas/`. Mirá el punto de partida: cambia qué números se miran y cómo se habla.

## 1. Los números

**Lo que sale de las cuentas** (si están conectadas): gasto de la semana, resultados (conversaciones de WhatsApp en Meta, clics a WhatsApp en Google), costo por resultado, y por anuncio: cuál trajo más y a qué costo. Meta con su conector; Google con Windsor. Si Metricool está conectado, también el contenido: qué publicación trajo más alcance, guardados y mensajes.

**Lo que sabe la persona** (nadie más lo sabe): preguntá en un solo mensaje, con números aproximados si no lleva la cuenta:
```
Para cerrar la semana necesito tres números (aproximados está bien):

1. ¿Cuántas personas te escribieron por WhatsApp?
2. ¿Cuántas agendaron o pidieron presupuesto?
3. ¿Cuántas compraron, y por cuánto en total?
```
Si lleva un registro (planilla, CRM, etiquetas de WhatsApp Business), pedíselo o leelo. Si no, a partir de la segunda revisión ofrecé uno simple: `entregas/revisiones/registro.csv` (fecha, de dónde vino, color, agendó, compró, monto) que vos completás cuando ella te cuenta.

**La tabla:**
| Número | Esta semana | Semana anterior |
|---|---|---|
| Inversión en anuncios | | |
| Escribieron | | |
| Agendaron o pidieron presupuesto | | |
| Compraron | | |
| Facturado por esas ventas | | |
| Costo por consulta | | |
| Costo por cliente | | |

**Según el punto de partida:**
- A y B (arrancando o sin anuncios todavía): solo consultas, de dónde vinieron (perfil, anuncio, recomendación) y ventas. Si hay contenido publicado, qué publicación trajo consultas. Nada de costos por resultado si no hay anuncios.
- C (invierte poco): la tabla, en simple.
- D (mucho volumen, poca calidad): la tabla completa más cuántos eran del color verde, costo por reunión y por venta, y cuántos agendados se presentaron.

## 2. El diagnóstico

La regla del Triángulo C3, en este orden:
1. **No llega nadie, o casi nadie:** se revisa primero el Cliente (¿el anuncio y el perfil le hablan a alguien concreto?) y después la Captación (presupuesto, anuncio, segmentación, si la campaña está aprendiendo todavía).
2. **Llegan mensajes pero no agendan ni piden presupuesto:** falla la atención. Se corrige la Conversión: tiempo de respuesta, guion, cómo se da el precio.
3. **Agendan o piden presupuesto personas que no pueden pagar:** falla la Captación. Anuncio que filtre más, otro público o zona, el "desde" en el anuncio.
4. **Llega gente buena y no compra:** falla la Conversión. Presupuesto o propuesta, seguimiento, objeciones.

Una semana sola no alcanza para conclusiones grandes: en las primeras 2 semanas de una campaña, el diagnóstico es más "mirar" que "cambiar". Decilo.

## 3. Los cambios

**De 1 a 3, nunca más.** Cada uno con: qué se cambia, por qué (el dato) y qué número tiene que moverse la semana que viene. Ejemplos:
- "Pausar el anuncio de las cuotas: trajo 12 conversaciones y ninguna agendó. Debería subir la tasa de agendados."
- "Responder el precio con el rango y la evaluación en el mismo mensaje (guion, paso 4): de 20 que preguntaron el precio, 2 siguieron."

Los cambios que tocan la cuenta (pausar, activar, cambiar presupuesto, publicar un anuncio nuevo) **se hacen con su "sí"**, uno por uno. Los que son del guion o del contenido, se actualizan los archivos y se le cuenta.

Nunca: cambiar todo a la vez, duplicar campañas, subir el presupuesto si el costo por cliente no da, tocar una campaña que lleva menos de 5 días.

## 4. Entrega

Guardá `mi-negocio/{negocio}/entregas/revisiones/{AAAA-MM-DD}.md`:
```markdown
# Revisión semanal: {negocio} · semana del {fecha}

## Números
{la tabla}

## En una línea
{cómo vino la semana comparada con la anterior}

## Diagnóstico
El problema está en {Cliente / Captación / Conversión} porque {dato concreto}.

## Cambios
1. {cambio} · por qué: {dato} · número que tiene que moverse: {…}

## Pendientes de la persona
- {…}
```

Mostrale todo menos la tabla completa (solo los 3 números clave: escribieron, compraron, costo por cliente):
```
1. Aprobar los cambios
2. Quiero hablar alguno
```
Aplicá los aprobados. Anotá en `recorrido.md` la fecha de la revisión y la próxima. Proponé compartir la revisión en la comunidad (`compartir-avance`): con los números, el equipo puede decirle si la corrección es la correcta. Si en la semana hubo una primera venta por anuncios, es el otro punto clave para compartir.
