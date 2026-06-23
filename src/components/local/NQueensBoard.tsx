import { useLocalStore } from '../../store/useLocalStore';
import { Crown } from 'lucide-react';
import { motion } from 'framer-motion';
import { getAttackingPairs } from '../../utils/nQueensUtils';

export const NQueensBoard = () => {
  const { n, queens: baseQueens, moveQueen, playbackState, history, currentStepIndex } = useLocalStore();

  const isIdle = playbackState === 'idle';
  const currentStep = !isIdle && history.length > 0 ? history[currentStepIndex] : null;
  const activeQueens = currentStep ? currentStep.queens : baseQueens;
  const attackingPairs = getAttackingPairs(activeQueens);

  return (
    <div 
      className="relative w-full h-full flex flex-col items-center justify-center bg-slate-900 p-2 rounded-xl shadow-sm border border-slate-800 overflow-hidden"
      style={{ containerType: 'size' }}
    >
      <div 
        className="relative grid border-4 border-slate-800 shadow-2xl overflow-visible ml-4 mt-4"
        style={{ 
          gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${n}, minmax(0, 1fr))`,
          width: `min(85cqw, 85cqh)`,
          height: `min(85cqw, 85cqh)`
        }}
      >
        {/* Coordenadas X (Columnas) */}
        {Array.from({ length: n }).map((_, c) => (
          <div 
             key={`col-h-${c}`}
             className="absolute -top-6 h-6 flex items-center justify-center text-[10px] md:text-xs text-slate-500 font-mono font-bold select-none pointer-events-none"
             style={{ left: `${(c / n) * 100}%`, width: `${(1 / n) * 100}%` }}
          >
            {c}
          </div>
        ))}

        {/* Coordenadas Y (Filas) */}
        {Array.from({ length: n }).map((_, r) => (
          <div 
             key={`row-h-${r}`}
             className="absolute -left-6 w-6 flex items-center justify-center text-[10px] md:text-xs text-slate-500 font-mono font-bold select-none pointer-events-none"
             style={{ top: `${(r / n) * 100}%`, height: `${(1 / n) * 100}%` }}
          >
            {r}
          </div>
        ))}
        {/* SVG Overlay para líneas de amenaza */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" overflow="visible">
          {attackingPairs.map((pair, idx) => {
            const x1 = `${(pair.q1.col + 0.5) * (100 / n)}%`;
            const y1 = `${(pair.q1.row + 0.5) * (100 / n)}%`;
            const x2 = `${(pair.q2.col + 0.5) * (100 / n)}%`;
            const y2 = `${(pair.q2.row + 0.5) * (100 / n)}%`;
            
            return (
              <line 
                key={idx}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#ef4444"
                strokeWidth="4"
                strokeOpacity="0.7"
                strokeLinecap="round"
                strokeDasharray="10,8"
                className="drop-shadow-lg"
              />
            );
          })}
        </svg>
        {Array.from({ length: n * n }).map((_, index) => {
          const row = Math.floor(index / n);
          const col = index % n;
          const isLight = (row + col) % 2 === 0;
          const hasQueen = activeQueens[col] === row;

          return (
            <div
              key={index}
              onClick={() => {
                if (isIdle) moveQueen(col, row);
              }}
              className={`relative flex items-center justify-center cursor-pointer transition-colors
                ${isLight ? 'bg-slate-300 hover:bg-slate-400' : 'bg-slate-600 hover:bg-slate-700'}
              `}
            >
              {hasQueen && (
                <motion.div
                  layoutId={`queen-${col}`}
                  className="absolute inset-[10%] flex items-center justify-center"
                  initial={false}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <Crown className={`w-3/4 h-3/4 ${isLight ? 'text-slate-900 drop-shadow-md' : 'text-slate-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]'}`} strokeWidth={2.5} />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
