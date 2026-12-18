---
name: carruseles
description: Escribe y diseña carruseles para Instagram (y Facebook) del negocio, alineados con su cliente ideal, su estrategia y el método RETINA (cada carrusel dice para qué es y qué letras lleva): el texto de cada lámina, el diseño con los colores de la marca, las imágenes listas para subir (PNG 1080x1350) y la descripción. Estilos: errores, comparación, caso con números, paso a paso, mito y verdad, objeción, reseñas. Usar cuando la persona pida "un carrusel", "un post de imágenes", "algo para publicar sin grabarme", o cuando el calendario lo marque.
---

# Carruseles

El carrusel es el formato de la prueba y la explicación: se guarda, se comparte y se lee con calma. Sirve mucho al que no quiere mostrarse a cámara. Vos escribís el texto y generás las imágenes acá: la persona no diseña nada ni usa otra app.

## 0. Contexto

Leé `cliente-ideal.md`, `oferta.md`, `entregas/contenido/estrategia.md` y `ficha.md` (colores de la marca, usuario de Instagram). Mirá `entregas/contenido/carruseles/` para no repetir. Si falta equipo para generar imágenes, `bash herramientas/sistema.sh revisar` (necesita el motor de video) y `preparar-equipo` si hace falta.

Preguntá el tema si no viene del calendario, con 3 opciones sacadas de la estrategia y "4. Otro tema". Cada opción con su línea `Para qué: … Letras: …`.

Si es su primer carrusel o tiene dudas, en una línea: "Si querés ver cómo se hace, mirá esta clase: https://www.skool.com/cashflow-digital-mc3-3327/classroom/034577b1?md=2397d67176774ecbb652e0d2e03e961d".

**El para qué, con RETINA** (ver `estrategia-contenido`). Antes de escribir, decidí para qué es y qué letras lleva. El carrusel suele servir para E (que se reconozca y lo guarde: "12 síntomas de que…"), T (llevarlo del problema a la solución: "El mapa simple para…") y A (mostrar método: "La fórmula que usamos para…"), pero puede llevar cualquiera y varias a la vez: no es un carrusel por letra. Si un reel anduvo bien, se puede pasar a carrusel, y al revés.

## 1. Estilos

| Estilo | Cuándo | Láminas |
|---|---|---|
| **Errores** | "3 errores que cometés al…" | portada, un error por lámina con qué hacer en cambio, cierre |
| **Comparación** | Lo barato contra lo bueno, lo que hacen todos contra lo que conviene | portada, 2 a 4 comparaciones, cierre |
| **Caso con números** | Un cliente real: antes, qué se hizo, resultado, plazo | portada, situación, proceso, resultado (dato), reseña (cita), cierre |
| **Paso a paso** | El proceso de la oferta, cómo es trabajar juntos | portada, un paso por lámina o una lista, cierre |
| **Mito y verdad** | Lo que la gente cree y no es así | portada, un mito por lámina con la verdad, cierre |
| **Objeción** | "Es muy caro", "lo pienso" | portada con la frase textual, respuesta en 3 láminas (dato, comparación, ejemplo), cierre |
| **Reseñas** | Prueba social | portada, 3 a 5 reseñas reales (cita, con permiso o públicas), cierre |

## 2. El texto

- **Portada:** el gancho. Mismas reglas que en reels: habla del cliente, concreto, afirmación, sin "tips" ni "secretos". Máximo 12 palabras, con 1 o 2 palabras resaltadas. Una bajada opcional de una línea.
- **Láminas del medio:** una idea por lámina. Título de hasta 10 palabras; cuerpo de hasta 35. Si hace falta más, otra lámina. Entre 6 y 10 láminas en total.
- **Cierre:** el llamado a la acción de la estrategia, en dos partes: `titulo` (para quién es, en una frase) y `accion` (qué hacer: "Escribinos por WhatsApp").
- Sin signos de exclamación, sin rayas largas, sin "no es X, es Y", sin emojis en las láminas.
- Números con fuente o del propio negocio. Casos y reseñas, solo reales.

Mostrá arriba la línea `Para qué: … Letras: …`, después el texto de todas las láminas (numeradas, en texto) y preguntá:
```
1. Aprobar y generar las imágenes
2. Quiero ajustar algo
```

## 3. Las imágenes

Carpeta: `mi-negocio/{negocio}/entregas/contenido/carruseles/{fecha}-{tema}/`. Si la persona tiene fotos propias que suman (el lugar, el equipo, un trabajo terminado), pedíselas y copialas a `img/` de esa carpeta: una foto real en la portada rinde más que cualquier diseño. Nunca uses fotos de bancos de imágenes que parezcan propias ni imágenes generadas que muestren resultados.

Escribí `pieza.json`:
```json
{
  "formato": "carrusel",
  "tema": "oscuro",
  "usuario": "@clinicasonrisa",
  "marca": {"acento": "#3FD0FF", "acento2": "#1F7BFF", "cta": "#25D366"},
  "laminas": [
    {"tipo": "portada", "titulo": "El implante barato se paga dos veces", "resaltar": ["dos", "veces"], "bajada": "Lo que no te dicen del presupuesto más bajo", "rotulo": "Implantes", "foto": "consultorio.jpg"},
    {"tipo": "texto", "titulo": "El material", "cuerpo": "Un implante sin marca reconocida no tiene repuestos. Si algo falla en 5 años, se hace todo de nuevo.", "icono": "alerta"},
    {"tipo": "lista", "titulo": "Qué preguntar antes", "items": [{"texto": "Marca del implante", "icono": "check"}, {"texto": "Garantía por escrito", "icono": "check"}]},
    {"tipo": "dato", "numero": "95%", "texto": "de los implantes duran más de 10 años bien hechos", "fuente": "…"},
    {"tipo": "comparacion", "titulo": "Barato contra bien hecho", "izq": {"rotulo": "Barato", "texto": "…"}, "der": {"rotulo": "Bien hecho", "texto": "…"}},
    {"tipo": "cita", "texto": "…", "autor": "Laura, paciente", "estrellas": 5},
    {"tipo": "cierre", "titulo": "Si te faltan piezas y querés hacerlo una sola vez", "accion": "Escribinos por WhatsApp", "icono": "whatsapp"}
  ]
}
```
- `tema`: `oscuro` (por defecto) o `claro` (rubros de salud, estética o familia suelen verse mejor en claro). Colores de la marca si los tiene.
- Íconos: check, x, persona, reloj, calendario, chat, megafono, filtro, puerta, grafico, plata, estrella, casa, diente, telefono, link, flecha, alerta, objetivo, rayo.

Generá: `bash herramientas/sistema.sh imagenes <carpeta>`. **Mirá todas las láminas** (leé los PNG): texto cortado, palabras que se salen, contraste flojo, foto que tapa el texto. Si algo falla, acortá el texto o cambiá la lámina y generá de nuevo.

## 4. Descripción y entrega

Descripción (va en la publicación): el gancho de otra forma en la primera línea, 2 a 4 líneas que suman (lo que no entró en las láminas), el llamado a la acción y 3 a 5 etiquetas del rubro y la zona. Guardala en `descripcion.txt`. La línea `Para qué: … Letras: …` va aparte, en `para-que.txt` de la misma carpeta (no se publica).

```
Listo: el carrusel está hecho (8 imágenes). Lo ves en tu oficina.
Para qué: {en una línea}. Letras: {ej: E + A}.
1. Aprobar
2. Quiero ajustar algo
```
Abrile las imágenes con `bash herramientas/sistema.sh abrir <carpeta de salida>`. Con la aprobación: anotá en `recorrido.md` y ofrecé programarlo (`calendario`, con Metricool si está conectado; publicar siempre con su "sí").
