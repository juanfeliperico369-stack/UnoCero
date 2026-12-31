// Puente mínimo entre el juego y la ventana (4.1): modo barra de tareas, progreso en el ícono y botones de la miniatura.
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("iaPC", {
  barra: (on) => ipcRenderer.send("ia-barra", !!on),
  estado: (o) => ipcRenderer.send("ia-estado", { p: +o.p || 0, chispa: !!o.chispa, auto: !!o.auto, t: String(o.t || "").slice(0, 120) }),
  alAccion: (f) => ipcRenderer.on("ia-accion", (e, a) => typeof a == "string" && /^[a-z]{2,8}$/.test(a) && f(a)),
});
