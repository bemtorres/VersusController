const { app, BrowserWindow, screen, ipcMain, protocol } = require('electron');
const path = require('path');
const fs = require('fs');
const serve = require('electron-serve');

const appServe = app.isPackaged ? serve({ directory: path.join(__dirname, '../out') }) : null;

// Ensure storage directory exists
const storagePath = path.join(app.getPath('userData'), 'storage', 'img');
if (!fs.existsSync(storagePath)) {
  fs.mkdirSync(storagePath, { recursive: true });
}

// Register custom protocol to serve local files
protocol.registerSchemesAsPrivileged([
  { scheme: 'media', privileges: { secure: true, standard: true, supportFetchAPI: true } }
]);

const createWindow = () => {
  const displays = screen.getAllDisplays();
  const secondaryDisplay = displays.find(display => display.bounds.x !== 0 || display.bounds.y !== 0);

  const arenaX = secondaryDisplay ? secondaryDisplay.bounds.x : 50;
  const arenaY = secondaryDisplay ? secondaryDisplay.bounds.y : 50;

  // Admin Window
  const adminWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    x: 0,
    y: 0,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    icon: path.join(__dirname, '../public/versuscontroller_icono.png'),
  });

  if (app.isPackaged) {
    appServe(adminWindow).then(() => {
      adminWindow.loadURL('app://-/admin');
    });
  } else {
    adminWindow.loadURL('http://localhost:3000/admin');
  }

  adminWindow.on('closed', () => {
    app.quit();
  });
};

app.on('ready', () => {
  // Handle image saving
  ipcMain.handle('save-image', async (event, { fileName, buffer }) => {
    const filePath = path.join(storagePath, fileName);
    fs.writeFileSync(filePath, Buffer.from(buffer, 'base64'));
    return `media://${fileName}`; // Return the custom protocol URL
  });

  // Handle media protocol
  protocol.handle('media', (request) => {
    const url = request.url.replace('media://', '');
    const filePath = path.join(storagePath, url);
    return Response.redirect(`file://${filePath}`);
  });

  // Handle Arena Window Control
  ipcMain.handle('open-arena', () => {
    const displays = screen.getAllDisplays();
    const secondaryDisplay = displays.find(display => display.bounds.x !== 0 || display.bounds.y !== 0);
    const arenaX = secondaryDisplay ? secondaryDisplay.bounds.x : 50;
    const arenaY = secondaryDisplay ? secondaryDisplay.bounds.y : 50;

    const arenaWindow = new BrowserWindow({
      width: 1000,
      height: 600,
      x: arenaX,
      y: arenaY,
      frame: true,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
      },
      icon: path.join(__dirname, '../public/versuscontroller_icono.png'),
    });

    if (app.isPackaged) {
      const appServeArena = serve({ directory: path.join(__dirname, '../out') });
      appServeArena(arenaWindow).then(() => {
        arenaWindow.loadURL('app://-/arena');
      });
    } else {
      arenaWindow.loadURL('http://localhost:3000/arena');
    }
  });

  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
