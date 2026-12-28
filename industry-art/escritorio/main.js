// Industry Art para escritorio: una ventana con el juego, sin red y con el guardado en la carpeta del usuario.
const { app, BrowserWindow, Menu, session, shell, dialog } = require("electron");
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
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true, webviewTag: false, devTools: false },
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
