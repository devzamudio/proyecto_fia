import { useEffect, useRef } from 'react';
import { useSokobanStore } from '../../store/useSokobanStore';
import { ScrollText, ArrowRight } from 'lucide-react';
import type { Position } from '../../types';

export const SokobanActionLog = () => {
  const { history, currentStepIndex, staticGrid, playbackState } = useSokobanStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentStepIndex]);

  if (history.length === 0) {
    return (
      <div className="bg-slate-900 p-5 rounded-2xl shadow-xl border border-slate-800 w-full h-full flex flex-col items-center justify-center text-slate-500 text-sm text-center shrink-0">
        <ScrollText className="w-8 h-8 mb-2 opacity-50" />
        <p>Configura el nivel y presiona Play para ver el registro de acciones.</p>
        {playbackState === 'finished' && <p className="mt-4 text-red-400 font-bold border border-red-900/50 bg-red-950/30 p-2 rounded-lg">No existe solución matemática para este nivel.</p>}
      </div>
    );
  }

  const getDirection = (prev: Position, curr: Position) => {
    if (curr.row < prev.row) return 'Arriba';
    if (curr.row > prev.row) return 'Abajo';
    if (curr.col < prev.col) return 'Izquierda';
    if (curr.col > prev.col) return 'Derecha';
    return '';
  };

  const logs = history.slice(0, currentStepIndex + 1).map((step, index) => {
    let message = '';
    let isSuccess = false;

    if (index === 0) {
      message = 'Iniciando ejecución de ruta óptima...';
    } else {
      const prevStep = history[index - 1];
      const dir = getDirection(prevStep.playerPos, step.playerPos);
      
      const prevBoxesStrings = new Set(prevStep.boxesPositions.map(b => `${b.row},${b.col}`));
      const movedBox = step.boxesPositions.find(b => !prevBoxesStrings.has(`${b.row},${b.col}`));
      
      if (movedBox) {
        const isGoal = staticGrid[movedBox.row][movedBox.col] === 'goal';
        message = `Empujando caja hacia ${dir}`;
        if (isGoal) {
          message += ' ➜ ¡Caja asegurada en meta!';
          isSuccess = true;
        }
      } else {
        message = `Caminando hacia ${dir}`;
      }

      if (step.h === 0) {
        message += ' 🏆 ¡Misión Cumplida! Todas las cajas ubicadas.';
        isSuccess = true;
      }
    }

    return { index, message, isSuccess, isGlobalGoal: step.h === 0 };
  });

  return (
    <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 w-full h-full flex flex-col shrink-0 overflow-hidden">
      <div className="bg-slate-800/80 p-3 border-b border-slate-700/50 flex items-center gap-2 shrink-0">
        <ScrollText className="w-4 h-4 text-blue-400" />
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Registro de Acciones</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex flex-col gap-2">
        {logs.map((log) => (
          <div 
             key={log.index} 
             className={`text-xs p-2.5 rounded-lg border flex gap-2 items-start ${
               log.index === currentStepIndex 
                 ? 'bg-blue-900/30 border-blue-500/30 text-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
                 : log.isGlobalGoal || log.isSuccess
                    ? 'bg-emerald-900/20 border-emerald-900/40 text-emerald-300' 
                    : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
             }`}
          >
             <span className="font-mono opacity-50 w-6 shrink-0 text-right">{log.index}</span>
             {log.index === currentStepIndex && !log.isGlobalGoal && (
               <ArrowRight className="w-3 h-3 mt-0.5 shrink-0 text-blue-400" />
             )}
             <span className="flex-1 leading-relaxed">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} className="h-1 shrink-0" />
      </div>
    </div>
  );
};
