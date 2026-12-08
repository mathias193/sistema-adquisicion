#!/usr/bin/env bash
# Genera las imágenes de un carrusel o de historias.
# Uso: bash herramientas/imagenes/render.sh <carpeta-de-la-pieza>
# Lee <carpeta>/pieza.json; las fotos van en <carpeta>/img/. Deja lamina-01.png, lamina-02.png... en <carpeta>/salida/.
set -e
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
BASE="$(cd "$1" && pwd)"
[ -f "$BASE/pieza.json" ] || { echo "Falta pieza.json"; exit 1; }
mkdir -p "$BASE/img"; rm -rf "$BASE/salida" "$BASE/_cuadros"; mkdir -p "$BASE/salida"
cd "$RAIZ/motor-video"
npx remotion render src/index.ts pieza "$BASE/_cuadros" --sequence --image-format=png --public-dir="$BASE" --props="$BASE/pieza.json" --log=error
i=1; for f in $(ls "$BASE/_cuadros" | sort -V); do cp "$BASE/_cuadros/$f" "$BASE/salida/$(printf 'lamina-%02d.png' $i)"; i=$((i+1)); done
rm -rf "$BASE/_cuadros"
ls "$BASE/salida"
echo "LISTO: $BASE/salida"
