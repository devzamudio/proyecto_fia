import { create } from 'zustand';
import type { SokobanState } from '../types/sokoban';
import { createEmptySokobanGrid, generateReversePlaySokoban } from '../utils/sokobanUtils';
import { solveSokoban } from '../algorithms/informed/sokobanSolver';

export const useSokobanStore = create<SokobanState>((set, get) => ({
  rows: 8,
  cols: 8,
  boxCount: 4,
  staticGrid: createEmptySokobanGrid(8, 8),
  playerPos: { row: 3, col: 3 },
  boxesPositions: [],

  drawingTool: 'draw_wall',
  algorithm: 'astar',
  playbackState: 'idle',
  speed: 50,
  history: [],
  currentStepIndex: 0,
  metrics: null,

  setDimensions: (rows, cols) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    const safeRows = Math.max(8, Math.min(15, rows));
    const safeCols = Math.max(8, Math.min(15, cols));
    
    set((state) => {
      const newGrid = createEmptySokobanGrid(safeRows, safeCols);
      for (let r = 0; r < Math.min(state.rows, safeRows); r++) {
        for (let c = 0; c < Math.min(state.cols, safeCols); c++) {
          newGrid[r][c] = state.staticGrid[r][c];
        }
      }
      
      const newBoxes = state.boxesPositions.filter(b => b.row < safeRows && b.col < safeCols);
      
      let newPlayer = state.playerPos;
      if (newPlayer && (newPlayer.row >= safeRows || newPlayer.col >= safeCols)) {
        newPlayer = null;
      }

      return { rows: safeRows, cols: safeCols, staticGrid: newGrid, boxesPositions: newBoxes, playerPos: newPlayer };
    });
  },

  setBoxCount: (count) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();
    
    const safeBoxCount = Math.max(1, Math.min(6, count));
    set({ boxCount: safeBoxCount });
  },

  setCellContent: (row, col, tool) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    set((state) => {
      const newGrid = state.staticGrid.map(r => [...r]);
      let newBoxes = [...state.boxesPositions];
      let newPlayer = state.playerPos ? { ...state.playerPos } : null;

      // Remover entidades previas en esa coordenada (si no es pintar meta o muro)
      // Para simplificar: solo borramos entidades dinámicas si la herramienta no es "dibujar meta"
      if (tool !== 'draw_goal' && tool !== 'draw_wall') {
        newBoxes = newBoxes.filter(b => b.row !== row || b.col !== col);
        if (newPlayer?.row === row && newPlayer?.col === col) {
          newPlayer = null;
        }
      }

      if (tool === 'draw_wall') {
        newGrid[row][col] = 'wall';
        // Muro borra cajas y jugador obligatoriamente
        newBoxes = newBoxes.filter(b => b.row !== row || b.col !== col);
        if (newPlayer?.row === row && newPlayer?.col === col) newPlayer = null;
      } else if (tool === 'draw_goal') {
        if (newGrid[row][col] === 'wall') newGrid[row][col] = 'empty'; 
        newGrid[row][col] = 'goal';
      } else if (tool === 'draw_box') {
        if (newGrid[row][col] === 'wall') newGrid[row][col] = 'empty';
        // Solo 1 caja o jugador por celda
        if (newPlayer?.row === row && newPlayer?.col === col) newPlayer = null;
        if (!newBoxes.some(b => b.row === row && b.col === col)) {
          newBoxes.push({ row, col });
        }
      } else if (tool === 'move_player') {
        if (newGrid[row][col] === 'wall') newGrid[row][col] = 'empty';
        newBoxes = newBoxes.filter(b => b.row !== row || b.col !== col);
        newPlayer = { row, col };
      } else if (tool === 'erase') {
        const hadDynamic = state.boxesPositions.some(b => b.row === row && b.col === col) || (state.playerPos?.row === row && state.playerPos?.col === col);
        if (!hadDynamic) {
          newGrid[row][col] = 'empty';
        }
      }

      return { staticGrid: newGrid, boxesPositions: newBoxes, playerPos: newPlayer };
    });
  },

  setDrawingTool: (tool) => set({ drawingTool: tool }),

  resetGrid: () => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();
    
    set((state) => ({
      staticGrid: createEmptySokobanGrid(state.rows, state.cols),
      boxesPositions: [],
      playerPos: null
    }));
  },

  generateRandomSokoban: () => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();

    set((state) => {
      const { grid, boxes, player } = generateReversePlaySokoban(state.rows, state.cols, state.boxCount);
      return { staticGrid: grid, boxesPositions: boxes, playerPos: player };
    });
  },

  setAlgorithm: (alg) => {
    const currentState = get().playbackState;
    if (currentState === 'playing' || currentState === 'paused') return;
    if (currentState === 'finished') get().resetPlayback();
    set({ algorithm: alg });
  },
  
  setSpeed: (speed) => set({ speed }),

  runAlgorithm: () => {
    // Validar cajas y metas
    const { staticGrid, boxesPositions, playerPos, algorithm } = get();
    if (!playerPos) {
      alert('Debes colocar al jugador.');
      return;
    }
    const totalGoals = staticGrid.flat().filter(c => c === 'goal').length;
    if (totalGoals === 0 || totalGoals !== boxesPositions.length) {
      alert(`Error: Hay ${boxesPositions.length} cajas y ${totalGoals} metas. Deben ser exactamente iguales y mayor a 0.`);
      return;
    }

    const result = solveSokoban(staticGrid, playerPos, boxesPositions, algorithm);
    
    if (!result) {
      alert('No se encontró solución. El problema es irresoluble o supera el límite de complejidad extendido (2 millones de nodos u 8 segundos de procesamiento).');
      set({ playbackState: 'idle' });
      return;
    }

    set({ 
      history: result.history, 
      metrics: result.metrics,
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
    if (state.currentStepIndex >= state.history.length - 1) {
      return { playbackState: 'finished' };
    }
    return { currentStepIndex: state.currentStepIndex + 1 };
  })
}));
