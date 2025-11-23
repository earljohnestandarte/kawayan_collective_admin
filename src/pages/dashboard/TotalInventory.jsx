import React, { useState, useMemo } from 'react';
import { 
  Package, 
  PhilippinePeso, 
  Warehouse, 
  ArrowRight,
  Download,
  Plus,
  Search,
  Filter,
  MapPin,
  MoreHorizontal,
  ArrowUpRight,
  Check,
  X
} from 'lucide-react';

// Import Data
import { STAGE_DATA, ACTIVE_BATCHES } from '../../data/mockData';

// --- LOCAL CONFIGURATION ---

const LOCATION_MAP = {
  1: 'Zone A - North Field',    
  2: 'Sorting Bay 04',          
  3: 'Treatment Tank B',        
  4: 'Solar Kiln 02',           
  5: 'Warehouse Section C'      
};

const STAGE_STYLES = {
  1: { color: 'text-emerald-600', border: 'border-emerald-500', ring: 'ring-emerald-100' }, 
  2: { color: 'text-blue-600', border: 'border-blue-500', ring: 'ring-blue-100' },       
  3: { color: 'text-purple-600', border: 'border-purple-500', ring: 'ring-purple-100' }, 
  4: { color: 'text-amber-500', border: 'border-amber-400', ring: 'ring-amber-100' },     
  5: { color: 'text-slate-700', border: 'border-slate-600', ring: 'ring-slate-100' } 
};

export const TotalInventory = () => {
  const [selectedStageId, setSelectedStageId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate Aggregates
  const totalStock = STAGE_DATA.reduce((acc, curr) => acc + curr.count, 0);
  const totalValue = totalStock * 12.50; 

  // --- Logic: Filter & Enhance Data ---
  const inventoryList = useMemo(() => {
    // 1. Enhance batches with inventory data
    const enhancedData = ACTIVE_BATCHES.map(batch => {
        // UPDATED: Now using the actual quantity from mockData
        return {
            ...batch,
            location: LOCATION_MAP[batch.stageId],
            unitValue: 12.50,
            totalValue: batch.quantity * 12.50 // Uses real quantity
        };
    });

    // 2. Filter by Stage
    let result = selectedStageId 
      ? enhancedData.filter(batch => batch.stageId === selectedStageId)
      : enhancedData;

    // 3. Filter by Search
    if (searchQuery) {
        result = result.filter(item => 
            item.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.id.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    return result;
  }, [selectedStageId, searchQuery]);

  const handleStageClick = (stageId) => {
    setSelectedStageId(selectedStageId === stageId ? null : stageId);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Total Inventory</h2>
          <p className="text-base text-slate-500 mt-1">Manage stock levels, locations, and valuation.</p>
        </div>
        <div className="flex gap-3">
           <button className="inline-flex items-center justify-center px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Stock
          </button>
        </div>
      </div>

      {/* 1. MAJOR DATA (Top Stats) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total Units */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Stock Units</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">{totalStock.toLocaleString()}</span>
                <span className="text-xs font-medium text-slate-400">CULMS</span>
              </div>
              <div className="mt-2 flex items-center text-emerald-600 text-sm font-medium">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  +12% vs last month
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
              <Package className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Inventory Value */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden">
           <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Inventory Value</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">₱{totalValue.toLocaleString()}</span>
                <span className="text-xs font-medium text-slate-400">PHP</span>
              </div>
               <p className="mt-2 text-sm text-slate-500">Based on current market avg.</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
              <PhilippinePeso className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Storage Capacity */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden flex flex-col justify-between">
           <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Storage Capacity</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">78%</span>
                <span className="text-xs font-medium text-slate-400">UTILIZED</span>
              </div>
            </div>
            <div className="p-3 bg-slate-100 rounded-lg text-slate-600">
              <Warehouse className="w-6 h-6" />
            </div>
          </div>
          
          <div className="w-full">
            <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span>Used Space</span>
                <span>Total: 5,000</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{width: '78%'}}></div>
            </div>
          </div>
        </div>

      </div>

      {/* 2. PRODUCTION PIPELINE */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 transition-all">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Inventory Distribution Pipeline</h3>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">
              {selectedStageId ? 'Filtered by Stage' : 'Click stage to filter table'}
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
              const unitsCount = stage.count;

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
                            ? `bg-white ${style.border} ring-4 ${style.ring} ring-offset-2 scale-110 shadow-md` 
                            : `bg-white ${style.border} group-hover:scale-105 group-hover:shadow-md` 
                        }
                    `}>
                        <Icon className={`w-6 h-6 transition-colors ${style.color}`} />
                        {isSelected && (
                            <div className="absolute -top-1 -right-1 bg-slate-900 text-white rounded-full p-0.5 animate-in zoom-in">
                                <Check className="w-3 h-3" />
                            </div>
                        )}
                    </div>

                    <h4 className={`font-medium transition-colors ${isSelected ? 'text-slate-900 font-bold' : 'text-slate-900'}`}>
                        {stage.title}
                    </h4>
                    
                    {/* STOCK STATS: Batches | Units */}
                    <div className="mt-2 flex items-center justify-center gap-3">
                         <div className="flex flex-col items-center">
                            <span className={`font-bold text-sm ${isSelected ? 'text-slate-900' : 'text-slate-800'}`}>{batchCount}</span>
                            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">Batches</span>
                         </div>

                         <div className="w-px h-6 bg-slate-200"></div>

                         <div className="flex flex-col items-center">
                            <span className={`font-bold text-sm ${style.color}`}>{unitsCount}</span>
                            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">Units</span>
                         </div>
                    </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. INVENTORY REPORT TABLE */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm transition-all">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold text-slate-800">Inventory Report</h3>
                
                {selectedStageId && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-800 animate-in fade-in zoom-in">
                        Location: {LOCATION_MAP[selectedStageId]?.split('-')[0]} 
                        <button onClick={() => setSelectedStageId(null)} className="ml-1 hover:text-slate-950">
                            <X className="w-3 h-3" />
                        </button>
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                        type="text"
                        placeholder="Search species or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                </div>
                <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500">
                    <Filter className="w-4 h-4" />
                </button>
            </div>
        </div>
        
        <div className="overflow-x-auto">
          {inventoryList.length > 0 ? (
            <table className="w-full text-left">
                <thead className="bg-slate-50">
                <tr>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Batch ID</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Species</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Stock Qty</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Value</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                {inventoryList.map((row, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 text-sm font-medium text-slate-900">{row.id}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 font-medium">{row.species}</td>
                        
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                <span>{row.location}</span>
                            </div>
                        </td>

                        <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-slate-800">{row.quantity}</span>
                                <span className="text-xs text-slate-400">units</span>
                            </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                            ₱{row.totalValue.toLocaleString()}
                        </td>

                        <td className="px-6 py-4">
                            <button className="p-1 hover:bg-slate-200 rounded transition-colors text-slate-400 hover:text-slate-600">
                                <MoreHorizontal className="w-4 h-4" />
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
          ) : (
            <div className="p-12 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 mb-4">
                    <Package className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">No inventory found</h3>
                <p className="text-slate-500 mt-1">Try adjusting your search or filters.</p>
                <button 
                    onClick={() => {setSelectedStageId(null); setSearchQuery('');}}
                    className="mt-4 text-emerald-600 hover:text-emerald-700 font-medium text-sm"
                >
                    Clear Filters
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TotalInventory;