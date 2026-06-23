export interface QueenPosition {
  row: number;
  col: number;
}

export interface QueenPair {
  q1: QueenPosition;
  q2: QueenPosition;
}

/**
 * Calcula el número de conflictos (pares de reinas amenazándose)

 * @param queens Arreglo donde el índice es la columna y el valor es la fila
 * @returns Número total de pares de reinas que se atacan
 */
export const calculateConflicts = (queens: number[]): number => {
  let conflicts = 0;
  const n = queens.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      // Misma fila
      if (queens[i] === queens[j]) {
        conflicts++;
      }
      // Misma diagonal
      else if (Math.abs(queens[i] - queens[j]) === Math.abs(i - j)) {
        conflicts++;
      }
    }
  }
  return conflicts;
};

/**
 * Genera un arreglo de reinas aleatorio (1 reina por columna)
 */
export const generateRandomQueens = (n: number): number[] => {
  const queens = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    queens[i] = Math.floor(Math.random() * n);
  }
  return queens;
};

/**
 * Retorna la lista de todas las parejas de reinas que se están amenazando
 */
export const getAttackingPairs = (queens: number[]): QueenPair[] => {
  const pairs: QueenPair[] = [];
  const n = queens.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (queens[i] === queens[j] || Math.abs(queens[i] - queens[j]) === Math.abs(i - j)) {
        pairs.push({
          q1: { row: queens[i], col: i },
          q2: { row: queens[j], col: j }
        });
      }
    }
  }
  return pairs;
};

/**
 * Genera una configuración inicial diagonal (para cuando no se usa aleatorio)
 */
export const generateDiagonalQueens = (n: number): number[] => {
  const queens = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    queens[i] = i;
  }
  return queens;
};
