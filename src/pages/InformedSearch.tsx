import { SokobanGrid } from '../components/sokoban/SokobanGrid';
import { SokobanControls } from '../components/sokoban/SokobanControls';
import { SokobanPlaybackControls } from '../components/sokoban/SokobanPlaybackControls';
import { SokobanActionLog } from '../components/sokoban/SokobanActionLog';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';

export const InformedSearch = () => {
  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Búsqueda Informada (Sokoban)</h1>
          <Link to="/teoria/informada" className="text-blue-500 hover:text-blue-400 transition-colors" title="Ver teoría algorítmica">
            <HelpCircle className="w-6 h-6" />
          </Link>
        </div>
        <p className="text-slate-400 mt-1 max-w-2xl text-sm">
          Diseña un nivel de Sokoban colocando paredes, metas, cajas y a tu trabajador. Luego usa algoritmos heurísticos para encontrar la solución óptima.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        <div className="w-full lg:w-72 flex-shrink-0 overflow-y-auto pr-2 custom-scrollbar">
          <SokobanControls />
        </div>
        
        <div className="flex-1 flex flex-col gap-4 min-w-0 min-h-0">
          <div className="flex-1 flex items-center justify-center bg-slate-900/50 rounded-2xl border border-slate-800/60 p-4 min-h-0 overflow-hidden">
            <SokobanGrid />
          </div>

          <div className="flex-shrink-0">
            <SokobanPlaybackControls />
          </div>
        </div>

        <div className="w-full lg:w-72 flex-shrink-0 min-h-0 h-[300px] lg:h-auto flex flex-col">
          <SokobanActionLog />
        </div>
      </div>
    </div>
  );
};

export default InformedSearch;
