import { create } from 'zustand';
import type { LocalState } from '../types/local';
import { generateRandomQueens } from '../utils/nQueensUtils';
import { solveHillClimbing } from '../algorithms/local/hillClimbing';

export const useLocalStore = create<LocalState>((set, get) => ({
  n: 8,
  queens: generateRandomQueens(8),
  algorithm: 'hill_climbing',
  playbackState: 'idle',
  speed: 50,
  history: [],
  currentStepIndex: 0,
  metrics: null,

  setN: (n) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    const safeN = Math.max(5, Math.min(20, n));
    set({ n: safeN, queens: generateRandomQueens(safeN) });
  },

  moveQueen: (col, targetRow) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    set((state) => {
      const newQueens = [...state.queens];
      newQueens[col] = targetRow;
      return { queens: newQueens };
    });
  },

  generateRandomBoard: () => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    set((state) => ({ queens: generateRandomQueens(state.n) }));
  },

  resetBoard: () => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    set((state) => ({ queens: generateRandomQueens(state.n) }));
  },

  setAlgorithm: (alg) => set({ algorithm: alg }),
  setSpeed: (speed) => set({ speed }),
  
  runAlgorithm: () => {
    const { queens } = get();
    const { history, metrics } = solveHillClimbing(queens);
    
    set({ 
      history, 
      metrics,
      playbackState: 'playing',
      currentStepIndex: 0
    });
  },

  play: () => set({ playbackState: 'playing' }),
  pause: () => set({ playbackState: 'paused' }),
  resetPlayback: () => set({ playbackState: 'idle', currentStepIndex: 0, metrics: null }),
  stepForward: () => set((state) => ({ currentStepIndex: Math.min(state.currentStepIndex + 1, state.history.length - 1) })),
  stepBackward: () => set((state) => ({ currentStepIndex: Math.max(state.currentStepIndex - 1, 0) })),
  tick: () => set((state) => {
    if (state.playbackState !== 'playing') return state;
    if (state.currentStepIndex < state.history.length - 1) {
      return { currentStepIndex: state.currentStepIndex + 1 };
    }
    return { playbackState: 'finished' };
  })
}));
