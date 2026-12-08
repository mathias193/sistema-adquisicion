#!/usr/bin/env bash
# Instala lo que falta para editar video en Mac. Se corre solo con el OK de la persona.
# Homebrew, si falta, lo instala la persona (pide la contraseña de la Mac): ver el skill preparar-equipo.
set -e
cd "$(dirname "$0")/.."
command -v brew >/dev/null 2>&1 || { echo "FALTA homebrew: instalarlo primero"; exit 1; }
for p in ffmpeg node; do command -v $p >/dev/null 2>&1 || brew install $p; done
PY=""
for c in python3.13 python3.12 python3.11 python3.10 python3; do command -v $c >/dev/null 2>&1 && $c -c "import sys; sys.exit(sys.version_info < (3,9))" 2>/dev/null && { PY=$c; break; }; done
[ -n "$PY" ] || { brew install python@3.12; PY=python3.12; }
[ -x herramientas/.venv/bin/python ] || $PY -m venv herramientas/.venv
herramientas/.venv/bin/python -m pip install -q --upgrade pip
herramientas/.venv/bin/python -m pip install -q "faster-whisper>=1.0.3" numpy "opencv-python-headless<5"
(cd herramientas/motor-video && npm install --silent --no-fund --no-audit)
echo "LISTO"
