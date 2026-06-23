import { useSokobanStore } from '../../store/useSokobanStore';
import { Square, Package, Star, User, Eraser, Trash2, Shuffle, Activity } from 'lucide-react';
import type { SokobanDrawingTool } from '../../types/sokoban';

const TOOLS: { id: SokobanDrawingTool; icon: React.ElementType; label: string; desc: string }[] = [
  { id: 'draw_wall', icon: Square, label: 'Pared', desc: 'Bloque estático' },
  { id: 'draw_goal', icon: Star, label: 'Meta', desc: 'Destino de caja' },
  { id: 'draw_box', icon: Package, label: 'Caja', desc: 'Bloque movible' },
  { id: 'move_player', icon: User, label: 'Jugador', desc: 'Punto de inicio' },
  { id: 'erase', icon: Eraser, label: 'Borrador', desc: 'Eliminar elemento' }
];

export const SokobanControls = () => {
  const { 
    drawingTool, setDrawingTool, 
    resetGrid, generateRandomSokoban, playbackState,
    history, currentStepIndex, metrics
  } = useSokobanStore();

  const isIdle = playbackState === 'idle';
  const currentStep = !isIdle && history.length > 0 ? history[currentStepIndex] : null;

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col gap-6">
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
             className="flex items-center justify-center gap-2 bg-red-950/30 hover:bg-red-900/40 text-red-400 p-2.5 rounded-xl text-sm transition-colors"
           >
             <Trash2 className="w-4 h-4" /> Limpiar
           </button>
           <button 
             onClick={() => generateRandomSokoban()}
             className="flex items-center justify-center gap-2 bg-emerald-950/30 hover:bg-emerald-900/40 text-emerald-400 p-2.5 rounded-xl text-sm transition-colors"
           >
             <Shuffle className="w-4 h-4" /> Aleatorio
           </button>
         </div>
      </div>

      {/* METRICS */}
      {!isIdle && currentStep && (
        <div className="mt-2 border-t border-slate-700/50 pt-6">
          <div className="flex items-center gap-2 mb-4">
             <Activity className="w-5 h-5 text-emerald-500" />
             <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Análisis</h2>
          </div>
          
          <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl shadow-inner flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-2 text-center divide-x divide-slate-700">
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px] uppercase tracking-wider" title="Costo Total">f(n)</span>
                <span className="text-white font-bold text-lg">{currentStep.f}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px] uppercase tracking-wider" title="Pasos Actuales">g(n)</span>
                <span className="text-emerald-400 font-bold text-lg">{currentStep.g}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px] uppercase tracking-wider" title="Heurística">h(n)</span>
                <span className="text-blue-400 font-bold text-lg">{currentStep.h}</span>
              </div>
            </div>

            {metrics && (
              <div className="bg-slate-900 rounded-lg p-3 text-xs text-slate-400 flex flex-col gap-1 border border-slate-800">
                <div className="flex justify-between items-center">
                  <span>Nodos Explorados:</span>
                  <span className="text-white font-mono">{metrics.nodesExplored.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span>Tiempo de Cálculo:</span>
                  <span className="text-amber-400 font-mono">{metrics.timeMs}ms</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
