import { BrainCircuit } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="h-16 bg-slate-900 border-b border-slate-800 flex items-center px-6 fixed top-0 w-full z-10">
      <div className="flex items-center gap-3 text-blue-500">
        <BrainCircuit className="w-8 h-8" />
        <h1 className="text-xl font-bold text-white tracking-tight">Proyecto FIA</h1>
      </div>
    </nav>
  );
};
