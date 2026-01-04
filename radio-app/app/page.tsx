"use client";

import { useState } from "react";
import AudioPlayer from "./components/AudioPlayer";
import StationList from "./components/StationList";
import StationSearch from "./components/StationSearch";
import Sidebar from "./components/Sidebar";

export default function Home() {
  const [currentView, setCurrentView] = useState('library');

  return (
    <main className="flex h-screen w-screen bg-[var(--bg-app)] text-white overflow-hidden">
      {/* Sidebar */}
      <div className="w-[var(--sidebar-width)] flex-shrink-0 z-20">
        <Sidebar currentView={currentView} setView={setCurrentView} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative min-w-0 min-h-0">
         {/* Top Bar Spacer for Drag Region */}
         <div className="h-[var(--titlebar-height)] w-full flex-shrink-0" />

         <div className="flex-1 overflow-y-auto overflow-x-hidden p-8 pb-32 w-full">
           <header className="mb-8">
             <h1 className="text-3xl font-bold text-white tracking-tight">
               {currentView === 'library' && 'My Stations'}
               {currentView === 'discover' && 'Find new radio stations globally'}
               {currentView === 'favorites' && 'Your favorite stations'}
               {currentView === 'settings' && 'App Preferences'}
             </h1>
             <p className="text-[var(--color-text-muted)] mt-1">
               {currentView === 'library' && 'Your personal collection'}
               {currentView === 'discover' && 'Find new radio stations globally'}
               {currentView === 'favorites' && 'Stations you love'}
               {currentView === 'settings' && 'Customize your experience'}
             </p>
           </header>

           {currentView === 'library' && (
             <div className="animate-in fade-in duration-500">
               <StationList filter="all" />
             </div>
           )}

           {currentView === 'discover' && (
             <div className="animate-in fade-in duration-500 slide-in-from-bottom-4">
                <StationSearch />
             </div>
           )}
           
           {currentView === 'favorites' && (
             <div className="animate-in fade-in duration-500">
               <StationList filter="favorites" />
             </div>
           )}
         </div>
      </div>

      {/* Persistent Player */}
      <AudioPlayer />
    </main>
  )
}
