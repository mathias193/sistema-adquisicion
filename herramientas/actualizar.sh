#!/bin/bash
# Se ejecuta solo al abrir cada conversación: baja lo nuevo del sistema sin tocar mi-negocio/.
# Nunca frena la conversación: si no hay internet o algo falla, sigue con la versión que hay.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/..}" 2>/dev/null || exit 0
[ -d .git ] || exit 0
if [ "$(uname)" = "Darwin" ]; then xcode-select -p >/dev/null 2>&1 || exit 0; fi
command -v git >/dev/null 2>&1 || exit 0
export GIT_TERMINAL_PROMPT=0

antes=$(git rev-parse HEAD 2>/dev/null) || exit 0
git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=8 fetch -q origin main 2>/dev/null || exit 0
nuevo=$(git rev-parse origin/main 2>/dev/null) || exit 0
[ "$antes" = "$nuevo" ] && exit 0

# Si alguien tocó archivos del sistema, se guardan aparte (git stash) para no perderlos
if ! git diff --quiet || ! git diff --cached --quiet; then
  git stash push -q -m "cambios locales antes de actualizar $(date +%Y-%m-%d)" 2>/dev/null
fi
git merge -q --ff-only origin/main 2>/dev/null || git reset -q --hard origin/main 2>/dev/null || exit 0

echo "SISTEMA ACTUALIZADO. Contale a la persona en una sola línea, al principio, qué hay de nuevo (de NOVEDADES.md, solo lo último):"
awk '/^## /{n++} n==1' NOVEDADES.md 2>/dev/null | head -12
if git diff --name-only "$antes" "$nuevo" | grep -q -E "motor-video/package(-lock)?\.json|sistema\.py"; then
  echo "El editor de video cambió: si la persona ya lo tenía instalado, antes de editar el próximo video corré `bash herramientas/sistema.sh revisar` y, si falta algo, usá preparar-equipo."
fi
exit 0
