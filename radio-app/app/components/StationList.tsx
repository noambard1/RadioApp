"use client";

import { useStationStore } from "@/app/store/useStationStore";
import { Play, Trash2, Radio, MoreVertical, Heart, Edit } from "lucide-react";
import { useEffect, useState } from "react";
import EditStationDialog from "./EditStationDialog";
import { Station } from "@/app/types/station";

export default function StationList({ filter = "all" }: { filter?: "all" | "favorites" }) {
  const { stations, loadStations, playStation, removeStation, toggleFavorite, updateStation, currentStation, isPlaying } = useStationStore();
  const [editingStation, setEditingStation] = useState<Station | null>(null);

  useEffect(() => {
    loadStations();
  }, [loadStations]);

  const filteredStations = filter === "favorites" 
    ? stations.filter(s => s.isFavorite) 
    : stations;

  if (filteredStations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-[var(--color-text-muted)] animate-in fade-in zoom-in-95 duration-500">
        <div className="w-20 h-20 rounded-2xl bg-[var(--bg-card)] flex items-center justify-center mb-6 shadow-xl shadow-black/20">
             {filter === 'favorites' ? <Heart size={40} className="opacity-20" /> : <Radio size={40} className="opacity-20" />}
        </div>
        <p className="text-lg font-medium text-white/80">
          {filter === 'favorites' ? 'No favorites yet' : 'Your library is empty'}
        </p>
        <p className="text-sm">
          {filter === 'favorites' ? 'Heart a station to see it here.' : 'Go to Discover to find new music.'}
        </p>
      </div>
    );
  }

  return (
    <>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {filteredStations.map((station) => {
        const isActive = currentStation?.id === station.id;
        
        return (
          <div 
            key={station.id}
            onClick={() => playStation(station)}
            className={`
              group relative p-4 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden
              ${isActive 
                ? "bg-[var(--bg-card-hover)] border-[var(--accent-primary)] shadow-[0_0_20px_var(--accent-glow)]" 
                : "bg-[var(--bg-card)] border-[var(--border-subtle)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--border-highlight)] hover:-translate-y-1 hover:shadow-xl"
              }
            `}
          >
            {/* Playing Indicator Background */}
            {isActive && isPlaying && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-[var(--accent-primary)] shadow-[0_0_10px_var(--accent-primary)]" />
            )}

            <div className="aspect-square rounded-xl bg-black/40 mb-4 overflow-hidden relative shadow-inner">
               {station.icon ? (
                 // eslint-disable-next-line @next/next/no-img-element
                 <img src={station.icon} alt={station.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-3xl font-bold bg-gradient-to-br from-zinc-800 to-zinc-900 text-zinc-600">
                   {station.name.slice(0, 2).toUpperCase()}
                 </div>
               )}
               
               {/* Play Overlay */}
               <div className={`
                 absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300
                 ${isActive ? "opacity-0 group-hover:opacity-100" : "opacity-0 group-hover:opacity-100"}
               `}>
                 <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <Play size={20} fill="currentColor" className="ml-1" />
                 </div>
               </div>
               
               {/* Favorite Button Overlay (Top Right) */}
               <button
                 onClick={(e) => {
                   e.stopPropagation();
                   toggleFavorite(station.id);
                 }}
                 className={`absolute top-2 right-2 p-1.5 rounded-full transition-all z-20 ${station.isFavorite ? 'bg-white/10 text-rose-500 opacity-100' : 'bg-black/40 text-white/50 opacity-0 group-hover:opacity-100 hover:bg-white/20 hover:text-white'}`}
               >
                 <Heart size={14} fill={station.isFavorite ? "currentColor" : "none"} />
               </button>
            </div>

            <div className="flex justify-between items-start">
               <div className="flex-1">
                  <h3 className={`font-semibold text-sm truncate w-24 ${isActive ? "text-[var(--accent-primary)]" : "text-white"}`}>
                    {station.name}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted)] truncate w-24">
                    {station.country || "Unknown Station"}
                  </p>
               </div>
               
               <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button 
                   onClick={(e) => {
                     e.stopPropagation();
                     setEditingStation(station);
                   }}
                   className="text-zinc-500 hover:text-blue-400 p-1.5 hover:bg-white/10 rounded-md transition-all"
                 >
                   <Edit size={14} />
                 </button>
                 <button 
                   onClick={(e) => {
                     e.stopPropagation();
                     removeStation(station.id);
                   }}
                   className="text-zinc-500 hover:text-red-400 p-1.5 hover:bg-white/10 rounded-md transition-all"
                 >
                   <Trash2 size={14} />
                 </button>
               </div>
            </div>
          </div>
        );
      })}
    </div>

    {editingStation && (
      <EditStationDialog
        station={editingStation}
        onSave={(updates) => updateStation(editingStation.id, updates)}
        onClose={() => setEditingStation(null)}
      />
    )}
    </>
  );
}
