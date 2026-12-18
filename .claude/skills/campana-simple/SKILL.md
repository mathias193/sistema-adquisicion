---
name: campana-simple
description: Arma una campaña chica y bien hecha en Meta o en Google con los anuncios aprobados, la sube a la cuenta del negocio en pausa y la deja lista para que la persona la revise y la active. Meta: una campaña a WhatsApp, un conjunto, 3 a 5 anuncios. Google: una campaña de búsqueda con los grupos y negativas del estudio. Usar cuando el recorrido llega a la campaña, o cuando la persona diga "armá la campaña", "subí los anuncios", "quiero empezar a anunciar".
---

# Campaña simple

Una campaña, bien armada, con poco presupuesto, para aprender qué funciona. Nada de diez campañas, públicos raros ni estructuras de agencia. **Se crea siempre en pausa:** la persona la revisa y decide cuándo se activa.

En Meta, el curso enseña dos campañas: primero la de seguidores (`campana-seguidores`, que promociona publicaciones para sumar seguidores que son clientes posibles) y después esta, la de mensajes a WhatsApp. Antes de armarla, en una línea: "Si querés ver cómo se hace, mirá esta clase: https://www.skool.com/cashflow-digital-mc3-3327/classroom/034577b1?md=f2de0b00b38b4a479f90113b3dad30e2" (Cómo lanzar tu anuncio y elegir el objetivo de campaña).

**Cómo trabajás:** la subís vos entera. Ella no entra al Administrador de anuncios ni a Google Ads: solo responde preguntas y dice que sí.

## 0. Antes de empezar

Tiene que estar:
- `meta-o-google.md` (canal y presupuesto).
- Los anuncios aprobados en `entregas/anuncios/`, y si son de video, editados (`entregas/contenido/videos/*/salida/`).
- La cuenta conectada (`conectar-meta` o `conectar-google`), con forma de pago.
- Para Meta: el perfil armado (`perfiles`). Para Google: la página publicada con el clic en WhatsApp medido (`pagina`, `conectar-google`).

Si falta algo, decí qué y hacelo vos primero, con el skill que corresponde.

Avisá: `Próximo paso: armar tu campaña y dejarla en pausa en tu cuenta. Tarda unos 10 minutos.`

## 1. Meta: campaña a WhatsApp

**Estructura:**
- **Campaña:** objetivo Interacción, mensajes a WhatsApp. Nombre: `{Negocio} - WhatsApp - {servicio} - {AAAA-MM}`.
- **Un conjunto de anuncios:**
  - Presupuesto diario: el de `meta-o-google.md` dividido por 30.
  - Ubicación: su zona real de trabajo (ciudad con radio, o provincias). Solo "personas que viven o están en esta ubicación".
  - Edad: la mínima con sentido para su cliente ideal; el resto, abierto. Público Advantage+ abierto: con poco presupuesto, Meta encuentra mejor que los intereses elegidos a mano. El filtro lo hace el anuncio.
  - **Número de WhatsApp del negocio fijado en el conjunto.** No se cambia después de publicar.
- **3 a 5 anuncios**, uno por tipo de cliente, cada uno con su video (o imagen), texto, titular y **mensaje armado de WhatsApp** (nunca formulario).

**Revisión anuncio por anuncio antes de dar por terminada la campaña** (la regla de Rostagnol Media):
- [ ] Video o imagen únicos, **sin medios relacionados** (que Meta no meta otros videos de la cuenta).
- [ ] **Mejoras automáticas de Meta apagadas** (traducción de voz, subtítulos automáticos, filtros, música agregada), salvo que ella las quiera.
- [ ] Mensaje armado de WhatsApp correcto en cada anuncio.
- [ ] Número de WhatsApp correcto en el conjunto.
- [ ] Vista previa: tocar el botón y confirmar que abre el chat del número correcto con el mensaje armado.

**Cómo subirla:** con las herramientas del conector de Meta: subir los videos o imágenes, crear campaña, conjunto y anuncios, **todo en pausa**. Lo que el conector no pueda configurar (mensaje armado, medios relacionados, mejoras automáticas), lo corregís vos en el Administrador de anuncios con Claude in Chrome (si no está, le abrís la página para sumarlo, como en `conectar-meta`; si pide iniciar sesión, eso lo hace ella). Solo si no hay forma de usar Chrome, le decís exactamente qué tocar, una cosa por vez.

## 2. Google: campaña de búsqueda

**Estructura:**
- **Campaña:** Búsqueda. Nombre: `{Negocio} - Búsqueda - {servicio}`. **Solo red de búsqueda de Google:** sin socios de búsqueda, sin Display.
- Ubicación: su zona, opción "presencia" (personas que están ahí). Idioma: español.
- Presupuesto diario: el de `meta-o-google.md` dividido por 30.
- Puja al inicio: **CPC manual** (costo por clic que fijás vos), cerca del costo por clic estimado del estudio. Con 15 a 30 clics a WhatsApp medidos por mes se pasa a "Maximizar conversiones". Así no gasta a ciegas mientras Google aprende.
- **Grupos de anuncios:** los de `meta-o-google.md`, con palabras en concordancia exacta y de frase (nunca amplia).
- **Negativas:** la lista del estudio, como lista compartida.
- **Un anuncio adaptable por grupo** (de `anuncios`), con URL final la página.
- Recursos: llamada (si atiende por teléfono), ubicación (si tiene local), enlaces a secciones de la página.

**Cómo subirla:** con las acciones de escritura de Windsor para Google Ads, todo en pausa. Lo que Windsor no pueda hacer, lo hacés vos en Google Ads con Claude in Chrome. Solo si no hay forma de usar Chrome, la guiás, una cosa por vez.

## 3. Mostrar y activar

Mostrale la campaña creada en simple:
```
Tu campaña está creada y en pausa:
- Dónde: Instagram y Facebook, a WhatsApp
- A quién: personas de 30 años o más en Rosario y 20 km alrededor
- Cuánto: US$10 por día, US$300 por mes como máximo
- Anuncios: 4 (implantes baratos, el miedo al dolor, el que perdió piezas hace años, las cuotas)

Antes de activarla, te recomiendo compartirla en la comunidad para que el equipo la revise.

1. La comparto primero (recomendado)
2. Activala ya
3. Quiero cambiar algo
```
- Opción 1: `compartir-avance` con objetivo, presupuesto, público y anuncios, pidiendo revisión. Después, volvé a preguntar.
- **Activar es gastar plata: solo con su "sí" explícito, con el monto diario dicho en la pregunta.** Activás campaña, conjunto y anuncios.

## 4. Después de activar

Guardá `mi-negocio/{negocio}/entregas/campanas/{fecha}-{canal}.md` con la estructura, los nombres, los ids y la fecha de activación. Anotá en `recorrido.md`.

Decile qué esperar en simple: los primeros días Meta (o Google) está aprendiendo; no se toca nada por 5 a 7 días salvo que algo esté mal (anuncio rechazado, mensajes de otro país, botón que no abre WhatsApp). Fijá con ella el día de la `revision-semanal`. Siguiente paso: `venta` (si todavía no se hizo), para que los que escriben compren.

## Reglas
- Nunca actives, subas presupuesto ni crees campañas activas sin su "sí".
- Nunca dupliques campañas "para probar": una sola, bien hecha.
- Si un anuncio es rechazado, leé el motivo, corregí el texto o el video respetando las reglas del rubro, y pedí revisión.
