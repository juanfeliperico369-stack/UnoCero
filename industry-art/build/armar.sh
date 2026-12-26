#!/usr/bin/env bash
# Arma el juego desde cero, igual en cualquier máquina. Uso: build/armar.sh [carpeta de salida]
#   Sin carpeta: actualiza index.html y web/ y deja la edición de Pago en dist/industry-art-completo.html (no se guarda en git).
#   Con carpeta: no toca el repositorio; deja normal.html, completo.html y legible.html (el código sin aligerar, para leerlo).
# Necesita python3, node, playwright con Chromium y esbuild:  npm install --prefix ~/.ia-armar playwright esbuild && npx --prefix ~/.ia-armar playwright install chromium
set -euo pipefail
cd "$(dirname "$0")"
MOD="${IA_MODULOS:-$HOME/.ia-armar/node_modules}"
export NODE_PATH="$MOD:$(npm root -g):${NODE_PATH:-}"
node -e 'require("playwright");require("esbuild")' || { echo "Falta playwright o esbuild: mira la cabecera de armar.sh"; exit 1; }
BASE=../base/industry-art-1.6.6.html
export SITIO="${SITIO:-https://juanfeliperico369-stack.github.io/UnoCero/}"
if [ $# -gt 0 ]; then
  mkdir -p "$1"; D="$(cd "$1" && pwd)"
  python3 pulido_1_0.py "$BASE" "$D/normal.html" "$D/web" & a=$!
  PLAN=completo SITIO= python3 pulido_1_0.py "$BASE" "$D/completo.html" "$D/web-completo" & b=$!
  IA_LEGIBLE=1 python3 pulido_1_0.py "$BASE" "$D/legible.html" & c=$!
  wait $a; wait $b; wait $c
else
  mkdir -p ../dist
  python3 pulido_1_0.py "$BASE" ../index.html ../web & a=$!
  PLAN=completo SITIO= python3 pulido_1_0.py "$BASE" ../dist/industry-art-completo.html & b=$!
  wait $a; wait $b
fi
