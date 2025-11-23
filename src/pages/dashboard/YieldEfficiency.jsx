import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  Leaf, 
  Droplet, 
  FlaskConical, 
  Wind, 
  Box, 
  ArrowRight,
  Download,
  Calendar,
  Filter,
  X
} from 'lucide-react';

// 1. Define Stage Configuration (Data-driven for easier rendering)
const STAGES = [
  { id: 'Growing', label: 'Growing', icon: Leaf, loss: '0.2%', color: 'text-emerald-600', border: 'border-emerald-500', barColor: 'bg-emerald-500', width: '99.8%' },
  { id: 'Pre-Treatment', label: 'Pre-Treatment', icon: Droplet, loss: '0.5%', color: 'text-emerald-600', border: 'border-emerald-500', barColor: 'bg-emerald-500', width: '99.5%' },
  { id: 'Treatment', label: 'Treatment', icon: FlaskConical, loss: '0.1%', color: 'text-emerald-600', border: 'border-emerald-500', barColor: 'bg-emerald-500', width: '99.9%' },
  { id: 'Drying', label: 'Drying', icon: Wind, loss: '1.0%', color: 'text-amber-500', border: 'border-amber-400', barColor: 'bg-amber-500', width: '99%' },
  { id: 'Finished', label: 'Finished', icon: Box, loss: '0.0%', color: 'text-emerald-600', border: 'border-emerald-500', barColor: 'bg-emerald-500', width: '100%' },
];

// 2. Define Mock Data for the Table
const MOCK_BATCHES = [
  { id: '#2025-050', species: 'Bambusa Blumeana', input: 500, output: 498, yield: '99.6%', status: 'Optimal', currentStage: 'Growing' },
  { id: '#2025-048', species: 'Bambusa Vulgaris', input: 320, output: 305, yield: '95.3%', status: 'Acceptable', currentStage: 'Pre-Treatment' },
  { id: '#2025-044', species: 'Dendrocalamus Asper', input: 150, output: 138, yield: '92.0%', status: 'Review', currentStage: 'Drying' },
  { id: '#2025-041', species: 'Bambusa Blumeana', input: 400, output: 396, yield: '99.0%', status: 'Optimal', currentStage: 'Treatment' },
  { id: '#2025-039', species: 'Bambusa Vulgaris', input: 600, output: 580, yield: '96.6%', status: 'Optimal', currentStage: 'Finished' },
  { id: '#2025-035', species: 'Kawayan Tinik', input: 200, output: 185, yield: '92.5%', status: 'Review', currentStage: 'Drying' }, // Another Drying batch to show filtering
];

export const YieldEfficiency = () => {
  // State for filtering
  const [selectedStage, setSelectedStage] = useState(null);

  // Filter logic
  const filteredBatches = selectedStage 
    ? MOCK_BATCHES.filter(batch => batch.currentStage === selectedStage)
    : MOCK_BATCHES;

  const handleStageClick = (stageId) => {
    // Toggle: If clicking the already selected stage, reset to null (show all)
    if (selectedStage === stageId) {
      setSelectedStage(null);
    } else {
      setSelectedStage(stageId);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Yield Efficiency</h2>
          <p className="text-base text-slate-500 mt-1">Analytics on bamboo processing output and waste reduction.</p>
        </div>
        <div className="flex gap-3">
           <button className="inline-flex items-center justify-center px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors shadow-sm">
            <Calendar className="w-4 h-4 mr-2" />
            This Month
          </button>
        </div>
      </div>

      {/* Key Metrics Cards (Unchanged visually) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Avg. Yield Rate</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-bold text-slate-900">98.2%</span>
                <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +0.4%
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-2">Target: 95%</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Culms Processed</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-bold text-slate-900">1,240</span>
                <span className="text-sm font-medium text-slate-500">units</span>
              </div>
               <div className="flex gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="text-slate-600">1,218 Good</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <span className="text-slate-600">22 Waste</span>
                  </div>
               </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Box className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Loss Rate</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-bold text-slate-900">1.8%</span>
                <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  -0.2%
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-2">Most loss at: <span className="font-medium text-slate-700">Drying Stage</span></p>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg">
              <AlertCircle className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Pipeline / Stage Analysis */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Yield Loss by Stage</h3>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">Click a stage to filter batches</span>
        </div>
        
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {STAGES.map((stage, index) => {
              const isSelected = selectedStage === stage.id;
              const Icon = stage.icon;

              return (
                <div 
                    key={stage.id} 
                    onClick={() => handleStageClick(stage.id)}
                    className="flex flex-col items-center text-center group relative cursor-pointer"
                >

                    {/* Stage Icon Circle */}
                    <div className={`
                        w-12 h-12 rounded-full border-2 flex items-center justify-center mb-3 shadow-sm transition-all duration-300
                        ${isSelected 
                            ? `bg-emerald-50 border-emerald-600 scale-110 ring-4 ring-emerald-100` // Active Style
                            : `bg-white ${stage.border} group-hover:scale-110` // Default Style
                        }
                    `}>
                        <Icon className={`w-5 h-5 ${stage.color}`} />
                    </div>

                    {/* Text Info */}
                    <h4 className={`font-medium transition-colors ${isSelected ? 'text-emerald-700 font-bold' : 'text-slate-900'}`}>
                        {stage.label}
                    </h4>
                    <p className="text-sm text-slate-500 mt-1">{stage.loss} Loss</p>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                        <div className={`${stage.barColor} h-full rounded-full`} style={{width: stage.width}}></div>
                    </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dynamic Data Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm transition-all">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold text-slate-800">Batch Efficiency Report</h3>
                
                {/* Visual indicator of active filter */}
                {selectedStage && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 animate-in fade-in zoom-in">
                        Filtered by: {selectedStage}
                        <button onClick={() => setSelectedStage(null)} className="ml-1 hover:text-emerald-950">
                            <X className="w-3 h-3" />
                        </button>
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2">
                {selectedStage && (
                    <button 
                        onClick={() => setSelectedStage(null)}
                        className="text-sm text-slate-500 hover:text-slate-800 hover:underline mr-2"
                    >
                        View All
                    </button>
                )}
                <div className="relative">
                    <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select className="pl-9 text-sm border-slate-200 rounded-md text-slate-600 focus:ring-emerald-500 focus:border-emerald-500 py-2">
                        <option>Sort by Yield (High-Low)</option>
                        <option>Sort by Yield (Low-High)</option>
                        <option>Sort by Species</option>
                    </select>
                </div>
            </div>
        </div>
        
        <div className="overflow-x-auto">
          {filteredBatches.length > 0 ? (
            <table className="w-full text-left">
                <thead className="bg-slate-50">
                <tr>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Batch ID</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Current Stage</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Species</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Input</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Output</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Yield Rate</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                {filteredBatches.map((row, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors cursor-pointer">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{row.id}</td>
                    <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800">
                            {row.currentStage}
                        </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{row.species}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{row.input}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{row.output}</td>
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-700">{row.yield}</span>
                            <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full rounded-full ${parseFloat(row.yield) > 98 ? 'bg-emerald-500' : parseFloat(row.yield) > 94 ? 'bg-blue-500' : 'bg-amber-500'}`} 
                                    style={{width: row.yield}}
                                ></div>
                            </div>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        row.status === 'Optimal' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                        row.status === 'Review' ? 'bg-amber-50 text-amber-700 border-amber-100' : 
                        'bg-blue-50 text-blue-700 border-blue-100'
                        }`}>
                        {row.status}
                        </span>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
          ) : (
             // Empty State if filter returns nothing
            <div className="p-12 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 mb-4">
                    <Filter className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">No batches found</h3>
                <p className="text-slate-500 mt-1">There are no active batches currently in the <strong>{selectedStage}</strong> stage.</p>
                <button 
                    onClick={() => setSelectedStage(null)}
                    className="mt-4 text-emerald-600 hover:text-emerald-700 font-medium text-sm"
                >
                    Clear Filter
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default YieldEfficiency;