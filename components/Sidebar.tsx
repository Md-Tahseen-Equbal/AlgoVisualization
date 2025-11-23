import React from 'react';
import { SYLLABUS_TOPICS } from '../constants';
import { DSMode } from '../types';
import { ChevronRight, Box, Layers, GitCommit, Network } from 'lucide-react';

interface SidebarProps {
  currentMode: DSMode;
  setMode: (mode: DSMode) => void;
  isOpen: boolean;
  closeSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentMode, setMode, isOpen, closeSidebar }) => {
  return (
    <aside 
      className={`fixed lg:sticky top-[80px] left-0 h-[calc(100vh-80px)] w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 overflow-y-auto transition-transform duration-300 z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
    >
      <div className="p-4">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Syllabus Topics</h2>
        <div className="space-y-2">
          {SYLLABUS_TOPICS.map((topic) => {
             const Icon = topic.id === DSMode.ARRAY ? Box : 
                          topic.id === DSMode.STACK ? Layers :
                          topic.id === DSMode.GRAPH ? Network : GitCommit;
             
             return (
              <div key={topic.id} className="space-y-1">
                <button
                  onClick={() => {
                    setMode(topic.id);
                    closeSidebar();
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    currentMode === topic.id 
                      ? 'bg-primary/10 text-primary border border-primary/20' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    <span>{topic.label}</span>
                  </div>
                  {currentMode === topic.id && <ChevronRight size={16} />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};