import { useAdversarialStore } from '../../store/useAdversarialStore';
import { Settings, Play, RotateCcw } from 'lucide-react';
import type { GameMode } from '../../types/adversarial';

export const AdversarialControls = () => {
  const { 
    gameMode, setGameMode, 
    startingPlayer, setStartingPlayer, 
    status, startGame, resetGame 
  } = useAdversarialStore();

  const isIdle = status === 'idle';
  const isPlaying = status === 'playing';

  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col gap-6 w-full">
      <div className="flex items-center gap-2 mb-2 text-white">
        <Settings className="w-5 h-5 text-blue-600" />
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Configuración</h2>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-400 uppercase tracking-wider">Modo de Juego</label>
          <select 
            value={gameMode} 
            onChange={(e) => setGameMode(e.target.value as GameMode)}
            disabled={isPlaying}
            className="bg-slate-800 border border-slate-700 text-sm rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 text-white w-full"
          >
            <option value="player_vs_minimax">Jugador vs Minimax</option>
            <option value="player_vs_alphabeta">Jugador vs Alpha-Beta Pruning</option>
            <option value="minimax_vs_alphabeta">IA vs IA (Minimax vs AlphaBeta)</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-400 uppercase tracking-wider">Primer Turno (X)</label>
          <div className="flex bg-slate-800 rounded-xl p-1">
            <button 
              disabled={isPlaying || gameMode === 'minimax_vs_alphabeta'}
              onClick={() => setStartingPlayer('X')}
              className={`flex-1 py-2 text-xs md:text-sm font-bold rounded-lg transition-all ${startingPlayer === 'X' ? 'bg-blue-600 shadow-md' : 'text-slate-400 hover:text-white disabled:opacity-30'}`}
            >
              Jugador
            </button>
            <button 
              disabled={isPlaying || gameMode === 'minimax_vs_alphabeta'}
              onClick={() => setStartingPlayer('O')}
              className={`flex-1 py-2 text-xs md:text-sm font-bold rounded-lg transition-all ${startingPlayer === 'O' ? 'bg-red-600 shadow-md' : 'text-slate-400 hover:text-white disabled:opacity-30'}`}
            >
              Agente IA
            </button>
          </div>
        </div>
      </div>

      <div className="mt-2">
        {isIdle ? (
          <button 
            onClick={startGame}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold p-3 rounded-xl transition-all shadow-lg shadow-blue-900/50"
          >
            <Play className="w-5 h-5 fill-current" /> Iniciar Partida
          </button>
        ) : (
          <button 
            onClick={resetGame}
            className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold p-3 rounded-xl transition-all"
          >
            <RotateCcw className="w-5 h-5" /> Abandonar / Reiniciar
          </button>
        )}
      </div>
    </div>
  );
};
