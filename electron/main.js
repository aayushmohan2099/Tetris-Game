const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('node:path');
const fs = require('node:fs');

const isDev = !app.isPackaged;

function createWindow() {
  const win = new BrowserWindow({
    width: 450,
    height: 800,            // 450 / 800 = 0.5625 = 9:16 portrait
    minWidth: 288,
    minHeight: 512,          // smallest usable size, still exactly 9:16
    resizable: true,
    title: 'Tetris — Privek Creations',
    backgroundColor: '#0B0E1A',
    icon: path.join(__dirname, '../src/assets/icon.ico'),
    autoHideMenuBar: true,    // remove the default File/Edit/View menu bar
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // The actual portrait lock — resizable in every direction, always 9:16.
  win.setAspectRatio(9 / 16);
  Menu.setApplicationMenu(null);

  if (isDev) {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Setup scores IPC
const userDataPath = app.getPath('userData');
const scoresPath = path.join(userDataPath, 'scores.json');

function ensureUserDataDir() {
  if (!fs.existsSync(userDataPath)) {
    fs.mkdirSync(userDataPath, { recursive: true });
  }
}

function readScores() {
  try { return JSON.parse(fs.readFileSync(scoresPath, 'utf-8')); }
  catch { return []; }
}

function writeScores(list) {
  ensureUserDataDir();
  fs.writeFileSync(scoresPath, JSON.stringify(list, null, 2));
}

ipcMain.handle('scores:get', () => readScores());

ipcMain.handle('scores:save', (_event, { name, score, level }) => {
  const cleanName = String(name || 'Player').trim().slice(0, 15) || 'Player';
  const list = readScores();
  list.push({ name: cleanName, score, level, date: new Date().toISOString() });
  list.sort((a, b) => b.score - a.score);
  const top = list.slice(0, 20); // keep the top 20
  writeScores(top);
  return top;
});

// INJECTION: Handle clear scores
ipcMain.handle('scores:clear', () => {
  writeScores([]);
  return [];
});

ipcMain.on('app:quit', () => app.quit());
