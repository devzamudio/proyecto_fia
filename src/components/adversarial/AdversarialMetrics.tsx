import { useAdversarialStore } from '../../store/useAdversarialStore';
import { Activity, Cpu } from 'lucide-react';
import type { AdversarialMetrics } from '../../types/adversarial';

export const AdversarialMetricsPanel = () => {
  const { lastMetricsX, lastMetricsO, gameMode } = useAdversarialStore();

  const renderMetrics = (title: string, metrics: AdversarialMetrics, isX: boolean) => (
    <div className={`p-4 rounded-xl border ${isX ? 'bg-blue-950/20 border-blue-900/50' : 'bg-red-950/20 border-red-900/50'}`}>
      <div className="flex items-center gap-2 mb-3">
        <Cpu className={`w-4 h-4 ${isX ? 'text-blue-500' : 'text-red-500'}`} />
        <h3 className={`text-xs font-bold uppercase tracking-wider ${isX ? 'text-blue-400' : 'text-red-400'}`}>{title}</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900/50 p-2.5 rounded-lg flex flex-col items-center justify-center">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Nodos Expandidos</span>
          <span className="font-mono text-lg font-bold text-white">{metrics.nodesExpanded.toLocaleString()}</span>
        </div>
        <div className="bg-slate-900/50 p-2.5 rounded-lg flex flex-col items-center justify-center">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Tiempo</span>
          <span className="font-mono text-lg font-bold text-amber-400">{metrics.timeMs} ms</span>
        </div>
      </div>
      <div className="mt-3 text-center text-[10px] text-slate-500 uppercase tracking-wider flex items-center justify-center gap-1">
        <span>Evaluación Heurística:</span>
        <span className={`font-mono font-bold ${metrics.bestScore > 0 ? 'text-emerald-400' : metrics.bestScore < 0 ? 'text-red-400' : 'text-slate-300'}`}>
          {metrics.bestScore}
        </span>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col gap-4 w-full">
      <div className="flex items-center gap-2 text-white">
        <Activity className="w-5 h-5 text-emerald-500" />
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Métricas de Análisis</h2>
      </div>

      {!lastMetricsX && !lastMetricsO && (
        <div className="text-center p-6 text-sm text-slate-500 border border-dashed border-slate-700 rounded-xl">
          Realiza un movimiento para que la Inteligencia Artificial comience a expandir el árbol de búsqueda.
        </div>
      )}

      {gameMode === 'minimax_vs_alphabeta' && lastMetricsX && (
        renderMetrics("Minimax Puro (X)", lastMetricsX, true)
      )}

      {lastMetricsO && (
        renderMetrics(
          gameMode === 'minimax_vs_alphabeta' 
            ? "Alpha-Beta Pruning (O)" 
            : `${lastMetricsO.algorithm === 'minimax' ? 'Minimax Puro' : 'Alpha-Beta Pruning'} (O)`, 
          lastMetricsO, 
          false
        )
      )}
    </div>
  );
};
