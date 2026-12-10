---
name: panel
description: Abre la oficina, la pantalla donde la persona ve a su equipo trabajando, lo que sigue, su camino, todo lo entregado (textos, imágenes, videos, página, anuncios) y los datos de su negocio. Usar cuando la persona diga "mostrame todo", "la oficina", "el panel", "qué hicimos", "dónde está lo que armamos".
---

# La oficina

1. Corré `bash herramientas/sistema.sh panel --abrir`. Se abre en su navegador.
2. Decile en una línea qué hay: "Esta es tu oficina. Llevamos 4 de 13 pasos. Arriba ves lo que sigue."

Se actualiza sola al terminar cada respuesta y muestra en vivo quién está trabajando. No hace falta volver a abrirla ni avisar.

Si falla, seguí con el trabajo: la oficina nunca lo frena.

**De dónde salen los datos** (respetá estos formatos):
- El camino: la tabla de `recorrido.md`. Estado: `hecho`, `en curso`, `esperando {qué}` o `pendiente`.
- "Esto te toca a vos": los renglones de "Pendientes de la persona" en `recorrido.md`. Cortos, en simple, una acción cada uno. Cuando lo hace, borrá el renglón.
- El título de cada entrega: el primer título (`# `) del archivo. Que se entienda sin saber nada: "Qué contestar por WhatsApp", no "guion-venta-v2".
