import { createNoise2D } from 'simplex-noise';
import type { CellType, Position } from '../types';

/**
 * Genera un laberinto vacío inicializando la matriz 2D.
 */
export const createEmptyGrid = (rows: number, cols: number): CellType[][] => {
  return Array.from({ length: rows }, () => Array(cols).fill('empty'));
};

/**
 * Genera un laberinto procedimental usando ruido de Perlin.
 */
export const generatePerlinGrid = (rows: number, cols: number, density: number = 0.3): { grid: CellType[][], start: Position, end: Position } => {
  const noise2D = createNoise2D();
  const grid = createEmptyGrid(rows, cols);
  
  // Factor de escala para el ruido (qué tan "grandes" son las manchas)
  const scale = 0.2;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Obtenemos un valor de ruido entre -1 y 1, lo normalizamos a 0-1
      const noiseValue = (noise2D(r * scale, c * scale) + 1) / 2;
      
      // Si el valor del ruido es mayor al umbral (1 - densidad), es obstáculo
      if (noiseValue > (1 - density)) {
        grid[r][c] = 'obstacle';
      }
    }
  }

  // Aseguramos que haya un inicio y un fin válidos
  let startPos: Position = { row: 0, col: 0 };
  let endPos: Position = { row: rows - 1, col: cols - 1 };

  grid[startPos.row][startPos.col] = 'start';
  grid[endPos.row][endPos.col] = 'end';

  return { grid, start: startPos, end: endPos };
};
