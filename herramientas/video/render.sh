#!/usr/bin/env bash
# Renderiza y masteriza un video ya armado.
# Uso: bash herramientas/video/render.sh <carpeta-del-video> [nombre-final]
# Necesita <carpeta>/trabajo/props.json (lo deja armar.py). Deja el final en <carpeta>/salida/.
set -e
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
BASE="$(cd "$1" && pwd)"; NOMBRE="${2:-$(basename "$BASE")}"
TRA="$BASE/trabajo"; SAL="$BASE/salida"; mkdir -p "$SAL"
[ -f "$TRA/props.json" ] || { echo "Falta trabajo/props.json: correr armar.py primero"; exit 1; }
rm -rf "$TRA/sonidos"; cp -R "$RAIZ/motor-video/sonidos" "$TRA/sonidos"
cd "$RAIZ/motor-video"
npx remotion render src/index.ts video "$TRA/render.mp4" --public-dir="$TRA" --props="$TRA/props.json" \
  --codec=h264 --crf=17 --audio-bitrate=320k --concurrency=50% --log=error
# volumen estándar de redes: -14 LUFS, pico -1 dB, en dos pasadas
m=$(ffmpeg -hide_banner -i "$TRA/render.mp4" -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
v() { echo "$m" | grep "\"$1\"" | grep -oE '[-0-9.]+' | head -1; }
ffmpeg -v error -y -i "$TRA/render.mp4" -c:v copy \
  -af "loudnorm=I=-14:TP=-1:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000" \
  -c:a aac -b:a 320k -movflags +faststart "$SAL/$NOMBRE.mp4"
# hoja de contactos para revisar de un vistazo (un cuadro cada 2 s)
ffmpeg -v error -y -i "$SAL/$NOMBRE.mp4" -vf "fps=1/2,scale=216:-1,tile=6x5" -frames:v 1 -update 1 "$TRA/hoja.jpg"
ffmpeg -hide_banner -i "$SAL/$NOMBRE.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tr -s ' '
echo "LISTO: $SAL/$NOMBRE.mp4"
