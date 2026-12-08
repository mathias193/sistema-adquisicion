---
name: estudio-mercado
description: Investiga en internet el mercado del negocio de la persona en su zona: cuánta gente busca lo que vende, quién compite y cómo, a qué precios, qué dice la gente (quejas, reseñas, preguntas), qué anuncios están corriendo, y por dónde conviene entrar (posibilidad de conquista). Deja estudio-mercado.md con datos y fuentes. Usar cuando el recorrido llega al estudio de mercado, cuando la persona diga "quiero saber cómo está mi mercado", "quién es mi competencia", "cuánto cobran los demás", o antes de definir cliente ideal y oferta en un negocio que arranca.
---

# Estudio de mercado

Lo que hace Rostagnol Media antes de tocar cualquier anuncio: mirar el mercado con datos reales. Nada de lo que sale de acá se inventa: todo número lleva su fuente, y donde no hay dato se dice "sin dato".

Este estudio es para negocios que venden servicios o productos a clientes reales en una zona (clínicas, estudios, inmobiliarias, reformas, estética, educación, B2B). No es para infoproductos.

## 0. Contexto

Leé `ficha.md` y `recorrido.md`. Necesitás tres cosas; si falta alguna, preguntala (una por vez):
1. Qué vende exactamente (el servicio principal, no la lista entera).
2. Dónde: ciudad, zona o país. Si atiende online a todo un país, decilo así.
3. El precio aproximado.

**Profundidad según el punto de partida:**
- A (arrancando): completo, los 8 ejes. Es su base para todo.
- B, C y D: versión corta (ejes 2, 3, 4, 5 y 8). Ya conocen su mercado; lo que suma es ver a la competencia y lo que dice la gente.

Avisá: `Próximo paso: investigar el mercado de {servicio} en {zona}. Tarda unos 10 minutos.` (5 en la versión corta). Durante el trabajo, un aviso corto por eje: `Paso 3 de 8: precios.`

## 1. Los 8 ejes

### 1. Demanda: cuánta gente lo busca
- Autocompletado de Google con el servicio y la zona ("dentista implantes rosario", "reforma de baño precio"): qué completa Google dice qué busca la gente.
- Google Trends del país (12 meses y 5 años): si crece, baja o tiene temporada. Anotá los meses fuertes y flojos.
- Volumen aproximado si hay una fuente pública (comprobadores gratuitos de palabras clave). Si no, señal indirecta: cuántos anunciantes aparecen pagando en la búsqueda.
- Si la búsqueda local da casi nada, decilo: es un dato importante para elegir Meta o Google.

### 2. Competencia: quién más lo vende
- Entre 8 y 12 competidores reales de la zona (Google Maps, búsqueda, Instagram). Para cada uno: nombre, link real, qué promete, precio si se ve, cantidad y nota de reseñas en Google, cómo se presenta en Instagram (seguidores, si publica seguido, qué tipo de contenido).
- Marcá los 2 o 3 que dominan (más reseñas, más anuncios, más presencia).
- **Links reales siempre.** Si no encontrás el link, "link no encontrado". Nunca pongas un link de búsqueda en su lugar.

### 3. Precios
- Rango que se ve en la zona: el más bajo, el más alto, el más común. Si los precios no se publican, decilo y usá referencias (notas, foros, listas de precios públicas).
- Formas de pago típicas (cuotas, anticipo, financiación).
- Dónde queda el precio de la persona: abajo, en el medio o arriba. **Nunca le recomiendes bajar el precio por esto:** si está arriba, se justifica con la oferta.

### 4. Lo que dice la gente
- Reseñas de Google de los competidores (las de 1 a 3 estrellas y las de 5): qué se repite.
- Preguntas que aparecen en Google ("la gente también pregunta"), foros, grupos, comentarios de Instagram y YouTube del rubro.
- Sacá: las quejas que más se repiten (y cómo puede la persona ser lo contrario), las preguntas antes de comprar, y las palabras textuales que usa la gente (citas cortas). Estas palabras valen oro para anuncios y contenido.

### 5. Anuncios del rubro
- Biblioteca de anuncios de Meta (facebook.com/ads/library) con los nombres de los competidores y el servicio: quién anuncia, hace cuánto (los que llevan más de un mes activos probablemente funcionan), qué gancho y qué oferta usan.
- Si tenés Claude in Chrome, usalo para la biblioteca y para Google Maps: se ve mucho más que desde la búsqueda.
- Anuncios de Google en la búsqueda del eje 1: quién paga y qué dice.

### 6. Contenido que funciona
- 5 a 10 publicaciones o videos del rubro con mucha respuesta (Instagram, TikTok, YouTube): de qué hablan, qué gancho usan, qué formato. Sirve después para la estrategia de contenido.

### 7. Reglas del rubro
- Restricciones de publicidad (salud, estética, finanzas, legal, inmobiliario): qué no se puede decir ni mostrar en Meta y Google (antes y después, promesas de resultado, datos personales).
- Normativa profesional si aplica (colegios, matrículas).

### 8. Posibilidad de conquista
Con todo lo anterior, respondé por dónde puede entrar esta persona:
- **Qué tan saturado está:** muchos competidores fuertes y anunciando, o pocos y flojos.
- **El hueco:** lo que nadie hace bien (lo que más se queja la gente, lo que nadie muestra, una zona o un tipo de cliente que nadie atiende).
- **Por dónde empezar:** qué segmento, qué zona y qué ángulo atacar primero, y por qué. Uno solo: el más fácil de ganar, no el más grande.

## 2. Entrega

Guardá `mi-negocio/{negocio}/estudio-mercado.md`:

```markdown
# Estudio de mercado: {servicio} en {zona}
Fecha: {AAAA-MM-DD} · Profundidad: {completo / corto}

## En 10 líneas
{lo esencial, en simple: si hay demanda, cuánta competencia, precios, qué dice la gente, por dónde entrar}

## 1. Demanda
## 2. Competencia
| Competidor | Link | Qué promete | Precio | Reseñas | Instagram |
## 3. Precios
## 4. Lo que dice la gente
### Quejas que se repiten
### Preguntas antes de comprar
### Palabras textuales
## 5. Anuncios del rubro
## 6. Contenido que funciona
## 7. Reglas del rubro
## 8. Posibilidad de conquista
### Qué tan saturado está
### El hueco
### Por dónde empezar
## Confianza del estudio
{alta, media o baja, y por qué}
## Fuentes
{todos los links, por eje}
```

Mostrale a la persona solo el "En 10 líneas" y la "Posibilidad de conquista", con sus palabras, y preguntá:
```
1. Aprobar y guardar
2. Quiero ajustar algo (por ejemplo, otra zona u otro competidor)
```

Después: anotá en `recorrido.md`, sumá a `ficha.md` (Notas) los 2 o 3 datos que más pesan, y seguí con el próximo paso (casi siempre `cliente-ideal`).

## Reglas

- **Nunca inventar un dato.** Sin fuente, "sin dato". Mejor un estudio con huecos que uno con números falsos.
- Si un eje da vacío, probá otra búsqueda con otras palabras antes de marcarlo vacío.
- Resumí con tus palabras. Citas textuales de la gente, cortas.
- Al que arranca no le hables de métricas de anuncios: hablale de clientes, precios y competencia.
- Si el estudio tiene más de 6 meses y se va a usar para algo importante, proponé actualizarlo.
