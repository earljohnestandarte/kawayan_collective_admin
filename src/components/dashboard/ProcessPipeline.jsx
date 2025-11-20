import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Card } from '../ui/SharedComponents';
import { STAGE_DATA, ACTIVE_BATCHES } from '../../data/mockData';

export const ProcessPipeline = ({ selectedStage, onSelectStage }) => (
  <Card className="p-6 transition-all duration-300">
     <div className="flex justify-between items-center relative">
       {/* Connecting Line */}
       <div className="absolute left-10 right-10 top-1/2 -mt-4 w-auto h-px bg-slate-100 -z-10"></div>
       
       {STAGE_DATA.map((stage, idx) => {
         const isActive = stage.status === 'active' || stage.status === 'warning';
         const isLast = idx === STAGE_DATA.length - 1;
         const isSelected = selectedStage === stage.id;
         const isDimmed = selectedStage && !isSelected;
         
         // Calculate ACTIVE batches for this stage
         const batchCount = ACTIVE_BATCHES.filter(b => b.stageId === stage.id).length;
         
         return (
           <React.Fragment key={stage.id}>
             <button 
                onClick={() => onSelectStage(stage.id)}
                className={`
                  flex flex-col items-center gap-3 w-28 shrink-0 group outline-none transition-all duration-300
                  ${isDimmed ? 'opacity-40 grayscale' : 'opacity-100'}
                  ${isSelected ? 'scale-110' : 'hover:scale-105'}
                `}
             >
                {/* Icon Container with Badge */}
                <div className="relative">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                      ${isSelected 
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 ring-4 ring-emerald-50' 
                        : isActive 
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-600' 
                          : 'border-slate-200 bg-slate-50 text-slate-400 group-hover:border-emerald-300'}
                    `}>
                      <stage.icon className="w-5 h-5" />
                    </div>
                    
                    {/* Batch Count Badge */}
                    {batchCount > 0 && (
                      <div className={`
                        absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 
                        rounded-full text-[10px] font-bold shadow-sm border
                        ${isSelected 
                           ? 'bg-white text-emerald-700 border-emerald-200' 
                           : 'bg-emerald-600 text-white border-white'}
                      `}>
                        {batchCount}
                      </div>
                    )}
                </div>

                <div className="text-center mt-1">
                  <p className={`text-sm font-medium transition-colors ${isSelected ? 'text-emerald-700' : (isActive ? 'text-slate-900' : 'text-slate-600')}`}>
                    {stage.title}
                  </p>
                  <p className="text-xs font-mono text-slate-500 mt-1">{stage.count} units</p>
                </div>
             </button>
             {/* Visual Arrow Indicator between steps */}
             {!isLast && (
               <div className={`flex items-center justify-center pb-8 transition-opacity duration-300 ${isDimmed ? 'opacity-20' : 'text-slate-300'}`}>
                 <ArrowRight className="w-5 h-5" />
               </div>
             )}
           </React.Fragment>
         );
       })}
     </div>
  </Card>
);