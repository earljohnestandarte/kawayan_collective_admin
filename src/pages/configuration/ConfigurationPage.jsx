import React, { useState } from 'react';
import { 
  Thermometer, 
  Clock, 
  PhilippinePeso,
  Settings, 
  Save, 
  RefreshCw, 
  AlertTriangle,
  Factory,
  Sprout,
  PhilippinePesoIcon
} from 'lucide-react';

export const ConfigurationPage = () => {
  const [activeTab, setActiveTab] = useState('process');
  const [isSaving, setIsSaving] = useState(false);

  // Mock saving function
  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1000);
  };

  const TABS = [
    { id: 'process', label: 'Process Timings', icon: Clock },
    { id: 'financial', label: 'Financial Defaults', icon: PhilippinePeso },
    { id: 'sensors', label: 'Sensor Thresholds', icon: Thermometer },
    { id: 'system', label: 'System General', icon: Settings },
  ];

  return (
    <div className="max-w-5xl mx-auto py-10 animate-in fade-in duration-500 px-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
           <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">System Configuration</h1>
           <p className="text-slate-500 mt-1">Manage automated benchmarks, pricing models, and IoT triggers.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center justify-center px-5 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all shadow-sm disabled:opacity-70"
        >
          {isSaving ? (
             <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
          ) : (
             <Save className="w-4 h-4 mr-2" />
          )}
          {isSaving ? 'Saving Changes...' : 'Save Configuration'}
        </button>
      </div>
      
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 space-y-1 shrink-0">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 mr-3 ${activeTab === tab.id ? 'text-emerald-600' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            );
          })}
          
          <div className="pt-6 mt-6 border-t border-slate-200">
            <button className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center text-red-600 hover:bg-red-50 transition-colors">
               <AlertTriangle className="w-4 h-4 mr-3" />
               Danger Zone
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
          
          {/* --- TAB: PROCESS TIMINGS --- */}
          {activeTab === 'process' && (
            <div className="space-y-6 animate-in slide-in-from-bottom-2 fade-in duration-300">
               {/* Growing Stage */}
               <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-2 bg-green-50 rounded-lg text-green-600">
                       <Sprout className="w-5 h-5" />
                    </div>
                    <div>
                       <h3 className="text-lg font-semibold text-slate-900">Growing Phase</h3>
                       <p className="text-sm text-slate-500">Standard durations for bamboo maturity.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Target Maturity Age</label>
                        <div className="relative">
                           <input type="number" defaultValue="36" className="w-full p-2.5 border border-slate-200 rounded-lg pr-12 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                           <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">Months</span>
                        </div>
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Harvest Window</label>
                        <div className="relative">
                           <input type="number" defaultValue="14" className="w-full p-2.5 border border-slate-200 rounded-lg pr-12 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                           <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">Days</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Processing Stages */}
               <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                       <Factory className="w-5 h-5" />
                    </div>
                    <div>
                       <h3 className="text-lg font-semibold text-slate-900">Manufacturing Timelines</h3>
                       <p className="text-sm text-slate-500">Automated alerts will trigger if batches exceed these times.</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                           <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Pre-Treatment (Soaking)</label>
                           <div className="relative">
                              <input type="number" defaultValue="24" className="w-full p-2.5 border border-slate-200 rounded-lg pr-12 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">Hours</span>
                           </div>
                        </div>
                        <div>
                           <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Chemical Treatment</label>
                           <div className="relative">
                              <input type="number" defaultValue="48" className="w-full p-2.5 border border-slate-200 rounded-lg pr-12 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">Hours</span>
                           </div>
                        </div>
                     </div>
                     <div className="border-t border-slate-100 pt-6">
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Kiln Drying Duration</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div className="relative">
                              <input type="number" defaultValue="5" className="w-full p-2.5 border border-slate-200 rounded-lg pr-12 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">Days (Solar)</span>
                           </div>
                           <div className="relative">
                              <input type="number" defaultValue="48" className="w-full p-2.5 border border-slate-200 rounded-lg pr-12 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">Hours (Electric)</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {/* --- TAB: FINANCIAL DEFAULTS --- */}
          {activeTab === 'financial' && (
             <div className="space-y-6 animate-in slide-in-from-bottom-2 fade-in duration-300">
               <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                       <PhilippinePesoIcon className="w-5 h-5" />
                    </div>
                    <div>
                       <h3 className="text-lg font-semibold text-slate-900">Standard Pricing Models</h3>
                       <p className="text-sm text-slate-500">Base values used for calculating inventory worth (PHP).</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                           <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Raw Material Base Cost</label>
                           <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">₱</span>
                              <input type="number" defaultValue="45.00" className="w-full p-2.5 border border-slate-200 rounded-lg pl-8 pr-12 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">/ Culm</span>
                           </div>
                        </div>
                        <div>
                           <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Processed Selling Price</label>
                           <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">₱</span>
                              <input type="number" defaultValue="180.00" className="w-full p-2.5 border border-slate-200 rounded-lg pl-8 pr-12 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">/ Unit</span>
                           </div>
                        </div>
                     </div>

                     <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Estimated Operational Costs</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                           <div className="relative">
                              <label className="text-xs text-slate-400 mb-1 block">Labor / Hour</label>
                              <div className="relative">
                                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">₱</span>
                                 <input type="number" defaultValue="65" className="w-full p-2 border border-slate-200 rounded bg-white text-sm pl-6" />
                              </div>
                           </div>
                           <div className="relative">
                              <label className="text-xs text-slate-400 mb-1 block">Treatment / Batch</label>
                              <div className="relative">
                                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">₱</span>
                                 <input type="number" defaultValue="1200" className="w-full p-2 border border-slate-200 rounded bg-white text-sm pl-6" />
                              </div>
                           </div>
                           <div className="relative">
                              <label className="text-xs text-slate-400 mb-1 block">Logistics / Trip</label>
                              <div className="relative">
                                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">₱</span>
                                 <input type="number" defaultValue="2500" className="w-full p-2 border border-slate-200 rounded bg-white text-sm pl-6" />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
             </div>
          )}

          {/* --- TAB: SENSOR CONFIG --- */}
          {activeTab === 'sensors' && (
             <div className="space-y-6 animate-in slide-in-from-bottom-2 fade-in duration-300">
               <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                       <Thermometer className="w-5 h-5" />
                    </div>
                    <div>
                       <h3 className="text-lg font-semibold text-slate-900">Sensor Calibration</h3>
                       <p className="text-sm text-slate-500">Define operational parameters for IoT sensors.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                           <div className="flex justify-between">
                              <label className="text-xs text-slate-600 font-bold uppercase tracking-wide">Target Moisture Level</label>
                              <span className="text-xs text-emerald-600 font-medium">Optimal: 10-12%</span>
                           </div>
                           <div className="flex items-center gap-3">
                              <input type="number" defaultValue="12" className="w-full p-3 border border-slate-200 rounded-lg text-lg font-medium outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                              <span className="text-base font-medium text-slate-500">%</span>
                           </div>
                           <p className="text-xs text-slate-400">Kiln will maintain temperature until this level is reached.</p>
                        </div>
                        <div className="space-y-3">
                           <div className="flex justify-between">
                              <label className="text-xs text-slate-600 font-bold uppercase tracking-wide">Max Kiln Temperature</label>
                              <span className="text-xs text-red-500 font-medium">Critical: &gt;75°C</span>
                           </div>
                           <div className="flex items-center gap-3">
                              <input type="number" defaultValue="65" className="w-full p-3 border border-slate-200 rounded-lg text-lg font-medium outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                              <span className="text-base font-medium text-slate-500">°C</span>
                           </div>
                           <p className="text-xs text-slate-400">System auto-shutoff trigger point.</p>
                        </div>
                     </div>
                     
                     <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                        <div className="flex items-center gap-3">
                           {/* Toggle Switch Mockup */}
                           <div className="w-11 h-6 bg-emerald-600 rounded-full relative cursor-pointer shadow-inner">
                              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform"></div>
                           </div>
                           <div>
                              <span className="text-sm font-medium text-slate-800 block">Adaptive Sensor Mode</span>
                              <span className="text-xs text-slate-500 block">Automatically adjusts to environmental humidity</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
             </div>
          )}

          {/* --- TAB: SYSTEM GENERAL --- */}
          {activeTab === 'system' && (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
                  <Settings className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                  <h3 className="text-lg font-medium text-slate-900">System Settings</h3>
                  <p className="max-w-md mx-auto mt-2">General application settings, user permissions, and audit logs are managed here.</p>
              </div>
          )}

        </div>
      </div>
    </div>
  );
};