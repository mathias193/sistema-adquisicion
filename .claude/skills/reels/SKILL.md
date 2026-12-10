---
name: reels
description: Escribe guiones de reels y videos cortos para el negocio, listos para leer en el teleprompter (BIGVU), alineados con su cliente ideal y su estrategia de contenido: gancho de 2 segundos, desarrollo y un llamado a la acción que filtra. Varias estructuras (no hagas esto / hacé esto, gancho y desarrollo, caso con números, lista, objeción, noticia del rubro). Después de grabar, se editan con editar-video. Usar cuando la persona pida "guion para un reel", "qué grabo", "ideas de videos", o cuando el calendario marca día de grabación.
---

# Reels

La persona graba, vos escribís y editás. Un buen reel de negocio no busca viralizarse: busca que el cliente ideal frene, se sienta entendido y escriba.

## 0. Contexto

Leé `cliente-ideal.md`, `oferta.md` y `entregas/contenido/estrategia.md`. Si no hay estrategia, hacela primero (o como mínimo cliente ideal y oferta). Mirá en `entregas/contenido/reels/` qué ya se grabó, para no repetir.

Preguntá solo:
```
¿Cuántos guiones armamos para esta tanda?

1. 3 (una sesión corta de grabación)
2. 5 (recomendado: una semana o dos)
3. 8
```
Si la persona trae un tema propio, partí de ese.

## 1. Elegir los temas

De las ideas de la estrategia y de las frases, dolores y objeciones del cliente ideal. Repartí por pilar según los pesos de la estrategia. Si querés sumar un tema de actualidad del rubro (una noticia, una tendencia, un cambio de precios o de normas), buscalo y conectalo con el cliente ideal; uno por tanda como mucho.

## 2. Estructuras

Elegí la que mejor sirve a cada tema:
1. **Gancho, desarrollo y llamado** (la de base). Gancho, 2 a 4 frases que lo explican con un ejemplo o un dato, llamado.
2. **No hagas esto / hacé esto.** Un error común del cliente ideal y lo que conviene hacer. Se graba en dos tomas: la edición las convierte en dos bloques (tono "no" y tono "sí").
3. **Caso con números.** Quién era, qué le pasaba, qué se hizo, qué resultado y en cuánto tiempo. Solo con casos reales.
4. **Lista.** 3 a 5 errores, señales o pasos. Cada ítem en una o dos frases.
5. **Objeción.** La frase textual del cliente ("es muy caro", "lo pienso") y la respuesta con un dato, una comparación o un ejemplo.

## 3. Reglas del guion

**El gancho (la primera frase) es el 80% del reel.**
- Habla del cliente y de su situación, no del negocio. "Si te faltan dos piezas, cada año que pasa el hueso se achica" sí; "En Clínica Sonrisa hacemos implantes" no.
- Concreto: un número, una situación, una frase que el cliente diría. Nada de "descubrí el secreto", "esto va a cambiar tu vida", "5 tips para".
- Afirmación, no pregunta.
- Que se entienda sin sonido (va a ir escrito en pantalla) y en menos de 3 segundos.

**El cuerpo:**
- Frases cortas, de una respiración. Una idea por frase. Como habla la persona, con su registro (voseo si es rioplatense).
- Un ejemplo o un dato concreto en cada reel. Los números, con fuente o del propio negocio.
- Nada de "Hola, soy…" al principio. La presentación va en el perfil.
- Sin signos de exclamación, sin rayas largas, sin muletillas de IA, sin "no es X, es Y".

**El llamado:** el de la estrategia, uno solo, que filtra.

**Duración:** 30 a 60 segundos leídos con calma (entre 80 y 150 palabras). Contá las palabras.

**Reglas del rubro:** nada de promesas de resultado ni de antes y después donde no se puede.

## 4. Formato para el teleprompter

Cada guion así, para pegar directo en BIGVU:

```
REEL 1 · {título de trabajo} · {pilar} · {estructura} · {N} palabras

{Gancho.}

{Frase.}
{Frase.}
{Frase.}

{Llamado.}
```

Una frase por línea y una línea en blanco entre partes: en BIGVU cada línea es una respiración. En "no hagas esto / hacé esto", separá con `TOMA 1. NO HAGAS ESTO` y `TOMA 2. HACÉ ESTO`.

Además del guion, para cada reel: **texto de portada** (4 a 6 palabras, para la miniatura) y **descripción** (2 a 4 líneas que amplían el gancho, el llamado y 3 a 5 etiquetas del rubro y la zona).

## 5. Entrega

Guardá `mi-negocio/{negocio}/entregas/contenido/reels/{fecha}-tanda.md` con todos los guiones, portadas y descripciones.

Mostrale los ganchos de todos (no los guiones enteros) y preguntá:
```
1. Aprobar y pasar a grabar
2. Quiero cambiar alguno
```

Con la aprobación:
1. Copiá los guiones al portapapeles (`bash herramientas/sistema.sh copiar <archivo>`) para pegar en BIGVU, o generá un archivo de texto por guion si los quiere de a uno.
2. Si es la primera vez, dale las indicaciones de grabación de `CLAUDE.md` (teleprompter y nada más) y cómo pegar el texto en BIGVU: abrir la app, Nuevo, Teleprompter, pegar el guion, ajustar la velocidad a una lenta, grabar.
3. Decile: "Cuando los grabes, pasámelos tal como salieron y te los edito." Anotá en `recorrido.md` la tanda como "esperando grabación".

Cuando llegan los videos: `editar-video`, usando el guion como referencia de qué frases van. Después, al calendario.
