
export enum DSMode {
  HOME = 'HOME',
  ARRAY = 'ARRAY',
  STACK = 'STACK',
  QUEUE = 'QUEUE',
  LINKED_LIST = 'LINKED_LIST',
  TREE = 'TREE',
  GRAPH = 'GRAPH',
  HEAP = 'HEAP',
  HASHING = 'HASHING'
}

export type ViewMode = 'VISUALIZER' | 'ACTIVITY';

export interface VisualizationStep {
  description: string;
  codeLine?: number;
  highlightIndices?: number[];
  auxiliaryData?: any;
}

export interface TheorySection {
  title: string;
  definition: string;
  advantages: string[];
  limitations: string[];
  applications: string[];
  complexity: {
    time: string;
    space: string;
  };
}

// --- Gamification Types ---

export interface User {
  name: string;
  xp: number;
  level: number;
  badges: string[];
  unlockedModes: DSMode[];
}

export type ActionType = 
  | 'INSERT' | 'DELETE' | 'SEARCH' | 'UPDATE' 
  | 'PUSH' | 'POP' 
  | 'ENQUEUE' | 'DEQUEUE' 
  | 'TRAVERSE';

export interface Challenge {
  id: number;
  title: string;
  description: string;
  mode: DSMode;
  requiredAction: ActionType;
  requiredCount: number; // e.g., Perform 3 Pushes
  xpReward: number;
  unlocks?: number; // ID of next challenge
}