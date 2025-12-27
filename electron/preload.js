```javascript
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  saveImage: (fileName, buffer) => ipcRenderer.invoke('save-image', { fileName, buffer }),
  openArena: () => ipcRenderer.invoke('open-arena'),
});
```
