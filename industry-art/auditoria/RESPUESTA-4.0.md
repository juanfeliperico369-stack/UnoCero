# Respuesta a la auditoría de la 3.2.2

Qué pasó con cada hallazgo en la 4.0.0 (28‑dic‑2026). La auditoría avisó que no cubrió todo: 25 elementos revisados, 256 por encima y 137 pendientes. Por eso conviene auditar otra vez.

| Hallazgo | Estado | Qué se hizo |
|---|---|---|
| H‑001 y H‑025 · Idiomas en beta | Parcial | Botones y frases principales corregidos, talleres traducidos aparte y prueba nueva (`build/pruebas/idiomas.js`). Siguen en beta: ningún hablante nativo los ha leído |
| H‑002 y H‑003 · 1925 como hoy | Arreglado en partidas nuevas | Costos e ingresos del cine por década (`build/seguro/economia_4_0.js`). Las partidas viejas no cambian |
| H‑004 · Partidas largas lentas | Parcial | En una partida de 90 años, la semana pasó de 13,9 a 8,8 ms (mediana) y el guardado de 9,93 a 8,97 MB. En la 4.0.1: 200 años seguidos (1900 a 2100) sin errores, con la semana en 20 ms y 10,7 MB al final; y donde guardar tarda, el juego guarda cada tres meses y al salir, en vez de cada mes. Falta un teléfono real: con el procesador frenado seis veces, cada guardado de una partida de 85 años tarda unos 2 s |
| H‑005 · Sin riesgo real | Parcial | Ser grande cuesta más cada mes, según la dificultad. En la 4.0.1 pesa más desde 60 obras típicas: el estilo agresivo termina 80 años con 85 obras típicas en caja y no con 115. Sigue sin haber peligro serio de quiebra para quien juega bien; subirlo es decisión con jugadores |
| H‑006 · Español dentro del inglés | Arreglado | 595 frases traducidas |
| H‑007 · Mucho formulario | Arreglado | Modo fácil de tres decisiones: de 217 botones a unos 27 |
| H‑008 a H‑012 | Arreglado | Privacidad, tamaño de letra, consumo en reposo, validación de partidas y lectores de pantalla |
| H‑013 · Pruebas frágiles | Arreglado | Las compras se prueban por `localhost` y las esperas son por estado |
| H‑014 a H‑016 | Arreglado | Rótulos, límites de la sala y la Catrina |
| H‑017 · Repositorio público | **Del autor** | Falta crear el repositorio privado |
| H‑018 · Casino y edad | Arreglado | El casino solo va en la edición Completa |
| H‑019 y H‑020 | Arreglado | El aviso ya no tapa botones; dos datos corregidos |
| H‑021 · Biblia y relevo viejos | Arreglado | `RELEVO.md` reescrito y `BIBLIA.md` al día |
| H‑022 · Código ajeno en paquetes y sala | Arreglado | Todo lo que entra se limpia y se valida |
| H‑023 · Llave «perdida» | Arreglado | La llave que firma es la original, `FC:F2:B8:2F…`, y está en poder del autor. Los documentos se corrigieron |
| H‑024 · AdMob de prueba | **Del autor** | Faltan sus dos identificadores |
| H‑026 · Derechos de otra versión | Arreglado | Declaración, logo y ruta del archivo al día |
| H‑027 · Texto de tienda | Arreglado | Un texto por tienda en `TEXTOS-LISTOS.md` |
| H‑028 y H‑029 | Arreglado | Datos de la sala y enlaces externos |
| H‑030 · Manifiesto de iPhone | Arreglado | `ios/IndustryArt/PrivacyInfo.xcprivacy` |
| H‑031 · Volumen | Arreglado | Siete piezas bajadas; falta oírlas en teléfonos |
