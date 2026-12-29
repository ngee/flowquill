// The only bridge between the page and the app: two file actions, nothing else.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('flowquill', {
  saveFile: (content, path) => ipcRenderer.invoke('file:save', { content, path }),
  openFile: () => ipcRenderer.invoke('file:open'),
  confirmUnsaved: () => ipcRenderer.invoke('dialog:unsaved')
});
