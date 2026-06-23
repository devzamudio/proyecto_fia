import type { Position, PlaybackState } from './index';

export type SokobanStaticCell = 'empty' | 'wall' | 'goal';
export type SokobanDrawingTool = 'draw_wall' | 'draw_box' | 'draw_goal' | 'move_player' | 'erase';
export type SokobanAlgorithmType = 'greedy' | 'astar';

export interface SokobanAlgorithmStep {
  playerPos: Position;
  boxesPositions: Position[];
  g: number;
  h: number;
  f: number;
}

export interface SokobanMetrics {
  nodesExplored: number;
  timeMs: number;
  cost: number;
}

export interface SokobanState {
  // Entorno
  rows: number;
  cols: number;
  boxCount: number;
  staticGrid: SokobanStaticCell[][];
  playerPos: Position | null;
  boxesPositions: Position[];
  
  // UI y Controles
  drawingTool: SokobanDrawingTool;
  algorithm: SokobanAlgorithmType;
  playbackState: PlaybackState;
  speed: number;

  // Ejecución Algorítmica
  history: SokobanAlgorithmStep[];
  currentStepIndex: number;
  metrics: SokobanMetrics | null;

  // Acciones de Entorno
  setDimensions: (rows: number, cols: number) => void;
  setBoxCount: (count: number) => void;
  setCellContent: (row: number, col: number, tool: SokobanDrawingTool) => void;
  setDrawingTool: (tool: SokobanDrawingTool) => void;
  resetGrid: () => void;
  generateRandomSokoban: () => void;

  // Acciones de Reproducción
  setAlgorithm: (alg: SokobanAlgorithmType) => void;
  setSpeed: (speed: number) => void;
  runAlgorithm: () => void;
  play: () => void;
  pause: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
}
