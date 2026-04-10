import React from 'react';
import { LayoutDashboard, Users, ShieldAlert, Settings, HelpCircle, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Agent', icon: Users, path: '/agent' },
  { name: 'Acesso', icon: ShieldAlert, path: '/acesso' },
  { name: 'Ocorrências', icon: AlertTriangle, path: '/ocorrencias' },
];

// Fallback if missing icon. I'll import AlertTriangle right now.
import { AlertTriangle } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 flex flex-col justify-between py-6 px-4">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/30 text-white font-bold text-sm">
          P
        </div>
        <span className="text-xl font-semibold tracking-tight text-slate-800">Portaria</span>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 font-medium ${
                isActive
                  ? 'bg-red-500 text-white shadow-md shadow-red-500/20'
                  : 'text-slate-500 hover:bg-white/50 hover:text-slate-800'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Footer Links */}
      <div className="border-t border-slate-200/50 pt-4 space-y-2 mt-auto">
        <button className="flex w-full items-center gap-3 px-4 py-3 rounded-2xl text-slate-500 hover:bg-white/50 hover:text-slate-800 transition-all font-medium">
          <HelpCircle className="w-5 h-5" />
          <span>Help</span>
        </button>
        <button className="flex w-full items-center gap-3 px-4 py-3 rounded-2xl text-red-500 hover:bg-white/50 hover:text-red-600 transition-all font-medium mt-2">
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
