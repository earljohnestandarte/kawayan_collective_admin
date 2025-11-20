import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { NewBatchPage } from './pages/NewBatchPage';
import { ConfigurationPage } from './pages/ConfigurationPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <>
      {/* Global styles injection for demonstration; in a real app use index.css */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        :root { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
        <Header activePage={activePage} setActivePage={setActivePage} />
        
        <main className="max-w-7xl mx-auto px-6 py-10">
          {(() => {
            switch (activePage) {
              case 'home': return <HomePage setActivePage={setActivePage} />;
              case 'new-batch': return <NewBatchPage setActivePage={setActivePage} />;
              case 'configuration': return <ConfigurationPage />;
              default: return <HomePage setActivePage={setActivePage} />;
            }
          })()}
        </main>
      </div>
    </>
  );
}