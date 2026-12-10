---
name: perfiles
description: Audita y arma los perfiles sociales del negocio para que le hablen al cliente ideal: Instagram primero (nombre que se encuentra, biografía, link a WhatsApp, foto, destacadas, fijadas y limpieza de publicaciones que atraen a quien no es), y después TikTok, Facebook y YouTube. Si la persona quiere, aplica los cambios desde su navegador. Usar cuando el recorrido llega a perfiles, o cuando la persona diga "revisá mi Instagram", "armame la bio", "no tengo redes", "mi perfil no vende".
---

# Perfiles

El que ve un anuncio o un reel entra al perfil, y en 5 segundos decide si este negocio es para él. El perfil tiene que decirle al cliente ideal "esto es para vos" y al que no es, "esto no es para vos". Va antes que cualquier anuncio.

Instagram es el principal. TikTok, Facebook y YouTube son secundarios pero importan: se arman con la misma base, adaptada.

## 0. Contexto

Leé `ficha.md`, `cliente-ideal.md` y `oferta.md` (si no existen, primero esos: el perfil sale de ahí). Mirá en la ficha qué redes tiene.

## 1. Mirar lo que hay

Pedí el usuario de Instagram (y de las otras redes si tiene). Para verlo:
- **Con Claude in Chrome** (lo mejor): abrís el perfil y leés nombre, biografía, link, destacadas, fijadas y las últimas 30 a 45 publicaciones (texto, tipo, me gusta, comentarios).
- **Sin Chrome:** que te mande capturas del perfil y de la grilla, o leelo desde la web pública.
- Si Metricool ya está conectado, sumá los números de las publicaciones de ahí.

Si **no tiene cuenta** de alguna red, se crea en el paso 4. Si tiene Instagram personal, hay que pasarlo a **cuenta profesional** (hace falta para anuncios y para Metricool).

Avisá: `Próximo paso: revisar tu Instagram. Tarda unos 5 minutos.`

## 2. Auditoría

Revisá contra el cliente ideal, punto por punto:

| Qué | Qué tiene que pasar |
|---|---|
| **Nombre** (el campo que se busca) | Nombre del negocio + lo que hace o la zona: "Clínica Sonrisa · Implantes Rosario". Así aparece cuando alguien busca el servicio |
| **Usuario** | Corto, fácil de dictar. Cambiarlo solo si es muy malo (pierde lo que la gente ya conoce) |
| **Foto** | Logo legible en chico, o la cara de la persona si el negocio es ella |
| **Biografía** | 4 líneas: qué hace y para quién / cómo o qué incluye / una prueba (años, casos, reseñas) / el llamado a la acción |
| **Link** | Directo a WhatsApp con mensaje armado: `https://wa.me/{número}?text=Hola%2C%20vengo%20de%20Instagram`. Si tiene página, la página; nunca un árbol de links con 8 opciones |
| **Destacadas** | 3 o 4: Resultados (casos y reseñas), Cómo trabajamos (el proceso de la oferta), Preguntas (las de antes de comprar), Nosotros (equipo, lugar) |
| **Fijadas** | 3: un caso con resultado, la publicación que mejor explica la oferta, y la que mejor muestra quién es |
| **Grilla** | ¿Le habla al cliente ideal? ¿Se ve qué vende en las últimas 9? |
| **Categoría y botones** | Categoría del rubro, botón de WhatsApp o de contacto, dirección si atiende en un lugar |

**Limpieza:** marcá las publicaciones que atraen a quien no es el cliente (promos de precio bajo si ahora vende caro, contenido para otro público, cosas personales sin relación, memes sin negocio detrás, publicaciones de otro rubro). **Se archivan, nunca se borran:** conservan los me gusta y se pueden volver a mostrar.

## 3. Entrega de la auditoría

Guardá `mi-negocio/{negocio}/entregas/perfiles/instagram-{fecha}.md`:

```markdown
# Instagram de {negocio}: auditoría y cambios
Fecha: {AAAA-MM-DD}

## Lo urgente
{lo que más pierde clientes hoy, máximo 3 cosas}

## Nombre
Antes: … · Ahora: …
## Biografía
Antes:
```
…
```
Ahora:
```
…
```
## Link
## Foto
## Destacadas
| Destacada | Qué va adentro | Portada |
## Fijadas
## Archivar ({N} publicaciones)
| Publicación (link) | Por qué |
## Categoría y botones
```

Proponé 2 versiones de biografía y que elija. Mostrale "Lo urgente", la biografía y cuántas publicaciones archivar:
```
1. Aplicar los cambios yo desde tu navegador
2. Me paso la lista y lo hago yo
3. Quiero ajustar algo
```

## 4. Aplicar (con su OK)

**Opción 1, con Claude in Chrome:** la persona tiene que tener la sesión de Instagram abierta en Chrome (si no, que inicie sesión ella).
- Cambiás nombre, biografía, link, categoría y botones desde "Editar perfil". Antes de guardar cada pantalla, decile qué vas a guardar.
- Archivás las publicaciones de la lista, una por una (tres puntos, Archivar). Nunca "Eliminar".
- Las destacadas necesitan historias publicadas: armá las portadas y las historias con `historias` y dejalas para cuando estén.
- Pasar a cuenta profesional: Configuración, Tipo de cuenta, Cambiar a profesional, elegir Empresa y la categoría. Con su OK.

**Opción 2:** la lista paso a paso, corta, en el orden en que se hace en el celular, y la biografía lista para copiar (copiala al portapapeles con `bash herramientas/sistema.sh copiar <archivo>`).

**Si no tiene la cuenta:** la crea ella en el celular (pide el correo o teléfono y la contraseña); vos le decís qué poner en cada campo. Después seguís con el paso 4.

## 5. Las otras redes

Con la auditoría de Instagram aprobada, proponé las secundarias, de a una, según dónde está el cliente ideal (ver `cliente-ideal.md`, dónde busca información):
- **Facebook:** página del negocio (hace falta igual para anuncios en Meta). Mismo nombre, foto, una descripción con la biografía larga, WhatsApp como botón principal, dirección y horarios. Se vincula con Instagram en el Centro de cuentas de Meta para publicar en las dos.
- **TikTok:** cuenta empresa, mismo nombre y foto, biografía de 80 caracteres, link a WhatsApp cuando lo habilite. Recibe los mismos reels.
- **YouTube:** canal con el nombre del negocio, descripción con la oferta y el link. Recibe los reels como Shorts. Videos largos solo si la persona quiere y le sirve a su cliente (por ejemplo, explicar un tratamiento o un proceso caro).
- **Google (Perfil de Empresa en Google Maps):** si atiende en un lugar o en una zona, es el que más clientes trae sin pagar. Tiene su propio paso, `google-mi-negocio`: creación, verificación, optimización y reseñas. Si no está en el recorrido, proponelo.

Mismo mecanismo: auditoría corta, cambios, aplicar con su OK.

## 6. Cierre

Anotá en `recorrido.md` qué quedó hecho en cada red. El perfil armado es un punto clave: proponé compartir el antes y después en la comunidad (`compartir-avance`). Después, `estrategia-contenido`.

## Reglas
- El perfil le habla a un solo tipo de cliente. Si la persona quiere hablarle a todos, mostrale con su estudio y su cliente ideal por qué eso le trae a cualquiera.
- Nada de seguidores comprados, sorteos para crecer ni "seguime para más": atraen a quien no compra.
- Nada de signos de exclamación ni frases de gurú en la biografía. Emojis, como mucho uno al final para señalar el link.
- Nunca borrar publicaciones: archivar.
