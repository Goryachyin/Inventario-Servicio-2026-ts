import { app, BrowserWindow } from "electron";
import path from "path";
import { runMigrations } from "./main/db/migrations";
import { registerInventoryHandlers } from "./main/ipc/inventory.handlers";

let mainWindow: BrowserWindow | null = null;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  mainWindow.loadFile("./index.html");
}

app.whenReady().then(() => {
  runMigrations();              // 1. DB lista
  registerInventoryHandlers();  // 2. IPC listo
  createWindow();               // 3. UI

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
