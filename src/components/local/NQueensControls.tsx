import { useLocalStore } from '../../store/useLocalStore';
import { Settings2, Shuffle, Trash2 } from 'lucide-react';
import { calculateConflicts } from '../../utils/nQueensUtils';

export const NQueensControls = () => {
  const { n, setN, generateRandomBoard, resetBoard, playbackState, queens } = useLocalStore();

  const isIdle = playbackState === 'idle';
  const conflicts = calculateConflicts(queens);

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col gap-6 w-full">
      <div>
        <div className="flex items-center gap-2 mb-4 text-white">
          <Settings2 className="w-5 h-5 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Dimensiones</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1 text-slate-500">
              <span>N (Filas / Columnas / Reinas)</span>
              <span className="font-mono text-blue-400">{n}</span>
            </div>
            <input 
              type="range" min="5" max="20" value={n} 
              onChange={(e) => setN(Number(e.target.value))}
              disabled={!isIdle}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
        <h3 className="text-xs uppercase text-slate-400 mb-1 tracking-wider">Estado Inicial</h3>
        <p className="text-sm text-slate-300">
          Conflictos (Heurística): <span className={`font-bold font-mono ml-2 ${conflicts === 0 ? 'text-emerald-400' : 'text-red-400'}`}>{conflicts}</span>
        </p>
      </div>

      <div>
         <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Acciones</h2>
         <div className="grid grid-cols-2 gap-2">
           <button 
             onClick={resetBoard}
             disabled={!isIdle}
             className="flex items-center justify-center gap-2 bg-red-950/30 hover:bg-red-900/40 text-red-400 p-2.5 rounded-xl text-sm transition-colors disabled:opacity-50"
           >
             <Trash2 className="w-4 h-4" /> Reset
           </button>
           <button 
             onClick={generateRandomBoard}
             disabled={!isIdle}
             className="flex items-center justify-center gap-2 bg-emerald-950/30 hover:bg-emerald-900/40 text-emerald-400 p-2.5 rounded-xl text-sm transition-colors disabled:opacity-50"
           >
             <Shuffle className="w-4 h-4" /> Aleatorio
           </button>
         </div>
      </div>
    </div>
  );
};
