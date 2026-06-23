import type { TicTacToeCell } from '../types/adversarial';

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columnas
  [0, 4, 8], [2, 4, 6]             // Diagonales
];

export const checkWinner = (board: TicTacToeCell[]): 'X' | 'O' | null => {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
};

export const getWinningLine = (board: TicTacToeCell[]): number[] | null => {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
};

export const checkDraw = (board: TicTacToeCell[]): boolean => {
  return board.every(cell => cell !== null);
};

export const getAvailableMoves = (board: TicTacToeCell[]): number[] => {
  const moves: number[] = [];
  board.forEach((cell, index) => {
    if (cell === null) moves.push(index);
  });
  return moves;
};
