import { useEffect } from 'react';
import { useLocalStore } from '../../store/useLocalStore';
import { Play, Pause, Square, SkipBack, SkipForward, Rabbit, Turtle, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const LocalPlaybackControls = () => {
  const { 
    playbackState, speed, currentStepIndex, history, metrics,
    play, pause, resetPlayback, stepForward, stepBackward, setSpeed, tick, runAlgorithm
  } = useLocalStore();

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (playbackState === 'playing') {
      interval = setInterval(() => {
        tick();
      }, speed);
    }
    return () => clearInterval(interval);
  }, [playbackState, speed, tick]);

  const isIdle = playbackState === 'idle';
  const totalSteps = history.length > 0 ? history.length - 1 : 0;
  const progress = totalSteps > 0 ? (currentStepIndex / totalSteps) * 100 : 0;
  const isFinished = playbackState === 'finished';

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col gap-4 w-full">
      <div className="flex flex-col gap-4">
        
        {/* Banner Didáctico de Resultado */}
        {isFinished && metrics && (
          <div className={`p-4 rounded-xl flex items-start gap-3 border ${
            metrics.success 
              ? 'bg-emerald-950/40 border-emerald-900/50 text-emerald-200' 
              : 'bg-amber-950/40 border-amber-900/50 text-amber-200'
          }`}>
            <div className="shrink-0 mt-0.5">
              {metrics.success ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <AlertTriangle className="w-5 h-5 text-amber-500" />}
            </div>
            <div>
              <h4 className={`font-bold text-sm ${metrics.success ? 'text-emerald-400' : 'text-amber-400'}`}>
                {metrics.success ? '¡Óptimo Global Alcanzado!' : 'Atrapado en un Óptimo Local'}
              </h4>
              <p className="text-xs mt-1 opacity-90 leading-relaxed">
                {metrics.success 
                  ? 'El algoritmo de Hill Climbing logró encontrar una configuración con cero conflictos.' 
                  : 'Ningún movimiento de reina a un estado vecino logra disminuir el número de conflictos actual. El algoritmo se ha detenido.'}
              </p>
              <div className="mt-3 flex gap-4 text-xs font-mono opacity-70">
                <span>Nodos: {metrics.nodesExplored.toLocaleString()}</span>
                <span>Tiempo: {metrics.timeMs}ms</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-xl flex-1 justify-center">
            <button onClick={stepBackward} disabled={isIdle || currentStepIndex === 0} className="p-2 hover:bg-slate-700 rounded-full disabled:opacity-30">
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            
            {playbackState === 'playing' ? (
              <button onClick={pause} className="p-3 bg-blue-600 hover:bg-blue-500 rounded-full text-white shadow-lg shadow-blue-900/50">
                <Pause className="w-6 h-6 fill-current" />
              </button>
            ) : (
              <button onClick={() => { if(isIdle) runAlgorithm(); play(); }} disabled={isFinished} className="p-3 bg-blue-600 hover:bg-blue-500 rounded-full text-white shadow-lg shadow-blue-900/50 disabled:bg-slate-600 disabled:shadow-none transition-colors">
                <Play className="w-6 h-6 fill-current translate-x-0.5" />
              </button>
            )}

            <button onClick={stepForward} disabled={isIdle || currentStepIndex === totalSteps} className="p-2 hover:bg-slate-700 rounded-full disabled:opacity-30">
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
            
            <div className="w-px h-6 bg-slate-700 mx-1"></div>
            
            <button onClick={resetPlayback} disabled={isIdle} className="p-2 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-full disabled:opacity-30 transition-colors">
              <Square className="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>
        
        <div className="flex flex-col bg-slate-800 p-3 rounded-xl gap-2">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider text-center">Velocidad</span>
            <div className="flex items-center gap-2 justify-center">
              <Turtle className="w-4 h-4 text-slate-500" />
              <input 
                type="range" min="10" max="500" step="10" 
                value={510 - speed} 
                onChange={(e) => setSpeed(510 - Number(e.target.value))}
                className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <Rabbit className="w-4 h-4 text-slate-500" />
            </div>
        </div>

        {!isIdle && (
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400 mt-2">
            <span>{currentStepIndex}</span>
            <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-200 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span>{totalSteps}</span>
          </div>
        )}
      </div>
    </div>
  );
};
