#!/usr/bin/env bash
# Revisa qué programas hay en esta computadora (Mac) para el Sistema de Adquisición.
# No instala nada: solo informa. Cada línea: OK | FALTA <qué> <para qué>
cd "$(dirname "$0")/.."
ok(){ echo "OK $1"; }; falta(){ echo "FALTA $1 · $2"; }

[ "$(uname -s)" = "Darwin" ] || { echo "SISTEMA $(uname -s) (no es Mac: seguir las indicaciones para Windows)"; exit 0; }
echo "SISTEMA Mac $(sw_vers -productVersion) $(uname -m)"
FREE=$(df -g . | awk 'NR==2{print $4}'); echo "ESPACIO ${FREE} GB libres"

command -v brew >/dev/null 2>&1 && ok "homebrew" || falta "homebrew" "instalador de programas para Mac"
command -v ffmpeg >/dev/null 2>&1 && ok "ffmpeg" || falta "ffmpeg" "cortar, unir y medir audio y video"
if command -v node >/dev/null 2>&1; then
  v=$(node -v | sed 's/v//; s/\..*//'); [ "$v" -ge 18 ] && ok "node $(node -v)" || falta "node" "versión $(node -v) muy vieja, hace falta 18 o más (motor de edición)"
else falta "node" "motor de edición de video"; fi
PY=""
for c in python3.13 python3.12 python3.11 python3.10 python3; do command -v $c >/dev/null 2>&1 && $c -c "import sys; sys.exit(sys.version_info < (3,9))" 2>/dev/null && { PY=$c; break; }; done
[ -n "$PY" ] && ok "python $($PY --version 2>&1 | cut -d' ' -f2)" || falta "python" "transcribir los videos (hace falta 3.9 o más)"
[ -x herramientas/.venv/bin/python ] && herramientas/.venv/bin/python -c "import faster_whisper, cv2" 2>/dev/null && ok "transcriptor" || falta "transcriptor" "pasa la voz a texto palabra por palabra"
[ -d herramientas/motor-video/node_modules/remotion ] && ok "motor-video" || falta "motor-video" "arma la edición (gráficos, subtítulos, efectos)"
