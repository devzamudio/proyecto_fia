import { useUninformedStore } from '../../store/useUninformedStore';
import { Eraser, User, Gem, Waves, Trash2, Shuffle } from 'lucide-react';
import type { DrawingTool } from '../../types';

const TOOLS: { id: DrawingTool; icon: React.ElementType; label: string; desc: string }[] = [
  { id: 'move_start', icon: User, label: 'Personaje', desc: 'Punto de inicio' },
  { id: 'move_end', icon: Gem, label: 'Meta', desc: 'Destino final' },
  { id: 'draw_obstacle', icon: Waves, label: 'Charco', desc: 'Obstáculo intransitable' },
  { id: 'erase', icon: Eraser, label: 'Borrador', desc: 'Eliminar elemento' }
];

export const MazeControls = () => {
  const { 
    rows, cols, setDimensions, 
    drawingTool, setDrawingTool, 
    resetGrid, generateRandomMaze, playbackState 
  } = useUninformedStore();

  const isIdle = playbackState === 'idle';

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col gap-6">
      <div>
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Dimensiones</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1 text-slate-500">
              <span>Filas</span>
              <span className="font-mono text-blue-400">{rows}</span>
            </div>
            <input 
              type="range" min="8" max="30" value={rows} 
              onChange={(e) => setDimensions(Number(e.target.value), cols)}
              disabled={!isIdle}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1 text-slate-500">
              <span>Columnas</span>
              <span className="font-mono text-blue-400">{cols}</span>
            </div>
            <input 
              type="range" min="8" max="30" value={cols} 
              onChange={(e) => setDimensions(rows, Number(e.target.value))}
              disabled={!isIdle}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Herramientas</h2>
        <div className="flex flex-col gap-2">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isSelected = drawingTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => setDrawingTool(tool.id)}
                disabled={!isIdle}
                className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${
                  isSelected 
                    ? 'bg-blue-600 shadow-lg shadow-blue-900/50 text-white' 
                    : 'hover:bg-slate-800 text-slate-400 disabled:opacity-50'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-blue-500' : 'bg-slate-800'}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium leading-none mb-1">{tool.label}</div>
                  <div className={`text-[10px] ${isSelected ? 'text-blue-200' : 'text-slate-500'}`}>{tool.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
         <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Acciones</h2>
         <div className="grid grid-cols-2 gap-2">
           <button 
             onClick={() => resetGrid()}
             disabled={!isIdle}
             className="flex items-center justify-center gap-2 bg-red-950/30 hover:bg-red-900/40 text-red-400 p-2.5 rounded-xl text-sm transition-colors disabled:opacity-50"
           >
             <Trash2 className="w-4 h-4" /> Limpiar
           </button>
           <button 
             onClick={() => generateRandomMaze(0.3)}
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
