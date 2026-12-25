// Industry Art para escritorio: una ventana con el juego, sin red y con el guardado en la carpeta del usuario.
const { app, BrowserWindow, Menu, session, shell, dialog } = require("electron");
const path = require("path");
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
  v.loadFile(path.join(__dirname, "index.html"));
});
app.on("window-all-closed", () => app.quit());
