import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Card } from '../ui/SharedComponents';
import { STAGE_DATA, ACTIVE_BATCHES } from '../../data/mockData';

export const ProcessPipeline = ({ selectedStage, onSelectStage }) => {
  // 1. Find the index of the currently selected stage
  // If nothing is selected, selectedIndex will be -1
  const selectedIndex = STAGE_DATA.findIndex(s => s.id === selectedStage);

  return (
    <Card className="p-6 transition-all duration-300">
       <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
         
         {/* --- CONNECTING LINES (Background) --- */}
         
         {/* Desktop: Horizontal Line */}
         <div className="hidden md:block absolute left-10 right-10 top-[22px] h-[2px] bg-slate-100 -z-0"></div>
         
         {/* Mobile: Vertical Line */}
         <div className="md:hidden absolute left-[19px] top-5 bottom-10 w-[2px] bg-slate-100 -z-0"></div>
         
         {STAGE_DATA.map((stage, idx) => {
           const isActive = stage.status === 'active' || stage.status === 'warning';
           const isLast = idx === STAGE_DATA.length - 1;
           const isSelected = selectedStage === stage.id;
           const isDimmed = selectedStage && !isSelected;
           
           // 2. Path Logic: An arrow is active if it is BEFORE the selected stage.
           // If idx < selectedIndex, it means this arrow connects a previous stage TO the current flow.
           // If selectedStage is null, everything is active.
           const isPathActive = selectedStage === null || idx < selectedIndex;
           
           // Calculate ACTIVE batches for this stage
           const batchCount = ACTIVE_BATCHES.filter(b => b.stageId === stage.id).length;
           
           return (
             <React.Fragment key={stage.id}>
               <button 
                  onClick={() => onSelectStage(stage.id)}
                  className={`
                    group outline-none transition-all duration-300
                    flex flex-row md:flex-col items-center gap-4 md:gap-3 w-full md:w-28
                    text-left md:text-center
                    ${isDimmed ? 'opacity-40 grayscale' : 'opacity-100'}
                    ${isSelected ? 'scale-100 md:scale-110' : 'hover:opacity-80 md:hover:scale-105'}
                  `}
               >
                  {/* Icon Container */}
                  <div className="relative shrink-0 z-10">
                      <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                        ${isSelected 
                          ? 'border-emerald-600 bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 ring-4 ring-emerald-50' 
                          : isActive 
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-600' 
                            : 'border-slate-200 bg-white text-slate-400 group-hover:border-emerald-300'}
                      `}>
                        <stage.icon className="w-5 h-5" />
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
                    <p className={`text-sm font-medium transition-colors ${isSelected ? 'text-emerald-700' : (isActive ? 'text-slate-900' : 'text-slate-600')}`}>
                      {stage.title}
                    </p>
                    <p className="text-xs font-mono text-slate-500 mt-0.5 md:mt-1">{stage.count} units</p>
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