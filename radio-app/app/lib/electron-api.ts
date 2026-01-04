// Helper to safely access Electron API
// Since we have nodeIntegration: true and contextIsolation: false for this prototype,
// we can use window.require. In a stricter app, we'd use contextBridge.

let ipcRenderer: any = null;

if (typeof window !== 'undefined' && window.require) {
  try {
    const electron = window.require('electron');
    ipcRenderer = electron.ipcRenderer;
  } catch (e) {
    console.warn('Could not load electron ipcRenderer', e);
  }
}

export const electronApi = {
  getStations: async (): Promise<any[]> => {
    if (!ipcRenderer) {
      const saved = localStorage.getItem('stations'); // Fallback for web dev
      return saved ? JSON.parse(saved) : [];
    }
    return ipcRenderer.invoke('get-stations');
  },

  saveStations: async (stations: any[]) => {
    if (!ipcRenderer) {
      localStorage.setItem('stations', JSON.stringify(stations)); // Fallback
      return;
    }
    return ipcRenderer.invoke('save-stations', stations);
  }
};
