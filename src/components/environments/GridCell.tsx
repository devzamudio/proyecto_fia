import { motion } from 'framer-motion';
import { User, Gem, Waves } from 'lucide-react';
import type { CellType } from '../../types';

interface GridCellProps {
  type: CellType;
  row: number;
  col: number;
  isVisited?: boolean;
  isFrontier?: boolean;
  isPath?: boolean;
  onMouseDown: (r: number, c: number) => void;
  onMouseEnter: (r: number, c: number) => void;
}

export const GridCell = ({ type, row, col, isVisited, isFrontier, isPath, onMouseDown, onMouseEnter }: GridCellProps) => {
  let bgClass = 'bg-slate-800 hover:bg-slate-700';
  let Icon: any = null;
  let iconColor = '';
  let zIndex = 0;
  let isStart = false;

  // Lógica base
  if (type === 'obstacle') {
    bgClass = 'bg-slate-950 border-black';
    Icon = Waves;
    iconColor = 'text-slate-600';
  } else if (type === 'start') {
    bgClass = 'bg-slate-800 hover:bg-slate-700'; // Fondo base
    isStart = true;
    zIndex = 10;
  } else if (type === 'end') {
    bgClass = 'bg-amber-900/40 border-amber-500/50';
    Icon = Gem;
    iconColor = 'text-amber-400';
    zIndex = 10;
  }

  // Superposiciones de estado del algoritmo
  if (type === 'empty' || type === 'start') {
    if (isPath) {
      bgClass = 'bg-emerald-500 border-emerald-400';
      zIndex = 5;
    } else if (isFrontier) {
      bgClass = 'bg-blue-900/60 border-blue-500/50';
      zIndex = 2;
    } else if (isVisited) {
      bgClass = 'bg-blue-950 border-blue-900/50';
      zIndex = 1;
    }
  }

  return (
    <motion.div
      layout
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      className={`relative w-full h-full border-r border-b border-slate-700/50 flex items-center justify-center cursor-pointer select-none transition-colors duration-200 ${bgClass}`}
      style={{ zIndex }}
      initial={false}
      animate={{ 
        scale: isPath ? [0.8, 1.1, 1] : (isFrontier ? [0.9, 1] : 1),
      }}
      transition={{ duration: 0.2 }}
    >
      {isStart && (
        <div className="absolute inset-[15%] bg-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/50 z-20 pointer-events-none">
          <User className="w-2/3 h-2/3 text-white" strokeWidth={3} />
        </div>
      )}
      
      {!isStart && Icon && <Icon className={`w-3/5 h-3/5 ${iconColor}`} strokeWidth={2.5} />}
    </motion.div>
  );
};
