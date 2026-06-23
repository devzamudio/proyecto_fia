import { useState } from 'react';
import { useUninformedStore } from '../../store/useUninformedStore';
import { GridCell } from './GridCell';

export const GridMap = () => {
  const { grid, cols, rows, setCellType, drawingTool, playbackState, history, currentStepIndex } = useUninformedStore();
  const [isMouseDown, setIsMouseDown] = useState(false);

  // Obtener estado actual del historial
  const currentStep = history[currentStepIndex];
  
  // Memorizar path en un Set para búsquedas O(1)
  const pathSet = new Set(currentStep?.path || []);

  const handleInteract = (r: number, c: number) => {
    // Bloquear edición si el algoritmo está ejecutándose o pausado
    if (playbackState !== 'idle') return;

    let targetType = 'empty';
    if (drawingTool === 'draw_obstacle') targetType = 'obstacle';
    if (drawingTool === 'move_start') targetType = 'start';
    if (drawingTool === 'move_end') targetType = 'end';
    if (drawingTool === 'erase') targetType = 'empty';

    setCellType(r, c, targetType as any);
  };

  return (
    <div 
      className="bg-slate-900 p-2 rounded-xl shadow-sm border border-slate-800 w-full h-full flex items-center justify-center overflow-hidden"
      style={{ containerType: 'size' }}
      onMouseLeave={() => setIsMouseDown(false)}
      onMouseUp={() => setIsMouseDown(false)}
      onMouseDown={() => setIsMouseDown(true)}
    >
      <div 
        className="relative grid bg-slate-800 border-l border-t border-slate-700/50 overflow-visible rounded-sm ml-4 mt-4"
        style={{ 
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          width: `min(90cqw, calc(90cqh * (${cols} / ${rows})))`,
          height: `min(90cqh, calc(90cqw * (${rows} / ${cols})))`
        }}
        draggable={false}
      >
        {/* Coordenadas X (Columnas) */}
        {Array.from({ length: cols }).map((_, c) => (
          <div 
             key={`col-h-${c}`}
             className="absolute -top-6 h-6 flex items-center justify-center text-[10px] md:text-xs text-slate-500 font-mono font-bold select-none"
             style={{ left: `${(c / cols) * 100}%`, width: `${(1 / cols) * 100}%` }}
          >
            {c}
          </div>
        ))}

        {/* Coordenadas Y (Filas) */}
        {Array.from({ length: rows }).map((_, r) => (
          <div 
             key={`row-h-${r}`}
             className="absolute -left-6 w-6 flex items-center justify-center text-[10px] md:text-xs text-slate-500 font-mono font-bold select-none"
             style={{ top: `${(r / rows) * 100}%`, height: `${(1 / rows) * 100}%` }}
          >
            {r}
          </div>
        ))}
        {grid.map((rowArr, r) =>
          rowArr.map((cell, c) => {
            const idx = r * cols + c;
            const isVisited = currentStep?.visited?.[idx] === 1;
            const isFrontier = currentStep?.frontier?.[idx] === 1;
            
            return (
              <GridCell
                key={idx}
                row={r}
                col={c}
                type={cell}
                isVisited={isVisited}
                isFrontier={isFrontier}
                isPath={pathSet.has(idx)}
                onMouseDown={(row, col) => handleInteract(row, col)}
                onMouseEnter={(row, col) => {
                  if (isMouseDown) handleInteract(row, col);
                }}
              />
            )
          })
        )}
      </div>
    </div>
  );
};
