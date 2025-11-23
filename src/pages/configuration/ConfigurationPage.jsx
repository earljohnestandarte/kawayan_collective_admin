import React from 'react';
import { Thermometer } from 'lucide-react';
import { Card, Button } from '../../components/ui/SharedComponents';

export const ConfigurationPage = () => (
  <div className="max-w-3xl mx-auto py-10 animate-in fade-in duration-500">
    <h1 className="text-3xl font-semibold text-slate-900 tracking-tight mb-8">System Configuration</h1>
    
    <div className="flex gap-10">
      <div className="w-56 space-y-2 shrink-0">
        {['General', 'Sensor Configuration', 'Team Management', 'Billing & Plans', 'Security'].map((item, idx) => (
          <button key={item} className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${idx === 1 ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}>
            {item}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-8">
        <Card className="p-8">
          <div className="flex items-center gap-4 mb-6 pb-4 border-b border-slate-100">
            <div className="p-2.5 bg-emerald-50 rounded-md text-emerald-600">
              <Thermometer className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Sensor Calibration</h3>
              <p className="text-sm text-slate-600">Define operational parameters for IoT sensors.</p>
            </div>
          </div>
          
          <div className="space-y-6">
             <div className="grid grid-cols-2 gap-6">
               <div className="space-y-2">
                 <label className="text-xs text-slate-600 font-medium">Target Moisture Level</label>
                 <div className="flex items-center gap-3">
                   <input type="number" defaultValue="12" className="w-full p-3 border border-slate-200 rounded-lg text-base font-medium outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                   <span className="text-sm text-slate-500">%</span>
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-xs text-slate-600 font-medium">Max Kiln Temperature</label>
                 <div className="flex items-center gap-3">
                   <input type="number" defaultValue="65" className="w-full p-3 border border-slate-200 rounded-lg text-base font-medium outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                   <span className="text-sm text-slate-500">°C</span>
                 </div>
               </div>
             </div>
             
             <div className="flex items-center justify-between pt-4 border-t border-slate-100">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-5 bg-emerald-600 rounded-full relative cursor-pointer">
                   <div className="absolute right-1 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                 </div>
                 <span className="text-sm font-medium text-slate-800">Adaptive Mode</span>
               </div>
               <span className="text-xs text-slate-500">Automatically adjusts to environmental factors</span>
             </div>
          </div>
        </Card>

        <Card className="bg-red-50 border-red-200 p-8">
          <div className="flex items-center justify-between">
             <div>
               <p className="text-lg font-semibold text-red-800">Danger Zone</p>
               <p className="text-sm text-red-600 mt-1">Irreversible administrative actions.</p>
             </div>
             <Button variant="danger" className="px-5 py-2.5">
               Purge Data
             </Button>
          </div>
        </Card>
      </div>
    </div>
  </div>
);