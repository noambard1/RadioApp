import { create } from 'zustand';
import { Station, StationStore } from '@/app/types/station';
import { electronApi } from '@/app/lib/electron-api';

export const useStationStore = create<StationStore>((set, get) => ({
  stations: [],
  currentStation: null,
  isPlaying: false,
  volume: 1,

  addStation: (station) => {
    const newStations = [...get().stations, station];
    set({ stations: newStations });
    electronApi.saveStations(newStations);
  },

  removeStation: (id) => {
    const newStations = get().stations.filter((s) => s.id !== id);
    set({ stations: newStations });
    electronApi.saveStations(newStations);
  },

  updateStation: (id, updates) => {
    const newStations = get().stations.map((s) => 
      s.id === id ? { ...s, ...updates } : s
    );
    set({ stations: newStations });
    electronApi.saveStations(newStations);
    
    // Also update current station if it's the one being edited
    const current = get().currentStation;
    if (current && current.id === id) {
        set({ currentStation: { ...current, ...updates } });
    }
  },

  toggleFavorite: (id) => {
    const newStations = get().stations.map((s) => 
      s.id === id ? { ...s, isFavorite: !s.isFavorite } : s
    );
    set({ stations: newStations });
    electronApi.saveStations(newStations);
  },

  playStation: (station) => {
    set({ currentStation: station, isPlaying: true });
  },

  stopStation: () => {
    set({ isPlaying: false });
  },

  setVolume: (volume) => {
    set({ volume });
  },

  loadStations: async () => {
    const stations = await electronApi.getStations();
    set({ stations });
  },
}));
