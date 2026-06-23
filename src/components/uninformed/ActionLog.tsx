import { useEffect, useRef } from 'react';
import { useUninformedStore } from '../../store/useUninformedStore';
import { ScrollText, ArrowRight } from 'lucide-react';

export const ActionLog = () => {
  const { history, currentStepIndex, cols } = useUninformedStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentStepIndex]);

  if (history.length === 0) {
    return (
      <div className="bg-slate-900 p-5 rounded-2xl shadow-xl border border-slate-800 w-full lg:w-72 flex flex-col items-center justify-center text-slate-500 text-sm text-center shrink-0">
        <ScrollText className="w-8 h-8 mb-2 opacity-50" />
        <p>Configura el laberinto y presiona Play para ver el registro de acciones.</p>
      </div>
    );
  }

  // Generamos el log extrayendo el contexto del historial
  const logs = history.slice(0, currentStepIndex + 1).map((step, index) => {
    let message = "Explorando...";
    if (index === 0) {
      message = "Iniciando algoritmo desde el nodo de partida...";
    } else if (step.isFinished && step.path) {
      message = "¡Meta encontrada! Trazando ruta óptima hacia el inicio.";
    } else if (step.isFinished && !step.path) {
      message = "Búsqueda agotada. No existe un camino posible hacia la meta.";
    } else if (step.currentNode !== null) {
      const r = Math.floor(step.currentNode / cols);
      const c = step.currentNode % cols;
      message = `Visitando nodo en la posición [${r}, ${c}]`;
    }

    return { index, message, isFinished: step.isFinished, isSuccess: !!step.path };
  });

  return (
    <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 w-full h-full flex flex-col overflow-hidden">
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
                 ? 'bg-blue-900/30 border-blue-500/30 text-blue-200' 
                 : log.isFinished
                    ? log.isSuccess 
                        ? 'bg-emerald-900/20 border-emerald-900/40 text-emerald-300' 
                        : 'bg-red-900/20 border-red-900/40 text-red-300'
                    : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
             }`}
          >
             <span className="font-mono opacity-50 w-6 shrink-0 text-right">{log.index}</span>
             {log.index === currentStepIndex && !log.isFinished && (
               <ArrowRight className="w-3 h-3 mt-0.5 shrink-0 text-blue-400" />
             )}
             <span className="flex-1">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} className="h-1 shrink-0" />
      </div>
    </div>
  );
};
