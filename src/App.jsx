import React, { useState, useMemo } from 'react';
import { 
  Sprout, 
  Plus, 
  Settings, 
  LayoutGrid, 
  BarChart3, 
  Bell, 
  CalendarDays, 
  MapPin, 
  ArrowRight,
  CheckCircle2,
  Droplets,
  Thermometer,
  Package,
  Activity,
  FlaskConical,
  Wind,
  ChevronRight,
  Zap,
  Filter,
  ChevronDown,
  AlertCircle,
  Clock,
  CheckCircle,
  ListFilter,
  ArrowDownUp,
  X
} from 'lucide-react';

/**
 * SENIOR DEV NOTE:
 * v4.7 "Visual Polish Restoration"
 * - UI: Reverted Dropdown styling to use custom disabled options for headers (Sequence/Filter) instead of <optgroup>.
 * - Reason: Provides better visual control (bold headers, spacers) as requested by the user.
 * - Logic: Retains all strict filtering capabilities for Stage and Status.
 */

// --- MOCK DATA ---
const DETAILED_STATS = [
  { 
    id: 'wip',
    label: 'In Progress', 
    value: '12', 
    unit: 'BATCHES',
    trend: '+2 this week',
    trendColor: 'text-emerald-600',
    footer: '2 entering Final Stage',
    icon: Activity
  },
  { 
    id: 'inventory',
    label: 'Total Inventory', 
    value: '840', 
    unit: 'CULMS', 
    trend: 'Stable',
    trendColor: 'text-slate-500',
    breakdown: [
      { label: 'Ready', val: 121 },
      { label: 'Processing', val: 719 }
    ],
    icon: BarChart3
  },
  { 
    id: 'yield',
    label: 'Yield Efficiency', 
    value: '98.2%', 
    unit: 'YIELD',
    trend: '+0.4% from last month',
    trendColor: 'text-emerald-600',
    breakdown: [
      { label: 'Total Input', val: '1,200' },
      { label: 'Market Output', val: '1,178' }
    ],
    icon: Zap
  },
];

const STAGE_DATA = [
  { id: 1, title: 'Growing', count: 450, icon: Sprout, status: 'active' },
  { id: 2, title: 'Pre-Treatment', count: 120, icon: Droplets, status: 'warning' },
  { id: 3, title: 'Treatment', count: 85, icon: FlaskConical, status: 'active' },
  { id: 4, title: 'Drying', count: 64, icon: Wind, status: 'active' },
  { id: 5, title: 'Finished Product', count: 121, icon: Package, status: 'success' },
];

// MOCK DATA
const ACTIVE_BATCHES = [
  { 
    id: '2025-044', 
    date: '2025-11-01',
    species: 'Dendrocalamus Asper', 
    stageId: 3, 
    stageName: 'Treatment', 
    progress: 60, 
    status: 'Overdue', 
    daysLeft: -2
  },
  { 
    id: '2025-050', 
    date: '2025-11-19',
    species: 'Bambusa Blumeana', 
    stageId: 1, 
    stageName: 'Growing', 
    progress: 20, 
    status: 'Processing',
    daysLeft: 45
  },
  { 
    id: '2025-039', 
    date: '2025-09-01',
    species: 'Bambusa Blumeana', 
    stageId: 5, 
    stageName: 'Finished Product', 
    progress: 100, 
    status: 'Complete',
    daysLeft: 0
  },
  { 
    id: '2025-048', 
    date: '2025-11-15',
    species: 'Bambusa Vulgaris', 
    stageId: 2, 
    stageName: 'Pre-Treatment', 
    progress: 40, 
    status: 'Issue', 
    issueContext: 'Kiln Malfunction'
  },
  { 
    id: '2025-041', 
    date: '2025-10-15',
    species: 'Bambusa Blumeana', 
    stageId: 4, 
    stageName: 'Drying', 
    progress: 80, 
    status: 'Processing',
    daysLeft: 12
  },
];

const RECENT_ACTIVITY = [
  { id: 1, action: 'Batch #2025-042 Created', time: '09:42 AM', user: 'J. Dela Cruz' },
  { id: 2, action: 'Stage 2: Curing Completed', time: '08:15 AM', user: 'System Automated' },
  { id: 3, action: 'Quality Check Failed', time: 'Yesterday', user: 'M. Santos' },
  { id: 4, action: 'Kiln Temp Anomaly', time: 'Yesterday', user: 'System Alert' },
];

// --- SHARED UI COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${className}`}>
    {children}
  </div>
);

const StatusBadge = ({ status, daysLeft, issueContext }) => {
  let styles = "bg-slate-100 text-slate-600 border-slate-200";
  let icon = <Clock className="w-3 h-3" />;
  let label = status;
  let subtext = daysLeft ? `${daysLeft}d left` : '';

  switch (status) {
    case 'Complete':
      styles = "bg-emerald-50 text-emerald-700 border-emerald-200";
      icon = <CheckCircle className="w-3 h-3" />;
      subtext = "";
      break;
    case 'Overdue':
      styles = "bg-amber-50 text-amber-700 border-amber-200";
      icon = <AlertCircle className="w-3 h-3" />;
      subtext = daysLeft ? `${Math.abs(daysLeft)}d overdue` : 'Late';
      break;
    case 'Issue':
      styles = "bg-red-50 text-red-700 border-red-200";
      icon = <AlertCircle className="w-3 h-3" />;
      subtext = issueContext || 'Attention needed';
      break;
    case 'Processing':
    default:
      styles = "bg-blue-50 text-blue-700 border-blue-200";
      icon = <Activity className="w-3 h-3" />;
      break;
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium ${styles}`}>
      {icon}
      <span>{label}</span>
      {subtext && (
        <>
          <span className="opacity-40">•</span>
          <span className="opacity-90">{subtext}</span>
        </>
      )}
    </div>
  );
};

const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
  const baseStyle = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] shadow-sm";
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800",
    secondary: "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300",
    ghost: "shadow-none text-slate-500 hover:text-slate-900 hover:bg-slate-50",
    danger: "text-red-600 bg-red-50 border border-red-200 hover:bg-red-100",
  };
  
  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// --- LAYOUT COMPONENTS ---

const Header = ({ activePage, setActivePage }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 h-16">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity" 
          onClick={() => setActivePage('home')}
        >
          <div className="w-6 h-6 bg-emerald-600 rounded-md flex items-center justify-center">
            <Sprout className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-lg font-bold text-slate-900 tracking-tight">
            Kawayan<span className="text-slate-500 font-medium">Tracker</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: 'home', label: 'Dashboard', icon: LayoutGrid },
            { id: 'new-batch', label: 'New Batch', icon: Plus },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`
                flex items-center gap-2 text-sm font-medium transition-colors
                ${activePage === item.id 
                  ? 'text-slate-900 border-b-2 border-emerald-600 pb-1' 
                  : 'text-slate-500 hover:text-slate-800'}
              `}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* User / Actions */}
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-50 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center text-xs font-semibold text-slate-600">
             JD
          </div>
        </div>
      </div>
    </header>
  );
};

// --- COMPONENT: PROCESS PIPELINE (INTERACTIVE) ---
const ProcessPipeline = ({ selectedStage, onSelectStage }) => (
  <Card className="p-6 transition-all duration-300">
     <div className="flex justify-between items-center relative">
       {/* Connecting Line */}
       <div className="absolute left-10 right-10 top-1/2 -mt-4 w-auto h-px bg-slate-100 -z-10"></div>
       
       {STAGE_DATA.map((stage, idx) => {
         const isActive = stage.status === 'active' || stage.status === 'warning';
         const isLast = idx === STAGE_DATA.length - 1;
         const isSelected = selectedStage === stage.id;
         const isDimmed = selectedStage && !isSelected;
         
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

// --- PAGE COMPONENTS ---

const HomePage = ({ setActivePage }) => {
  // --- STATE MANAGEMENT ---
  const [timeFilter, setTimeFilter] = useState('all'); 
  const [stageFilter, setStageFilter] = useState(null); 
  
  // Defaults to 'stage' so the user sees the stage sorting immediately
  const [sortCategory, setSortCategory] = useState('stage'); 
  const [sortSpecifics, setSortSpecifics] = useState('stage_asc');

  // --- HELPERS ---
  
  // Handle selecting a stage from the pipeline
  const handleStageSelect = (id) => {
    if (stageFilter === id) {
      setStageFilter(null); // Toggle off if already selected
    } else {
      setStageFilter(id); // Select new stage
    }
  };

  // Reset specific sort when category changes
  const handleCategoryChange = (e) => {
    const newCategory = e.target.value;
    setSortCategory(newCategory);
    
    // Set reasonable defaults for the new category
    if (newCategory === 'id') setSortSpecifics('newest');
    else if (newCategory === 'species') setSortSpecifics('alpha_asc');
    else if (newCategory === 'stage') setSortSpecifics('stage_asc');
    else if (newCategory === 'status') setSortSpecifics('priority');
    else setSortSpecifics('default');
  };

  // --- 1. FILTER LOGIC (Date + Stage + Status Specifics) ---
  const filteredBatches = useMemo(() => {
    const today = new Date('2025-11-19'); 
    
    return ACTIVE_BATCHES.filter(batch => {
      // 1. Stage Filter (from Visual Pipeline Click)
      if (stageFilter && batch.stageId !== stageFilter) return false;

      // 2. Strict Stage Filter (from Dropdown)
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

      // 3. Strict Status Filter (from Dropdown)
      if (sortCategory === 'status' && sortSpecifics.startsWith('status_')) {
        const targetStatus = {
          'status_issue': 'Issue',
          'status_overdue': 'Overdue',
          'status_processing': 'Processing',
          'status_complete': 'Complete'
        }[sortSpecifics];
        
        if (targetStatus && batch.status !== targetStatus) return false;
      }

      // 4. Time Filter
      if (timeFilter === 'all') return true;
      const batchDate = new Date(batch.date);
      const diffTime = Math.abs(today - batchDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (timeFilter === 'today') return diffDays === 0;
      if (timeFilter === 'week') return diffDays <= 7;
      if (timeFilter === 'month') return diffDays <= 30;
      if (timeFilter === 'year') return diffDays <= 365;
      return true;
    });
  }, [timeFilter, stageFilter, sortCategory, sortSpecifics]);

  // --- 2. SORT LOGIC ---
  const sortedBatches = useMemo(() => {
    return [...filteredBatches].sort((a, b) => {
      
      // --- ID SORT ---
      if (sortCategory === 'id') {
        if (sortSpecifics === 'newest') return b.id.localeCompare(a.id); 
        if (sortSpecifics === 'oldest') return a.id.localeCompare(b.id);
      }

      // --- SPECIES SORT ---
      if (sortCategory === 'species') {
        if (sortSpecifics.startsWith('stage_')) {
           const stageComparison = sortSpecifics === 'stage_asc' 
             ? a.stageId - b.stageId 
             : b.stageId - a.stageId;
           if (stageComparison !== 0) return stageComparison;
           return a.species.localeCompare(b.species);
        }
        if (sortSpecifics === 'alpha_asc') return a.species.localeCompare(b.species);
        if (sortSpecifics === 'alpha_desc') return b.species.localeCompare(a.species);
      }

      // --- STAGE SORT ---
      if (sortCategory === 'stage') {
        if (sortSpecifics === 'stage_asc') return a.stageId - b.stageId;
        if (sortSpecifics === 'stage_desc') return b.stageId - a.stageId;
        return b.id.localeCompare(a.id); 
      }

      // --- STATUS SORT (UPDATED) ---
      if (sortCategory === 'status') {
        const getPriority = (s) => {
          if (s === 'Issue') return 0;
          if (s === 'Overdue') return 1;
          if (s === 'Processing') return 2;
          return 3;
        };
        
        if (sortSpecifics === 'priority') return getPriority(a.status) - getPriority(b.status);
        if (sortSpecifics === 'normal') return getPriority(b.status) - getPriority(a.status);
        
        // For strict status filters (status_issue, etc.), the list is already filtered to one status type.
        // We can just default to sorting by ID or Date within that status group.
        return b.id.localeCompare(a.id);
      }

      return 0;
    });
  }, [filteredBatches, sortCategory, sortSpecifics]);


  // --- RENDER OPTIONS FOR "SPECIFICS" DROPDOWN ---
  const renderSpecificOptions = () => {
    switch (sortCategory) {
      case 'id':
        return (
          <>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </>
        );
      case 'species':
        return (
          <>
            <option value="alpha_asc">Name (A-Z)</option>
            <option value="alpha_desc">Name (Z-A)</option>
            <option value="stage_asc">Stage (Low → High)</option>
            <option value="stage_desc">Stage (High → Low)</option>
          </>
        );
      case 'stage':
        return (
          <>
            {/* Section 1: Sequence Ordering */}
            <option disabled className="font-bold text-slate-900 bg-slate-50 pt-2">SEQUENCE ORDER</option>
            <option disabled className="text-slate-300">────────────────</option>
            <option value="stage_asc">Growing → Finished</option>
            <option value="stage_desc">Finished → Growing</option>
            
            {/* Spacer */}
            <option disabled>&nbsp;</option>

            {/* Section 2: Specific Filtering */}
            <option disabled className="font-bold text-slate-900 bg-slate-50 pt-2">FILTER BY STAGE</option>
            <option disabled className="text-slate-300">────────────────</option>
            <option value="stage_growing">Growing</option>
            <option value="stage_pretreatment">Pre-treatment</option>
            <option value="stage_treatment">Treatment</option>
            <option value="stage_drying">Drying</option>
            <option value="stage_finished">Finished Product</option>
          </>
        );
      case 'status':
        return (
          <>
            {/* Section 1: Sequence Ordering */}
            <option disabled className="font-bold text-slate-900 bg-slate-50 pt-2">SEQUENCE ORDER</option>
            <option disabled className="text-slate-300">────────────────</option>
            <option value="priority">Priority (Critical First)</option>
            <option value="normal">Normal (Safe First)</option>
            
            {/* Spacer */}
            <option disabled>&nbsp;</option>

            {/* Section 2: Specific Filtering */}
            <option disabled className="font-bold text-slate-900 bg-slate-50 pt-2">FILTER BY STATUS</option>
            <option disabled className="text-slate-300">────────────────</option>
            <option value="status_issue">Issue / Attention</option>
            <option value="status_overdue">Overdue</option>
            <option value="status_processing">Processing</option>
            <option value="status_complete">Complete</option>
          </>
        );
      default:
        return <option value="default">Default</option>;
    }
  };

  // Determine if clear button should show for strict filters
  const showClearButton = 
    (stageFilter) || 
    (sortCategory === 'stage' && sortSpecifics.startsWith('stage_') && !sortSpecifics.includes('_asc') && !sortSpecifics.includes('_desc')) ||
    (sortCategory === 'status' && sortSpecifics.startsWith('status_'));

  // Reset function based on current category
  const handleReset = () => {
    setStageFilter(null);
    if (sortCategory === 'stage') setSortSpecifics('stage_asc');
    if (sortCategory === 'status') setSortSpecifics('priority');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Dashboard Overview</h2>
          <p className="text-base text-slate-500 mt-1">Tuesday, November 19, 2025</p>
        </div>
        <Button onClick={() => setActivePage('new-batch')} className="px-5 py-2.5">
          <Plus className="w-4 h-4" /> Start New Batch
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DETAILED_STATS.map((stat, index) => (
          <Card key={index} className="p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between h-10 mb-2">
              <h3 className="text-sm font-medium text-slate-700 uppercase tracking-wider">{stat.label}</h3>
              <div className={`p-2 rounded-full ${stat.icon.name === 'Zap' ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'}`}>
                  <stat.icon className="w-4 h-4" />
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex items-baseline gap-2 h-10">
                <p className="text-4xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
                <span className="text-base font-medium text-slate-400 self-end pb-1">{stat.unit}</span>
              </div>
              <p className={`text-xs font-medium mt-1 ${stat.trendColor}`}>{stat.trend}</p>
            </div>
            
            <div className="pt-4 border-t border-slate-100 mt-auto">
              {stat.breakdown ? (
                <div className="flex justify-between text-sm">
                  {stat.breakdown.map((item, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-slate-500 text-xs">{item.label}</span>
                      <span className="font-semibold text-slate-800">{item.val}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">{stat.footer}</p>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Pipeline Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-slate-900">Production Pipeline</h3>
            {/* Combined Filter Indicator (Visual + Dropdown) */}
            {showClearButton && (
               <button 
                 onClick={handleReset}
                 className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-xs font-medium hover:bg-emerald-200 transition-colors"
               >
                 Clear Filters
                 <X className="w-3 h-3" />
               </button>
            )}
          </div>
          <div className="text-sm text-slate-500">
            Click a stage to filter active batches
          </div>
        </div>
        <ProcessPipeline selectedStage={stageFilter} onSelectStage={handleStageSelect} />
      </section>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Batches Table */}
        <Card className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/30">
            <h3 className="text-lg font-semibold text-slate-900">Active Batches</h3>
            
            {/* --- 3-LEVEL SORTING CONTROLS --- */}
            {/* Flex-nowrap + overflow handling to prevent wrapping */}
            <div className="flex items-center gap-2 flex-nowrap overflow-x-auto pb-2 sm:pb-0">
              
              {/* 1. DATE FILTER */}
              <div className="relative group shrink-0">
                <CalendarDays className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <select 
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                  className="appearance-none bg-white border border-slate-200 pl-8 pr-8 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-100 shadow-sm cursor-pointer"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="year">This Year</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
              </div>

              {/* 2. CATEGORY SORT */}
              <div className="relative group shrink-0">
                <ListFilter className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <select 
                  value={sortCategory}
                  onChange={handleCategoryChange}
                  className="appearance-none bg-white border border-slate-200 pl-8 pr-8 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-100 shadow-sm cursor-pointer"
                >
                  <option value="id">ID</option>
                  <option value="species">Species</option>
                  <option value="stage">Stage</option>
                  <option value="status">Status</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
              </div>

              {/* 3. SPECIFICS FILTER (Dynamic) */}
              <div className="relative group shrink-0">
                <ArrowDownUp className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <select 
                  value={sortSpecifics}
                  onChange={(e) => setSortSpecifics(e.target.value)}
                  className="appearance-none bg-white border border-slate-200 pl-8 pr-8 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-100 shadow-sm cursor-pointer min-w-[180px]"
                >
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
                      <td className="px-6 py-4 font-semibold text-slate-800">
                        #{batch.id}
                      </td>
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
                         <StatusBadge 
                           status={batch.status} 
                           daysLeft={batch.daysLeft} 
                           issueContext={batch.issueContext}
                         />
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
                          <button 
                            onClick={handleReset}
                            className="mt-2 text-emerald-600 hover:text-emerald-700 text-xs font-medium"
                          >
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
            {RECENT_ACTIVITY.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className={`mt-1.5 w-2 h-2 rounded-full ${activity.user.includes('System') ? 'bg-blue-400' : 'bg-slate-300'} shrink-0`}></div>
                <div>
                  <p className="text-sm text-slate-800 leading-tight">{activity.action}</p>
                  <p className="text-xs text-slate-500 mt-1">{activity.user} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

const NewBatchPage = ({ setActivePage }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setActivePage('home');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] animate-in fade-in zoom-in duration-300">
        <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-6" />
        <h2 className="text-2xl font-semibold text-slate-900">Batch Registered!</h2>
        <p className="text-slate-600 mt-2 text-base">Returning to dashboard shortly...</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-10 animate-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => setActivePage('home')}
        className="text-slate-500 hover:text-slate-800 text-sm font-medium flex items-center gap-2 mb-8 transition-colors"
      >
        <ArrowRight className="w-4 h-4 rotate-180" /> Back to Dashboard
      </button>
      
      <h1 className="text-3xl font-semibold text-slate-900 tracking-tight mb-4">Create New Batch</h1>
      <p className="text-slate-600 text-lg mb-8">Input harvest details to initiate tracking.</p>

      <Card className="p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="space-y-5">
            <h4 className="text-sm font-medium text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-3">1. Origin Data</h4>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-slate-600 font-medium">Location ID</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="e.g., Sector-01"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-600 font-medium">Harvest Date</label>
                <div className="relative">
                  <CalendarDays className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input 
                    type="date" 
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="text-sm font-medium text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-3">2. Batch Specifications</h4>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-slate-600 font-medium">Bamboo Species</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none appearance-none">
                  <option>Bambusa Blumeana</option>
                  <option>Dendrocalamus Asper</option>
                  <option>Bambusa Vulgaris</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-slate-600 font-medium">Culm Quantity</label>
                <input 
                  type="number" 
                  placeholder="0"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs text-slate-600 font-medium">Inspection Notes</label>
              <textarea 
                rows="4"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none resize-none"
                placeholder="Add any relevant observations or conditions..."
              ></textarea>
            </div>
          </div>

          <div className="pt-6 flex justify-end border-t border-slate-100">
            <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3">
              Create Batch
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

const SettingsPage = () => (
  <div className="max-w-3xl mx-auto py-10 animate-in fade-in duration-500">
    <h1 className="text-3xl font-semibold text-slate-900 tracking-tight mb-8">System Settings</h1>
    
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

// --- MAIN APP COMPONENT ---

export default function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <>
      {/* INJECT INTER FONT */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        
        :root {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
        <Header activePage={activePage} setActivePage={setActivePage} />
        
        <main className="max-w-7xl mx-auto px-6 py-10">
          {(() => {
            switch (activePage) {
              case 'home': return <HomePage setActivePage={setActivePage} />;
              case 'new-batch': return <NewBatchPage setActivePage={setActivePage} />;
              case 'settings': return <SettingsPage />;
              default: return <HomePage setActivePage={setActivePage} />;
            }
          })()}
        </main>
      </div>
    </>
  );
}