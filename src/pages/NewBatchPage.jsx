import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, CalendarDays } from 'lucide-react';
import { Card, Button } from '../components/ui/SharedComponents';

export const NewBatchPage = ({ setActivePage }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setActivePage('home');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] animate-in fade-in zoom-in duration-300">
        <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-6" />
        <h2 className="text-2xl font-semibold text-slate-900">Batch Registered!</h2>
        <p className="text-slate-600 mt-2 text-base">Returning to dashboard shortly...</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-10 animate-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => setActivePage('home')}
        className="text-slate-500 hover:text-slate-800 text-sm font-medium flex items-center gap-2 mb-8 transition-colors"
      >
        <ArrowRight className="w-4 h-4 rotate-180" /> Back to Dashboard
      </button>
      
      <h1 className="text-3xl font-semibold text-slate-900 tracking-tight mb-4">Create New Batch</h1>
      <p className="text-slate-600 text-lg mb-8">Input harvest details to initiate tracking.</p>

      <Card className="p-8">
        {/* Form content here... (omitted for brevity, same as original) */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-5">
            <h4 className="text-sm font-medium text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-3">1. Origin Data</h4>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-slate-600 font-medium">Location ID</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input type="text" required className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" placeholder="e.g., Sector-01" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-600 font-medium">Harvest Date</label>
                <div className="relative">
                  <CalendarDays className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input type="date" required className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" />
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-5">
            <h4 className="text-sm font-medium text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-3">2. Batch Specifications</h4>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-slate-600 font-medium">Bamboo Species</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none appearance-none">
                  <option>Bambusa Blumeana</option>
                  <option>Dendrocalamus Asper</option>
                  <option>Bambusa Vulgaris</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-600 font-medium">Culm Quantity</label>
                <input type="number" placeholder="0" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 font-medium">Inspection Notes</label>
              <textarea rows="4" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none resize-none" placeholder="Add any relevant observations or conditions..."></textarea>
            </div>
          </div>
          <div className="pt-6 flex justify-end border-t border-slate-100">
            <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3">Create Batch</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};