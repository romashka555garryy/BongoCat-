const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  openExternal: (url) => ipcRenderer.invoke('app:openExternal', url),
  close: () => ipcRenderer.invoke('app:close'),
  setFullscreen: (value) => ipcRenderer.invoke('app:setFullscreen', value)
});
