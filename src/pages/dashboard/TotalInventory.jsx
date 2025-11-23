import React, { useState } from 'react';
import { 
  Package, 
  Layers, 
  AlertTriangle, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreHorizontal,
  ArrowUpRight,
  DollarSign
} from 'lucide-react';

// Mock Data
const INVENTORY_DATA = [
  { id: 'BATCH-001', species: 'Bambusa Blumeana', stage: 'Growing', quantity: 1200, location: 'Zone A', value: 12000, status: 'Healthy' },
  { id: 'BATCH-002', species: 'Dendrocalamus', stage: 'Harvested', quantity: 450, location: 'Sorting Bay', value: 4500, status: 'Processing' },
  { id: 'BATCH-003', species: 'Bambusa Vulgaris', stage: 'Drying', quantity: 300, location: 'Kiln 1', value: 3800, status: 'Drying' },
  { id: 'BATCH-004', species: 'Kawayan Tinik', stage: 'Treatment', quantity: 500, location: 'Tank 2', value: 6000, status: 'Soaking' },
  { id: 'BATCH-005', species: 'Bambusa Blumeana', stage: 'Finished', quantity: 850, location: 'Warehouse', value: 18500, status: 'Ready' },
  { id: 'BATCH-006', species: 'Giant Bamboo', stage: 'Growing', quantity: 200, location: 'Zone B', value: 2000, status: 'Needs Water' },
  { id: 'BATCH-007', species: 'Bambusa Vulgaris', stage: 'Drying', quantity: 150, location: 'Air Dry Area', value: 1500, status: 'Drying' },
];

// Calculate Totals for the Dashboard
const totalUnits = INVENTORY_DATA.reduce((acc, curr) => acc + curr.quantity, 0);
const totalValue = INVENTORY_DATA.reduce((acc, curr) => acc + curr.value, 0);

// Calculate Stage Counts for the Visual Breakdown
const stageCounts = INVENTORY_DATA.reduce((acc, curr) => {
  acc[curr.stage] = (acc[curr.stage] || 0) + curr.quantity;
  return acc;
}, {});

export const TotalInventory = () => {
  const [filterStage, setFilterStage] = useState('All');

  // Filter Logic
  const filteredData = filterStage === 'All' 
    ? INVENTORY_DATA 
    : INVENTORY_DATA.filter(item => item.stage === filterStage);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Total Inventory</h2>
          <p className="text-base text-slate-500 mt-1">Real-time overview of bamboo stock across all facilities.</p>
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

      {/* 1. AGGREGATE TOTALS (Top Row) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total Stock Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Stock Units</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{totalUnits.toLocaleString()}</h3>
              <p className="text-sm text-emerald-600 flex items-center mt-1">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                +12% from last month
              </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <Package className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>

        {/* Total Value Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Estimated Value</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">${totalValue.toLocaleString()}</h3>
              <p className="text-sm text-slate-500 mt-1">Based on current market rates</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Stock Alerts</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">2</h3>
              <p className="text-sm text-amber-600 mt-1">Batches below minimum threshold</p>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. INVENTORY DISTRIBUTION BY STAGE (The "Per Stage" View) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Visual Bar Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Stock Distribution by Stage</h3>
            <div className="space-y-4">
                {['Growing', 'Harvested', 'Treatment', 'Drying', 'Finished'].map((stage) => {
                    const count = stageCounts[stage] || 0;
                    const percentage = Math.round((count / totalUnits) * 100);
                    
                    // Dynamic color assignment
                    const colorClass = 
                        stage === 'Finished' ? 'bg-emerald-500' :
                        stage === 'Growing' ? 'bg-green-400' :
                        stage === 'Drying' ? 'bg-amber-400' : 
                        'bg-blue-500';

                    return (
                        <div key={stage} className="group">
                            <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium text-slate-700">{stage}</span>
                                <span className="text-slate-500">{count} units ({percentage}%)</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full rounded-full ${colorClass} transition-all duration-500`} 
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>

        {/* Quick Summary / Status Card */}
        <div className="bg-slate-900 rounded-xl shadow-sm p-6 text-white relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            
            <h3 className="text-lg font-semibold mb-2">Inventory Insight</h3>
            <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                45% of your inventory is currently in the <strong>Drying or Treatment</strong> phase. 
                Expect a large batch of finished goods (#BATCH-004) to be ready by Friday.
            </p>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                    <p className="text-xs text-slate-400 uppercase">Raw Material</p>
                    <p className="text-xl font-bold mt-1">{(stageCounts['Growing'] || 0) + (stageCounts['Harvested'] || 0)}</p>
                </div>
                <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-lg p-3 backdrop-blur-sm">
                    <p className="text-xs text-emerald-300 uppercase">Ready to Ship</p>
                    <p className="text-xl font-bold mt-1 text-emerald-400">{stageCounts['Finished'] || 0}</p>
                </div>
            </div>
        </div>
      </div>

      {/* 3. DETAILED INVENTORY TABLE */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        
        {/* Table Toolbar */}
        <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Tabs */}
            <div className="flex p-1 bg-slate-100 rounded-lg w-fit">
                {['All', 'Growing', 'Processing', 'Finished'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setFilterStage(tab === 'Processing' ? 'Treatment' : tab)} // Simplified logic for demo
                        className={`
                            px-4 py-1.5 text-sm font-medium rounded-md transition-all
                            ${filterStage === (tab === 'Processing' ? 'Treatment' : tab)
                                ? 'bg-white text-slate-900 shadow-sm' 
                                : 'text-slate-500 hover:text-slate-700'
                            }
                        `}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Search batch ID or species..." 
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
            </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Batch ID</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Species</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Stage</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Quantity</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                            <Layers className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-slate-900">{row.id}</span>
                      </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.species}</td>
                  <td className="px-6 py-4">
                    <span className={`
                        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                        ${row.stage === 'Finished' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          row.stage === 'Growing' ? 'bg-green-50 text-green-700 border-green-100' :
                          row.stage === 'Drying' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                          'bg-blue-50 text-blue-700 border-blue-100'
                        }
                    `}>
                        {row.stage}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{row.location}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">{row.quantity}</td>
                  <td className="px-6 py-4">
                    <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
            <span>Showing {filteredData.length} of {INVENTORY_DATA.length} results</span>
            <div className="flex gap-2">
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50">Previous</button>
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">Next</button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default TotalInventory;