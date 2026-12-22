#!/usr/bin/env bash
# Arma las dos ediciones de INDUSTRY ART en un solo paso:
#   dist/INDUSTRY_ART.html          Edición Original   + dist/web/          (versión web)
#   dist/INDUSTRY_ART_Estudio.html  Edición Estudio    + dist/web-estudio/  (versión web)
# Requiere Python 3 y Node con Playwright (Chromium): el pulido captura los diccionarios y dibuja los íconos.
set -euo pipefail
cd "$(dirname "$0")/.."
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
export VERN="${VERN:-1.1}"
OUT=dist/.base.html python3 tools/build.py
node --check dist/.code.js
python3 tools/pulido.py dist/.base.html dist/INDUSTRY_ART.html dist/web
ED=estudio OUT=dist/.base-estudio.html python3 tools/build.py
python3 tools/pulido.py dist/.base-estudio.html dist/INDUSTRY_ART_Estudio.html dist/web-estudio
rm -f dist/.base*.html dist/*.etapaA.html
sha256sum dist/INDUSTRY_ART.html dist/INDUSTRY_ART_Estudio.html
