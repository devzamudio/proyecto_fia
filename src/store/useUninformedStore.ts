import { create } from 'zustand';
import type { GridState } from '../types';
import { createEmptyGrid, generatePerlinGrid } from '../utils/gridUtils';
import { runBFS } from '../algorithms/uninformed/bfs';
import { runDFS } from '../algorithms/uninformed/dfs';

const DEFAULT_ROWS = 10;
const DEFAULT_COLS = 10;

const initialGrid = createEmptyGrid(DEFAULT_ROWS, DEFAULT_COLS);
initialGrid[0][0] = 'start';
initialGrid[DEFAULT_ROWS - 1][DEFAULT_COLS - 1] = 'end';

export const useUninformedStore = create<GridState>((set, get) => ({
  grid: initialGrid,
  rows: DEFAULT_ROWS,
  cols: DEFAULT_COLS,
  startPos: { row: 0, col: 0 },
  endPos: { row: DEFAULT_ROWS - 1, col: DEFAULT_COLS - 1 },
  drawingTool: 'draw_obstacle',

  algorithm: 'bfs',
  useCustomPriority: false,
  prioritySequence: ['up', 'right', 'down', 'left'],
  playbackState: 'idle',
  history: [],
  currentStepIndex: 0,
  speed: 50, // milisegundos por paso

  setDimensions: (rows, cols) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    const safeRows = Math.max(8, Math.min(30, rows));
    const safeCols = Math.max(8, Math.min(30, cols));
    set((state) => {
      const newGrid = createEmptyGrid(safeRows, safeCols);
      let newStart = { ...state.startPos! };
      let newEnd = { ...state.endPos! };

      for (let r = 0; r < Math.min(state.rows, safeRows); r++) {
        for (let c = 0; c < Math.min(state.cols, safeCols); c++) {
          newGrid[r][c] = state.grid[r][c];
        }
      }

      if (!newStart || newStart.row >= safeRows || newStart.col >= safeCols) {
        newStart = { row: 0, col: 0 };
        newGrid[newStart.row][newStart.col] = 'start';
      }
      if (!newEnd || newEnd.row >= safeRows || newEnd.col >= safeCols) {
        newEnd = { row: safeRows - 1, col: safeCols - 1 };
        newGrid[newEnd.row][newEnd.col] = 'end';
      }

      return { grid: newGrid, rows: safeRows, cols: safeCols, startPos: newStart, endPos: newEnd };
    });
  },

  setCellType: (row, col, targetType) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    set((state) => {
      const newGrid = state.grid.map(row => [...row]);
      let newStart = state.startPos;
      let newEnd = state.endPos;

      const currentType = newGrid[row][col];
      if (currentType === 'start' && targetType !== 'start') return state;
      if (currentType === 'end' && targetType !== 'end') return state;

      if (targetType === 'start') {
        if (newStart) newGrid[newStart.row][newStart.col] = 'empty';
        newStart = { row, col };
      } else if (targetType === 'end') {
        if (newEnd) newGrid[newEnd.row][newEnd.col] = 'empty';
        newEnd = { row, col };
      }

      newGrid[row][col] = targetType;
      return { grid: newGrid, startPos: newStart, endPos: newEnd };
    });
  },

  setDrawingTool: (tool) => set({ drawingTool: tool }),

  generateRandomMaze: (density = 0.3) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    set((state) => {
      const { grid, start, end } = generatePerlinGrid(state.rows, state.cols, density);
      return { grid, startPos: start, endPos: end };
    });
  },

  resetGrid: () => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    set((state) => {
      const newGrid = createEmptyGrid(state.rows, state.cols);
      if (state.startPos) newGrid[state.startPos.row][state.startPos.col] = 'start';
      if (state.endPos) newGrid[state.endPos.row][state.endPos.col] = 'end';
      return { grid: newGrid };
    });
  },

  // Reproducción
  setAlgorithm: (alg) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();
    set({ algorithm: alg });
  },
  setUseCustomPriority: (use) => set({ useCustomPriority: use }),
  setPrioritySequence: (seq) => set({ prioritySequence: seq }),
  setSpeed: (speed) => set({ speed }),

  runAlgorithm: () => {
    const { grid, startPos, endPos, algorithm, useCustomPriority, prioritySequence } = get();
    if (!startPos || !endPos) return;

    // Ejecutar lógica pura de principio a fin
    const history = algorithm === 'bfs' 
      ? runBFS(grid, startPos, endPos) 
      : runDFS(grid, startPos, endPos, useCustomPriority, prioritySequence);

    set({ 
      history, 
      currentStepIndex: 0, 
      playbackState: 'playing' 
    });
  },

  play: () => {
    if (get().playbackState === 'idle') {
      get().runAlgorithm();
    } else if (get().playbackState === 'paused') {
      set({ playbackState: 'playing' });
    }
  },

  pause: () => {
    if (get().playbackState === 'playing') {
      set({ playbackState: 'paused' });
    }
  },

  stepForward: () => {
    const { currentStepIndex, history } = get();
    if (currentStepIndex < history.length - 1) {
      set({ currentStepIndex: currentStepIndex + 1 });
    }
  },

  stepBackward: () => {
    const { currentStepIndex } = get();
    if (currentStepIndex > 0) {
      set({ currentStepIndex: currentStepIndex - 1 });
    }
  },

  resetPlayback: () => {
    set({ playbackState: 'idle', history: [], currentStepIndex: 0 });
  },

  tick: () => {
    const { currentStepIndex, history, playbackState } = get();
    if (playbackState === 'playing') {
      if (currentStepIndex < history.length - 1) {
        set({ currentStepIndex: currentStepIndex + 1 });
      } else {
        set({ playbackState: 'finished' });
      }
    }
  }
}));
