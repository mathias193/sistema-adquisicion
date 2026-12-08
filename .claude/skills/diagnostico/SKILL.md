---
name: diagnostico
description: Diagnóstico de entrada del Sistema de Adquisición. Con unas preguntas cortas ubica el negocio en uno de los 4 puntos de partida (arrancando, vende sin sistema, invierte poco, mucho volumen y poca calidad), guarda la ficha del negocio y arma su recorrido paso a paso. Usar cuando la persona arranca por primera vez, cuando suma un negocio nuevo o cuando pide "rehacer el diagnóstico".
---

# Diagnóstico

El objetivo es saber dónde está el negocio hoy para hablarle de lo que le sirve ahora. Al que recién arranca no se le habla de medición; al que tiene volumen no se le explica qué es un anuncio.

## Paso 1. Preguntas

Una por mensaje. Si la persona ya dio el dato (en su primer mensaje o en una respuesta anterior), no lo vuelvas a preguntar. Si una respuesta deja claro que otra pregunta no aplica, salteala.

**Bloque 1. El negocio**

1. ¿Cómo se llama tu negocio, y cómo te llamo a vos?
2. ¿Qué vendés y a quién?
   (ej: "tratamientos de ortodoncia para adultos en Rosario", "reformas de cocinas y baños en zona norte", "asesoría contable para pymes")
3. ¿Dónde vendés?
   ```
   1. Solo en mi ciudad o zona (¿cuál?)
   2. En todo mi país (¿cuál?)
   3. A distancia, a varios países
   ```
4. ¿Cuánto sale lo que más vendés? Si tenés algo más caro, decime también cuánto sale.
   (ej: "la consulta $40.000 y el tratamiento completo $900.000")

**Bloque 2. Cómo vende hoy**

Mostrá el avance: `Bloque 1 de 3 listo: {nombre}, {qué vende}, {dónde}. Ahora, cómo vendés hoy.`

5. ¿Hace cuánto que vendés?
   ```
   1. Todavía no vendí, estoy arrancando
   2. Menos de un año
   3. Más de un año
   ```
6. ¿De dónde te llegan los clientes hoy? Podés elegir varios.
   ```
   1. Recomendaciones y boca a boca
   2. Instagram u otras redes, sin pagar
   3. Anuncios pagos
   4. Google (me encuentran cuando buscan)
   5. Local a la calle
   6. Todavía no me llegan
   ```
7. ¿Por dónde cerrás la venta?
   ```
   1. WhatsApp
   2. Llamada o videollamada
   3. En persona
   4. Tienda online
   ```
8. Más o menos, ¿cuántos clientes nuevos conseguís por mes?

**Bloque 3. Anuncios y redes**

Mostrá el avance: `Bloque 2 de 3 listo. Último bloque: anuncios y redes.`

9. ¿Invertís hoy en anuncios?
   ```
   1. No, nunca
   2. Probé y dejé
   3. Sí, poco (menos de US$300 por mes o su equivalente)
   4. Sí, más que eso
   ```
10. Solo si contestó 2, 3 o 4: ¿qué te pasa con los anuncios?
    ```
    1. Me escribe poca gente
    2. Me escribe mucha gente, pero compra poca
    3. Funcionan, quiero más
    4. No sé si funcionan
    ```
11. ¿Cuáles son tus redes? Pasame los usuarios (Instagram, TikTok, Facebook, YouTube). Si no tenés, decime "ninguna".
12. ¿Qué es lo que más te traba hoy? Contámelo con tus palabras.

## Paso 2. Ubicar el punto de partida

Aplicá estas reglas en orden. La primera que se cumple, define.

| Si… | Punto de partida |
|---|---|
| Todavía no vendió (5 = 1), o vende hace menos de un año y no tiene una forma clara de conseguir clientes | **A. Arrancando** |
| Invierte en anuncios (9 = 3 o 4) y le escribe mucha gente que no compra (10 = 2) | **D. Mucho volumen, poca calidad** |
| Invierte en anuncios (9 = 3 o 4), cualquier otro caso | **C. Invierte poco** (si invierte más de US$300 y funciona, igual arranca por C: ordenar y después escalar) |
| Vende, y no invierte o dejó de invertir (9 = 1 o 2) | **B. Vende sin sistema** |

Si los datos no encajan claro en ninguno (por ejemplo, vende mucho por recomendación pero hace dos meses que arrancó), elegí el que mejor describe su problema principal (pregunta 12) y decilo.

## Paso 3. Mostrar el diagnóstico

Explicáselo en simple, con sus datos, sin tecnicismos. Formato:

```
Tu punto de partida: {letra}. {nombre}

Por qué: {2 o 3 líneas con lo que contó}

Lo que más te va a mover la aguja ahora: {1 línea}

Tu recorrido:
1. {paso} · {para qué le sirve, en una línea}
2. ...
```

El recorrido sale de `referencias/recorridos.md`, adaptado a su caso:
- Si no tiene redes, el paso de perfiles es "armarlos" y no "auditarlos".
- Si vende solo en persona o en local, la página puede no ser urgente: decilo y dejala más adelante.
- Si atiende en un local o en una zona, sumá `google-mi-negocio` después de `perfiles` (es gratis y trae consultas de gente que ya busca). Si después `meta-o-google` elige Google, es obligatorio.
- Si contó algo en la pregunta 12 que cambia el orden (por ejemplo, "tengo una inauguración en dos semanas"), ajustalo y explicá por qué.

Después:

```
1. Me cierra, arranquemos
2. Quiero ajustar algo
```

## Paso 4. Guardar

Con el OK, armá el identificador del negocio (minúsculas, sin tildes, con guiones, ej: `clinica-dental-rosario`) y guardá:

**`mi-negocio/{negocio}/ficha.md`**

```markdown
# {Nombre del negocio}

- Contacto: {cómo se llama la persona}
- Qué vende: {respuesta 2}
- A quién: {lo que se sabe hasta ahora; se completa en cliente-ideal}
- Dónde vende: {respuesta 3}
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

Decí dónde quedó todo en una línea.

## Paso 5. Arrancar

Proponé empezar ya con el paso 1 del recorrido y, con el OK, usá ese skill. Si todavía no está disponible, decilo, y ofrecé el primer paso que sí esté disponible.
