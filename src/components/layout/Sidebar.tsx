import { NavLink } from 'react-router-dom';
import { Route, Search, Box, Swords } from 'lucide-react';

const links = [
  { to: '/no-informada', icon: <Route />, label: 'Búsqueda No Informada' },
  { to: '/informada', icon: <Box />, label: 'Búsqueda Informada' },
  { to: '/local', icon: <Search />, label: 'Búsqueda Local' },
  { to: '/adversaria', icon: <Swords />, label: 'Búsqueda Adversaria' },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 h-[calc(100vh-4rem)] overflow-y-auto mt-16 fixed">
      <div className="p-4">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Algoritmos</h2>
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-slate-100'
                  }`
                }
              >
                {link.icon}
                <span className="font-medium text-sm">{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};
