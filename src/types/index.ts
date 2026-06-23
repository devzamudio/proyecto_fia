import type { AlgorithmStep } from '../algorithms/uninformed/types';

export type CellType = 'empty' | 'obstacle' | 'start' | 'end';

export interface Position {
  row: number;
  col: number;
}

export type DrawingTool = 'draw_obstacle' | 'move_start' | 'move_end' | 'erase';
export type PlaybackState = 'idle' | 'playing' | 'paused' | 'finished';
export type AlgorithmType = 'bfs' | 'dfs';
export type Direction = 'up' | 'down' | 'left' | 'right';

export interface GridState {
  grid: CellType[][];
  rows: number;
  cols: number;
  startPos: Position | null;
  endPos: Position | null;
  drawingTool: DrawingTool;
  
  // Reproducción
  algorithm: AlgorithmType;
  useCustomPriority: boolean;
  prioritySequence: Direction[];
  playbackState: PlaybackState;
  history: AlgorithmStep[];
  currentStepIndex: number;
  speed: number;

  // Acciones de Grid
  setDimensions: (rows: number, cols: number) => void;
  setCellType: (row: number, col: number, type: CellType) => void;
  setDrawingTool: (tool: DrawingTool) => void;
  generateRandomMaze: (density?: number) => void;
  resetGrid: () => void;

  // Acciones de Reproducción
  setAlgorithm: (alg: AlgorithmType) => void;
  setUseCustomPriority: (use: boolean) => void;
  setPrioritySequence: (seq: Direction[]) => void;
  setSpeed: (speed: number) => void;
  runAlgorithm: () => void;
  play: () => void;
  pause: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  resetPlayback: () => void;
  tick: () => void;
}
