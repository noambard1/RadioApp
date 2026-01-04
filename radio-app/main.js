const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const Store = require('electron-store');

// Initialize electron store
const store = new Store();

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    icon: path.join(__dirname, 'icon.png'),
    minWidth: 1000,
    minHeight: 700,
    frame: false, // Frameless window for custom UI
    titleBarStyle: 'hidden',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // For simple IPC in this prototype; secure apps should use preload
    },
    backgroundColor: '#0f0f12', // Dark background to match theme
    show: false, // Don't show until ready
  });

  const startUrl = process.env.ELECTRON_START_URL || `file://${path.join(__dirname, '.next/server/app/index.html')}`;
  
  // For dev: load localhost. For prod: load static files
  if (process.env.npm_lifecycle_event === 'electron:dev') {
      mainWindow.loadURL('http://localhost:3000');
  } else {
      mainWindow.loadFile(path.join(__dirname, 'out/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', function () {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC Examples for persistence (placeholder)
ipcMain.handle('get-stations', () => {
  return store.get('stations', []);
});

ipcMain.handle('save-stations', (event, stations) => {
  store.set('stations', stations);
  return { success: true };
});

// Window Controls
ipcMain.on('minimize-window', () => {
  if (mainWindow) mainWindow.minimize();
});

ipcMain.on('close-window', () => {
  if (mainWindow) mainWindow.close();
});

let lastMaximizeTime = 0;
ipcMain.on('maximize-window', () => {
  const now = Date.now();
  if (now - lastMaximizeTime < 500) return; // Debounce 500ms to prevent double-firing
  lastMaximizeTime = now;

  if (mainWindow) {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  }
});
