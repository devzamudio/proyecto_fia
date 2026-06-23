import { memo } from 'react';
import { motion } from 'framer-motion';
import { User, Star, Package } from 'lucide-react';
import type { SokobanStaticCell } from '../../types/sokoban';

interface SokobanCellProps {
  row: number;
  col: number;
  staticType: SokobanStaticCell;
  hasBox: boolean;
  hasPlayer: boolean;
  onMouseDown: (r: number, c: number) => void;
  onMouseEnter: (r: number, c: number) => void;
}

export const SokobanCell = memo(({ row, col, staticType, hasBox, hasPlayer, onMouseDown, onMouseEnter }: SokobanCellProps) => {
  const isGoal = staticType === 'goal';
  const boxOnGoal = hasBox && isGoal;

  return (
    <div
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      className={`relative w-full h-full border-r border-b border-slate-700/50 flex items-center justify-center cursor-pointer select-none transition-colors ${staticType === 'wall' ? 'bg-slate-700' : 'bg-slate-800 hover:bg-slate-700/50'}`}
    >
      {/* Capa 1: Meta */}
      {isGoal && (
        <Star className={`absolute w-1/2 h-1/2 ${boxOnGoal ? 'text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.8)]' : 'text-emerald-500/40'}`} fill="currentColor" />
      )}

      {/* Capa 2: Caja */}
      {hasBox && (
        <motion.div 
          layout
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`absolute inset-[10%] rounded-sm shadow-md border-2 ${boxOnGoal ? 'bg-amber-500 border-amber-300 shadow-amber-500/50 z-10' : 'bg-amber-700 border-amber-800 z-10'} flex items-center justify-center`}
        >
           <Package className="w-2/3 h-2/3 text-black/20" strokeWidth={1.5} />
        </motion.div>
      )}

      {/* Capa 3: Jugador */}
      {hasPlayer && (
        <motion.div
          layout
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute inset-[15%] bg-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/50 z-20 pointer-events-none"
        >
          <User className="w-2/3 h-2/3 text-white" strokeWidth={3} />
        </motion.div>
      )}
    </div>
  );
});

SokobanCell.displayName = 'SokobanCell';
