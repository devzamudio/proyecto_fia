import { useAdversarialStore } from '../../store/useAdversarialStore';
import { motion } from 'framer-motion';
import { getWinningLine } from '../../utils/ticTacToeUtils';
import { X, Circle } from 'lucide-react';

export const TicTacToeBoard = () => {
  const { board, makePlayerMove, status, turn, gameMode } = useAdversarialStore();
  
  const winningLine = status === 'x_won' || status === 'o_won' ? getWinningLine(board) : null;
  const isPlayerTurn = status === 'playing' && turn === 'X' && gameMode !== 'minimax_vs_alphabeta';

  return (
    <div className="bg-slate-900 p-8 rounded-2xl shadow-xl flex flex-col items-center justify-center border border-slate-800 w-full h-full min-h-[400px]">
      
      <div className="mb-8 text-center h-8 flex items-center justify-center">
        {status === 'playing' && (
          <span className={`text-lg font-bold tracking-widest uppercase ${turn === 'X' ? 'text-blue-400' : 'text-red-400'}`}>
            {isPlayerTurn ? 'Tu Turno (X)' : 'IA Pensando...'}
          </span>
        )}
        {status === 'x_won' && <span className="text-xl font-black text-blue-500 uppercase tracking-widest">¡Las X Ganan!</span>}
        {status === 'o_won' && <span className="text-xl font-black text-red-500 uppercase tracking-widest">¡Las O Ganan!</span>}
        {status === 'draw' && <span className="text-xl font-black text-amber-500 uppercase tracking-widest">¡Empate Perfecto!</span>}
      </div>

      <div className="relative w-full max-w-[400px] mt-6 ml-6 flex-shrink-0">
        {/* Coordenadas X (Columnas) */}
        {Array.from({ length: 3 }).map((_, c) => (
          <div 
             key={`col-h-${c}`}
             className="absolute -top-8 h-8 flex items-center justify-center text-base md:text-lg text-slate-500 font-mono font-bold select-none pointer-events-none"
             style={{ left: `${(c / 3) * 100}%`, width: `${(1 / 3) * 100}%` }}
          >
            {c}
          </div>
        ))}

        {/* Coordenadas Y (Filas) */}
        {Array.from({ length: 3 }).map((_, r) => (
          <div 
             key={`row-h-${r}`}
             className="absolute -left-8 w-8 flex items-center justify-center text-base md:text-lg text-slate-500 font-mono font-bold select-none pointer-events-none"
             style={{ top: `${(r / 3) * 100}%`, height: `${(1 / 3) * 100}%` }}
          >
            {r}
          </div>
        ))}

        <div className="grid grid-cols-3 grid-rows-3 gap-3 bg-slate-700 p-3 rounded-2xl shadow-inner w-full aspect-square">
          {board.map((cell, index) => {
          const isWinningCell = winningLine?.includes(index);

          return (
            <button
              key={index}
              disabled={cell !== null || status !== 'playing' || !isPlayerTurn}
              onClick={() => makePlayerMove(index)}
              className={`
                bg-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 relative overflow-hidden
                ${cell === null && status === 'playing' && isPlayerTurn ? 'hover:bg-slate-700 cursor-pointer' : 'cursor-default'}
                ${isWinningCell ? 'ring-4 ring-emerald-500 bg-slate-700/80 shadow-[0_0_20px_rgba(16,185,129,0.5)] z-10' : ''}
              `}
            >
              {cell === 'X' && (
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <X className="w-20 h-20 md:w-24 md:h-24 text-blue-500" strokeWidth={2.5} />
                </motion.div>
              )}
              {cell === 'O' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Circle className="w-16 h-16 md:w-20 md:h-20 text-red-500" strokeWidth={3} />
                </motion.div>
              )}
            </button>
          );
        })}
      </div>
      </div>
    </div>
  );
};
