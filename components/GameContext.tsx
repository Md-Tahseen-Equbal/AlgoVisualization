
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Challenge, ActionType, DSMode, ViewMode } from '../types';
import { CHALLENGES } from '../constants';

interface GameContextType {
  user: User;
  currentChallenge: Challenge | null;
  completedChallenges: number[];
  progress: number; // Current action count
  recordAction: (action: ActionType, mode: DSMode) => void;
  toast: { message: string, type: 'success' | 'info' } | null;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default User for everyone
  const [user, setUser] = useState<User>({
    name: 'Student',
    xp: 0,
    level: 1,
    badges: [],
    unlockedModes: [DSMode.ARRAY]
  });
  
  const [completedChallenges, setCompletedChallenges] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'info' } | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('VISUALIZER');

  // Load progress from local storage
  useEffect(() => {
    const savedUser = localStorage.getItem('asct_user_v2');
    const savedChallenges = localStorage.getItem('asct_completed_v2');
    
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedChallenges) setCompletedChallenges(JSON.parse(savedChallenges));
  }, []);

  // Determine current active challenge
  // The first challenge that is NOT in completedChallenges
  // Note: This assumes linear progression based on IDs/Unlock chain.
  const currentChallenge = CHALLENGES.find(c => !completedChallenges.includes(c.id)) || null;

  const showToast = (message: string, type: 'success' | 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const recordAction = (action: ActionType, mode: DSMode) => {
    if (!currentChallenge) return;

    // Check if action matches current challenge requirements
    if (currentChallenge.mode === mode && currentChallenge.requiredAction === action) {
      const newProgress = progress + 1;
      setProgress(newProgress);

      if (newProgress >= currentChallenge.requiredCount) {
        // Challenge Complete!
        const newCompleted = [...completedChallenges, currentChallenge.id];
        setCompletedChallenges(newCompleted);
        localStorage.setItem('asct_completed_v2', JSON.stringify(newCompleted));
        
        // Update User XP
        const updatedUser = { ...user, xp: user.xp + currentChallenge.xpReward };
        setUser(updatedUser);
        localStorage.setItem('asct_user_v2', JSON.stringify(updatedUser));
        
        showToast(`Challenge Complete! +${currentChallenge.xpReward} XP`, 'success');
        setProgress(0); // Reset for next challenge
      }
    }
  };

  return (
    <GameContext.Provider value={{ 
        user, 
        currentChallenge, completedChallenges, progress, recordAction, toast,
        viewMode, setViewMode
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error("useGame must be used within a GameProvider");
  return context;
};