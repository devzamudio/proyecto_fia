import { useState } from 'react';
import { useSokobanStore } from '../../store/useSokobanStore';
import { SokobanCell } from './SokobanCell';

export const SokobanGrid = () => {
  const { 
    staticGrid, rows, cols, playerPos: basePlayerPos, boxesPositions: baseBoxes, 
    setCellContent, drawingTool, playbackState, history, currentStepIndex, metrics
  } = useSokobanStore();
  
  const [isMouseDown, setIsMouseDown] = useState(false);

  const isIdle = playbackState === 'idle';
  const currentStep = !isIdle && history.length > 0 ? history[currentStepIndex] : null;
  
  const activePlayerPos = currentStep ? currentStep.playerPos : basePlayerPos;
  const activeBoxes = currentStep ? currentStep.boxesPositions : baseBoxes;

  const handleInteract = (r: number, c: number) => {
    if (!isIdle) return;
    setCellContent(r, c, drawingTool);
  };

  return (
    <div 
      className="relative w-full h-full flex flex-col items-center justify-center bg-slate-900 p-2 rounded-xl shadow-sm border border-slate-800 overflow-hidden"
      style={{ containerType: 'size' }}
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
        onMouseLeave={() => setIsMouseDown(false)}
        onMouseUp={() => setIsMouseDown(false)}
        onMouseDown={() => setIsMouseDown(true)}
      >
        {/* Coordenadas X (Columnas) */}
        {Array.from({ length: cols }).map((_, c) => (
          <div 
             key={`col-h-${c}`}
             className="absolute -top-6 h-6 flex items-center justify-center text-[10px] md:text-xs text-slate-500 font-mono font-bold select-none pointer-events-none"
             style={{ left: `${(c / cols) * 100}%`, width: `${(1 / cols) * 100}%` }}
          >
            {c}
          </div>
        ))}

        {/* Coordenadas Y (Filas) */}
        {Array.from({ length: rows }).map((_, r) => (
          <div 
             key={`row-h-${r}`}
             className="absolute -left-6 w-6 flex items-center justify-center text-[10px] md:text-xs text-slate-500 font-mono font-bold select-none pointer-events-none"
             style={{ top: `${(r / rows) * 100}%`, height: `${(1 / rows) * 100}%` }}
          >
            {r}
          </div>
        ))}
        {staticGrid.map((rowArr, r) => 
          rowArr.map((staticType, c) => {
            const hasBox = activeBoxes.some(b => b.row === r && b.col === c);
            const hasPlayer = activePlayerPos?.row === r && activePlayerPos?.col === c;

            return (
              <SokobanCell 
                key={`${r}-${c}`}
                row={r}
                col={c}
                staticType={staticType}
                hasBox={hasBox}
                hasPlayer={hasPlayer}
                onMouseDown={() => {
                  setIsMouseDown(true);
                  handleInteract(r, c);
                }}
                onMouseEnter={() => {
                  if (isMouseDown) handleInteract(r, c);
                }}
              />
            );
          })
        )}
      </div>
    </div>
  );
};
