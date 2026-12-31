// Industry Art para escritorio: una ventana con el juego, sin red y con el guardado en la carpeta del usuario.
const { app, BrowserWindow, Menu, session, shell, dialog, ipcMain, screen, nativeImage } = require("electron");
const path = require("path"), fs = require("fs");
// La edición Completa busca el contenido «Moda y aparatos»: lo pone la tienda (o el zip del DLC) en una de estas carpetas
const PIDE = !!require("./package.json").dlc;
const tieneDlc = () => !PIDE || [process.resourcesPath, path.dirname(process.execPath), app.getPath("userData")].some((d) => fs.existsSync(path.join(d, "dlc", "moda-tech.json")));
app.setName("Industry Art");
if (!app.requestSingleInstanceLock()) app.quit();
let v = null;
app.on("second-instance", () => {
  if (!v) return;
  if (v.isMinimized()) v.restore();
  v.focus();
});
const TIENDAS = /^https:\/\/([a-z0-9-]+\.)*(google\.com|forms\.gle|discord\.gg|discord\.com|whatsapp\.com|instagram\.com|apple\.com|steampowered\.com|epicgames\.com|microsoft\.com|amazon\.com|github\.io|ko-fi\.com|paypal\.com|paypal\.me)\//;
app.whenReady().then(() => {
  // El juego es local: se corta cualquier petición a internet y cualquier permiso del sistema
  session.defaultSession.webRequest.onBeforeRequest((d, r) => r({ cancel: /^(https?|wss?|ftp):/.test(d.url) }));
  session.defaultSession.setPermissionRequestHandler((w, p, r) => r(p == "fullscreen" || p == "clipboard-sanitized-write"));
  Menu.setApplicationMenu(process.platform == "darwin" ? Menu.buildFromTemplate([{ role: "appMenu" }, { role: "editMenu" }, { role: "windowMenu" }]) : null);
  v = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 380,
    minHeight: 560,
    backgroundColor: "#15121d",
    title: "Industry Art",
    icon: path.join(__dirname, "icono.png"),
    show: false,
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true, webviewTag: false, devTools: false, preload: path.join(__dirname, "preload.js"), backgroundThrottling: false },
  });
  v.once("ready-to-show", () => v.show());
  // Prueba automática (solo con --prueba=<carpeta>; la usa la integración continua)
  const pr = process.argv.find((a) => a.startsWith("--prueba="));
  if (pr) v.webContents.once("did-finish-load", () => prueba(v, pr.slice(9)));
  v.webContents.on("will-navigate", (e, u) => {
    if (!u.startsWith("file:") && !u.startsWith("blob:")) e.preventDefault();
  });
  v.webContents.setWindowOpenHandler(({ url }) => {
    if (TIENDAS.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  v.webContents.on("before-input-event", (e, k) => {
    if (k.type != "keyDown") return;
    if (k.key == "F11" || (k.key == "Enter" && k.alt)) {
      v.setFullScreen(!v.isFullScreen());
      e.preventDefault();
    }
  });
  v.webContents.on("will-prevent-unload", (e) => e.preventDefault());
  v.webContents.on("render-process-gone", () => {
    dialog.showErrorBox("Industry Art", "El juego se cerró por un error. Tu partida guardada sigue ahí.\nThe game closed because of an error. Your saved game is still there.");
    app.quit();
  });
  barraPC(v);
  v.loadFile(path.join(__dirname, "index.html"), tieneDlc() ? {} : { query: { dlc: "0" } });
});
app.on("window-all-closed", () => app.quit());
async function prueba(v, d) {
  const foto = async (n) => fs.writeFileSync(path.join(d, n), (await v.webContents.capturePage()).toPNG()), ya = (ms) => new Promise((r) => setTimeout(r, ms));
  let r;
  try {
    await ya(4000);
    await foto("portada.png");
    r = await v.webContents.executeJavaScript(`(async () => {
      const r = { version: VERN, so: navigator.userAgent.match(/\\(([^)]*)/)[1] };
      act("rapida"); await new Promise((x) => setTimeout(x, 1500)); r.partida = !!S; try { cx(); } catch (e) {}
      const t = performance.now(); for (let i = 0; i < 12; i++) { act("adv", 1); try { cx(); } catch (e) {} } r.msSemana = Math.round((performance.now() - t) / 12);
      const s = SLOTS[SLOTS.length - 1], a = S.t; r.bytes = await guardar(s); r.recarga = (await cargarSlot(s)).t === a;
      irA(0, 0); r.talleres = HYOK; if (HYOK) { ACT.hynue("moda|1860"); await new Promise((x) => setTimeout(x, 900)); r.taller = !!document.querySelector("[class*=hy-]"); try { cx(); } catch (e) {} } r.errores = errLee9().map((e) => e.m); return r; })()`);
    await ya(1500);
    await foto("partida.png");
  } catch (e) {
    r = { error: String(e) };
  }
  fs.writeFileSync(path.join(d, "resultado.json"), JSON.stringify(r, null, 1));
  app.exit(r.partida && r.recarga && r.talleres === tieneDlc() && (!r.talleres || r.taller) && !r.errores.length ? 0 : 1);
}

// Modo barra de tareas (4.1): la ventana se vuelve una tira encima de la barra del sistema, siempre a la vista y sin
// robar el foco; en Windows, la miniatura del ícono trae botones para jugar sin abrir la ventana (+1 semana, +1 mes,
// chispazo, barra) y el ícono muestra el avance de la obra en curso.
const ICO = {"sem": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAh0lEQVR4nO3WMQ6AQAhE0cF4/ytjRUK1wsKEht+aOC/YCGzbFkhVlfXuJ4NgQMIADxkFGKILcgXwkFGAISqQMqAKaQN4yCjAEFEIBeAhowBDnCAvGyAicnpOvcDfOEC6QGTYar9AZhxovEB2uA1wO2yVPkF1HLi8QMewlb5A53g45j/hto33AewHSA3vFu/lAAAAAElFTkSuQmCC", "mes": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAiUlEQVR4nO2WQQpAIQhE9dP9r+xfCSFFTaltfOth5iEtIiqKwiAiEpm3fK8lhgKZElMBLUWK0fxSoC9GSpH8lkCkxLZAlAQkECEBC2ip1+M8EuiLb/NXAidYiXQBZmY3AVt2km+vhhX4Ap7jsID3OCQQMb4tEDVOtHiEkcPK9AIZ40Oy/4RF8Zwf8KdsAzkTF+AAAAAASUVORK5CYII=", "chi": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAjklEQVR4nO2XSw6AMAgFi8fpkTxgj+R16koXTaAtD4OknaWfMDxQY0obkHqdFbn/sBJxEXi6R1KIncDaAu3ctXsQN4G1Bbh5a/bAPQEauQh501EuYg32JPqRGZV5D3xRsAflQv9JQMJlByQkoV7BFvfHUCXAdTnbvVrAki2gFmjnrZk/JGDFFoAJ/2vmzg27mDTpkBS5VwAAAABJRU5ErkJggg==", "bar": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAT0lEQVR4nO2WMQ4AIAgDi/H/X8bJxBgcpcvdBksvHQgSgJk4h8zMtuCIkKTRFfhiVstt94O7ZXsDCCCAgF2gPESdJ9neANjhH0AAAQTAzgIBUhApDmBw3QAAAABJRU5ErkJggg=="};
function barraPC(v) {
  let antes = null, est = { p: 0, chispa: false, auto: false, t: "" };
  const img = (k) => nativeImage.createFromDataURL("data:image/png;base64," + ICO[k]);
  const manda = (a) => !v.isDestroyed() && v.webContents.send("ia-accion", a);
  const botones = () => {
    if (process.platform != "win32" || v.isDestroyed()) return;
    v.setThumbarButtons([
      { tooltip: "+1 semana", icon: img("sem"), click: () => manda("sem") },
      { tooltip: "+1 mes", icon: img("mes"), click: () => manda("mes") },
      { tooltip: est.chispa ? "¡Atrapa el chispazo!" : "Sin chispazo por ahora", icon: img("chi"), flags: est.chispa ? [] : ["disabled"], click: () => manda("chispa") },
      { tooltip: antes ? "Volver a la ventana" : "Modo barra de tareas", icon: img("bar"), click: () => manda("barra") },
    ]);
  };
  ipcMain.on("ia-estado", (e, o) => {
    if (e.sender !== v.webContents) return;
    const cambia = o.chispa != est.chispa;
    est = o;
    v.setProgressBar(o.p > 0 && o.p < 1 ? o.p : -1, { mode: o.auto ? "normal" : "paused" });
    if (o.t && antes) v.setTitle(o.t);
    if (cambia) botones();
    if (o.chispa && antes && !v.isFocused()) v.flashFrame(true);
  });
  ipcMain.on("ia-barra", (e, on) => {
    if (e.sender !== v.webContents) return;
    if (on && !antes) {
      antes = { b: v.getBounds(), max: v.isMaximized(), full: v.isFullScreen() };
      if (antes.full) v.setFullScreen(false);
      if (antes.max) v.unmaximize();
      const wa = screen.getDisplayMatching(v.getBounds()).workArea, alto = 132;
      v.setMinimumSize(320, 90);
      v.setAlwaysOnTop(true, "floating");
      v.setBounds({ x: wa.x, y: wa.y + wa.height - alto, width: wa.width, height: alto });
      v.setFocusable(true);
    } else if (!on && antes) {
      v.setAlwaysOnTop(false);
      v.setMinimumSize(380, 560);
      v.setBounds(antes.b);
      if (antes.max) v.maximize();
      if (antes.full) v.setFullScreen(true);
      v.setTitle("Industry Art");
      antes = null;
    }
    botones();
  });
  v.once("ready-to-show", botones);
  v.on("focus", () => v.flashFrame(false));
}
