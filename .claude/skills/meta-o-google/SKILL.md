---
name: meta-o-google
description: Estudia si al negocio le conviene arrancar los anuncios en Meta (Instagram y Facebook) o en Google, con datos de su rubro y su zona: si la gente ya busca lo que vende, cuánto cuesta aparecer, quién compite en cada lado, y cuánto presupuesto tiene. Da una recomendación clara con presupuesto de arranque y, si es Google, el primer mapa de palabras clave y negativas. Usar cuando el recorrido llega a "¿Meta o Google?", o cuando la persona pregunte "¿dónde pongo los anuncios?", "¿me conviene Google o Instagram?".
---

# ¿Meta o Google?

Dos canales que hacen cosas distintas:
- **Google** aparece cuando alguien **ya está buscando** lo que vendés. Poca gente, pero con la necesidad encima. Sirve si la demanda existe.
- **Meta** (Instagram y Facebook) le **muestra** lo que vendés a gente que encaja con tu cliente ideal, aunque no lo esté buscando. Despierta la necesidad. Necesita un perfil que convenza y un buen video.

La pregunta no es cuál es mejor, sino cuál le conviene a este negocio para empezar. Con poco presupuesto, **un solo canal**: repartir poco en dos no deja aprender a ninguno.

## 0. Contexto

Leé `ficha.md`, `cliente-ideal.md`, `oferta.md` y `estudio-mercado.md` (eje 1, demanda; eje 5, anuncios). Si falta el presupuesto, preguntalo:
```
¿Cuánto podés poner por mes en anuncios para empezar, sin que te duela?

1. Menos de US$150
2. Entre US$150 y US$500
3. Más de US$500

(o el número en tu moneda)
```
Avisá: `Próximo paso: estudiar si te conviene Meta o Google. Tarda unos 8 minutos.`

## 1. Estudiar Google

1. **Armá 15 a 30 búsquedas** que haría el cliente ideal, con el servicio, el problema y la zona ("implantes dentales rosario", "se me rompió un diente qué hago", "dentista de urgencia zona norte"). Usá el autocompletado de Google para descubrir las reales.
2. **Clasificá cada una por intención:**
   - (a) quiere contratar ahora ("presupuesto", "precio", "cerca", nombre del servicio + zona);
   - (b) tiene el problema y busca solución;
   - (c) quiere hacerlo solo o busca información ("cómo", "gratis", "curso").
   Solo (a) y algo de (b) sirven para anuncios.
3. **Volumen y costo:** búsquedas por mes y costo por clic estimado si hay fuente pública (comprobadores gratuitos de palabras clave). Si no hay número, la señal es cuántos anuncios aparecen en esa búsqueda: más anuncios, más gente pagando por esa demanda. Cada número con su fuente y su confianza.
4. **Quién paga:** qué competidores aparecen con anuncio y qué dicen.

## 2. Estudiar Meta

1. **Biblioteca de anuncios:** cuántos competidores anuncian, hace cuánto, qué formato (video, imagen) y qué gancho.
2. **Tamaño del público:** el cliente ideal en la zona, ¿son miles o cientos de miles de personas? En una zona chica con un público muy específico, Meta se satura rápido.
3. **¿Se puede mostrar?** Si lo que vende se entiende y se desea al verlo (estética, reformas, gastronomía, inmobiliario, educación), Meta rinde. Si es una urgencia que nadie piensa hasta que le pasa (cerrajería, abogado de accidentes, plomería), no.
4. **¿Está listo el perfil?** El que ve el anuncio entra al perfil. Si el perfil no está armado, eso va antes de cualquier anuncio en Meta.

## 3. Decidir

Reglas, en este orden:
1. **Si la demanda en Google es clara** (búsquedas de intención (a) con volumen en su zona) **y el costo por clic permite** que con su presupuesto lleguen al menos 100 clics por mes: **Google primero**. Es la plata más cerca de la venta.
2. **Si casi nadie lo busca**, o lo que vende se decide mirando: **Meta primero**.
3. **Si las dos dan bien:** con menos de US$500 por mes, el que tenga la venta más rápida (casi siempre Google en urgencias y servicios puntuales, Meta en lo visual y lo que se piensa). Con más de US$500, los dos, empezando 70/30 a favor del principal.
4. **Urgencia del negocio:** si necesita clientes este mes, Google (si hay demanda) llega más rápido que construir en Meta.

## 4. Entrega

Guardá `mi-negocio/{negocio}/meta-o-google.md`:

```markdown
# ¿Meta o Google?: {negocio}
Fecha: {AAAA-MM-DD}

## Recomendación
{Meta / Google / los dos}, porque {2 o 3 razones con datos}.
Presupuesto para arrancar: {monto por mes} ({cuánto por día}).
Qué esperar el primer mes: {en simple, sin prometer ventas}.

## Lo que vimos en Google
| Búsqueda | Intención | Búsquedas/mes | Costo por clic | Fuente | Anunciantes |
## Lo que vimos en Meta
## Por qué no {el otro canal} por ahora
## Cuándo sumar {el otro canal}
{la señal concreta: por ejemplo, "cuando la campaña de Meta traiga 10 consultas por semana" o "cuando el presupuesto pase de US$500"}

## Si es Google: primer mapa de palabras clave
### Grupo 1: {tema}
- [palabra exacta] · "palabra de frase"
(2 a 4 grupos, solo intención (a) y la mejor de (b))
### Palabras negativas
{lista, ver abajo}
```

**Palabras clave (si es Google):**
- Concordancia exacta [ ] o de frase " ". **Nunca amplia al principio:** se va a búsquedas que no compran.
- Agrupadas por tema (cada grupo será un grupo de anuncios).
- Negativas de base, adaptadas al rubro: gratis, gratuito, curso, cursos, capacitación, tutorial, cómo hacer, pdf, qué es, significado; trabajo, empleo, busco, sueldo, vacante; barato, económico (si no compite por precio); otros países y ciudades donde no atiende; servicios que no hace; marcas de herramientas si aplica. Más las que salgan del estudio.

Mostrale la recomendación, el presupuesto y "cuándo sumar el otro", en simple:
```
1. Aprobar y guardar
2. Quiero ajustar algo
```

Con la aprobación: anotá la decisión en `recorrido.md` (el paso de conectar será `conectar-meta` o `conectar-google` según esto; si es Google, sumá antes `google-mi-negocio` si no está hecho: la ficha se vincula a los anuncios) y seguí con el próximo paso. Si el elegido es Meta y el perfil no está listo, el próximo paso es `perfiles`, aunque el recorrido diga otra cosa: decíselo.

## Reglas
- Nunca inventes volúmenes ni costos. Sin dato, "sin dato" y la señal indirecta.
- Al que arranca o pone poco, nada de estructuras complejas: un canal, una campaña.
- El punto D ya tiene volumen: acá la pregunta es de dónde viene la gente que no compra, y eso se ve en `analisis-trafico`. Este skill le sirve si quiere sumar un canal.
