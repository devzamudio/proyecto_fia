import { create } from 'zustand';
import type { AdversarialState } from '../types/adversarial';
import { checkWinner, checkDraw } from '../utils/ticTacToeUtils';
import { solveAdversarial } from '../algorithms/adversarial/minimax';

const getInitialBoard = () => new Array(9).fill(null);

export const useAdversarialStore = create<AdversarialState>((set, get) => ({
  board: getInitialBoard(),
  turn: 'X',
  status: 'idle',
  moveHistory: [],
  
  gameMode: 'player_vs_alphabeta',
  startingPlayer: 'X',
  lastMetricsX: null,
  lastMetricsO: null,

  setGameMode: (mode) => set({ gameMode: mode }),
  setStartingPlayer: (player) => set({ startingPlayer: player }),
  
  startGame: () => {
    const { startingPlayer, gameMode } = get();
    set({
      board: getInitialBoard(),
      turn: startingPlayer,
      status: 'playing',
      lastMetricsX: null,
      lastMetricsO: null,
      moveHistory: []
    });

    if (gameMode === 'minimax_vs_alphabeta' || startingPlayer === 'O') {
      setTimeout(() => get().makeAIMove(), 500);
    }
  },

  resetGame: () => {
    set({
      board: getInitialBoard(),
      status: 'idle',
      lastMetricsX: null,
      lastMetricsO: null,
      turn: 'X',
      moveHistory: []
    });
  },

  makePlayerMove: (index) => {
    const { board, status, turn, gameMode, moveHistory } = get();
    
    if (status !== 'playing' || board[index] !== null) return;
    if (gameMode === 'minimax_vs_alphabeta') return;
    if (turn !== 'X') return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    
    const newHistory = [...moveHistory, { player: 'X' as const, index }];
    
    set({ board: newBoard, moveHistory: newHistory });

    const winner = checkWinner(newBoard);
    if (winner) {
      set({ status: 'x_won' });
      return;
    }
    if (checkDraw(newBoard)) {
      set({ status: 'draw' });
      return;
    }

    set({ turn: 'O' });
    
    setTimeout(() => {
      get().makeAIMove();
    }, 100);
  },

  makeAIMove: async () => {
    const { board, status, turn, gameMode } = get();
    if (status !== 'playing') return;

    let algorithm: 'minimax' | 'alphabeta' | null = null;

    if (gameMode === 'minimax_vs_alphabeta') {
      algorithm = turn === 'X' ? 'minimax' : 'alphabeta';
    } else {
      if (turn === 'X') return; 
      algorithm = gameMode === 'player_vs_minimax' ? 'minimax' : 'alphabeta';
    }

    if (!algorithm) return;

    const result = solveAdversarial(board, turn, algorithm);
    
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const currentState = get();
    if (currentState.status !== 'playing') return;

    const newBoard = [...currentState.board];
    newBoard[result.move] = turn;

    const newHistory = [...currentState.moveHistory, { player: turn, index: result.move }];

    const metricsUpdate = turn === 'X' 
      ? { lastMetricsX: { algorithm, ...result } }
      : { lastMetricsO: { algorithm, ...result } };

    set({ board: newBoard, moveHistory: newHistory, ...metricsUpdate });

    const winner = checkWinner(newBoard);
    if (winner) {
      set({ status: winner === 'X' ? 'x_won' : 'o_won' });
      return;
    }
    if (checkDraw(newBoard)) {
      set({ status: 'draw' });
      return;
    }

    set({ turn: turn === 'X' ? 'O' : 'X' });

    if (get().gameMode === 'minimax_vs_alphabeta') {
      get().makeAIMove();
    }
  }
}));
