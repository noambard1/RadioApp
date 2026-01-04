export interface Station {
  id: string;
  name: string;
  url: string;
  icon?: string;
  country?: string;
  tags: string[];
  addedAt: number;
  isFavorite?: boolean;
}

export interface StationStore {
  stations: Station[];
  currentStation: Station | null;
  isPlaying: boolean;
  volume: number;

  // Actions
  addStation: (station: Station) => void;
  removeStation: (id: string) => void;
  updateStation: (id: string, updates: Partial<Station>) => void;
  toggleFavorite: (id: string) => void;
  playStation: (station: Station) => void;
  stopStation: () => void;
  setVolume: (volume: number) => void;
  loadStations: () => Promise<void>;
}
