"use client";

import { useState } from "react";
import { useStationStore } from "@/app/store/useStationStore";
import { Plus, X } from "lucide-react";

export default function AddStation() {
  const [isOpen, setIsOpen] = useState(false);
  const addStation = useStationStore((state) => state.addStation);
  
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    country: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addStation({
      id: crypto.randomUUID(),
      name: formData.name,
      url: formData.url,
      country: formData.country,
      tags: [],
      addedAt: Date.now(),
    });
    setIsOpen(false);
    setFormData({ name: "", url: "", country: "" });
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-sm text-zinc-300 transition-all hover:scale-105"
      >
        <Plus size={16} />
        Add Station
      </button>
    );
  }

  return (
    <div className="bg-zinc-900/90 border border-white/10 rounded-xl p-4 mb-6 animate-in fade-in slide-in-from-top-2">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-white">Add New Station</h3>
        <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white">
          <X size={16} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <input 
            type="text" 
            placeholder="Station Name" 
            required
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <input 
            type="url" 
            placeholder="Stream URL (mp3/aac)" 
            required
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
            value={formData.url}
            onChange={(e) => setFormData({...formData, url: e.target.value})}
          />
        </div>
        <div className="flex gap-2">
           <input 
            type="text" 
            placeholder="Country (Optional)" 
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
            value={formData.country}
            onChange={(e) => setFormData({...formData, country: e.target.value})}
          />
           <button 
             type="submit"
             className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-sm font-medium text-white hover:opacity-90 transition-opacity whitespace-nowrap"
           >
             Save Station
           </button>
        </div>
      </form>
    </div>
  );
}
