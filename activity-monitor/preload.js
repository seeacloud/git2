const { contextBridge } = require('electron')
const os = require('os')

contextBridge.exposeInMainWorld('electronAPI', {
  cpus: () => os.cpus()
})
