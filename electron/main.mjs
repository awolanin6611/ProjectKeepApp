import { app, BrowserWindow, shell } from "electron";
import { createServer } from "node:http";
import next from "next";

const LOCAL_PORT = 42873;
let serverInstance;

async function resolveStartUrl() {
  if (process.env.ELECTRON_URL) {
    return process.env.ELECTRON_URL;
  }

  const nextApp = next({
    dev: false,
    dir: app.getAppPath()
  });

  await nextApp.prepare();
  const handle = nextApp.getRequestHandler();

  await new Promise((resolve, reject) => {
    serverInstance = createServer((req, res) => handle(req, res));
    serverInstance.once("error", reject);
    serverInstance.listen(LOCAL_PORT, "127.0.0.1", () => resolve());
  });

  return `http://127.0.0.1:${LOCAL_PORT}`;
}

function createMainWindow(startUrl) {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 980,
    minHeight: 680,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(startUrl)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  void mainWindow.loadURL(startUrl);
}

app.whenReady().then(async () => {
  const startUrl = await resolveStartUrl();
  createMainWindow(startUrl);

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow(startUrl);
    }
  });
});

app.on("window-all-closed", () => {
  if (serverInstance) {
    serverInstance.close();
  }

  if (process.platform !== "darwin") {
    app.quit();
  }
});
