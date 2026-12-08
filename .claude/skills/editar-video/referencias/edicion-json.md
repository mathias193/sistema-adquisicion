# edicion.json: el formato

Va en la carpeta del video. Todo lo que no es `frases` pasa tal cual al motor.

```json
{
  "frases": [
    {"n": 3, "bloque": "no"},
    {"n": 4},
    {"n": 9, "bloque": "si"},
    {"toma": 2, "desde": 41.20, "hasta": 44.85}
  ],
  "bloques": [
    {"id": "no", "tono": "no", "etiqueta": "No hagas esto", "clave": ["publicar", "todos"]},
    {"id": "si", "tono": "si", "etiqueta": "Hacé esto", "clave": ["filtrar"]}
  ],
  "claves": ["clientes", "presupuesto", "WhatsApp", "filtrar"],
  "graficos": [
    {"tipo": "dato", "desde": {"palabra": "setenta"}, "hasta": {"palabra": "consultas", "fin": true, "mas": 0.6},
     "numero": 70, "sufijo": "%", "texto": "de las consultas no puede pagar", "tono": "no"}
  ],
  "efectos": [{"palabra": "nunca", "sonido": "impacto_b", "vol": 0.3}],
  "cierre": "El que filtra antes, vende más.",
  "cierreDesde": {"palabra": "filtra"},
  "cta": {"antes": "Escribinos por", "resaltado": "WhatsApp", "icono": "whatsapp"},
  "marca": {"acento": "#3FD0FF", "acento2": "#1F7BFF"},
  "marcaAgua": {"x": 915, "y": 1750, "w": 170, "h": 145}
}
```

## frases
- `{"n": N}`: número de `trabajo/frases.txt`. O un tramo a mano: `{"toma", "desde", "hasta"}` en segundos.
- `bloque` se hereda de la frase anterior; la primera toma el primer bloque.
- Si el corte automático cae encima de otra palabra (pasa cuando dos frases van pegadas, sin pausa), mirá el volumen alrededor y cortá a mano con `{"toma", "desde", "hasta", "exacto": true}`: corta justo en esos segundos. Los tiempos de la transcripción pueden estar corridos 0,1 s; el silencio real es donde el volumen baja a -45 dB o menos.

## correcciones
`{"me di": "medí", "en Meta": "Meta"}`: arregla en los subtítulos palabras que la transcripción escuchó mal. Puede unir o separar palabras y conserva el signo final. Revisá frases.txt antes de armar: nombres propios, marcas y palabras pegadas son los errores típicos.

## bloques
- `tono`: `no` (frío, tachado y cruz en el titular), `si` (cálido, tilde) o `neutro`.
- `etiqueta`: píldora arriba durante el bloque. `null` para ninguna.
- `titular`: la primera frase del bloque sale grande palabra por palabra. `false` para apagarlo.
- `clave`: palabras del titular que van con degradé (y tachadas si el tono es `no`).
- Un solo bloque neutro sin etiqueta: video simple (gancho + desarrollo + llamado).

## Referencias a palabras (Ref)
`{"palabra": "setenta", "n": 0, "fin": false, "mas": 0}`: la n-ésima vez (desde 0) que aparece esa palabra en el video ya cortado; `fin` toma el final de la palabra; `mas` suma segundos. Se compara sin tildes ni signos.

## Paneles (`graficos`)
Todos llevan `tipo`, `desde`, `hasta` (Ref) y opcional `tono`. Duran como mínimo 2 s. Íconos posibles: check, x, persona, reloj, calendario, chat, megafono, filtro, puerta, grafico, plata, estrella, casa, diente, telefono, link, flecha, alerta, objetivo, rayo.

| tipo | campos | para qué |
|---|---|---|
| `dato` | numero, prefijo, sufijo, decimales, antes, despues, texto, fuente, contar (false para no animar), en (Ref) | un número que impacta |
| `comparacion` | izq y der `{rotulo, texto, icono}`, tachar (Ref), resaltar (Ref) | antes/después, mal/bien |
| `lista` | titulo, items `[{texto, icono, en}]` | pasos o errores; cada ítem entra en su palabra |
| `iconos` | cantidad, icono, rotulo, texto, filtro `{en, quedan}` | "de 10 que escriben, 2 compran" |
| `chat` | rotulo, hora, mensajes `[{texto, de: "cliente"/"negocio", en}]` | cómo responder un mensaje |
| `imagen` | src (archivo en `trabajo/img/`), ajuste (cover/contain), texto | captura, foto del producto o del local |
| `frase` | texto, rotulo, icono | una idea que tiene que quedar escrita |

## Sonidos (`efectos`)
check, contador, error, impacto, musica_no, musica_si, notif, pop, reloj, riser, swipe, whoosh; cada uno con `_a` y `_b`. Los de base (gancho, transición, tachado, placa, paneles, pop en palabras clave) ya están: `efectos` es solo para acentos extra. Un `impacto` además hace un golpe de cámara.

## Otros
- `cta: null`: sin placa final (termina con la voz).
- `musica: false`: sin música.
- `zoom: {"abierto": 1.21, "cerrado": 1.39}`: los dos encuadres que se alternan. Si la cara está muy cerca de cámara, bajalos (1.1 / 1.25).
- `caras: {"1": {"x": 540, "y": 760}}`: solo si cara.json falló.
