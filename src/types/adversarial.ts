export type TicTacToeCell = 'X' | 'O' | null;
export type GameMode = 'player_vs_minimax' | 'player_vs_alphabeta' | 'minimax_vs_alphabeta';
export type AdversarialAlgorithm = 'minimax' | 'alphabeta';
export type GameStatus = 'playing' | 'x_won' | 'o_won' | 'draw' | 'idle';

export interface AdversarialMetrics {
  algorithm: AdversarialAlgorithm;
  nodesExpanded: number;
  timeMs: number;
  bestScore: number;
}

export interface AdversarialState {
  // Entorno
  board: TicTacToeCell[]; // Array de 9 elementos
  turn: 'X' | 'O';
  status: GameStatus;
  moveHistory: { player: 'X' | 'O', index: number }[];
  
  // UI y Controles
  gameMode: GameMode;
  startingPlayer: 'X' | 'O';
  lastMetricsX: AdversarialMetrics | null;
  lastMetricsO: AdversarialMetrics | null;

  // Acciones
  setGameMode: (mode: GameMode) => void;
  setStartingPlayer: (player: 'X' | 'O') => void;
  startGame: () => void;
  resetGame: () => void;
  
  // Lógica
  makePlayerMove: (index: number) => void;
  makeAIMove: () => Promise<void>;
}
