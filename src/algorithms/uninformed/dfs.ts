import type { CellType, Position, Direction } from '../../types';
import type { AlgorithmStep } from './types';

const DIR_MAP: Record<Direction, { r: number, c: number }> = {
  up: { r: -1, c: 0 },
  right: { r: 0, c: 1 },
  down: { r: 1, c: 0 },
  left: { r: 0, c: -1 }
};

export const runDFS = (
  grid: CellType[][], 
  start: Position, 
  end: Position,
  useCustomPriority: boolean = false,
  prioritySequence: Direction[] = ['up', 'right', 'down', 'left']
): AlgorithmStep[] => {
  const rows = grid.length;
  const cols = grid[0].length;
  const size = rows * cols;
  const history: AlgorithmStep[] = [];
  
  const visitedArray = new Uint8Array(size);
  const frontierArray = new Uint8Array(size);
  const frontierStack: number[] = [];
  const parentMap = new Int32Array(size).fill(-1);
  
  const startIdx = start.row * cols + start.col;
  const endIdx = end.row * cols + end.col;
  
  frontierStack.push(startIdx);
  frontierArray[startIdx] = 1;
  
  const recordStep = (currentNode: number | null, path: number[] | null = null, isFinished = false) => {
    history.push({
      visited: new Uint8Array(visitedArray),
      frontier: new Uint8Array(frontierArray),
      currentNode,
      path,
      isFinished
    });
  };

  recordStep(startIdx);

  while (frontierStack.length > 0) {
    const currentIdx = frontierStack.pop()!;
    frontierArray[currentIdx] = 0; // Sale de frontera

    if (visitedArray[currentIdx] === 0) {
      visitedArray[currentIdx] = 1; // Lo marcamos visitado al procesarlo

      if (currentIdx === endIdx) {
        const path: number[] = [];
        let curr = endIdx;
        while (curr !== -1) {
          path.unshift(curr);
          curr = parentMap[curr];
        }
        recordStep(currentIdx, path, true);
        return history;
      }

      const r = Math.floor(currentIdx / cols);
      const c = currentIdx % cols;
      let expanded = false;
      
      const activeDirs = (useCustomPriority ? prioritySequence : ['up', 'right', 'down', 'left'] as Direction[]).map(d => DIR_MAP[d]);

      // Inverso para que la pila simule el orden de direcciones correcto
      for (let i = activeDirs.length - 1; i >= 0; i--) {
        const dir = activeDirs[i];
        const nr = r + dir.r;
        const nc = c + dir.c;

        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
          const neighborIdx = nr * cols + nc;
          // Gestión de bucles: no añadir si ya fue visitado o si ya está esperando en la frontera
          if (grid[nr][nc] !== 'obstacle' && visitedArray[neighborIdx] === 0 && frontierArray[neighborIdx] === 0) {
            frontierArray[neighborIdx] = 1;
            frontierStack.push(neighborIdx);
            parentMap[neighborIdx] = currentIdx;
            expanded = true;
          }
        }
      }
      
      if (expanded || frontierStack.length >= 0) {
        recordStep(currentIdx);
      }
    }
  }

  recordStep(null, null, true);
  return history;
};
