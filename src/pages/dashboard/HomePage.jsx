import React, { useState, useMemo, useEffect } from 'react';
import { Plus, CalendarDays, ChevronDown, ListFilter, ArrowDownUp, Filter, X } from 'lucide-react';
import { Card, StatusBadge, Button } from '../../components/ui/SharedComponents';
import { ProcessPipeline } from '../../components/homepage/ProcessPipeLine';
import api from '../../services/apiService';


export const HomePage = ({ setActivePage }) => {
  // --- STATE MANAGEMENT ---
  const [timeFilter, setTimeFilter] = useState('all'); 
  const [stageFilter, setStageFilter] = useState(null); 
  const [sortCategory, setSortCategory] = useState('stage'); 
  const [sortSpecifics, setSortSpecifics] = useState('stage_asc');
  const [batches, setBatches] = useState([]);
  const [loadingBatches, setLoadingBatches] = useState(true);
  const [batchesError, setBatchesError] = useState(null);

  // Simple derived content for stats and recent activity
  const [recentActivity, setRecentActivity] = useState([]);
  const [allBatches, setAllBatches] = useState([]);
  const [activeView, setActiveView] = useState('logistics');
  useEffect(() => {
    let mounted = true;
    setLoadingBatches(true);

    const fetchData = async () => {
      try {
        const data = await api.get('/batches');
        if (!mounted) return;

        const list = Array.isArray(data)
          ? data
          : (Array.isArray(data?.data) ? data.data : (data?.rows || []));

        const mappedParent = list.map(b => ({
          id: b.id,
          batchcode: b.batch_code || b.batchcode || b.code,
          species: b.common_name || '—',
          status: b.status_name || '—',
          stageId: b.step_order || 0,
          stageName: b.status_name || '—',
          progress: Math.min((b.step_order || 0) * 20, 100),
          date: b.harvest_date || b.created_at,
          created_by: b.created_by || 'Admin',
          created_at: b.created_at,
          updated_at: b.updated_at,
          isParentBatch: true,
          ...b,
        }));

        // Try to fetch height-batches; non-fatal if this fails
        let heightList = [];
        try {
          const heightData = await api.get('/height-batches');
          if (!mounted) return;
          heightList = Array.isArray(heightData)
            ? heightData
            : (Array.isArray(heightData?.data) ? heightData.data : (heightData?.rows || []));
        } catch (he) {
          console.warn('Failed to load height-batches:', he);
        }

        const mappedHeight = heightList.map(hb => ({
          id: hb.id,
          batchcode: hb.batchcode || hb.batch_code || hb.code,
          species: hb.batch_code || '—',
          status: hb.status_name || '—',
          stageId: hb.step_order || 0,
          stageName: hb.status_name || '—',
          progress: Math.min((hb.step_order || 0) * 20, 100),
          date: hb.created_at || hb.harvest_date,
          created_by: hb.created_by || 'System',
          created_at: hb.created_at,
          updated_at: hb.updated_at,
          isHeightBatch: true,
          ...hb,
        }));

        const all = [...mappedParent, ...mappedHeight];

        if (mounted) {
          // Keep Active Batches focused on parent batches for the table
          setBatches(mappedParent);
          // Keep full set for pipeline / activity
          setAllBatches(all);

          const recent = all.slice().reverse().slice(0, 6).map((b) => ({
            id: `batch-${b.isHeightBatch ? 'h' : ''}${b.id}`,
            action: `${b.isHeightBatch ? 'Height Batch' : 'Batch'} #${b.id} (${b.species || '—'}) - ${b.status}`,
            user: b.created_by || 'System',
            time: b.created_at || b.updated_at || `#${b.id}`,
          }));
          setRecentActivity(recent);
        }
      } catch (err) {
        if (!mounted) return;
        setBatchesError(err.message || 'Failed to load batches');
      } finally {
        if (!mounted) return;
        setLoadingBatches(false);
      }
    };

    fetchData();

    return () => { mounted = false; };
  }, []);

  // --- HELPERS ---
  const handleStageSelect = (id) => {
    if (stageFilter === id) {
      setStageFilter(null);
    } else {
      setStageFilter(id);
    }
  };

  const handleCategoryChange = (e) => {
    const newCategory = e.target.value;
    setSortCategory(newCategory);
    if (newCategory === 'id') setSortSpecifics('newest');
    else if (newCategory === 'species') setSortSpecifics('alpha_asc');
    else if (newCategory === 'stage') setSortSpecifics('stage_asc');
    else if (newCategory === 'status') setSortSpecifics('priority');
    else setSortSpecifics('default');
  };

  const showClearButton = 
    (stageFilter) || 
    (sortCategory === 'stage' && sortSpecifics.startsWith('stage_') && !sortSpecifics.includes('_asc') && !sortSpecifics.includes('_desc')) ||
    (sortCategory === 'status' && sortSpecifics.startsWith('status_'));

  const handleReset = () => {
    setStageFilter(null);
    if (sortCategory === 'stage') setSortSpecifics('stage_asc');
    if (sortCategory === 'status') setSortSpecifics('priority');
  };

  // --- FILTER LOGIC ---
  // Decide which batches to show in the Active Batches table depending on the selected pipeline view
  const displayedBatches = activeView === 'factory' ? allBatches.filter(b => b.isHeightBatch) : batches;

  const filteredBatches = useMemo(() => {
    const today = new Date();
    return displayedBatches.filter(batch => {
      if (stageFilter && batch.stageId !== stageFilter) return false;

      if (sortCategory === 'stage' && sortSpecifics.startsWith('stage_')) {
        const targetStageId = {
          'stage_growing': 1,
          'stage_pretreatment': 2,
          'stage_treatment': 3,
          'stage_drying': 4,
          'stage_finished': 5
        }[sortSpecifics];
        if (targetStageId && batch.stageId !== targetStageId) return false;
      }

      if (sortCategory === 'status' && sortSpecifics.startsWith('status_')) {
        const targetStatus = {
          'status_issue': 'Issue',
          'status_overdue': 'Overdue',
          'status_processing': 'Processing',
          'status_complete': 'Complete'
        }[sortSpecifics];
        if (targetStatus && batch.status !== targetStatus) return false;
      }

      if (timeFilter === 'all') return true;
      const batchDate = new Date(batch.date || batch.created_at || Date.now());
      const diffDays = Math.ceil(Math.abs(today - batchDate) / (1000 * 60 * 60 * 24));
      if (timeFilter === 'today') return diffDays === 0;
      if (timeFilter === 'week') return diffDays <= 7;
      if (timeFilter === 'month') return diffDays <= 30;
      if (timeFilter === 'year') return diffDays <= 365;
      return true;
    });
  }, [timeFilter, stageFilter, sortCategory, sortSpecifics, displayedBatches]);

  // --- SORT LOGIC ---
  const sortedBatches = useMemo(() => {
    return [...filteredBatches].sort((a, b) => {
      if (sortCategory === 'id') {
        if (sortSpecifics === 'newest') return (b.id || '').toString().localeCompare((a.id || '').toString()); 
        if (sortSpecifics === 'oldest') return (a.id || '').toString().localeCompare((b.id || '').toString());
      }
      if (sortCategory === 'species') {
        if (sortSpecifics.startsWith('stage_')) {
           const stageComparison = sortSpecifics === 'stage_asc' ? a.stageId - b.stageId : b.stageId - a.stageId;
           if (stageComparison !== 0) return stageComparison;
           return a.species.localeCompare(b.species);
        }
        if (sortSpecifics === 'alpha_asc') return (a.species || '').toString().localeCompare((b.species || '').toString());
        if (sortSpecifics === 'alpha_desc') return (b.species || '').toString().localeCompare((a.species || '').toString());
      }
      if (sortCategory === 'stage') {
        if (sortSpecifics === 'stage_asc') return a.stageId - b.stageId;
        if (sortSpecifics === 'stage_desc') return b.stageId - a.stageId;
        return b.id.localeCompare(a.id); 
      }
      if (sortCategory === 'status') {
        const getPriority = (s) => {
          if (s === 'Issue') return 0;
          if (s === 'Overdue') return 1;
          if (s === 'Processing') return 2;
          return 3;
        };
        if (sortSpecifics === 'priority') return getPriority(a.status) - getPriority(b.status);
        if (sortSpecifics === 'normal') return getPriority(b.status) - getPriority(a.status);
        return b.id.localeCompare(a.id);
      }
      return 0;
    });
  }, [filteredBatches, sortCategory, sortSpecifics]);

  // --- RENDER DROPDOWNS ---
  const renderSpecificOptions = () => {
    switch (sortCategory) {
      case 'id': return <><option value="newest">Newest First</option><option value="oldest">Oldest First</option></>;
      case 'species': return <><option value="alpha_asc">Name (A-Z)</option><option value="alpha_desc">Name (Z-A)</option><option value="stage_asc">Stage (Low → High)</option><option value="stage_desc">Stage (High → Low)</option></>;
      case 'stage': return <><option disabled className="font-bold text-slate-900 bg-slate-50 pt-2">SEQUENCE ORDER</option><option disabled className="text-slate-300">────────────────</option><option value="stage_asc">Growing → Finished</option><option value="stage_desc">Finished → Growing</option><option disabled>&nbsp;</option><option disabled className="font-bold text-slate-900 bg-slate-50 pt-2">FILTER BY STAGE</option><option disabled className="text-slate-300">────────────────</option><option value="stage_growing">Growing</option><option value="stage_pretreatment">Pre-treatment</option><option value="stage_treatment">Treatment</option><option value="stage_drying">Drying</option><option value="stage_finished">Finished Product</option></>;
      case 'status': return <><option disabled className="font-bold text-slate-900 bg-slate-50 pt-2">SEQUENCE ORDER</option><option disabled className="text-slate-300">────────────────</option><option value="priority">Priority (Critical First)</option><option value="normal">Normal (Safe First)</option><option disabled>&nbsp;</option><option disabled className="font-bold text-slate-900 bg-slate-50 pt-2">FILTER BY STATUS</option><option disabled className="text-slate-300">────────────────</option><option value="status_issue">Issue / Attention</option><option value="status_overdue">Overdue</option><option value="status_processing">Processing</option><option value="status_complete">Complete</option></>;
      default: return <option value="default">Default</option>;
    }
  };

  // Compute dual-phase stats from batches
  // Phase 1: Logistics (Parent Batches)
  const inTransit = batches.filter(b => b.status_name === 'In Transit').length;
  const receivedAtFacility = batches.filter(b => b.status_name === 'Received at Facility').length;
  const logisticsOverview = inTransit + receivedAtFacility;
  
  // Phase 2: Production (implied from Phase 1 terminals moving to Phase 2, using batch count as proxy)
  const totalBatches = batches.length;
  const processed = batches.filter(b => b.status_name === 'Processed').length;
  
  const stats = [
    { label: 'Logistics Overview', value: logisticsOverview, unit: 'batches', footer: 'In Transit or Received' },
    { label: 'Processed', value: processed, unit: 'batches', footer: 'Ready for factory floor' },
    { label: 'Total Batches', value: totalBatches, unit: '', footer: 'All recorded batches' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Header & Stats omitted for brevity, same as original */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Dashboard Overview</h2>
          <p className="text-base text-slate-500 mt-1">Tuesday, November 19, 2025</p>
        </div>
        <Button onClick={() => setActivePage('new-batch')} className="px-5 py-2.5">
          <Plus className="w-4 h-4" /> Start New Batch
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between h-10 mb-2">
              <h3 className="text-sm font-medium text-slate-700 uppercase tracking-wider">{stat.label}</h3>
              <div className={`p-2 rounded-full bg-emerald-50 text-emerald-600`}>
                  {/* placeholder icon area */}
                  <svg className="w-4 h-4" />
              </div>
            </div>
            <div className="mb-4">
              <div className="flex items-baseline gap-2 h-10">
                <p className="text-4xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
                <span className="text-base font-medium text-slate-400 self-end pb-1">{stat.unit}</span>
              </div>
              <p className={`text-xs font-medium mt-1 text-slate-500`}>{stat.footer}</p>
            </div>
          </Card>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-slate-900">Production Pipeline</h3>
            {showClearButton && (
               <button 
                 onClick={handleReset}
                 className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-xs font-medium hover:bg-emerald-200 transition-colors"
               >
                 Clear Filters <X className="w-3 h-3" />
               </button>
            )}
          </div>
          <div className="text-sm text-slate-500">Click a stage to filter active batches</div>
        </div>
            <ProcessPipeline selectedStage={stageFilter} onSelectStage={handleStageSelect} batches={batches} onViewChange={(v) => setActiveView(v)} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/30">
            <h3 className="text-lg font-semibold text-slate-900">Active Batches</h3>
            <div className="flex items-center gap-2 flex-nowrap overflow-x-auto pb-2 sm:pb-0">
              {/* Date Filter */}
              <div className="relative group shrink-0">
                <CalendarDays className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <select value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)} className="appearance-none bg-white border border-slate-200 pl-8 pr-8 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-100 shadow-sm cursor-pointer">
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="year">This Year</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
              </div>
              {/* Category Sort */}
              <div className="relative group shrink-0">
                <ListFilter className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <select value={sortCategory} onChange={handleCategoryChange} className="appearance-none bg-white border border-slate-200 pl-8 pr-8 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-100 shadow-sm cursor-pointer">
                  <option value="id">ID</option>
                  <option value="species">Species</option>
                  <option value="stage">Stage</option>
                  <option value="status">Status</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
              </div>
              {/* Specific Sort */}
              <div className="relative group shrink-0">
                <ArrowDownUp className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <select value={sortSpecifics} onChange={(e) => setSortSpecifics(e.target.value)} className="appearance-none bg-white border border-slate-200 pl-8 pr-8 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-100 shadow-sm cursor-pointer min-w-[180px]">
                  {renderSpecificOptions()}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto flex-grow">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-medium tracking-wide border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3">ID</th>
                  <th className="px-6 py-3">Species</th>
                  <th className="px-6 py-3">Current Stage</th>
                  <th className="px-6 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                  {sortedBatches.length > 0 ? (
                  sortedBatches.map((batch) => (
                    <tr key={batch.id} className="hover:bg-slate-50 transition-colors cursor-pointer">
                      <td className="px-6 py-4 font-semibold text-slate-800">#{batch.id}</td>
                      <td className="px-6 py-4 text-slate-700">{batch.species}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-20 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${batch.progress}%` }}></div>
                          </div>
                          <span className="text-sm text-slate-500">{batch.stageName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <StatusBadge status={batch.status} daysLeft={batch.daysLeft} issueContext={batch.issueContext} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center text-slate-400">
                        <Filter className="w-8 h-8 mb-2 opacity-50" />
                        <p className="text-sm">No batches found for this filter.</p>
                        {showClearButton && (
                          <button onClick={handleReset} className="mt-2 text-emerald-600 hover:text-emerald-700 text-xs font-medium">
                            Reset Filters
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Activity Feed */}
        <Card className="p-0 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
          </div>
          <div className="p-6 space-y-7 flex-grow">
            {loadingBatches ? (
              <div className="text-center text-slate-500">Loading…</div>
            ) : batchesError ? (
              <div className="text-center text-red-600">{batchesError}</div>
            ) : recentActivity.length === 0 ? (
              <div className="text-center text-slate-500">No recent activity.</div>
            ) : (
              recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-4">
                  <div className={`mt-1.5 w-2 h-2 rounded-full ${activity.user && activity.user.toLowerCase().includes('system') ? 'bg-blue-400' : 'bg-slate-300'} shrink-0`}></div>
                  <div>
                    <p className="text-sm text-slate-800 leading-tight">{activity.action}</p>
                    <p className="text-xs text-slate-500 mt-1">{activity.user} • {activity.time}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};