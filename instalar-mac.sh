#!/bin/bash
# Instalador del Sistema de Adquisición · Rostagnol Media (Mac)
# Se usa una sola vez. Después el sistema se actualiza solo cada vez que lo abrís.
REPO="https://github.com/mathias193/sistema-adquisicion.git"
DESTINO="$HOME/Documents/Sistema de Adquisicion"

echo ""
echo "  Sistema de Adquisición · Rostagnol Media"
echo "  ----------------------------------------"
echo ""

# 1. Git (viene con las herramientas de Apple)
if ! xcode-select -p >/dev/null 2>&1; then
  echo "  Primero hay que instalar una herramienta de Apple (es gratis)."
  echo "  Se va a abrir una ventana: tocá \"Instalar\" y esperá a que termine."
  echo "  Cuando termine, volvé a pegar la misma línea de instalación."
  xcode-select --install >/dev/null 2>&1
  exit 0
fi

# 2. Bajar el sistema (o actualizarlo si ya estaba)
if [ -d "$DESTINO/.git" ]; then
  echo "  Ya lo tenías instalado. Actualizando..."
  git -C "$DESTINO" pull -q --ff-only origin main && echo "  Listo, actualizado."
else
  echo "  Bajando el sistema..."
  git clone -q "$REPO" "$DESTINO" || { echo ""; echo "  No se pudo bajar. Revisá tu internet y volvé a intentar."; exit 1; }
  echo "  Listo."
fi

echo ""
echo "  Quedó en: Documentos > Sistema de Adquisicion"
echo ""
echo "  Ahora:"
echo "  1. Abrí la app de Claude."
echo "  2. Entrá en la pestaña \"Code\" y elegí la carpeta \"Sistema de Adquisicion\"."
echo "  3. Escribí: hola"
echo ""
echo "  De acá en adelante se actualiza solo. No tenés que volver a instalar nada."
echo ""
open "$DESTINO" 2>/dev/null
