# Industry Art 3.2.2 · Resumen de la auditoría (26-12-2026)

**Veredicto:** obra ambiciosa y con identidad, estable en las pruebas, pero **no está lista para lanzarse**. Primero dos cosas urgentes (seguridad y llave de firma); después, 2–3 semanas de arreglos para salir en español.

**No es una auditoría al 100 %** (ver «Lo que falta» en `BITACORA.md` y `COBERTURA.csv`).

## Lo más grave
1. Un paquete importado o un participante de la sala LAN puede ejecutar código en tu juego (H-022).
2. Todo se firma con una llave que tus documentos dan por perdida (H-023).
3. Idiomas beta con botones absurdos, líneas vacías y nombres perdidos (H-001, H-025).
4. 1925 se comporta como hoy (H-002, H-003).
5. Partidas largas lentas (H-004) y sin tensión (H-005).
6. El repositorio es público aunque el relevo pide lo contrario (H-017).

## Lo más valioso
La Ruta y sus cinemáticas · la identidad visual · seis siglos y seis medios en un solo archivo sin red · guardado que aguanta basura y disco lleno · sin llaves en el historial · las partidas de la 1.0 y la 1.6.6 abren bien · las pruebas del proyecto pasan.

## Qué hacer mañana
1. Comprobar qué llave de firma tienes y hacerle dos copias.
2. Cerrar el hueco de código (H-022).
3. Pasar el repositorio a privado.
4. Ocultar los siete idiomas beta.

## Notas (0–10; 5 = juego normal de tienda)
| Criterio | Nota | Por qué · para subir 2 |
|---|---|---|
| Jugabilidad | 5 | mucho formulario · modo de tres decisiones |
| Profundidad | 7 | muchos sistemas · que se afecten entre sí |
| Claridad | 4 | pantallas de 14 alturas · ocultar lo avanzado |
| Equilibrio | 3 | sin riesgo · H-005 |
| Historia | 7 | La Ruta · que reaccione a tus obras |
| Verosimilitud | 4 | anacronismos · H-002, H-003 |
| Código | 4 | 319 reasignaciones · consolidar capas |
| Rendimiento | 5 | bien al inicio, mal tarde · H-004 |
| Estabilidad | 8 | sin errores en las partidas simuladas · probar en teléfonos |
| Seguridad | 4 | antes puse 7; bajó por H-022 · cerrarlo y validar lo que entra |
| Idiomas | 3 | H-001, H-006, H-025 · ocultar y revisar |
| Arte | 7 | voz propia · unificar oficina y cómic |
| Música | sin nota | la medí, no la escuché |
| Interfaz | 4 | recargada · jerarquía y aire |
| Accesibilidad | 4 | hay opciones; faltan avisos y letra del sistema |
| Originalidad | 7 | la combinación no la encontré en otro |
| Posibilidad comercial | 3 | nicho sin audiencia propia · público probado y foco |

**¿Lanzarlo ya?** No. La web, para 20 personas de confianza, sí, avisándoles que no importen paquetes ajenos.

**Aviso:** este repositorio es público; quien lo visite puede leer estos hallazgos.
