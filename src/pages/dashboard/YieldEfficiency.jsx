import React, { useState, useMemo } from 'react';
import { 
  ArrowRight,
  Download,
  Calendar,
  Filter,
  X,
  Check,
  AlertCircle,
  Clock
} from 'lucide-react';

// Import Data
import { DETAILED_STATS, STAGE_DATA, ACTIVE_BATCHES } from '../../data/mockData';

// Local UI Styling Map
const STAGE_STYLES = {
  1: { color: 'text-emerald-600', border: 'border-emerald-500', ring: 'ring-emerald-100' }, 
  2: { color: 'text-blue-600', border: 'border-blue-500', ring: 'ring-blue-100' },       
  3: { color: 'text-purple-600', border: 'border-purple-500', ring: 'ring-purple-100' }, 
  4: { color: 'text-amber-500', border: 'border-amber-400', ring: 'ring-amber-100' },     
  5: { color: 'text-emerald-700', border: 'border-emerald-600', ring: 'ring-emerald-100' } 
};

export const YieldEfficiency = () => {
  const [selectedStageId, setSelectedStageId] = useState(null);
  const [sortConfig, setSortConfig] = useState('date-desc');

  // --- Logic: Filter THEN Sort ---
  const processedBatches = useMemo(() => {
    let result = selectedStageId 
      ? ACTIVE_BATCHES.filter(batch => batch.stageId === selectedStageId)
      : ACTIVE_BATCHES;

    return result.sort((a, b) => {
      if (sortConfig === 'progress-desc') return b.progress - a.progress;
      if (sortConfig === 'progress-asc') return a.progress - b.progress;
      if (sortConfig === 'species') return a.species.localeCompare(b.species);
      if (sortConfig === 'date-desc') return new Date(b.date) - new Date(a.date);
      return 0;
    });
  }, [selectedStageId, sortConfig]);

  const handleStageClick = (stageId) => {
    setSelectedStageId(selectedStageId === stageId ? null : stageId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Overdue': return 'bg-red-50 text-red-700 border-red-100';
      case 'Issue': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Complete': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      default: return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Yield Efficiency</h2>
          <p className="text-base text-slate-500 mt-1">Real-time tracking of active batches and production yield.</p>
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

      {/* DETAILED STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DETAILED_STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden group hover:border-emerald-200 transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-900">{stat.value}</span>
                    <span className="text-xs font-medium text-slate-400">{stat.unit}</span>
                  </div>
                  <p className={`text-sm mt-2 font-medium ${stat.trendColor}`}>
                    {stat.trend}
                  </p>
                  
                  <div className="mt-4 pt-3 border-t border-slate-50">
                    {stat.breakdown ? (
                      <div className="flex gap-4 text-xs">
                        {stat.breakdown.map((item, i) => (
                           <div key={i} className="flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
                              <span className="text-slate-600">
                                <span className="font-semibold text-slate-900">{item.val}</span> {item.label}
                              </span>
                           </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400">{stat.footer}</p>
                    )}
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors text-slate-400">
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* PIPELINE / STAGE DATA VISUALIZATION */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 transition-all">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Current Production Pipeline</h3>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">
              {selectedStageId ? 'Filter Active' : 'Click stage to filter batches'}
            </span>
        </div>
        
        <div className="relative">
          {/* Connecting Line */}
          <div className={`absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0 hidden md:block transition-opacity duration-300 ${selectedStageId ? 'opacity-30' : 'opacity-100'}`}></div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {STAGE_DATA.map((stage, index) => {
              const isSelected = selectedStageId === stage.id;
              const isAnySelected = selectedStageId !== null;
              const style = STAGE_STYLES[stage.id] || STAGE_STYLES[1];
              const Icon = stage.icon;

              const batchCount = ACTIVE_BATCHES.filter(b => b.stageId === stage.id).length;
              const culmsCount = stage.count; 

              const opacityClass = isAnySelected && !isSelected 
                ? 'opacity-40 grayscale-[50%] scale-95' 
                : 'opacity-100 scale-100';

              return (
                <div 
                    key={stage.id} 
                    onClick={() => handleStageClick(stage.id)}
                    className={`
                        flex flex-col items-center text-center group relative cursor-pointer transition-all duration-300 ease-in-out
                        ${opacityClass}
                    `}
                >
                    {/* Arrow Divider */}
                    {index !== 0 && (
                        <div className="hidden md:block absolute top-1/2 -left-[25%] -translate-y-1/2 text-slate-300">
                            <ArrowRight className="w-5 h-5" />
                        </div>
                    )}

                    {/* Icon Circle */}
                    <div className={`
                        w-14 h-14 rounded-full border-2 flex items-center justify-center mb-3 shadow-sm transition-all duration-300 relative
                        ${isSelected 
                            ? `bg-emerald-50 border-emerald-500 ring-4 ${style.ring} ring-offset-2 scale-110 shadow-md` 
                            : `bg-white ${style.border} group-hover:scale-105 group-hover:shadow-md` 
                        }
                    `}>
                        <Icon className={`w-6 h-6 transition-colors ${isSelected ? 'text-emerald-700' : style.color}`} />
                        {isSelected && (
                            <div className="absolute -top-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 animate-in zoom-in">
                                <Check className="w-3 h-3" />
                            </div>
                        )}
                    </div>

                    <h4 className={`font-medium transition-colors ${isSelected ? 'text-emerald-800 font-bold' : 'text-slate-900'}`}>
                        {stage.title}
                    </h4>
                    
                    {/* UPDATED: Always show numbers regardless of selection state */}
                    <div className="mt-2 flex items-center justify-center gap-3">
                         {/* Batches Count */}
                         <div className="flex flex-col items-center">
                            <span className={`font-bold text-sm ${isSelected ? 'text-slate-900' : 'text-slate-800'}`}>{batchCount}</span>
                            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">Batches</span>
                         </div>

                         {/* Vertical Separator */}
                         <div className="w-px h-6 bg-slate-200"></div>

                         {/* Culms Count */}
                         <div className="flex flex-col items-center">
                            <span className={`font-bold text-sm ${style.color}`}>{culmsCount}</span>
                            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">Culms</span>
                         </div>
                    </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ACTIVE BATCHES TABLE */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm transition-all">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold text-slate-800">Active Batches Report</h3>
                
                {selectedStageId && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 animate-in fade-in zoom-in">
                        Stage: {STAGE_DATA.find(s => s.id === selectedStageId)?.title}
                        <button onClick={() => setSelectedStageId(null)} className="ml-1 hover:text-emerald-950">
                            <X className="w-3 h-3" />
                        </button>
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2">
                {selectedStageId && (
                    <button 
                        onClick={() => setSelectedStageId(null)}
                        className="text-sm text-slate-500 hover:text-slate-800 hover:underline mr-2"
                    >
                        View All
                    </button>
                )}
                <div className="relative">
                    <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select 
                        value={sortConfig}
                        onChange={(e) => setSortConfig(e.target.value)}
                        className="pl-9 text-sm border-slate-200 rounded-md text-slate-600 focus:ring-emerald-500 focus:border-emerald-500 py-2 cursor-pointer"
                    >
                        <option value="date-desc">Newest First</option>
                        <option value="progress-desc">Progress (High-Low)</option>
                        <option value="progress-asc">Progress (Low-High)</option>
                        <option value="species">Species Name</option>
                    </select>
                </div>
            </div>
        </div>
        
        <div className="overflow-x-auto">
          {processedBatches.length > 0 ? (
            <table className="w-full text-left">
                <thead className="bg-slate-50">
                <tr>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Batch ID</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Species</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Current Stage</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Progress</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                {processedBatches.map((row, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors cursor-pointer group">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 group-hover:text-emerald-700 transition-colors">{row.id}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{row.date}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">{row.species}</td>
                    <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${row.stageId === selectedStageId ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                            {row.stageName}
                        </span>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-600 w-8">{row.progress}%</span>
                            <div className="w-20 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full rounded-full ${row.progress >= 100 ? 'bg-emerald-500' : row.progress > 50 ? 'bg-blue-500' : 'bg-slate-400'}`} 
                                    style={{width: `${row.progress}%`}}
                                ></div>
                            </div>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex flex-col items-start gap-1">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(row.status)}`}>
                            {row.status}
                            </span>
                            {row.status === 'Overdue' && (
                                <span className="text-[10px] text-red-500 flex items-center">
                                    <Clock className="w-3 h-3 mr-1" /> {Math.abs(row.daysLeft)} days late
                                </span>
                            )}
                            {row.status === 'Issue' && row.issueContext && (
                                <span className="text-[10px] text-amber-600 flex items-center">
                                    <AlertCircle className="w-3 h-3 mr-1" /> {row.issueContext}
                                </span>
                            )}
                        </div>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
          ) : (
            <div className="p-12 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 mb-4">
                    <Filter className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">No batches found</h3>
                <p className="text-slate-500 mt-1">There are no active batches currently in the <strong>{STAGE_DATA.find(s => s.id === selectedStageId)?.title}</strong> stage.</p>
                <button 
                    onClick={() => setSelectedStageId(null)}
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