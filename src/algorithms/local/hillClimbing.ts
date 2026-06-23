import { calculateConflicts } from '../../utils/nQueensUtils';
import type { NQueensAlgorithmStep, LocalMetrics } from '../../types/local';

export const solveHillClimbing = (
  initialQueens: number[]
): { history: NQueensAlgorithmStep[], metrics: LocalMetrics } => {
  
  const history: NQueensAlgorithmStep[] = [];
  let currentQueens = [...initialQueens];
  let currentConflicts = calculateConflicts(currentQueens);
  let nodesExplored = 0;
  
  const startTime = performance.now();

  history.push({ queens: [...currentQueens], conflicts: currentConflicts });

  while (currentConflicts > 0) {
    let bestNeighbors: number[][] = [];
    let bestConflicts = currentConflicts;

    // Generar todos los vecinos iterando cada columna y probando todas las filas posibles
    const n = currentQueens.length;
    for (let col = 0; col < n; col++) {
      for (let row = 0; row < n; row++) {
        if (currentQueens[col] === row) continue; // Estado actual (no es vecino)

        const neighbor = [...currentQueens];
        neighbor[col] = row;
        nodesExplored++;
        
        const neighborConflicts = calculateConflicts(neighbor);

        // Si encontramos uno ESTRICTAMENTE mejor, reiniciamos la lista de mejores vecinos
        if (neighborConflicts < bestConflicts) {
          bestConflicts = neighborConflicts;
          bestNeighbors = [neighbor];
        } 
        // Si empata con el mejor actual (y sigue siendo mejor que el estado general)
        else if (neighborConflicts === bestConflicts && neighborConflicts < currentConflicts) {
          bestNeighbors.push(neighbor);
        }
      }
    }

    // Condición de parada (Ascenso Empinado): 
    // Si no hay ningún vecino que sea ESTRICTAMENTE mejor que el estado actual, estamos atascados en un Óptimo Local.
    if (bestNeighbors.length === 0) {
      break;
    }

    // Romper empates de forma aleatoria para evitar sesgos
    const chosenNeighbor = bestNeighbors[Math.floor(Math.random() * bestNeighbors.length)];
    
    currentQueens = chosenNeighbor;
    currentConflicts = bestConflicts;
    history.push({ queens: [...currentQueens], conflicts: currentConflicts });
  }

  const timeMs = Math.round(performance.now() - startTime);
  const success = currentConflicts === 0;

  return {
    history,
    metrics: {
      nodesExplored,
      timeMs,
      finalConflicts: currentConflicts,
      success
    }
  };
};
