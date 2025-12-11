import React, { useState, useEffect } from 'react';
import { Card } from '../ui/SharedComponents';
import { Truck, Zap, ArrowRight } from 'lucide-react';
import api from '../../services/apiService';
import { PHASE_1_STATUSES, PHASE_2_STATUSES, getStatusByName } from '../../data/workflowConstants';

export const ProcessPipeline = ({ selectedStage, onSelectStage, batches = [], onViewChange }) => {
  const [view, setView] = useState('logistics'); // 'logistics' or 'factory'
  const [heightBatches, setHeightBatches] = useState([]);
  const [loadingHeightBatches, setLoadingHeightBatches] = useState(false);

  // Fetch height-batches when switching to factory view
  useEffect(() => {
    if (view === 'factory' && heightBatches.length === 0 && !loadingHeightBatches) {
      setLoadingHeightBatches(true);
      api.get('/height-batches')
        .then((data) => {
          const list = Array.isArray(data)
            ? data
            : (Array.isArray(data?.data) ? data.data : (data?.rows || []));
          setHeightBatches(list);
        })
        .catch((err) => {
          console.error('Failed to load height-batches:', err);
        })
        .finally(() => setLoadingHeightBatches(false));
    }
  }, [view, heightBatches.length, loadingHeightBatches]);

  const renderPhase1Pipeline = () => {
    const statuses = Object.values(PHASE_1_STATUSES).sort((a, b) => a.order - b.order);
    const selectedIndex = statuses.findIndex(s => s.id === selectedStage);
    
    return (
      <Card className="p-6 transition-all duration-300">
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
          {/* Desktop: Horizontal Line */}
          <div className="hidden md:block absolute left-10 right-10 top-[22px] h-[2px] bg-slate-100 -z-0"></div>
          
          {/* Mobile: Vertical Line */}
          <div className="md:hidden absolute left-[19px] top-5 bottom-10 w-[2px] bg-slate-100 -z-0"></div>
          
          {statuses.map((status, idx) => {
            const isLast = idx === statuses.length - 1;
            const isSelected = selectedStage === status.id;
            const isDimmed = selectedStage && !isSelected;
            const isPathActive = selectedStage === null || idx < selectedIndex;
            
            // Count batches at this status
            const batchCount = batches.filter(b => getStatusByName(b.status_name, 1)?.id === status.id).length;
            
            return (
              <React.Fragment key={status.id}>
                <button
                  onClick={() => onSelectStage(status.id)}
                  className={`
                    group outline-none transition-all duration-300
                    flex flex-row md:flex-col items-center gap-4 md:gap-3 w-full md:w-28
                    text-left md:text-center
                    ${isDimmed ? 'opacity-40 grayscale' : 'opacity-100'}
                    ${isSelected ? 'scale-100 md:scale-110' : 'hover:opacity-80 md:hover:scale-105'}
                  `}
                >
                  {/* Icon/Circle Container */}
                  <div className="relative shrink-0 z-10">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                      ${isSelected 
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 ring-4 ring-emerald-50' 
                        : 'border-emerald-500 bg-emerald-50 text-emerald-600'}
                    `}>
                      <span className="text-xs font-bold">{idx + 1}</span>
                    </div>
                    
                    {/* Batch Count Badge */}
                    {batchCount > 0 && (
                      <div className={`
                        absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 
                        rounded-full text-[10px] font-bold shadow-sm border z-20
                        ${isSelected 
                          ? 'bg-white text-emerald-700 border-emerald-200' 
                          : 'bg-emerald-600 text-white border-white'}
                      `}>
                        {batchCount}
                      </div>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 md:flex-auto">
                    <p className={`text-sm font-medium transition-colors ${isSelected ? 'text-emerald-700' : 'text-slate-900'}`}>
                      {status.label}
                    </p>
                    <p className="text-xs font-mono text-slate-500 mt-0.5 md:mt-1">{status.name}</p>
                  </div>
                </button>
                
                {/* Visual Arrow Indicator (Desktop Only) */}
                {!isLast && (
                  <div className={`
                    hidden md:flex items-center justify-center pb-11.5 transition-all duration-300 z-[100] 
                    ${isPathActive ? 'opacity-100 text-slate-300' : 'opacity-0 text-slate-200'}
                  `}>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </Card>
    );
  };

  const renderPhase2Pipeline = () => {
    const statuses = Object.values(PHASE_2_STATUSES).sort((a, b) => a.order - b.order);
    const selectedIndex = statuses.findIndex(s => s.id === selectedStage);
    
    if (loadingHeightBatches) {
      return (
        <Card className="p-6">
          <div className="text-center text-slate-500 py-6">Loading factory data…</div>
        </Card>
      );
    }
    
    return (
      <Card className="p-6 transition-all duration-300">
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
          {/* Desktop: Horizontal Line */}
          <div className="hidden md:block absolute left-10 right-10 top-[22px] h-[2px] bg-slate-100 -z-0"></div>
          
          {/* Mobile: Vertical Line */}
          <div className="md:hidden absolute left-[19px] top-5 bottom-10 w-[2px] bg-slate-100 -z-0"></div>
          
          {statuses.map((status, idx) => {
            const isLast = idx === statuses.length - 1;
            const isSelected = selectedStage === status.id;
            const isDimmed = selectedStage && !isSelected;
            const isPathActive = selectedStage === null || idx < selectedIndex;
            
            // Count height-batches at this status
            const batchCount = heightBatches.filter(b => getStatusByName(b.status_name, 2)?.id === status.id).length;
            
            return (
              <React.Fragment key={status.id}>
                <button
                  onClick={() => onSelectStage(status.id)}
                  className={`
                    group outline-none transition-all duration-300
                    flex flex-row md:flex-col items-center gap-4 md:gap-3 w-full md:w-28
                    text-left md:text-center
                    ${isDimmed ? 'opacity-40 grayscale' : 'opacity-100'}
                    ${isSelected ? 'scale-100 md:scale-110' : 'hover:opacity-80 md:hover:scale-105'}
                  `}
                >
                  {/* Icon/Circle Container */}
                  <div className="relative shrink-0 z-10">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                      ${isSelected 
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 ring-4 ring-indigo-50' 
                        : 'border-indigo-500 bg-indigo-50 text-indigo-600'}
                    `}>
                      <span className="text-xs font-bold">{idx + 1}</span>
                    </div>
                    
                    {/* Batch Count Badge */}
                    {batchCount > 0 && (
                      <div className={`
                        absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 
                        rounded-full text-[10px] font-bold shadow-sm border z-20
                        ${isSelected 
                          ? 'bg-white text-indigo-700 border-indigo-200' 
                          : 'bg-indigo-600 text-white border-white'}
                      `}>
                        {batchCount}
                      </div>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 md:flex-auto">
                    <p className={`text-sm font-medium transition-colors ${isSelected ? 'text-indigo-700' : 'text-slate-900'}`}>
                      {status.label}
                    </p>
                    <p className="text-xs font-mono text-slate-500 mt-0.5 md:mt-1">{status.name}</p>
                  </div>
                </button>
                
                {/* Visual Arrow Indicator (Desktop Only) */}
                {!isLast && (
                  <div className={`
                    hidden md:flex items-center justify-center pb-11.5 transition-all duration-300 z-[100] 
                    ${isPathActive ? 'opacity-100 text-slate-300' : 'opacity-0 text-slate-200'}
                  `}>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => { setView('logistics'); onSelectStage(null); if (onViewChange) onViewChange('logistics'); }}
          className={`
            px-4 py-2 border-b-2 font-medium text-sm transition-colors
            ${view === 'logistics'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-slate-600 hover:text-slate-900'
            }
          `}
        >
          <Truck className="w-4 h-4 inline mr-2" />
          Incoming Logistics
        </button>
        <button
          onClick={() => { setView('factory'); onSelectStage(null); if (onViewChange) onViewChange('factory'); }}
          className={`
            px-4 py-2 border-b-2 font-medium text-sm transition-colors
            ${view === 'factory'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-600 hover:text-slate-900'
            }
          `}
        >
          <Zap className="w-4 h-4 inline mr-2" />
          Factory Floor
        </button>
      </div>

      {/* Content */}
      {view === 'logistics' ? renderPhase1Pipeline() : renderPhase2Pipeline()}
    </div>
  );
};

export default ProcessPipeline;