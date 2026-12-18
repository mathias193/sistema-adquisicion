---
name: pagina
description: Escribe, diseña y publica la página del negocio con su propio dominio, en Vercel: textos que salen del cliente ideal y la oferta, diseño con los colores de la marca, rápida en el celular, con el botón a WhatsApp. Busca y compra el dominio (con el OK de la persona) y lo conecta solo. Usar cuando el recorrido llega a la página, cuando una campaña de Google la necesita, o cuando la persona diga "necesito una página", "una web", "una landing", "quiero mi dominio".
---

# Página

Una página propia sirve para dos cosas: mandar ahí a la gente de los anuncios de Google (Google necesita una página) y darle al que duda un lugar donde ver todo junto. Si el negocio vende solo por Instagram y WhatsApp con anuncios de Meta, puede no hacer falta todavía: decilo y que la persona elija.

Vos escribís, diseñás, publicás y conectás el dominio. La persona aprueba, inicia sesión en Vercel y paga el dominio.

## 0. Contexto

Leé `ficha.md`, `cliente-ideal.md`, `oferta.md`, `meta-o-google.md` y `estudio-mercado.md` (competencia: qué dicen sus páginas). Sin cliente ideal y oferta no se escribe: primero esos.

Preguntá solo lo que falta (una por mensaje): número de WhatsApp, dirección y horarios si atiende en un lugar, fotos propias (del lugar, del equipo, de trabajos), logo y colores, reseñas o casos que se puedan mostrar.

## 1. Los textos

**En 5 segundos, sin bajar, tiene que entender tres cosas:** qué es, para quién es y por qué este y no otro. Y tener el botón a la vista.

Secciones, en este orden (sacá las que no aplican):
1. **Primera pantalla:** titular (el resultado para el cliente ideal, de la oferta), subtítulo (para quién, qué incluye, dónde), botón "Escribinos por WhatsApp" y una línea de prueba (años, reseñas, un caso real).
2. **El problema:** en 2 o 3 frases, con las palabras del cliente ideal.
3. **La solución y el proceso:** los pasos de la oferta.
4. **Qué incluye.**
5. **Prueba:** casos reales, reseñas (con permiso o públicas), fotos del trabajo. Sin prueba, el proceso y el equipo.
6. **Para quién es y para quién no:** del cliente ideal. Filtra al que no es antes de que escriba.
7. **Precio:** si la oferta dice que se muestra, "desde". Si no, por qué se da después de la evaluación.
8. **Preguntas frecuentes:** las objeciones y preguntas de antes de comprar del cliente ideal, respondidas cortas.
9. **Cierre:** el botón de nuevo, y dirección, horarios y mapa si atiende en un lugar.

Reglas: sin signos de exclamación, sin rayas largas, sin "soluciones integrales" ni frases vacías, sin testimonios ni números inventados. Respetá las reglas del rubro.

Si `meta-o-google` eligió Google con varios grupos de palabras muy distintos (por ejemplo, implantes y ortodoncia), proponé una variante de la página por grupo, cambiando titular, subtítulo y ejemplo.

Mostrá el titular, el subtítulo y la lista de secciones con una línea de cada una:
```
1. Aprobar y armar la página
2. Quiero ajustar algo
```

## 2. El diseño

Carpeta: `mi-negocio/{negocio}/entregas/pagina/sitio/`. Un solo `index.html` con el estilo adentro, las fotos en `img/` (comprimidas: `sips -Z 1600` y calidad 80; nada de más de 300 KB). Requisitos:
- Pensada primero para el celular (de ahí llega casi toda la gente). Rápida: sin librerías pesadas, sin videos que se carguen solos.
- Colores de la marca, una tipografía de Google Fonts para títulos y otra para texto, mucho aire, contraste alto.
- Botón de WhatsApp en la primera pantalla, al final, y fijo abajo en el celular: `https://wa.me/{número}?text={mensaje}`. El mensaje dice de dónde viene ("Hola, vengo de la página") para saber qué trajo cada consulta.
- Título y descripción para Google (`<title>`, `<meta name="description">`), imagen para cuando se comparte el link (`og:image`), ícono, idioma `es`.
- Nada de formularios largos: el contacto es WhatsApp.

Mirala antes de mostrarla: abrila en el navegador (o con Claude in Chrome en tamaño de celular) y revisá que todo se lea y que el botón funcione. Después: `bash herramientas/sistema.sh abrir <archivo>` para que la vea ella.

```
1. Aprobar y publicar
2. Quiero ajustar algo
```

## 3. Publicar en Vercel

Vercel es un servicio que publica páginas gratis. La primera vez:
1. Revisá que esté Node (`bash herramientas/sistema.sh revisar`); si falta, `preparar-equipo`.
2. Cuenta en Vercel: corré vos `npx vercel login`, que abre su navegador. Si no tiene cuenta, con su "sí" la creás ahí con su cuenta de Google (plan gratis, Hobby). Ella solo elige su cuenta de Google o escribe la contraseña y toca confirmar: decile solo eso.
3. Publicá desde la carpeta del sitio: `npx vercel deploy --prod --yes` (la primera vez crea el proyecto con el nombre del negocio). Te devuelve un link `.vercel.app`: la página ya está en el aire.

Publicar es publicar en su nombre: hacelo después del "Aprobar y publicar".

## 4. El dominio

```
¿Ya tenés un dominio (por ejemplo, clinicasonrisa.com)?

1. Sí
2. No, quiero uno
3. Por ahora dejamos el link de Vercel
```

**Si no tiene:** proponé 3 a 5 opciones cortas, fáciles de dictar, con el nombre del negocio o el servicio y la zona. Revisá disponibilidad y precio: `npx vercel domains check {dominio}` y `npx vercel domains price {dominio}`. Mostrá las disponibles con su precio por año.
- **Comprar un dominio es gastar plata y no se devuelve.** Pedí el "sí" con el dominio exacto y el precio: "Compro clinicasonrisa.com.ar por US$X al año, no tiene devolución. ¿Confirmás?".
- Con el sí: `npx vercel domains buy {dominio}`. Si Vercel pide la tarjeta o confirmar en pantalla, lo hace ella (el comando muestra qué falta).
- Algunas terminaciones de país (por ejemplo `.com.ar` o `.com.uy`) no se compran en Vercel: se registran en el registro de su país (NIC Argentina, por ejemplo) y se conectan igual. Si es el caso, el trámite lo hacés vos en su Chrome: abrís la página, buscás el dominio y completás los datos. Ella solo inicia sesión (en Argentina, con su clave fiscal), escribe los números de documento que pidan (DNI, CUIT), y paga con su tarjeta, después de su "sí" con el precio.

**Conectar el dominio:** `npx vercel domains add {dominio}` en el proyecto (o `npx vercel alias`). Si el dominio se compró en Vercel, queda solo. Si es de otro lado, Vercel dice qué registros cambiar (los DNS, la dirección que dice dónde vive la página): los cambiás vos en el panel de su proveedor, en su Chrome, con su OK. Ella solo inicia sesión. Si Claude in Chrome no está, le abrís la página para sumarlo (como en `conectar-meta`). Probá hasta que cargue con `https`.

## 5. Entrega

```
Listo: tu página está publicada en https://{dominio}
1. Aprobar
2. Quiero ajustar algo
```
Guardá en `ficha.md` el dominio y en `recorrido.md` la fecha. Para cambios futuros: editar `index.html` y volver a correr `npx vercel deploy --prod --yes` (con su OK para publicar).

La página publicada es un punto clave: proponé compartirla en la comunidad para que el equipo la revise desde el celular (`compartir-avance`).

Si se va a usar con Google Ads, `conectar-google` suma la medición del clic en WhatsApp. Al que arranca no le hables de eso.
