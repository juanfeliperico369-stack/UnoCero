# Seguridad de INDUSTRY ART

## Qué protege el juego

- **Sin conexión.** El juego no envía ni recibe datos. La página trae una política de contenido (Content-Security-Policy) que solo permite su propio código y recursos `data:`/`blob:`. Bloquea conexiones, marcos, formularios y scripts externos.
- **App de Android.**
  - Carga el juego desde sus propios archivos (`https://appassets.androidplatform.net`).
  - Corta en el WebView cualquier pedido a otro sitio (responde 403).
  - Abre afuera solo los enlaces `https` o `mailto` que el jugador toca.
  - No permite tráfico sin cifrar, acceso a archivos por URL, contenido mixto, geolocalización ni depuración remota.
  - No tiene anuncios, rastreadores, cuentas ni compras.
- **Partidas.** Se guardan solo en el dispositivo (almacenamiento local del navegador o de la app). Exportarlas o importarlas es siempre una acción del jugador.
- **Puente con Android.** Expone solo tres funciones: guardar un archivo en Descargas, guardar un archivo en base64 e imprimir. Ninguna lee datos del teléfono.

## Llave de firma

- La llave (`.jks`) y su contraseña **nunca** van al repositorio. El `.gitignore` bloquea llaves, certificados, `.env` y archivos de contraseñas.
- `tools/android.sh` ya no trae contraseña por defecto: la toma de `KSPASS` o de un archivo indicado en `KSPASSFILE`.
- Guarda la llave y su contraseña en dos lugares seguros y separados, por ejemplo un gestor de contraseñas y una memoria USB cifrada.
  - Si se pierde la llave de subida de Google Play, se pide un cambio de llave en Play Console.
  - Si se pierde la llave de una app que se instala fuera de la tienda, los usuarios tienen que desinstalar e instalar de nuevo. Antes deben exportar su partida.

## Repositorio

- Secret scanning y push protection de GitHub están activos.
- Recomendado (lo hace el dueño en Settings):
  1. Activar *Private vulnerability reporting*.
  2. Proteger la rama `main` contra borrado y `force-push`.
  3. Exigir verificación en dos pasos en la cuenta.
  4. Considerar hacer el repositorio privado mientras no se publique. Hoy el código se ve en público. La licencia (`LICENSE`) reserva todos los derechos, pero cualquiera puede leerlo.

## Reportar un problema

Abre un aviso privado de seguridad en GitHub (pestaña *Security* → *Report a vulnerability*). No publiques el detalle en un issue abierto.
