import type { SokobanStaticCell } from '../types/sokoban';
import type { Position } from '../types';

export const createEmptySokobanGrid = (rows: number, cols: number): SokobanStaticCell[][] => {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      // Paredes en los bordes por defecto
      if (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) {
        return 'wall';
      }
      return 'empty';
    })
  );
};

const DIRS = [
  { r: -1, c: 0 },
  { r: 1, c: 0 },
  { r: 0, c: -1 },
  { r: 0, c: 1 }
];

export const generateReversePlaySokoban = (rows: number, cols: number, numBoxes: number = 3) => {
  let bestAttempt: { grid: SokobanStaticCell[][], boxes: Position[], player: Position } | null = null;
  let leastBoxesOnGoal = Infinity;

  // Realizamos múltiples intentos para garantizar matemáticamente que las cajas se separen de las metas
  for (let attempt = 0; attempt < 50; attempt++) {
    const grid = createEmptySokobanGrid(rows, cols);
    const boxes: Position[] = [];
    let player: Position | null = null;

    // 1. Añadir obstáculos aleatorios en el centro
    for (let r = 2; r < rows - 2; r++) {
      for (let c = 2; c < cols - 2; c++) {
        if (Math.random() < 0.25) {
          grid[r][c] = 'wall';
        }
      }
    }

    const getRandomEmptyPos = (): Position => {
      let limit = 1000;
      while (limit-- > 0) {
        const r = Math.floor(Math.random() * (rows - 2)) + 1;
        const c = Math.floor(Math.random() * (cols - 2)) + 1;
        if (grid[r][c] === 'empty') return { row: r, col: c };
      }
      return { row: 1, col: 1 };
    };

    // 2. Colocar metas y cajas encima de ellas
    for (let i = 0; i < numBoxes; i++) {
      const pos = getRandomEmptyPos();
      grid[pos.row][pos.col] = 'goal';
      boxes.push({ ...pos });
    }

    // 3. Colocar al jugador
    const firstBox = boxes[0];
    for (const d of DIRS) {
      const pr = firstBox.row + d.r;
      const pc = firstBox.col + d.c;
      if (pr > 0 && pr < rows - 1 && pc > 0 && pc < cols - 1 && grid[pr][pc] !== 'wall' && !boxes.some(b => b.row === pr && b.col === pc)) {
        player = { row: pr, col: pc };
        break;
      }
    }
    if (!player) player = getRandomEmptyPos();

    // 4. REVERSE PLAY: Caminar aleatoriamente y jalar cajas
    const REVERSE_STEPS = 10000;
    
    for (let step = 0; step < REVERSE_STEPS; step++) {
      const dir = DIRS[Math.floor(Math.random() * DIRS.length)];
      const newPr: number = player!.row + dir.r;
      const newPc: number = player!.col + dir.c;

      if (
        newPr > 0 && newPr < rows - 1 && newPc > 0 && newPc < cols - 1 &&
        grid[newPr][newPc] !== 'wall' &&
        !boxes.some(b => b.row === newPr && b.col === newPc)
      ) {
        const pullDir = { r: -dir.r, c: -dir.c };
        const boxRow = player.row + pullDir.r;
        const boxCol = player.col + pullDir.c;

        const boxIndex = boxes.findIndex(b => b.row === boxRow && b.col === boxCol);
        
        // Mayor probabilidad de jalar para asegurar dispersión
        if (boxIndex !== -1 && Math.random() < 0.8) {
          boxes[boxIndex] = { row: player.row, col: player.col };
        }
        player = { row: newPr, col: newPc };
      }
    }

    // Validación
    const boxesOnGoal = boxes.filter(b => grid[b.row][b.col] === 'goal').length;
    if (boxesOnGoal === 0) {
      return { grid, boxes, player }; // Nivel perfecto
    }

    if (boxesOnGoal < leastBoxesOnGoal) {
      leastBoxesOnGoal = boxesOnGoal;
      bestAttempt = { grid, boxes, player };
    }
  }

  // Fallback: Si el laberinto bloqueó matemáticamente algunas cajas, las forzamos visualmente fuera de la meta
  const { grid, boxes, player } = bestAttempt!;
  for (let i = 0; i < boxes.length; i++) {
    if (grid[boxes[i].row][boxes[i].col] === 'goal') {
       for (let r = 1; r < rows - 1; r++) {
         for (let c = 1; c < cols - 1; c++) {
           if (grid[r][c] === 'empty' && !boxes.some(b => b.row === r && b.col === c) && (player.row !== r || player.col !== c)) {
             boxes[i] = { row: r, col: c };
             break;
           }
         }
         if (grid[boxes[i].row][boxes[i].col] !== 'goal') break;
       }
    }
  }

  return { grid, boxes, player };
};
