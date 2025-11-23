
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import { ActivityDashboard } from './components/ActivityDashboard';
import { ArrayVisualizer } from './components/visualizers/ArrayVisualizer';
import { StackVisualizer } from './components/visualizers/StackVisualizer';
import { QueueVisualizer } from './components/visualizers/QueueVisualizer';
import { LinkedListVisualizer } from './components/visualizers/LinkedListVisualizer';
import { TreeVisualizer } from './components/visualizers/TreeVisualizer';
import { GraphVisualizer } from './components/visualizers/GraphVisualizer';
import { HashingVisualizer } from './components/visualizers/HashingVisualizer';
import { DSMode } from './types';
import { THEORY_DATA, SAMPLE_CODE } from './constants';
import { BookOpen, Code, Play, CheckCircle, AlertTriangle, Info } from 'lucide-react';

// Gamification Imports
import { GameProvider, useGame } from './components/GameContext';
import { ChallengePanel } from './components/ChallengePanel';
import { Toaster } from 'react-hot-toast'; 

const btnBase = "px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center gap-2 justify-center";
const styles = `
  .btn-primary { ${btnBase} bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/20 }
  .btn-secondary { ${btnBase} bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-500/20 }
  .btn-outline { ${btnBase} border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-white }
  .btn-sm { padding: 0.25rem 0.75rem; font-size: 0.875rem; border-radius: 999px; font-weight: 500; transition: all 0.2s; }
  .input-field { padding: 0.5rem 1rem; border-radius: 0.5rem; background: transparent; border: 1px solid #cbd5e1; outline: none; }
  .dark .input-field { border-color: #475569; color: white; }
  .dark .input-field:focus { border-color: #3b82f6; ring: 2px; }
  .custom-scrollbar::-webkit-scrollbar { width: 6px; }
  .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
  .custom-scrollbar::-webkit-scrollbar-thumb { background-color: rgba(156, 163, 175, 0.5); border-radius: 20px; }
  .animate-spin-slow { animation: spin 8s linear infinite; }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
`;

// Inner App Component that consumes the Game Context
const AppContent = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentMode, setCurrentMode] = useState<DSMode>(DSMode.ARRAY);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { toast, viewMode, setViewMode } = useGame();

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleTaskSelection = (mode: DSMode) => {
      setCurrentMode(mode);
      setViewMode('VISUALIZER');
  };

  const renderVisualizer = () => {
    switch (currentMode) {
      case DSMode.ARRAY: return <ArrayVisualizer />;
      case DSMode.STACK: return <StackVisualizer />;
      case DSMode.QUEUE: return <QueueVisualizer />;
      case DSMode.LINKED_LIST: return <LinkedListVisualizer />;
      case DSMode.TREE: return <TreeVisualizer />;
      case DSMode.GRAPH: return <GraphVisualizer />;
      case DSMode.HASHING: return <HashingVisualizer />;
      default: return (
        <div className="flex items-center justify-center h-full text-slate-400 flex-col">
            <h3 className="text-xl font-semibold mb-2">Visualization Coming Soon</h3>
        </div>
      );
    }
  };

  const theory = THEORY_DATA[currentMode];
  const code = SAMPLE_CODE[currentMode as keyof typeof SAMPLE_CODE] || '// Code snippet unavailable';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* Custom Toast Notification */}
      {toast && (
          <div className="fixed top-24 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-2xl flex items-center gap-2 animate-bounce">
              <CheckCircle size={20} />
              <span className="font-bold">{toast.message}</span>
          </div>
      )}

      <Header 
        isDarkMode={isDarkMode} 
        toggleTheme={() => setIsDarkMode(!isDarkMode)} 
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex-1 flex relative">
        
        {viewMode === 'ACTIVITY' ? (
             <ActivityDashboard onSelectTask={handleTaskSelection} />
        ) : (
             <>
                <Sidebar 
                  currentMode={currentMode} 
                  setMode={setCurrentMode} 
                  isOpen={sidebarOpen}
                  closeSidebar={() => setSidebarOpen(false)}
                />

                <main className="flex-1 flex flex-col lg:flex-row gap-6 p-4 lg:p-6 overflow-hidden">
                  
                  <div className="flex-[2] flex flex-col">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-slate-200 dark:border-slate-700 h-full flex flex-col relative">
                      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-700">
                          <h2 className="text-2xl font-bold flex items-center gap-2 text-slate-800 dark:text-white">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                              <Play className="text-primary" size={20} fill="currentColor" />
                            </div>
                            {currentMode.replace('_', ' ')} Visualization
                          </h2>
                      </div>
                      <div className="flex-1">
                        {renderVisualizer()}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-6 lg:max-w-md h-auto lg:h-[calc(100vh-140px)] overflow-y-auto custom-scrollbar">
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-2 mb-4 text-indigo-500">
                            <BookOpen size={20} />
                            <h3 className="font-bold uppercase tracking-wider text-sm">Theory & Concepts</h3>
                        </div>
                        {theory ? (
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-bold text-lg text-slate-800 dark:text-white mb-2">{theory.title}</h4>
                                    <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                                        <strong className="block text-indigo-600 dark:text-indigo-400 mb-1">Definition:</strong>
                                        {theory.definition}
                                    </div>
                                </div>

                                <div>
                                    <h5 className="font-semibold text-sm flex items-center gap-2 text-green-600 mb-2">
                                        <CheckCircle size={14} /> Advantages
                                    </h5>
                                    <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1 ml-1">
                                        {theory.advantages.map((item, idx) => <li key={idx}>{item}</li>)}
                                    </ul>
                                </div>

                                <div>
                                    <h5 className="font-semibold text-sm flex items-center gap-2 text-amber-600 mb-2">
                                        <AlertTriangle size={14} /> Limitations
                                    </h5>
                                    <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1 ml-1">
                                        {theory.limitations.map((item, idx) => <li key={idx}>{item}</li>)}
                                    </ul>
                                </div>

                                <div>
                                    <h5 className="font-semibold text-sm flex items-center gap-2 text-blue-600 mb-2">
                                        <Info size={14} /> Applications
                                    </h5>
                                    <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1 ml-1">
                                        {theory.applications.map((item, idx) => <li key={idx}>{item}</li>)}
                                    </ul>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-slate-100 dark:border-slate-700">
                                    <div className="bg-slate-50 dark:bg-slate-900 p-2 rounded text-center">
                                        <span className="text-slate-500 block mb-1">Time Complexity</span>
                                        <span className="font-bold text-primary">{theory.complexity.time}</span>
                                    </div>
                                    <div className="bg-slate-50 dark:bg-slate-900 p-2 rounded text-center">
                                        <span className="text-slate-500 block mb-1">Space Complexity</span>
                                        <span className="font-bold text-indigo-500">{theory.complexity.space}</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p className="text-slate-500 italic">Select a topic to view details.</p>
                        )}
                    </div>

                    <div className="bg-[#1e1e1e] text-slate-300 rounded-xl shadow-lg p-6 border border-slate-700">
                        <div className="flex items-center gap-2 mb-4 text-emerald-400">
                            <Code size={20} />
                            <h3 className="font-bold uppercase tracking-wider text-sm">Algorithm / Code</h3>
                        </div>
                        <div className="overflow-x-auto custom-scrollbar rounded-lg bg-black/30 p-4 border border-white/5 font-mono text-xs leading-relaxed text-blue-100">
                            <pre className="whitespace-pre-wrap">{code}</pre>
                        </div>
                    </div>
                  </div>
                </main>
             </>
        )}
      </div>
      <ChallengePanel />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  )
}

export default App;