"use client";

import { Minus, X, Square } from "lucide-react";
import { useState, useEffect } from "react";

export default function TitleBar() {
  const [ipcRenderer, setIpcRenderer] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.require) {
      try {
        const electron = window.require('electron');
        setIpcRenderer(electron.ipcRenderer);
      } catch (e) {
        console.warn('Electron IPC not available');
      }
    }
  }, []);

  const handleMinimize = () => {
    ipcRenderer?.send('minimize-window');
  };

  const handleMaximize = () => {
    ipcRenderer?.send('maximize-window');
  };

  const handleClose = () => {
    ipcRenderer?.send('close-window');
  };

  return (
    <div className="fixed top-0 left-0 right-0 h-8 flex justify-between items-center z-[100] bg-black/20 backdrop-blur-md border-b border-white/5 select-none text-white">
      {/* Drag Region */}
      <div className="flex-1 h-full nav-drag flex items-center px-4" style={{ WebkitAppRegion: 'drag' } as any}>
         <span className="text-xs font-semibold opacity-50 tracking-wider">RADIO APP</span>
      </div>
      
      {/* Window Controls */}
      <div className="flex h-full no-drag" style={{ WebkitAppRegion: 'no-drag' } as any}>
         <button 
           onClick={handleMinimize}
           className="h-full px-4 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors flex items-center justify-center"
         >
           <Minus size={14} />
         </button>
         <button 
           onClick={handleMaximize}
           className="h-full px-4 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors flex items-center justify-center"
         >
           <Square size={12} />
         </button>
         <button 
           onClick={handleClose}
           className="h-full px-4 hover:bg-red-500 hover:text-white text-zinc-400 transition-colors flex items-center justify-center"
         >
           <X size={14} />
         </button>
      </div>
    </div>
  );
}
