"use client";

import { useState } from "react";
import { useStationStore } from "@/app/store/useStationStore";
import { Search, Plus, Loader2, Check } from "lucide-react";
import { Station } from "@/app/types/station";

// Types from Radio Browser API
type ApiStation = {
  stationuuid: string;
  name: string;
  url: string;
  url_resolved: string;         
  homepage: string;
  favicon: string;
  country: string;
  tags: string;
};

export default function StationSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ApiStation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  
  const addStation = useStationStore((state) => state.addStation);
  const savedStations = useStationStore((state) => state.stations);

  const searchStations = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    setHasSearched(true);
    try {
      const response = await fetch(`https://de1.api.radio-browser.info/json/stations/search?name=${encodeURIComponent(query)}&limit=24&hidebroken=true&order=clickcount&reverse=true`);
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = (apiStation: ApiStation) => {
    const newStation: Station = {
      id: apiStation.stationuuid,
      name: apiStation.name,
      url: apiStation.url_resolved || apiStation.url,
      icon: apiStation.favicon,
      country: apiStation.country,
      tags: apiStation.tags.split(",").map(t => t.trim()).slice(0, 3), // Top 3 tags
      addedAt: Date.now(),
    };
    addStation(newStation);
  };

  return (
    <div className="max-w-4xl">
      <form onSubmit={searchStations} className="mb-10 relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search size={20} className="text-zinc-500 group-focus-within:text-[var(--accent-primary)] transition-colors" />
        </div>
        <input 
          type="text" 
          placeholder="Search for stations, genres, or countries..." 
          className="w-full bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl py-4 pl-12 pr-4 text-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all shadow-lg"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
        {isLoading && (
            <div className="absolute inset-y-0 right-4 flex items-center">
                <Loader2 size={20} className="animate-spin text-[var(--accent-primary)]" />
            </div>
        )}
      </form>

      {hasSearched && results.length === 0 && !isLoading && (
        <div className="text-center py-20 text-zinc-500">
           No stations found for "{query}". Try "Jazz", "News", or "France".
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
         {results.map(station => {
            const isAlreadyAdded = savedStations.some(s => s.id === station.stationuuid);
            
            return (
             <div key={station.stationuuid} className="group flex items-center justify-between p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-highlight)] hover:bg-[var(--bg-card-hover)] transition-all">
               <div className="flex items-center gap-4 overflow-hidden">
                 {station.favicon ? (
                   // eslint-disable-next-line @next/next/no-img-element
                   <img src={station.favicon} alt="" className="w-12 h-12 rounded-lg bg-black/20 object-cover" onError={(e) => e.currentTarget.style.display='none'} />
                 ) : (
                   <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-sm font-bold text-zinc-600">
                     {station.name.slice(0,2).toUpperCase()}
                   </div>
                 )}
                 <div className="flex flex-col overflow-hidden">
                   <span className="font-medium text-white truncate w-40 group-hover:text-[var(--accent-primary)] transition-colors">{station.name}</span>
                   <span className="text-xs text-[var(--color-text-muted)] truncate w-40">{station.country} • {station.tags.split(',')[0]}</span>
                 </div>
               </div>

               <button 
                 onClick={() => !isAlreadyAdded && handleAdd(station)}
                 disabled={isAlreadyAdded}
                 className={`
                   w-8 h-8 rounded-full flex items-center justify-center transition-all
                   ${isAlreadyAdded 
                     ? "bg-green-500/20 text-green-500 cursor-default" 
                     : "bg-white/5 hover:bg-[var(--accent-primary)] hover:text-white text-zinc-400"
                   }
                 `}
               >
                 {isAlreadyAdded ? <Check size={16} /> : <Plus size={16} />}
               </button>
             </div>
            );
         })}
      </div>
    </div>
  );
}
