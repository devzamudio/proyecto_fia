import { useEffect } from 'react';
import { useSokobanStore } from '../../store/useSokobanStore';
import { Play, Pause, Square, SkipBack, SkipForward, Rabbit, Turtle } from 'lucide-react';
import type { SokobanAlgorithmType } from '../../types/sokoban';

export const SokobanPlaybackControls = () => {
  const { 
    playbackState, algorithm, speed, currentStepIndex, history,
    play, pause, resetPlayback, stepForward, stepBackward, setAlgorithm, setSpeed, tick, runAlgorithm
  } = useSokobanStore();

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

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between">
        <select 
          value={algorithm} 
          onChange={(e) => setAlgorithm(e.target.value as SokobanAlgorithmType)}
          disabled={playbackState === 'playing' || playbackState === 'paused'}
          className="bg-slate-800 border border-slate-700 text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 text-white"
        >
          <option value="greedy">Greedy Best-First Search</option>
          <option value="astar">A* (A-Star) Search</option>
        </select>

        <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-xl">
          <button onClick={stepBackward} disabled={isIdle || currentStepIndex === 0} className="p-2 hover:bg-slate-700 rounded-full disabled:opacity-30">
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          
          {playbackState === 'playing' ? (
            <button onClick={pause} className="p-3 bg-blue-600 hover:bg-blue-500 rounded-full text-white shadow-lg shadow-blue-900/50">
              <Pause className="w-6 h-6 fill-current" />
            </button>
          ) : (
            <button onClick={() => { if(isIdle) runAlgorithm(); play(); }} disabled={playbackState === 'finished'} className="p-3 bg-blue-600 hover:bg-blue-500 rounded-full text-white shadow-lg shadow-blue-900/50 disabled:bg-slate-600 disabled:shadow-none">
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
