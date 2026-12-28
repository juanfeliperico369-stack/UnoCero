#!/usr/bin/env bash
# Todas las pruebas, en paralelo (unos 3 minutos). Uso: build/comprobar.sh [carpeta para los registros]
# Al final imprime una línea por prueba. Los registros completos quedan en la carpeta.
cd "$(dirname "$0")/pruebas"
MOD="${IA_MODULOS:-$HOME/.ia-armar/node_modules}"; export NODE_PATH="$MOD:$(npm root -g):${NODE_PATH:-}"
R="${1:-$(mktemp -d)}"; mkdir -p "$R"; R="$(cd "$R" && pwd)"; J="$(cd ../.. && pwd)/index.html"
corre() { n=$1; shift; timeout 280 "$@" > "$R/$n.txt" 2>&1; echo $? > "$R/$n.fin"; }
export QA="$PWD/qa_bot_r.js" SAL="$R"
corre pantallas node pantallas.js & corre pantallas-barras node pantallas.js ins & corre aplicacion node aplicacion.js & wait
for i in es en fr pt; do corre "juego-$i" node tofi.js "$J" $i & done; wait
corre botones node fuzz_w.js "$J" "$R/botones-detalle.txt" & corre cinematicas node cine.js "$J" & corre musica node musica.js 0 99 & corre compras node compras.js "$J" & corre talleres node talleres.js "$J" & corre idiomas node idiomas.js "$J" & wait
for f in "$R"/*.fin; do n=$(basename "$f" .fin); echo "$( [ "$(cat "$f")" = 0 ] && echo TERMINÓ || echo FALLÓ )  $n  $(tail -1 "$R/$n.txt" | cut -c1-120)"; done
echo "Registros: $R (léelos: «terminó» no siempre significa sin errores)"
