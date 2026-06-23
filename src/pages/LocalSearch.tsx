import { NQueensBoard } from '../components/local/NQueensBoard';
import { NQueensControls } from '../components/local/NQueensControls';
import { LocalPlaybackControls } from '../components/local/LocalPlaybackControls';
import { LocalActionLog } from '../components/local/LocalActionLog';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';

export const LocalSearch = () => {
  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Búsqueda Local</h1>
          <Link to="/teoria/local" className="text-blue-500 hover:text-blue-400 transition-colors" title="Ver teoría algorítmica">
            <HelpCircle className="w-6 h-6" />
          </Link>
        </div>
        <p className="text-slate-400 mt-1 max-w-2xl text-sm">
          Configura el tamaño del tablero y la posición inicial de las N-Reinas. El algoritmo de Hill Climbing intentará encontrar una solución (cero conflictos) moviendo una reina por columna.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Panel Izquierdo: Controles */}
        <div className="w-full lg:w-[22rem] flex-shrink-0 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          <NQueensControls />
          <LocalPlaybackControls />
        </div>
        
        {/* Panel Central: Tablero */}
        <div className="flex-1 flex flex-col gap-4 min-w-0 min-h-0 items-center justify-center">
          <NQueensBoard />
        </div>

        {/* Panel Derecho: Action Log */}
        <div className="w-full lg:w-72 flex-shrink-0 min-h-0 h-[300px] lg:h-auto flex flex-col">
          <LocalActionLog />
        </div>
      </div>
    </div>
  );
};

export default LocalSearch;
