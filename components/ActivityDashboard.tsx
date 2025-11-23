
import React from 'react';
import { useGame } from './GameContext';
import { CHALLENGES } from '../constants';
import { DSMode, Challenge } from '../types';
import { Lock, Unlock, CheckCircle, Play, Star, Trophy, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ActivityDashboardProps {
  onSelectTask: (mode: DSMode) => void;
}

export const ActivityDashboard: React.FC<ActivityDashboardProps> = ({ onSelectTask }) => {
  const { user, completedChallenges, currentChallenge } = useGame();

  // Group challenges by DSMode to visualize "Modules"
  // But respecting the linear chain defined in constants
  const groupedChallenges: Record<string, Challenge[]> = {};
  
  CHALLENGES.forEach(c => {
    if (!groupedChallenges[c.mode]) {
      groupedChallenges[c.mode] = [];
    }
    groupedChallenges[c.mode].push(c);
  });

  const isChallengeUnlocked = (challenge: Challenge) => {
    // Challenge 1 is always unlocked
    if (challenge.id === 1) return true;
    
    // Find the challenge that unlocks this one
    const parent = CHALLENGES.find(c => c.unlocks === challenge.id);
    if (!parent) return true; // Should not happen in this chain logic, but safe fallback
    
    return completedChallenges.includes(parent.id);
  };

  const getModuleStatus = (mode: DSMode) => {
    const challenges = groupedChallenges[mode];
    if (!challenges) return 'LOCKED';
    
    const allCompleted = challenges.every(c => completedChallenges.includes(c.id));
    if (allCompleted) return 'COMPLETED';
    
    const anyUnlocked = challenges.some(c => isChallengeUnlocked(c));
    return anyUnlocked ? 'ACTIVE' : 'LOCKED';
  };

  const modesOrder = [DSMode.ARRAY, DSMode.STACK, DSMode.QUEUE, DSMode.LINKED_LIST, DSMode.TREE, DSMode.GRAPH, DSMode.HASHING];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-blue-900 rounded-2xl p-8 shadow-2xl mb-12 text-white relative overflow-hidden border border-indigo-500/30">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
           <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white/20">
                  <Trophy size={40} className="text-white drop-shadow-md" />
              </div>
              <div>
                  <h1 className="text-3xl font-bold mb-1">{user.name}'s Dashboard</h1>
                  <p className="text-blue-200 mb-3">Master Data Structures to unlock badges.</p>
                  <div className="flex gap-3">
                      <span className="px-3 py-1 bg-black/30 rounded-full text-sm font-bold text-yellow-300 flex items-center gap-2 border border-white/10">
                          <Star size={14} fill="currentColor" /> {user.xp} XP
                      </span>
                      <span className="px-3 py-1 bg-black/30 rounded-full text-sm font-bold text-blue-300 flex items-center gap-2 border border-white/10">
                          Level {Math.floor(user.xp / 500) + 1}
                      </span>
                  </div>
              </div>
           </div>
           
           {/* Current Objective */}
           <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10 max-w-md w-full">
               <h3 className="text-sm font-bold text-blue-300 uppercase tracking-wider mb-2">Current Objective</h3>
               {currentChallenge ? (
                   <div>
                       <div className="font-bold text-xl mb-1">{currentChallenge.title}</div>
                       <p className="text-sm text-blue-100 mb-4">{currentChallenge.description}</p>
                       <button 
                          onClick={() => onSelectTask(currentChallenge.mode)}
                          className="w-full py-2 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                       >
                          <Play size={18} fill="currentColor" /> Continue Learning
                       </button>
                   </div>
               ) : (
                   <div className="text-center py-4">
                       <Star size={32} className="mx-auto mb-2 text-yellow-400 animate-spin-slow" />
                       <div className="font-bold text-lg">All Systems Nominal</div>
                       <p className="text-sm text-blue-200">You have completed all available challenges!</p>
                   </div>
               )}
           </div>
        </div>
      </div>

      {/* Progression Map */}
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
          <MapPin className="text-primary" /> Learning Path
      </h2>

      <div className="space-y-8 relative">
         {/* Connector Line */}
         <div className="absolute left-8 top-8 bottom-8 w-1 bg-slate-200 dark:bg-slate-700 -z-10 md:left-1/2 md:-ml-0.5 hidden md:block"></div>

         {modesOrder.map((mode, index) => {
             const status = getModuleStatus(mode);
             const challenges = groupedChallenges[mode] || [];
             const isLeft = index % 2 === 0;

             if(challenges.length === 0) return null;

             return (
                 <motion.div 
                    key={mode}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`flex flex-col md:flex-row items-center gap-8 ${isLeft ? 'md:flex-row-reverse' : ''}`}
                 >
                     <div className="flex-1 w-full md:w-auto">
                        <div className={`bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 relative overflow-hidden transition-all
                            ${status === 'LOCKED' ? 'border-slate-200 dark:border-slate-700 opacity-75 grayscale' : 
                              status === 'COMPLETED' ? 'border-green-500/50 dark:border-green-500/30' : 
                              'border-blue-500 shadow-blue-500/10'}
                        `}>
                            {status === 'LOCKED' && (
                                <div className="absolute inset-0 bg-slate-100/50 dark:bg-slate-900/50 backdrop-blur-[1px] z-10 flex items-center justify-center">
                                    <Lock size={32} className="text-slate-400" />
                                </div>
                            )}
                            
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                    {mode.replace('_', ' ')}
                                    {status === 'COMPLETED' && <CheckCircle size={20} className="text-green-500" />}
                                </h3>
                                {status === 'ACTIVE' && <span className="text-xs font-bold bg-blue-100 text-blue-600 px-2 py-1 rounded dark:bg-blue-900/50 dark:text-blue-300">IN PROGRESS</span>}
                            </div>

                            <div className="space-y-3">
                                {challenges.map(c => {
                                    const isDone = completedChallenges.includes(c.id);
                                    const isLocked = !isChallengeUnlocked(c);
                                    
                                    return (
                                        <div key={c.id} className={`
                                            p-3 rounded-lg border flex justify-between items-center gap-3
                                            ${isDone ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-900/30' : 
                                              isLocked ? 'bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-400' : 
                                              'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm'}
                                        `}>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 font-medium text-sm mb-1">
                                                    {isLocked ? <Lock size={14} /> : isDone ? <CheckCircle size={14} className="text-green-500" /> : <Unlock size={14} className="text-blue-500" />}
                                                    {c.title}
                                                </div>
                                                <div className="text-xs opacity-70">{c.description}</div>
                                            </div>
                                            
                                            {!isLocked && !isDone && (
                                                <button 
                                                    onClick={() => onSelectTask(mode)}
                                                    className="btn-sm bg-primary text-white whitespace-nowrap"
                                                >
                                                    Start
                                                </button>
                                            )}
                                            {!isLocked && isDone && (
                                                <span className="text-xs font-bold text-green-600 px-2">+ {c.xpReward} XP</span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                     </div>
                     
                     {/* Center Node */}
                     <div className="w-16 h-16 hidden md:flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border-4 z-10 shadow-xl shrink-0
                        ${status === 'COMPLETED' ? 'border-green-500 text-green-500' : status === 'ACTIVE' ? 'border-blue-500 text-blue-500' : 'border-slate-300 text-slate-300'}
                     ">
                         <span className="font-bold text-lg">{index + 1}</span>
                     </div>

                     <div className="flex-1 hidden md:block"></div>
                 </motion.div>
             );
         })}
      </div>
    </div>
  );
};