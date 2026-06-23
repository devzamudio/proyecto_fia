import type { CellType, Position } from '../../types';
import type { AlgorithmStep } from './types';

const DIRS = [
  { r: -1, c: 0 },
  { r: 0, c: 1 },
  { r: 1, c: 0 },
  { r: 0, c: -1 }
];

export const runBFS = (grid: CellType[][], start: Position, end: Position): AlgorithmStep[] => {
  const rows = grid.length;
  const cols = grid[0].length;
  const size = rows * cols;
  const history: AlgorithmStep[] = [];
  
  const visitedArray = new Uint8Array(size);
  const frontierArray = new Uint8Array(size);
  const frontierQueue: number[] = [];
  const parentMap = new Int32Array(size).fill(-1);
  
  const startIdx = start.row * cols + start.col;
  const endIdx = end.row * cols + end.col;
  
  frontierQueue.push(startIdx);
  visitedArray[startIdx] = 1;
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

  while (frontierQueue.length > 0) {
    const currentIdx = frontierQueue.shift()!;
    frontierArray[currentIdx] = 0; // Ya no está en la frontera pura, está explorado
    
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

    for (const dir of DIRS) {
      const nr = r + dir.r;
      const nc = c + dir.c;
      
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        const neighborIdx = nr * cols + nc;
        if (grid[nr][nc] !== 'obstacle' && visitedArray[neighborIdx] === 0) {
          visitedArray[neighborIdx] = 1;
          frontierArray[neighborIdx] = 1;
          frontierQueue.push(neighborIdx);
          parentMap[neighborIdx] = currentIdx;
          expanded = true;
        }
      }
    }

    if (expanded) {
      recordStep(currentIdx);
    }
  }

  recordStep(null, null, true);
  return history;
};
