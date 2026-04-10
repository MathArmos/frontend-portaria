import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';

export function Header() {
  return (
    <header className="h-20 flex items-center justify-between px-8 bg-transparent">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search"
            className="w-full h-12 pl-12 pr-4 bg-white/80 backdrop-blur-sm border-none rounded-full focus:ring-2 focus:ring-blue-500/50 outline-none text-slate-700 placeholder:text-slate-400 shadow-sm"
          />
        </div>
      </div>

      {/* Right Actions & Profile */}
      <div className="flex items-center gap-6">
        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="relative w-10 h-10 flex items-center justify-center rounded-full bg-white/60 hover:bg-white text-slate-600 transition-colors shadow-sm">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/60 hover:bg-white text-slate-600 transition-colors shadow-sm">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-6 border-l border-slate-300">
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-800">Admin</span>
            <span className="text-xs text-slate-500">admin@portaria.co</span>
          </div>
          <div className="w-11 h-11 rounded-full bg-slate-200 overflow-hidden shadow-sm border-2 border-white">
            <img
              src="https://api.dicebear.com/7.x/notionists/svg?seed=Admin&backgroundColor=f8fafc"
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
