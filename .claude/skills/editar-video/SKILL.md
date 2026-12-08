---
name: editar-video
description: Edita completo el video que grabó la persona (con teleprompter o como sea), con la edición de Rostagnol Media: cortes limpios, la mejor toma de cada frase, cámara con zoom y movimiento, titular del gancho, subtítulos palabra por palabra, paneles con datos, música, sonidos, placa final y audio al volumen de redes. Usar cuando la persona diga "te paso el video", "editame esto", "ya grabé", comparta un archivo de video, o cuando un paso del recorrido (reels, anuncios) llegue a la edición.
---

# Editar video

La persona graba. Vos editás todo. Nunca le pidas que edite, que use otra app ni que corte nada.

## 0. Equipo

Corré `bash herramientas/revisar-equipo.sh`. Si algo dice FALTA, usá el skill `preparar-equipo` antes de seguir (con su OK). La primera vez tarda: avisalo.

## 1. Recibir el material

- Pedí el video crudo, tal como salió del celular (de BIGVU o de la cámara). Puede ser uno o varios archivos: cada uno es una toma.
- Si la persona no sabe cómo pasarlo: que lo mande por AirDrop, WhatsApp Web (descargar el archivo) o Google Drive, y que te diga dónde quedó. Vos lo buscás (Descargas, Escritorio) y lo copiás.
- Creá la carpeta `mi-negocio/{negocio}/entregas/contenido/videos/{fecha}-{tema}/material/` y copiá ahí los videos (copiá, nunca muevas ni borres el original).
- Buscá el guion que se usó en `entregas/contenido/` o `entregas/anuncios/`. Si existe, es la referencia de qué frases van.

## 2. Preparar

Avisá: `Próximo paso: transcribir y preparar el video. Tarda unos minutos.`

```
herramientas/.venv/bin/python herramientas/video/preparar.py <carpeta-del-video>
```

Después mirá:
- `trabajo/frases.txt`: todas las frases numeradas, con toma y tiempos. Las repetidas (la persona se equivocó y repitió) aparecen varias veces.
- `trabajo/muestra_tN.jpg` (leé las imágenes): encuadre, luz, y **si hay marca de agua** (BIGVU gratis deja un logo, casi siempre abajo a la derecha). Si la hay, estimá su rectángulo en px del cuadro 1080x1920 y ponelo en `marcaAgua` con 20 px de margen de cada lado.
- `trabajo/cara.json`: si una toma dice `muestras: 0`, la cara no se encontró: mirá la muestra y poné `caras` a mano.

Si el video tiene un problema que la edición no arregla (audio inaudible, cara fuera de cuadro, grabado horizontal con la persona en un costado), decíselo con una indicación concreta para regrabar, y ofrecé editar igual lo que se pueda.

## 3. Decidir la edición

Esto es criterio, no mecánica. Leé `referencias/criterio.md` y `referencias/edicion-json.md` de este skill.

1. **Elegí las frases.** De cada frase repetida, la última toma completa y sin trabas suele ser la buena. Sacá muletillas largas, arranques en falso y "¿ya está grabando?". Seguí el orden del guion.
2. **Bloques.** Si el guion tiene partes (por ejemplo "lo que no hay que hacer" y "lo que sí"), cada parte es un bloque con su etiqueta y su tono. Si es un solo mensaje, un solo bloque neutro.
3. **Palabras clave** (`claves`): 6 a 12 palabras que cargan el mensaje. Se resaltan en los subtítulos.
4. **Paneles** (`graficos`): 2 a 4 en un video de 60 s. Solo donde un número, una comparación o una lista ayuda a entender. Nunca uno encima del otro.
5. **Cierre y placa:** `cierre` con la idea final, `cta` con la acción (WhatsApp, link, llamada) según cómo vende el negocio (ficha.md).
6. **Colores** (`marca`): si la ficha tiene colores de la marca, usalos en `acento`/`acento2`. Si no, los de base.

Escribí `edicion.json` en la carpeta del video.

## 4. Armar y renderizar

```
herramientas/.venv/bin/python herramientas/video/armar.py <carpeta-del-video>
bash herramientas/video/render.sh <carpeta-del-video> <nombre-final>
```

`armar.py` imprime cada corte con su nivel de ruido: si un corte cae con más de -40 dB, revisá esa frase (puede haber quedado una palabra mordida). Si el render falla porque no encuentra una palabra, corregí el `palabra`/`n` en edicion.json.

## 5. Revisar antes de mostrar

- Mirá `trabajo/hoja.jpg`: que no se vea la marca de agua en ningún cuadro, que la cara no quede cortada, que ningún texto pise la cara ni salga de la pantalla.
- Volumen: el render informa `I:` cerca de -14 LUFS.
- Si algo está mal, corregí y renderizá de nuevo. La persona ve solo la versión buena.

## 6. Entregar

```
Listo: tu video quedó en mi-negocio/{negocio}/entregas/contenido/videos/{carpeta}/salida/{nombre}.mp4
Dura 58 s. Corté 14 repeticiones y dejé la mejor toma de cada frase.

1. Aprobar
2. Quiero ajustar algo (decime qué: una frase, un texto, la música)
```

Abrilo para que lo vea (`open <archivo>`). Con la aprobación: anotá en `recorrido.md` y ofrecé el siguiente paso que corresponda (programarlo en Metricool si está conectado, o usarlo en un anuncio). Publicar o programar, siempre con su "sí".

## Ajustes típicos

- "Sacá esta frase" / "dejá la otra toma": cambiá `frases`, volvé a correr armar y render.
- "Cambiá el texto de X": es el `cierre`, `cta`, `etiqueta` o un panel.
- "Más corto": sacá frases de relleno, nunca el gancho ni el cierre.
- "Sin música": `"musica": false`.
