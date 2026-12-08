---
name: revisar-cuenta
description: Revisa las cuentas de anuncios que el negocio ya tiene (Meta y Google) y las explica en simple: qué campañas hay, cuánto gastaron en los últimos 30 días, qué trajeron, qué está mal armado (publicaciones promocionadas, objetivos equivocados, campañas sueltas, anuncios viejos), y qué conviene dejar, pausar o reemplazar. Usar en el punto C (invierte poco), después de conectar las cuentas, o cuando la persona diga "revisá mis anuncios", "no sé si me sirve lo que gasto", "mirá mi cuenta".
---

# Revisar la cuenta de anuncios

El que ya invierte poco suele tener la cuenta desordenada: publicaciones promocionadas desde Instagram, campañas que nadie apagó, objetivos de "me gusta" o de "tráfico" que traen gente que no compra. Esta revisión le muestra, en simple, a dónde se va su plata y qué hacer.

Al punto C no se le habla de estructuras, píxeles ni atribución: se le habla de cuánto gastó, qué trajo y qué hacemos.

## 0. Contexto

Leé `ficha.md` y `cliente-ideal.md`. Las cuentas tienen que estar conectadas (`conectar-meta`, `conectar-google`). Avisá: `Próximo paso: revisar tu cuenta de anuncios. Tarda unos 5 minutos.`

## 1. Qué mirar

Últimos 30 días (y 90 si hay poco movimiento):

**Meta** (con su conector):
- Campañas activas y pausadas con gasto: nombre, objetivo, presupuesto, gasto, resultados y costo por resultado.
- **Publicaciones promocionadas** desde Instagram o Facebook (el botón "Promocionar"): cuánto gastaron y qué trajeron.
- Objetivo de cada campaña: ¿pide mensajes, compras o contactos, o pide alcance, "me gusta", visitas al perfil o tráfico? Los segundos traen gente barata que no compra.
- Ubicación y público: ¿muestra anuncios fuera de su zona? ¿a edades que no compran?
- Anuncios: cuántos, hace cuánto que son los mismos, cuál trajo más y cuál gastó sin traer nada.
- Destino: ¿a dónde va el que toca? (WhatsApp, perfil, página, formulario).
- Avisos de la cuenta: rechazos, restricciones, forma de pago con problemas.

**Google** (con Windsor):
- Campañas, tipo (búsqueda, Máximo rendimiento, Display, inteligentes), gasto y conversiones.
- **Términos de búsqueda reales:** por qué palabras pagó. Buscá las que no tienen que ver ("gratis", "trabajo", otras ciudades, otros servicios).
- Qué cuenta como conversión: si "vista de página" cuenta como éxito, los números engañan.
- Red: si muestra anuncios en Display o socios sin querer.

## 2. Qué decir

Una tabla en simple y una conclusión:

```
En los últimos 30 días gastaste US$280 en anuncios:

| Qué | Gastó | Trajo | Qué hacemos |
|---|---|---|---|
| Publicación promocionada del 12/11 | US$120 | 3.400 "me gusta", 2 mensajes | Apagar: compra "me gusta", no clientes |
| Campaña "Mensajes octubre" | US$140 | 31 conversaciones | Dejar por ahora y mejorar el anuncio |
| Campaña vieja de tráfico | US$20 | 410 visitas al perfil | Apagar |

Conclusión: de cada US$10, US$5 se fueron en cosas que no traen consultas. Con el mismo presupuesto, una sola campaña a WhatsApp con buenos anuncios rinde más.
```

Ordená por plata: lo que más gasta sin traer clientes, primero. Usá las palabras de la persona (consultas, clientes, mensajes), no las de la plataforma.

## 3. Qué hacer

Proponé, con su "sí" uno por uno:
- **Pausar** lo que gasta sin traer consultas (nunca borrar: pausar se puede deshacer).
- **Dejar** lo que trae consultas a un costo razonable, hasta tener el reemplazo.
- **Reemplazar** con `anuncios` y `campana-simple`: una campaña ordenada a WhatsApp (o de búsqueda en Google), con anuncios para su cliente ideal.
- En Google: agregar las negativas que salieron de los términos de búsqueda y apagar Display o socios si estaban prendidos.

Dejar de promocionar publicaciones desde Instagram: decíselo claro, con el dato de cuánto gastó y qué trajo.

## 4. Entrega

Guardá `mi-negocio/{negocio}/entregas/campanas/revision-cuenta-{fecha}.md` con la tabla, la conclusión, lo que se pausó (con fecha) y lo que queda por hacer.
```
1. Aprobar y aplicar los cambios
2. Quiero hablar alguno
```
Anotá en `recorrido.md` y seguí con el próximo paso (casi siempre `perfiles` o `anuncios`).
