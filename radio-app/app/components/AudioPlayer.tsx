"use client";

import { useEffect, useRef, useState } from "react";
import { useStationStore } from "@/app/store/useStationStore";
import { Play, Pause, Volume2 } from "lucide-react";

export default function AudioPlayer() {
  const { currentStation, isPlaying, volume, stopStation, playStation } = useStationStore();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Effect 1: Handle Source Change
  useEffect(() => {
    if (!currentStation || !audioRef.current) return;
    
    // Only update src if it changed to prevent reloading
    if (audioRef.current.src !== currentStation.url) {
        audioRef.current.src = currentStation.url;
        setError(false);
        
        // Auto-play on station change
        if (isPlaying) {
             const playPromise = audioRef.current.play();
             if (playPromise !== undefined) {
                 playPromise.catch(e => {
                     console.error("Auto-play error", e);
                     // Don't stopStation immediately on auto-play fail to allow buffering, unless it's a critical error
                     // But for now, let's just log it. 
                 });
             }
        }
    }
  }, [currentStation, isPlaying]); // Depend on currentStation. isPlaying is needed for auto-play policy on switch.

  // Effect 2: Handle Play/Pause Toggle
  useEffect(() => {
    if (!audioRef.current || !currentStation) return;

    if (isPlaying) {
        if (audioRef.current.paused) {
             audioRef.current.play().catch(e => {
                 console.error("Toggle play error", e);
                 stopStation();
             });
        }
    } else {
        if (!audioRef.current.paused) {
            audioRef.current.pause();
        }
    }
  }, [isPlaying, currentStation, stopStation]);
  
  if (!currentStation) {
      return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full h-[var(--player-height)] border-t border-[var(--border-subtle)] bg-[var(--bg-app)]/95 backdrop-blur-2xl flex items-center justify-between px-6 z-50">
      
      {/* Station Info */}
      <div className="flex items-center gap-4 w-1/3">
        {currentStation.icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img 
            src={currentStation.icon} 
            alt={currentStation.name} 
            className={`w-14 h-14 rounded-xl object-cover border border-white/5 shadow-lg ${isPlaying ? "animate-[spin_10s_linear_infinite]" : ""}`} 
          />
        ) : (
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center font-bold text-zinc-600">
             {currentStation.name.slice(0, 2)}
          </div>
        )}
        <div className="overflow-hidden">
          <h3 className="text-white font-medium text-base truncate">{currentStation.name}</h3>
          <p className="text-[var(--accent-primary)] text-xs uppercase tracking-wider font-semibold mt-0.5">
            {error ? "Stream Error" : (isPlaying ? "Now Playing" : "Paused")}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 w-1/3">
            <button 
              onClick={() => isPlaying ? stopStation() : playStation(currentStation)}
              className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all"
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1"/>}
            </button>
      </div>

      {/* Volume */}
      <div className="flex items-center justify-end gap-3 w-1/3 group">
         <Volume2 size={18} className="text-zinc-400 group-hover:text-white transition-colors" />
         <div className="relative w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
             <div 
               className="absolute top-0 left-0 h-full bg-white rounded-full group-hover:bg-[var(--accent-primary)] transition-colors"
               style={{ width: `${volume * 100}%` }}
             />
             <input 
               type="range" 
               min="0" 
               max="1" 
               step="0.01" 
               value={volume}
               onChange={(e) => useStationStore.getState().setVolume(parseFloat(e.target.value))}
               className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
             />
         </div>
      </div>

      <audio 
        ref={audioRef}
        onError={() => {
            setError(true);
            stopStation();
        }}
      />
    </div>
  );
}
