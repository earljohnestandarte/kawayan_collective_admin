import React, { useState } from 'react';
import { Menu, Bell, Sprout } from 'lucide-react';
// Updated Import: Use Sidebar instead of Header
import { Sidebar } from './components/layout/SideBar';
import { HomePage } from './pages/dashboard/HomePage';
import { NewBatchPage } from './pages/NewBatchPage';
import { ConfigurationPage } from './pages/configuration/ConfigurationPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        :root { font-family: 'Inter', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Main App Container: Flex Row for Sidebar + Content */}
      <div className="flex h-screen bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 font-sans overflow-hidden">
        
        {/* 1. Sidebar (Fixed Left) */}
        <Sidebar 
          activePage={activePage} 
          setActivePage={setActivePage}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen} // Renamed prop for clarity in Sidebar
        />

        {/* 2. Main Content Wrapper */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          
          {/* Mobile Top Bar (Visible only on small screens) */}
          <header className="lg:hidden bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 shrink-0 z-30">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsMobileOpen(true)}
                className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-emerald-600 rounded-md flex items-center justify-center">
                  <Sprout className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-slate-900">KawayanTracker</span>
              </div>
            </div>
            <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50">
              <Bell className="w-5 h-5" />
            </button>
          </header>

          {/* Scrollable Page Content */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scroll-smooth">
            <div className="max-w-7xl mx-auto">
              {(() => {
                switch (activePage) {
                  case 'home': return <HomePage setActivePage={setActivePage} />;
                  case 'new-batch': return <NewBatchPage setActivePage={setActivePage} />;
                  case 'configuration': return <ConfigurationPage />;
                  default: return <HomePage setActivePage={setActivePage} />;
                }
              })()}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}