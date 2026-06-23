import { checkWinner, getAvailableMoves } from '../../utils/ticTacToeUtils';
import type { TicTacToeCell, AdversarialAlgorithm } from '../../types/adversarial';

const SCORES = {
  X: 10,
  O: -10,
  DRAW: 0
};

/**
 * Resuelve el mejor movimiento para el jugador usando Minimax o Alpha-Beta Pruning.
 */
export const solveAdversarial = (
  board: TicTacToeCell[],
  player: 'X' | 'O',
  algorithm: AdversarialAlgorithm
): { move: number; nodesExpanded: number; timeMs: number; bestScore: number } => {
  let nodesExpanded = 0;
  const startTime = performance.now();

  const minimax = (currentBoard: TicTacToeCell[], depth: number, isMaximizing: boolean): number => {
    nodesExpanded++;
    
    const winner = checkWinner(currentBoard);
    if (winner === 'X') return SCORES.X - depth; // Penalizar ramas largas (ganar más rápido)
    if (winner === 'O') return SCORES.O + depth; // Favorecer ganar rápido
    
    const moves = getAvailableMoves(currentBoard);
    if (moves.length === 0) return SCORES.DRAW;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (const move of moves) {
        currentBoard[move] = 'X';
        const score = minimax(currentBoard, depth + 1, false);
        currentBoard[move] = null;
        bestScore = Math.max(score, bestScore);
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (const move of moves) {
        currentBoard[move] = 'O';
        const score = minimax(currentBoard, depth + 1, true);
        currentBoard[move] = null;
        bestScore = Math.min(score, bestScore);
      }
      return bestScore;
    }
  };

  const alphaBeta = (currentBoard: TicTacToeCell[], depth: number, alpha: number, beta: number, isMaximizing: boolean): number => {
    nodesExpanded++;
    
    const winner = checkWinner(currentBoard);
    if (winner === 'X') return SCORES.X - depth;
    if (winner === 'O') return SCORES.O + depth;
    
    const moves = getAvailableMoves(currentBoard);
    if (moves.length === 0) return SCORES.DRAW;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (const move of moves) {
        currentBoard[move] = 'X';
        const score = alphaBeta(currentBoard, depth + 1, alpha, beta, false);
        currentBoard[move] = null;
        bestScore = Math.max(score, bestScore);
        alpha = Math.max(alpha, bestScore);
        if (beta <= alpha) break; // Poda Alpha-Beta
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (const move of moves) {
        currentBoard[move] = 'O';
        const score = alphaBeta(currentBoard, depth + 1, alpha, beta, true);
        currentBoard[move] = null;
        bestScore = Math.min(score, bestScore);
        beta = Math.min(beta, bestScore);
        if (beta <= alpha) break; // Poda Alpha-Beta
      }
      return bestScore;
    }
  };

  let bestMove = -1;
  let bestScore = player === 'X' ? -Infinity : Infinity;
  const moves = getAvailableMoves(board);

  // Mezclar para no jugar siempre idéntico cuando todo es empate
  moves.sort(() => Math.random() - 0.5);

  const isMaximizing = player === 'X';

  for (const move of moves) {
    board[move] = player;
    
    let score;
    if (algorithm === 'minimax') {
      score = minimax(board, 0, !isMaximizing);
    } else {
      score = alphaBeta(board, 0, -Infinity, Infinity, !isMaximizing);
    }
    
    board[move] = null;

    if (isMaximizing) {
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    } else {
      if (score < bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }
  }

  const timeMs = Math.round(performance.now() - startTime);

  return { move: bestMove, nodesExpanded, timeMs, bestScore };
};
