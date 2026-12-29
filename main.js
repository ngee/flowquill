const { app, BrowserWindow, ipcMain, dialog, session } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const { pathToFileURL } = require('url');

// Files the user picked in a dialog. The page may only save to these paths.
const pickedPaths = new Set();
const FILTER = [{ name: 'Flowquill diagram', extensions: ['flowquill'] }];

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    title: 'Flowquill',
    backgroundColor: '#eef2f8',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,   // the page cannot reach Node.js
      nodeIntegration: false,
      sandbox: true
    }
  });
  // keep the window title as "Flowquill" even though the page sets its own title
  win.on('page-title-updated', e => e.preventDefault());

  // the window stays on this one page: no new windows, no navigation to other addresses
  const appPage = pathToFileURL(path.join(__dirname, 'index.html')).href;
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (event, url) => {
    if (url !== appPage) event.preventDefault();
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

ipcMain.handle('file:save', async (event, { content, path: wanted }) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  let target = wanted && pickedPaths.has(wanted) ? wanted : null;
  if (!target) {
    const r = await dialog.showSaveDialog(win, { defaultPath: 'Untitled.flowquill', filters: FILTER });
    if (r.canceled || !r.filePath) return null;
    target = r.filePath;
    pickedPaths.add(target);
  }
  await fs.writeFile(target, content, 'utf8');
  return { path: target };
});

// Asked before a new diagram replaces unsaved changes.
ipcMain.handle('dialog:unsaved', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const r = await dialog.showMessageBox(win, {
    type: 'question',
    message: 'Save changes to this diagram before creating a new one?',
    detail: 'Your changes will be lost if you do not save them.',
    buttons: ['Save', "Don't Save", 'Cancel'],
    defaultId: 0,
    cancelId: 2
  });
  return ['save', 'discard', 'cancel'][r.response] || 'cancel';
});

ipcMain.handle('file:open', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const r = await dialog.showOpenDialog(win, { properties: ['openFile'], filters: FILTER });
  if (r.canceled || !r.filePaths[0]) return null;
  const target = r.filePaths[0];
  pickedPaths.add(target);
  const content = await fs.readFile(target, 'utf8');
  return { path: target, content };
});

app.whenReady().then(() => {
  // the app asks for no permissions (camera, microphone, location, notifications and so on)
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, callback) => callback(false));
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
