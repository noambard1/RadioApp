"use client";

import { useStationStore } from "@/app/store/useStationStore";
import { Radio, Search, Settings, Heart, Disc } from "lucide-react";

export default function Sidebar({ currentView, setView }: { currentView: string, setView: (v: string) => void }) {
  const stations = useStationStore(state => state.stations);

  const menuItems = [
    { id: 'library', label: 'My Stations', icon: Radio },
    { id: 'discover', label: 'Discover', icon: Search },
    { id: 'favorites', label: 'Favorites', icon: Heart },
  ];

  return (
    <aside className="h-full bg-[var(--bg-sidebar)] border-r border-[var(--border-subtle)] flex flex-col pt-12">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3 text-white mb-6">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Disc size={20} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">Radio App</span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        <p className="px-3 text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 mt-4">Menu</p>
        
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group
                ${isActive 
                  ? "bg-white/10 text-white shadow-md shadow-black/20" 
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
                }
              `}
            >
              <Icon size={18} className={isActive ? "text-[var(--accent-primary)]" : "text-zinc-500 group-hover:text-white"} />
              {item.label}
              
              {item.id === 'library' && (
                <span className="ml-auto text-xs opacity-50 bg-black/30 px-2 py-0.5 rounded-full">
                  {stations.length}
                </span>
              )}
            </button>
          );
        })}
      </nav>


    </aside>
  );
}
