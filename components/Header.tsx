
import React from 'react';
import { Moon, Sun, Menu, GraduationCap, Trophy, LayoutGrid, Play } from 'lucide-react';
import { useGame } from './GameContext';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme, toggleSidebar }) => {
  const { user, viewMode, setViewMode } = useGame();

  return (
    <header className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl sticky top-0 z-50 border-b border-indigo-500/30">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          {viewMode === 'VISUALIZER' && (
              <button onClick={toggleSidebar} className="p-2 hover:bg-white/10 rounded-full lg:hidden">
                <Menu size={24} />
              </button>
          )}
          
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setViewMode('VISUALIZER')}>
            <div className="hidden md:flex bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20">
                <GraduationCap size={32} className="text-yellow-400" />
            </div>
            <div className="text-center lg:text-left">
              <h1 className="text-xl md:text-2xl font-black tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                All Saints College of Technology
              </h1>
              <p className="text-xs md:text-sm text-blue-200 font-medium mt-0.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse"></span>
                This Website is Created by <span className="font-bold text-yellow-400">MD TAHSEEN EQUBAL</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
            {/* Navigation / Activity Button */}
            {viewMode === 'VISUALIZER' ? (
                 <button 
                    onClick={() => setViewMode('ACTIVITY')}
                    className="flex items-center gap-3 px-3 py-1.5 rounded-full border transition-all bg-white/10 border-white/10 hover:bg-white/20 group"
                    title="Go to Activity Dashboard"
                >
                    <div className="flex items-center gap-2">
                        <LayoutGrid size={18} className="text-yellow-400 group-hover:text-white transition-colors" />
                        <span className="text-sm font-bold text-white hidden sm:inline">Dashboard</span>
                    </div>
                    <span className="text-xs text-blue-200 font-medium hidden sm:inline border-l border-white/20 pl-3">
                         Lvl {user.level}
                    </span>
                </button>
            ) : (
                <button 
                    onClick={() => setViewMode('VISUALIZER')}
                    className="flex items-center gap-3 px-3 py-1.5 rounded-full border transition-all bg-blue-600 border-blue-400 hover:bg-blue-500 shadow-lg shadow-blue-500/30"
                >
                    <Play size={18} fill="currentColor" />
                    <span className="text-sm font-bold">Back to Tool</span>
                </button>
            )}

            <div className="w-px h-6 bg-white/20 mx-1"></div>

            <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-white/10 transition-colors border border-transparent hover:border-white/20"
                aria-label="Toggle Theme"
            >
                {isDarkMode ? <Sun size={24} className="text-yellow-300" /> : <Moon size={24} className="text-blue-100" />}
            </button>
        </div>
      </div>
    </header>
  );
};