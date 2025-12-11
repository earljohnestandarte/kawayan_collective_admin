import React, { useState, useEffect } from 'react';
import { Menu, Bell, Sprout } from 'lucide-react';

// Layout
import { Sidebar } from './components/layout/Sidebar';

// Pages
import { HomePage } from './pages/dashboard/HomePage';
import { TotalInventory } from './pages/dashboard/TotalInventory';
import { YieldEfficiency } from './pages/dashboard/YieldEfficiency';

import { NewBatchPage } from './pages/NewBatchPage';


import { ConfigurationPage } from './pages/Configuration/ConfigurationPage';
import { MasterDataLots } from './pages/Configuration/MasterDataLots';
import { LoginPage } from './pages/Login';
import api from './services/apiService';
// Import the new page

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    // initialize from hash if present (e.g. #login)
    const h = window.location.hash.replace('#', '');
    return h || 'home';
  });
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // On mount: verify token (if any) with /auth/me. If invalid, redirect to login.
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setActivePage(prev => prev === 'login' ? 'login' : 'login');
      return;
    }

    api.get('/auth/me')
      .then(() => {
        // valid token, keep current page if not login
        if (activePage === 'login') setActivePage('home');
      })
      .catch((err) => {
        console.warn('Token verification failed:', err);
        localStorage.removeItem('token');
        setActivePage('login');
        window.location.hash = '#login';
      });
  }, []);

  return (
    <>
      {/* Local Styles for Scrollbar (optional if using Tailwind plugin) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        :root { font-family: 'Inter', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
        {/* Don't show sidebar on the login page */}
        {activePage !== 'login' && (
          <Sidebar 
            activePage={activePage} 
            setActivePage={setActivePage}
            isMobileOpen={isMobileOpen}
            setIsMobileOpen={setIsMobileOpen} 
          />
        )}

        {/* 2. Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          
          {/* Mobile Top Bar */}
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

          {/* Dynamic Page Content */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scroll-smooth">
            <div className="max-w-7xl mx-auto">
              {(() => {
                switch (activePage) {
                  case 'home': return <HomePage setActivePage={setActivePage} />;

                  // The Route for Total Inventory
                  case 'total-inventory': return <TotalInventory />;
                  case 'yield-efficiency': return <YieldEfficiency />;
                  
                  case 'new-batch': return <NewBatchPage setActivePage={setActivePage} />;
                  
                  case 'configuration': return <ConfigurationPage />;
                  case 'master-lots': return <MasterDataLots />;
                  case 'login': return <LoginPage setActivePage={setActivePage} />;
                  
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