import type { PlaybackState } from './index';

export type LocalAlgorithmType = 'hill_climbing';

export interface NQueensAlgorithmStep {
  queens: number[]; // Index = column, Value = row
  conflicts: number;
}

export interface LocalMetrics {
  nodesExplored: number;
  timeMs: number;
  finalConflicts: number;
  success: boolean;
}

export interface LocalState {
  // Entorno
  n: number;
  queens: number[]; // queens[col] = row
  
  // UI y Controles
  algorithm: LocalAlgorithmType;
  playbackState: PlaybackState;
  speed: number;

  // Ejecución Algorítmica
  history: NQueensAlgorithmStep[];
  currentStepIndex: number;
  metrics: LocalMetrics | null;

  // Acciones de Entorno
  setN: (n: number) => void;
  moveQueen: (col: number, targetRow: number) => void;
  generateRandomBoard: () => void;
  resetBoard: () => void;

  // Acciones de Reproducción
  setAlgorithm: (alg: LocalAlgorithmType) => void;
  setSpeed: (speed: number) => void;
  runAlgorithm: () => void;
  play: () => void;
  pause: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
}
