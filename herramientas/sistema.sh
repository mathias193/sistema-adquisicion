#!/usr/bin/env bash
# Puerta única a las herramientas, igual en Mac y en Windows (Git Bash).
# Uso: bash herramientas/sistema.sh <revisar|instalar|preparar|armar|render|imagenes|panel|copiar|abrir|clave|anuncios> ...
# Busca un Python que sirva (3.9 o más) y le pasa el pedido a sistema.py.
AQUI="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PYTHONUTF8=1 PYTHONIOENCODING=utf-8
sirve() { "$@" -c 'import sys; sys.exit(sys.version_info < (3,9))' >/dev/null 2>&1; }
WIN=0; case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) WIN=1;; esac
if [ "$WIN" = 1 ]; then
  sirve py -3 && exec py -3 "$(cygpath -w "$AQUI/sistema.py")" "$@"
  for c in "$(cygpath -u "${LOCALAPPDATA:-C:/}")"/Programs/Python/Python3*/python.exe "/c/Program Files"/Python3*/python.exe python python3; do
    sirve "$c" && exec "$c" "$(cygpath -w "$AQUI/sistema.py")" "$@"
  done
else
  # En Mac sin las herramientas de Apple, python3 abre una ventana: no llamarlo
  for c in python3.13 python3.12 python3.11 python3.10 /opt/homebrew/bin/python3 /usr/local/bin/python3; do
    sirve "$c" && exec "$c" "$AQUI/sistema.py" "$@"
  done
  if [ "$(uname -s)" != "Darwin" ] || xcode-select -p >/dev/null 2>&1; then
    sirve python3 && exec python3 "$AQUI/sistema.py" "$@"
  fi
fi
echo "FALTA python · hace falta para todas las herramientas (ver el skill preparar-equipo)"
exit 3
