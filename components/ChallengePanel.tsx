
import React from 'react';
import { useGame } from './GameContext';
import { Trophy, Star, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ChallengePanel: React.FC = () => {
  const { currentChallenge, progress, user, viewMode } = useGame();

  // Only show the HUD in Visualizer Mode
  if (viewMode !== 'VISUALIZER') return null;

  return (
    <AnimatePresence>
        <motion.div 
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="fixed bottom-4 right-4 z-40 w-80"
        >
            {/* Challenge Card */}
            <AnimatePresence mode="wait">
                {currentChallenge ? (
                    <motion.div 
                        key={currentChallenge.id}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl border-l-4 border-yellow-400 p-4"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <Target className="text-red-500" size={18} />
                                {currentChallenge.title}
                            </h3>
                            <span className="text-xs font-bold text-green-500 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded border border-green-500/20">
                                +{currentChallenge.xpReward} XP
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                            {currentChallenge.description}
                        </p>
                        
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 mb-1">
                            <div 
                                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full transition-all duration-500 relative" 
                                style={{ width: `${Math.min((progress / currentChallenge.requiredCount) * 100, 100)}%` }}
                            >
                                <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/30 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                            <span>Progress</span>
                            <span>{progress} / {currentChallenge.requiredCount}</span>
                        </div>
                    </motion.div>
                ) : (
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-4 flex items-center gap-3 border border-slate-200 dark:border-slate-700">
                        <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                             <Trophy className="text-yellow-500" size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 dark:text-white">All Challenges Complete!</h3>
                            <p className="text-xs text-slate-500">You are a Data Structure Master.</p>
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </motion.div>
    </AnimatePresence>
  );
};