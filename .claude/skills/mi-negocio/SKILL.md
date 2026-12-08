---
name: mi-negocio
description: Muestra, actualiza o cambia el negocio activo del Sistema de Adquisición. Sirve para ver la ficha, corregir un dato, sumar un negocio nuevo o pasar a trabajar en otro. Usar cuando la persona diga "cambiar de negocio", "tengo otro negocio", "actualizá mi ficha", "cambió el precio", "mis negocios" o similar.
---

# Mi negocio

## Paso 1. Leer lo que hay

Leé `mi-negocio/.activo` y listá las carpetas dentro de `mi-negocio/` (cada una es un negocio).

- **No hay ningún negocio:** usá el skill `diagnostico`.

## Paso 2. Qué quiere hacer

Si no quedó claro por lo que dijo, preguntá:

```
¿Qué querés hacer?

1. Ver la ficha de {negocio activo}
2. Actualizar un dato
3. Trabajar en otro negocio de los que ya tengo
4. Sumar un negocio nuevo
```

### 1. Ver la ficha

Mostrá un resumen de la ficha en pocas líneas y en qué paso del recorrido está. No pegues el archivo entero.

### 2. Actualizar un dato

Preguntá qué cambió. Cambiá solo ese dato en `ficha.md`, sin tocar lo demás, y anotá el cambio en "Decisiones" de `recorrido.md` con la fecha.

Si el cambio mueve el punto de partida (por ejemplo, empezó a invertir en anuncios, o los anuncios pasaron a traer mucha gente que no compra), decilo y ofrecé rehacer el diagnóstico con el skill `diagnostico`.

### 3. Trabajar en otro negocio

Listá los negocios con su punto de partida y el paso en el que están, numerados. Con la elección, escribí su identificador en `mi-negocio/.activo` y usá el skill `inicio` para retomarlo.

### 4. Sumar un negocio nuevo

Usá el skill `diagnostico`. El negocio nuevo queda como activo; los demás quedan guardados como están.
