#!/usr/bin/env bash
# Arma los APK y AAB de Google Play desde el código de este repositorio. Uso: android/paquetes.sh <html normal> <html completo> <carpeta con keystore.properties y local.properties> <salida>
# Copia siempre android/proyecto antes de compilar y comprueba que el APK lleva ese código y ese HTML.
set -euo pipefail
P="$(cd "$(dirname "$0")/proyecto" && pwd)"; N=$(readlink -f "$1"); C=$(readlink -f "$2"); T=$(readlink -f "$3"); mkdir -p "$4"; O=$(readlink -f "$4")
[ "$T" != "$P" ] || { echo "Usa una carpeta de trabajo aparte"; exit 1; }
rm -rf "$T/app/src"; tar -C "$P" --exclude=.gradle --exclude=build --exclude=keystore.properties --exclude=local.properties -cf - . | tar -C "$T" -xf -
(cd "$T" && gradle -q -Pjuego="$N" -PjuegoCompleto="$C" :app:assembleNormalRelease :app:assembleCompletoRelease :app:bundleNormalRelease :app:bundleCompletoRelease)
V=$(sed -n "s/.*versionName '\(.*\)'.*/\1/p" "$P/app/build.gradle")
for e in normal completo; do
  s=$([ $e = normal ] && echo "" || echo "-completo"); h=$([ $e = normal ] && echo "$N" || echo "$C"); E=${e^}
  cp "$(ls "$T/app/build/outputs/apk/$e/release/"*.apk)" "$O/industry-art-$V$s.apk"; cp "$(ls "$T/app/build/outputs/bundle/${e}Release/"*.aab)" "$O/industry-art-$V$s.aab"; cp "$h" "$O/industry-art-$V$s.html"
  D=$(mktemp -d); unzip -qo "$O/industry-art-$V$s.apk" -d "$D"
  grep -aq likebook "$D"/classes*.dex && grep -aq fontScale "$D"/classes*.dex || { echo "FALLA: el APK no lleva el código nativo del repositorio"; exit 1; }
  A=$(find "$D/assets" -name index.html | head -1); cmp "$A" "$h"; rm -rf "$D"; echo "OK industry-art-$V$s"
done
