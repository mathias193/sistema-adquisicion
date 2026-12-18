---
name: anuncios
description: Escribe los anuncios del negocio para su cliente ideal. En Meta: guiones de video para grabar con teleprompter (uno por tipo de cliente, con el filtro dicho en cámara), texto del anuncio, titular y mensaje armado de WhatsApp; y anuncios de imagen si no graba. En Google: títulos y descripciones por grupo de palabras clave. Usar cuando el recorrido llega a anuncios, o cuando la persona diga "armame anuncios", "qué pongo en el anuncio", "necesito creativos".
---

# Anuncios

Un anuncio de negocio no compite por me gusta: tiene que hacer que el cliente ideal escriba y que el que no puede comprar siga de largo. **El anuncio filtra.** Mil mensajes de gente que no puede pagar valen menos que diez de gente que sí.

## 0. Contexto

Leé `cliente-ideal.md` (tipos de cliente, frases, objeciones, para quién no es), `oferta.md` (frase de la oferta, primer paso, precio), `meta-o-google.md` (canal y, si es Google, grupos de palabras), `entregas/anuncios/ganadores.md` (lo que se repite en el rubro y las ideas para adaptar; si no existe y va por Meta, hacé antes `anuncios-ganadores`), `estudio-mercado.md` (eje 5, anuncios del rubro; eje 7, reglas) y `ficha.md`.

## 1. Meta: anuncios de video (los que mejor funcionan)

**Un anuncio por tipo de cliente** (de `cliente-ideal.md`), de 3 a 5. Cada uno le habla a una situación distinta, con su propio gancho.

**El guion** (mismo formato de teleprompter que `reels`, 30 a 45 segundos):
- Gancho: la situación o la frase de ese tipo de cliente. Concreto. Afirmación.
- Desarrollo: por qué le pasa (con un dato o una comparación cotidiana) y qué conviene hacer.
- Prueba si hay (un caso real, años, reseñas).
- **El filtro dicho en cámara:** para quién es, con lo que separa al que puede pagar ("si te faltan piezas y querés hacerlo una sola vez", "si tu reforma es de más de X"). Es lo que hace que no escriba cualquiera.
- Llamado: "escribinos por WhatsApp" con el primer paso de la oferta.
- Estructuras que sirven: "no hagas esto / hacé esto", objeción respondida, caso con números, analogía.

**Para cada anuncio, además:**
- **Texto del anuncio** (el que va arriba del video): primera línea que frena (el gancho dicho de otra forma), un párrafo que explica con un dato o un ejemplo, un párrafo con lo que conviene hacer, y el llamado con el filtro. 60 a 150 palabras.
- **Titular:** hasta 40 caracteres, la idea en corto.
- **Texto en pantalla al cierre:** 5 a 8 palabras.
- **Mensaje armado de WhatsApp:** lo que aparece escrito cuando toca el botón, distinto en cada anuncio para saber de cuál vino: "Hola, vengo del video de los implantes baratos".

**Si no quiere grabar:** anuncios de imagen con el motor de carruseles (`carruseles`, una o varias láminas en 1080x1350): portada con el gancho, una lámina con la prueba o la oferta, cierre con el llamado. Mismo texto, titular y mensaje armado. Rinden menos que el video: decíselo y que elija.

**Reglas:** nada de promesas de resultado ni plazos que no dependen del negocio, nada de antes y después donde no se permite (salud, estética), nada de señalar características personales ("¿tenés sobrepeso?", "¿estás endeudado?"): Meta rechaza esos anuncios. Sin signos de exclamación ni rayas largas.

## 2. Google: anuncios de búsqueda

Por cada grupo de palabras de `meta-o-google.md`, un anuncio adaptable:
- **15 títulos de hasta 30 caracteres:** unos 10 comunes a todos los grupos (qué es, para quién, la prueba, la zona, el llamado, el nombre del negocio) y 4 o 5 propios del grupo que repiten la búsqueda ("Implantes en Rosario").
- **4 descripciones de hasta 90 caracteres:** 3 comunes y 1 propia.
- **Ruta visible:** `dominio/{servicio}/{grupo}`.
- Contá los caracteres de cada uno: si se pasa, Google lo rechaza.
- El filtro también va: un título o una descripción que diga para quién es o el "desde".

## 3. Entrega

Guardá `mi-negocio/{negocio}/entregas/anuncios/{fecha}-{canal}.md`, con una tabla resumen arriba (anuncio, tipo de cliente, gancho, titular, mensaje armado) y cada anuncio completo abajo.

Mostrá la tabla resumen:
```
1. Aprobar
2. Quiero ajustar alguno
```

Con la aprobación:
- Video: guardá cada guion limpio en su propio archivo (solo el texto que se lee, sin títulos ni notas) y copiá de a uno al portapapeles para BIGVU (`bash herramientas/sistema.sh copiar <archivo>`). Grabar es lo único que hace ella. Para pasarte los videos, usá la forma de `editar-video` (AirDrop o Google Drive; por WhatsApp, solo mandado como documento, porque si no se ve mal). Su WhatsApp no lo abrís vos. Se editan con `editar-video` (en los anuncios, el texto en pantalla al cierre va como `cierre` y el llamado como `cta`). Anotá en `recorrido.md` "anuncios esperando grabación".
- Imagen o Google: ya están listos para `campana-simple`.
