import { GridMap } from '../components/environments/GridMap';
import { MazeControls } from '../components/common/MazeControls';
import { PlaybackControls } from '../components/common/PlaybackControls';
import { ActionLog } from '../components/uninformed/ActionLog';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';

export const UninformedSearch = () => {
  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Búsqueda No Informada</h1>
          <Link to="/teoria/no-informada" className="text-blue-500 hover:text-blue-400 transition-colors" title="Ver teoría algorítmica">
            <HelpCircle className="w-6 h-6" />
          </Link>
        </div>
        <p className="text-slate-400 mt-1 max-w-2xl text-sm">
          Configura el laberinto. Coloca el inicio, meta y los obstáculos. Luego usa los controles inferiores para reproducir los algoritmos paso a paso.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Panel Izquierdo: Controles de Edición */}
        <div className="w-full lg:w-72 flex-shrink-0 overflow-y-auto pr-2 custom-scrollbar">
          <MazeControls />
        </div>
        
        {/* Panel Central: Cuadrícula y Reproductor */}
        <div className="flex-1 flex flex-col gap-4 min-w-0 min-h-0">
          {/* Tablero */}
          <div className="flex-1 flex items-center justify-center bg-slate-900/50 rounded-2xl border border-slate-800/60 p-4 min-h-0 overflow-hidden">
            <GridMap />
          </div>

          {/* Reproductor */}
          <div className="flex-shrink-0">
            <PlaybackControls />
          </div>
        </div>

        {/* Panel Derecho: Action Log */}
        <div className="w-full lg:w-72 flex-shrink-0 min-h-0 flex flex-col h-[300px] lg:h-auto">
          <ActionLog />
        </div>
      </div>
    </div>
  );
};

export default UninformedSearch;
