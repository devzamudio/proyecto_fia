import { useEffect, useRef } from 'react';
import { useAdversarialStore } from '../../store/useAdversarialStore';
import { ScrollText, ArrowRight } from 'lucide-react';

export const AdversarialActionLog = () => {
  const { moveHistory, status } = useAdversarialStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [moveHistory.length, status]);

  if (moveHistory.length === 0 && status === 'idle') {
    return (
      <div className="bg-slate-900 p-5 rounded-2xl shadow-xl border border-slate-800 w-full h-full flex flex-col items-center justify-center text-slate-500 text-sm text-center shrink-0">
        <ScrollText className="w-8 h-8 mb-2 opacity-50" />
        <p>Inicia la partida para registrar los movimientos de Minimax.</p>
      </div>
    );
  }

  const logs = moveHistory.map((move, index) => {
    const row = Math.floor(move.index / 3);
    const col = move.index % 3;
    const message = `Jugador ${move.player} tiró en la coordenada [${row}, ${col}]`;

    return { index: index + 1, message, player: move.player };
  });

  return (
    <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 w-full h-full flex flex-col shrink-0 overflow-hidden">
      <div className="bg-slate-800/80 p-3 border-b border-slate-700/50 flex items-center gap-2 shrink-0">
        <ScrollText className="w-4 h-4 text-blue-400" />
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Historial de Partida</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex flex-col gap-2">
        {moveHistory.length === 0 && status === 'playing' && (
           <div className="text-xs p-2.5 rounded-lg border bg-slate-800/50 border-slate-700/50 text-slate-400 text-center">
             Esperando el primer movimiento...
           </div>
        )}
        {logs.map((log) => (
          <div 
             key={log.index} 
             className={`text-xs p-2.5 rounded-lg border flex gap-2 items-start ${
               log.player === 'X' 
                 ? 'bg-blue-900/20 border-blue-900/40 text-blue-300' 
                 : 'bg-red-900/20 border-red-900/40 text-red-300'
             }`}
          >
             <span className="font-mono opacity-50 w-5 shrink-0 text-right">{log.index}</span>
             <ArrowRight className={`w-3 h-3 mt-0.5 shrink-0 ${log.player === 'X' ? 'text-blue-500' : 'text-red-500'}`} />
             <span className="flex-1">{log.message}</span>
          </div>
        ))}
        
        {status === 'x_won' && (
          <div className="text-xs p-2.5 rounded-lg border bg-blue-900/40 border-blue-500/50 text-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.2)] flex gap-2 font-bold mt-2">
             <span>🏆 ¡Las X Ganan la partida!</span>
          </div>
        )}
        {status === 'o_won' && (
          <div className="text-xs p-2.5 rounded-lg border bg-red-900/40 border-red-500/50 text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.2)] flex gap-2 font-bold mt-2">
             <span>💀 ¡La IA (O) Gana la partida!</span>
          </div>
        )}
        {status === 'draw' && (
          <div className="text-xs p-2.5 rounded-lg border bg-amber-900/40 border-amber-500/50 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.2)] flex gap-2 font-bold mt-2">
             <span>🤝 Empate técnico matemático.</span>
          </div>
        )}

        <div ref={bottomRef} className="h-1 shrink-0" />
      </div>
    </div>
  );
};
