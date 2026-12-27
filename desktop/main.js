// Envoltorio de escritorio (Electron): abre el mismo HTML en su propia ventana.
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

const fuera = (url) => { if (/^https:\/\//.test(url)) shell.openExternal(url); };

function crea() {
  const win = new BrowserWindow({
    width: 1240,
    height: 880,
    minWidth: 360,
    minHeight: 560,
    title: 'Entrenador STS',
    backgroundColor: '#1f66ad',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true },
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // Los enlaces externos se abren en el navegador del sistema, nunca en esta ventana.
  win.webContents.setWindowOpenHandler(({ url }) => { fuera(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); fuera(url); } });
}

Menu.setApplicationMenu(null);
app.whenReady().then(crea);
app.on('window-all-closed', () => app.quit());
