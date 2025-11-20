import React from 'react';
import { Sprout, LayoutGrid, Settings, Bell } from 'lucide-react';

export const Header = ({ activePage, setActivePage }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 h-16">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity" 
          onClick={() => setActivePage('home')}
        >
          <div className="w-6 h-6 bg-emerald-600 rounded-md flex items-center justify-center">
            <Sprout className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-lg font-bold text-slate-900 tracking-tight">
            Kawayan<span className="text-slate-500 font-medium">Tracker</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: 'home', label: 'Dashboard', icon: LayoutGrid },
            { id: 'configuration', label: 'Configuration', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`
                flex items-center gap-2 text-sm font-medium transition-colors
                ${activePage === item.id 
                  ? 'text-slate-900 border-b-2 border-emerald-600 pb-1' 
                  : 'text-slate-500 hover:text-slate-800'}
              `}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* User / Actions */}
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-50 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center text-xs font-semibold text-slate-600">
             JD
          </div>
        </div>
      </div>
    </header>
  );
};