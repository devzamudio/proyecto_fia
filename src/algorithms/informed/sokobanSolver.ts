import { PriorityQueue } from '../../utils/PriorityQueue';
import type { Position } from '../../types';
import type { SokobanStaticCell, SokobanAlgorithmType, SokobanAlgorithmStep, SokobanMetrics } from '../../types/sokoban';

const DIRS = [
  { r: -1, c: 0 },
  { r: 1, c: 0 },
  { r: 0, c: -1 },
  { r: 0, c: 1 }
];

const encodeState = (player: Position, boxes: Position[]): string => {
  // Ordenar cajas para asegurar consistencia (el estado es el mismo sin importar el orden de las cajas en el arreglo)
  const sortedBoxes = [...boxes].sort((a, b) => {
    if (a.row !== b.row) return a.row - b.row;
    return a.col - b.col;
  });
  
  const boxStr = sortedBoxes.map(b => `${b.row},${b.col}`).join('|');
  return `${player.row},${player.col}#${boxStr}`;
};

const getHeuristic = (boxes: Position[], goals: Position[]): number => {
  let totalH = 0;
  // Heurística simple: suma de la distancia Manhattan de cada caja a su meta más cercana.
  for (const box of boxes) {
    let minD = Infinity;
    for (const goal of goals) {
      const d = Math.abs(box.row - goal.row) + Math.abs(box.col - goal.col);
      if (d < minD) minD = d;
    }
    totalH += minD;
  }
  return totalH;
};

export const solveSokoban = (
  grid: SokobanStaticCell[][],
  startPlayer: Position,
  startBoxes: Position[],
  algorithm: SokobanAlgorithmType
): { history: SokobanAlgorithmStep[], metrics: SokobanMetrics } | null => {
  
  const startTime = performance.now();
  const rows = grid.length;
  const cols = grid[0].length;
  
  const goals: Position[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 'goal') {
        goals.push({ row: r, col: c });
      }
    }
  }

  interface Node {
    player: Position;
    boxes: Position[];
    g: number;
    h: number;
    f: number;
    parent: Node | null;
  }

  const startH = getHeuristic(startBoxes, goals);
  const startNode: Node = {
    player: startPlayer,
    boxes: startBoxes,
    g: 0,
    h: startH,
    f: algorithm === 'astar' ? startH : startH, 
    parent: null
  };

  const pq = new PriorityQueue<Node>();
  pq.enqueue(startNode, startNode.f);

  const visited = new Set<string>();
  visited.add(encodeState(startPlayer, startBoxes));

  let nodesExplored = 0;
  const MAX_NODES = 2000000; // 2 Millones de nodos
  const MAX_TIME_MS = 8000; // 8 segundos máximo

  let solutionNode: Node | null = null;

  while (!pq.isEmpty()) {
    const current = pq.dequeue()!;
    nodesExplored++;

    if (nodesExplored > MAX_NODES) {
      break; 
    }

    if (nodesExplored % 10000 === 0) {
      if (performance.now() - startTime > MAX_TIME_MS) break;
    }

    if (current.h === 0) {
      solutionNode = current;
      break;
    }

    // Generar vecinos
    for (const dir of DIRS) {
      const newPr = current.player.row + dir.r;
      const newPc = current.player.col + dir.c;

      if (newPr < 0 || newPr >= rows || newPc < 0 || newPc >= cols) continue;
      if (grid[newPr][newPc] === 'wall') continue;

      const boxIndex = current.boxes.findIndex(b => b.row === newPr && b.col === newPc);
      
      let newBoxes = current.boxes;
      let validMove = true;

      if (boxIndex !== -1) {
        // Empujando caja
        const newBoxR = newPr + dir.r;
        const newBoxC = newPc + dir.c;

        if (newBoxR < 0 || newBoxR >= rows || newBoxC < 0 || newBoxC >= cols) validMove = false;
        else if (grid[newBoxR][newBoxC] === 'wall') validMove = false;
        else if (current.boxes.some(b => b.row === newBoxR && b.col === newBoxC)) validMove = false; 

        if (validMove) {
          newBoxes = [...current.boxes];
          newBoxes[boxIndex] = { row: newBoxR, col: newBoxC };
        }
      }

      if (!validMove) continue;

      const newPlayer = { row: newPr, col: newPc };
      const stateKey = encodeState(newPlayer, newBoxes);

      if (!visited.has(stateKey)) {
        visited.add(stateKey);
        
        const newG = current.g + 1;
        const newH = getHeuristic(newBoxes, goals);
        const newF = algorithm === 'astar' ? newG + newH : newH; // Greedy ignora el costo G

        const neighborNode: Node = {
          player: newPlayer,
          boxes: newBoxes,
          g: newG,
          h: newH,
          f: newF,
          parent: current
        };

        pq.enqueue(neighborNode, newF);
      }
    }
  }

  const timeMs = Math.round(performance.now() - startTime);

  if (!solutionNode) {
    return null; 
  }

  const path: SokobanAlgorithmStep[] = [];
  let curr: Node | null = solutionNode;
  while (curr !== null) {
    path.push({
      playerPos: curr.player,
      boxesPositions: curr.boxes,
      g: curr.g,
      h: curr.h,
      f: curr.f
    });
    curr = curr.parent;
  }
  
  path.reverse(); 

  return {
    history: path,
    metrics: {
      nodesExplored,
      timeMs,
      cost: solutionNode.g
    }
  };
};
