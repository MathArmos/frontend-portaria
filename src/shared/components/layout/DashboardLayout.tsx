import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Outlet } from 'react-router-dom';

export function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#e8edf5] overflow-hidden p-2 gap-2">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-4 sm:p-8 pt-2">
          {/* Outlet is where the child route components will be rendered */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
