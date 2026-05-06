const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('appAPI', {
  quit: () => ipcRenderer.send('app:quit'),
});

contextBridge.exposeInMainWorld('scoresAPI', {
  getScores: () => ipcRenderer.invoke('scores:get'),
  saveScore: (entry) => ipcRenderer.invoke('scores:save', entry),
  // INJECTION: Expose clearScores method
  clearScores: () => ipcRenderer.invoke('scores:clear'),
});
