import { TicTacToeBoard } from '../components/adversarial/TicTacToeBoard';
import { AdversarialControls } from '../components/adversarial/AdversarialControls';
import { AdversarialMetricsPanel } from '../components/adversarial/AdversarialMetrics';
import { AdversarialActionLog } from '../components/adversarial/AdversarialActionLog';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';

export const AdversarialSearch = () => {
  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Búsqueda Adversaria</h1>
          <Link to="/teoria/adversaria" className="text-blue-500 hover:text-blue-400 transition-colors" title="Ver teoría algorítmica">
            <HelpCircle className="w-6 h-6" />
          </Link>
        </div>
        <p className="text-slate-400 mt-1 max-w-3xl text-sm">
          Juega al clásico Tres en Raya contra una Inteligencia Artificial perfecta impulsada por <strong>Minimax</strong>. Observa en tiempo real las métricas de análisis para comprobar la drástica diferencia de rendimiento al activar la <strong>Poda Alpha-Beta</strong>.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Panel Izquierdo: Controles y Métricas */}
        <div className="w-full lg:w-[24rem] flex-shrink-0 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          <AdversarialControls />
          <AdversarialMetricsPanel />
        </div>
        
        {/* Panel Central: Tablero */}
        <div className="flex-1 flex flex-col gap-4 min-w-0 min-h-0 items-center justify-center">
          <TicTacToeBoard />
        </div>

        {/* Panel Derecho: Action Log */}
        <div className="w-full lg:w-72 flex-shrink-0 min-h-0 h-[300px] lg:h-auto flex flex-col">
          <AdversarialActionLog />
        </div>
      </div>
    </div>
  );
};

export default AdversarialSearch;
