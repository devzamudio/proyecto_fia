import { useEffect, useState } from 'react';
import { useUninformedStore } from '../../store/useUninformedStore';
import { Play, Pause, Square, SkipBack, SkipForward, Rabbit, Turtle, GripVertical } from 'lucide-react';
import type { AlgorithmType, Direction } from '../../types';

const DIR_LABELS: Record<Direction, string> = {
  up: 'Arriba',
  down: 'Abajo',
  left: 'Izquierda',
  right: 'Derecha'
};

export const PlaybackControls = () => {
  const { 
    playbackState, algorithm, speed, currentStepIndex, history,
    useCustomPriority, prioritySequence,
    play, pause, resetPlayback, stepForward, stepBackward, setAlgorithm, setSpeed, tick,
    setUseCustomPriority, setPrioritySequence
  } = useUninformedStore();

  const [draggedItem, setDraggedItem] = useState<Direction | null>(null);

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

  const handleDragStart = (e: React.DragEvent, dir: Direction) => {
    setDraggedItem(dir);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, targetDir: Direction) => {
    e.preventDefault(); 
    if (!draggedItem || draggedItem === targetDir || !isIdle) return;
    
    const newSeq = [...prioritySequence];
    const draggedIdx = newSeq.indexOf(draggedItem);
    const targetIdx = newSeq.indexOf(targetDir);
    
    newSeq.splice(draggedIdx, 1);
    newSeq.splice(targetIdx, 0, draggedItem);
    
    setPrioritySequence(newSeq);
  };

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col gap-4 w-full">
      
      {/* Controles Principales */}
      <div className="flex items-center justify-between">
        
        {/* Selector de Algoritmo */}
        <select 
          value={algorithm} 
          onChange={(e) => setAlgorithm(e.target.value as AlgorithmType)}
          disabled={playbackState === 'playing' || playbackState === 'paused'}
          className="bg-slate-800 border border-slate-700 text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 text-white"
        >
          <option value="bfs">Búsqueda en Anchura (BFS)</option>
          <option value="dfs">Búsqueda en Profundidad (DFS)</option>
        </select>

        {/* Reproductor */}
        <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-xl">
          <button onClick={stepBackward} disabled={isIdle || currentStepIndex === 0} className="p-2 hover:bg-slate-700 rounded-full disabled:opacity-30">
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          
          {playbackState === 'playing' ? (
            <button onClick={pause} className="p-3 bg-blue-600 hover:bg-blue-500 rounded-full text-white shadow-lg shadow-blue-900/50">
              <Pause className="w-6 h-6 fill-current" />
            </button>
          ) : (
            <button onClick={play} disabled={playbackState === 'finished'} className="p-3 bg-blue-600 hover:bg-blue-500 rounded-full text-white shadow-lg shadow-blue-900/50 disabled:bg-slate-600 disabled:shadow-none">
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            </button>
          )}

          <button onClick={stepForward} disabled={isIdle || currentStepIndex === totalSteps} className="p-2 hover:bg-slate-700 rounded-full disabled:opacity-30">
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
          
          <div className="w-px h-6 bg-slate-700 mx-1"></div>
          
          <button onClick={resetPlayback} disabled={isIdle} className="p-2 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-full disabled:opacity-30">
            <Square className="w-5 h-5 fill-current" />
          </button>
        </div>

        {/* Velocidad */}
        <div className="flex items-center gap-3">
          <Turtle className="w-4 h-4 text-slate-500" />
          <input 
            type="range" min="10" max="500" step="10" 
            value={510 - speed} 
            onChange={(e) => setSpeed(510 - Number(e.target.value))}
            className="w-24 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <Rabbit className="w-4 h-4 text-slate-500" />
        </div>
      </div>

      {/* Selector de Prioridad DFS */}
      {algorithm === 'dfs' && (
        <div className="pt-3 border-t border-slate-800 flex flex-col gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300 cursor-pointer w-max">
            <input 
              type="checkbox" 
              checked={useCustomPriority}
              onChange={(e) => setUseCustomPriority(e.target.checked)}
              disabled={!isIdle}
              className="rounded bg-slate-800 border-slate-700 text-blue-500 focus:ring-blue-500/50"
            />
            Usar prioridad direccional personalizada
          </label>
          
          {useCustomPriority && (
            <div className="flex items-center gap-2 bg-slate-800/50 p-2 rounded-xl">
              <span className="text-xs text-slate-500 font-medium px-2 uppercase tracking-wider">Orden:</span>
              {prioritySequence.map((dir, index) => (
                <div 
                  key={dir}
                  draggable={isIdle}
                  onDragStart={(e) => handleDragStart(e, dir)}
                  onDragOver={(e) => handleDragOver(e, dir)}
                  onDragEnd={() => setDraggedItem(null)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors select-none ${
                    isIdle 
                      ? 'bg-slate-700 hover:bg-slate-600 text-white cursor-grab active:cursor-grabbing border border-slate-600' 
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
                  } ${draggedItem === dir ? 'opacity-50 border-blue-500' : ''}`}
                >
                  <GripVertical className="w-4 h-4 text-slate-400" />
                  <span className="w-5 h-5 flex items-center justify-center bg-slate-900/50 rounded-md text-xs text-slate-400 mr-1">
                    {index + 1}
                  </span>
                  {DIR_LABELS[dir]}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Barra de Progreso */}
      {!isIdle && (
        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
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
  );
};
