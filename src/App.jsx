import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  PlusCircle, 
  Settings, 
  Home, 
  BarChart3, 
  Bell, 
  User, 
  Calendar, 
  MapPin, 
  ArrowRight,
  CheckCircle2,
  Droplets,
  ThermometerSun,
  PackageCheck,
  Activity,
  FlaskConical,
  Wind,
  ArrowUpRight,
  Terminal,
  Sparkles
} from 'lucide-react';

/**
 * SENIOR DEV NOTE:
 * 2025 Design Update - v3.0 "Neo-AgriTech"
 * - Font Stack: 'Plus Jakarta Sans'. Geometric, modern, high-readability.
 * - Visuals: 'Soft UI' approach. Rounded corners (2xl), gradients, and diffused shadows.
 * - Color Palette: Retained Emerald but added gradient depths.
 */

// --- MOCK DATA ---
const DETAILED_STATS = [
  { 
    id: 'wip',
    label: 'Work In Progress', 
    subLabel: 'Active Pipeline',
    value: '12', 
    unit: 'BATCHES',
    icon: Sprout, 
    color: 'text-emerald-600', 
    bg: 'from-emerald-50 to-emerald-100',
    iconBg: 'bg-emerald-100',
    footer: '2 Batches entering Final Stage'
  },
  { 
    id: 'inventory',
    label: 'Total Inventory', 
    value: '840', 
    unit: 'CULMS', 
    icon: BarChart3, 
    color: 'text-blue-600', 
    bg: 'from-blue-50 to-blue-100',
    iconBg: 'bg-blue-100',
    breakdown: [
      { label: 'Ready to Sell', val: 121, color: 'text-emerald-600' },
      { label: 'Processing', val: 719, color: 'text-amber-600' }
    ]
  },
  { 
    id: 'yield',
    label: 'Yield Efficiency', 
    value: '98.2%', 
    icon: Activity, 
    color: 'text-violet-600', 
    bg: 'from-violet-50 to-violet-100',
    iconBg: 'bg-violet-100',
    breakdown: [
      { label: 'Harvested', val: '1,200' },
      { label: 'Market Ready', val: '1,178' }
    ]
  },
];

const STAGE_DATA = [
  { id: 1, title: 'Growing', count: 450, icon: Sprout, status: 'active', color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
  { id: 2, title: 'Pre-Treat', count: 120, icon: Droplets, status: 'warning', color: 'text-blue-600 bg-blue-50 border-blue-100' },
  { id: 3, title: 'Treatment', count: 85, icon: FlaskConical, status: 'active', color: 'text-violet-600 bg-violet-50 border-violet-100' },
  { id: 4, title: 'Drying', count: 64, icon: Wind, status: 'active', color: 'text-orange-600 bg-orange-50 border-orange-100' },
  { id: 5, title: 'Finished', count: 121, icon: PackageCheck, status: 'success', color: 'text-slate-600 bg-slate-100 border-slate-200' },
];

// Sorted by Stage (Descending) so nearest to finish is at top
const ACTIVE_BATCHES = [
  { id: '2025-041', species: 'Bambusa Blumeana', stageId: 4, stageName: 'DRYING', progress: 80 },
  { id: '2025-044', species: 'Dendrocalamus Asper', stageId: 3, stageName: 'TREATMENT', progress: 60 },
  { id: '2025-048', species: 'Bambusa Vulgaris', stageId: 2, stageName: 'PRE-TREAT', progress: 40 },
  { id: '2025-050', species: 'Bambusa Blumeana', stageId: 1, stageName: 'GROWING', progress: 20 },
];

const RECENT_ACTIVITY = [
  { id: 1, action: 'Batch #2025-042 Created', time: '09:42 AM', user: 'J. Dela Cruz' },
  { id: 2, action: 'Stage 2: Curing Completed', time: '08:15 AM', user: 'SYSTEM' },
  { id: 3, action: 'Quality Check Failed', time: 'Yesterday', user: 'M. Santos' },
];

// --- SHARED UI COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-2xl shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] border border-slate-100 transition-all duration-300 hover:shadow-lg ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, className }) => {
  return (
    <span className={`text-[10px] font-bold px-3 py-1 rounded-full border uppercase tracking-wide shadow-sm ${className}`}>
      {children}
    </span>
  );
};

const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
  const baseStyle = "px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 active:scale-95";
  const variants = {
    primary: "bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 hover:shadow-slate-900/30",
    secondary: "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900",
    ghost: "text-slate-500 hover:bg-slate-100 hover:text-slate-700",
    danger: "text-red-600 bg-red-50 border border-red-100 hover:bg-red-100"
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
    <header className="sticky top-4 z-50 mx-4 sm:mx-6 lg:mx-8 mb-6">
      <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60 px-4 h-16 flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-3 cursor-pointer group pl-2" 
          onClick={() => setActivePage('home')}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
            <Sprout className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-lg font-extrabold text-slate-800 leading-none tracking-tight">
              KAWAYAN
            </h1>
            <span className="text-[10px] font-bold text-emerald-600 tracking-widest uppercase">Tracker</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center bg-slate-100/50 p-1 rounded-xl">
          {[
            { id: 'home', label: 'Dashboard', icon: Home },
            { id: 'new-batch', label: 'New Batch', icon: PlusCircle },
            { id: 'settings', label: 'System', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`
                flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-bold transition-all duration-200
                ${activePage === item.id 
                  ? 'bg-white text-slate-900 shadow-sm ring-1 ring-black/5' 
                  : 'text-slate-500 hover:text-slate-700'}
              `}
            >
              <item.icon className={`w-4 h-4 ${activePage === item.id ? 'text-emerald-600' : ''}`} />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User / Actions */}
        <div className="flex items-center gap-4 pr-2">
          <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
            <Bell className="w-6 h-6" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>
          <div className="w-10 h-10 bg-gradient-to-tr from-slate-100 to-slate-200 rounded-full flex items-center justify-center border border-slate-200 shadow-sm cursor-pointer">
             <User className="w-5 h-5 text-slate-600" />
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="py-8 mt-auto border-t border-slate-200/60 bg-white/50 backdrop-blur-sm">
    <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
        <span className="font-bold text-sm text-slate-700">Kawayan OS v3.0</span>
      </div>
      <p className="text-xs font-medium text-slate-400">© 2025 AgriTech Solutions</p>
    </div>
  </footer>
);

// --- COMPONENT: PROCESS PIPELINE ---
const ProcessPipeline = () => (
  <div className="w-full bg-white border border-slate-100 rounded-2xl shadow-sm p-1.5 overflow-hidden">
     <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
       {STAGE_DATA.map((stage, idx) => (
         <div key={stage.id} className={`relative p-4 rounded-xl transition-all duration-200 hover:scale-[1.02] cursor-default group border ${stage.color}`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">0{idx + 1}</span>
              <stage.icon className="w-5 h-5 opacity-80" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold opacity-70 mb-1 uppercase tracking-wide">{stage.title}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold">{stage.count}</span>
                <span className="text-[10px] font-bold opacity-50">units</span>
              </div>
            </div>
            
            {/* Visual Connector */}
            {idx !== 4 && (
              <div className="hidden md:flex absolute top-1/2 -right-3 z-10 w-6 h-6 bg-white rounded-full border border-slate-100 items-center justify-center shadow-sm text-slate-300">
                 <ArrowRight className="w-3 h-3" />
              </div>
            )}
         </div>
       ))}
     </div>
  </div>
);

// --- PAGE COMPONENTS ---

const HomePage = ({ setActivePage }) => (
  <div className="space-y-8 animate-in fade-in duration-700">
    
    {/* Page Header */}
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-2">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Overview</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Mission Control</h2>
        <p className="text-slate-500 font-medium">Real-time production telemetry.</p>
      </div>
      <Button onClick={() => setActivePage('new-batch')}>
        <PlusCircle className="w-5 h-5" />
        Start New Batch
      </Button>
    </div>

    {/* FEATURE: 5-Container Pipeline */}
    <section>
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          Live Pipeline Status
        </h3>
        <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 bg-white px-2 py-1 rounded-full shadow-sm border border-slate-100">
           <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
           LIVE UPDATES
        </span>
      </div>
      <ProcessPipeline />
    </section>

    {/* UPDATED Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {DETAILED_STATS.map((stat, index) => (
        <Card key={index} className="p-6 relative overflow-hidden flex flex-col justify-between min-h-[180px] group">
          {/* Background Gradient Blob */}
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.bg} opacity-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110`}></div>
          
          <div className="relative z-10 mb-4">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-2xl ${stat.iconBg} ${stat.color} mb-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              {stat.subLabel && <span className="text-[10px] font-bold bg-slate-900/5 text-slate-600 px-2 py-1 rounded-full">{stat.subLabel}</span>}
            </div>
            
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">{stat.value}</h3>
              {stat.unit && <span className="text-[10px] font-bold text-slate-400">{stat.unit}</span>}
            </div>
          </div>

          {/* Granular Breakdowns */}
          <div className="relative z-10 pt-4 border-t border-slate-100">
            {stat.breakdown ? (
              <div className="space-y-2">
                {stat.breakdown.map((item, i) => (
                  <div key={i} className="flex justify-between text-xs font-medium">
                    <span className="text-slate-500">{item.label}</span>
                    <span className={`font-bold ${item.color || 'text-slate-800'}`}>{item.val}</span>
                  </div>
                ))}
              </div>
            ) : (
               <div className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded-lg">
                 <ArrowUpRight className="w-3.5 h-3.5 mr-1" /> {stat.footer}
               </div>
            )}
          </div>
        </Card>
      ))}
    </div>

    {/* Main Content Area */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* UPDATED Active Batches Table */}
      <Card className="lg:col-span-2 overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <div>
             <h3 className="font-bold text-slate-800 text-lg">Work in Progress</h3>
             <p className="text-xs text-slate-400 font-medium mt-1">Sorted by completion priority</p>
          </div>
          <Button variant="secondary" className="text-xs h-9 px-4">Filter</Button>
        </div>
        <div className="overflow-x-auto flex-grow">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-extrabold tracking-wider">
              <tr>
                <th className="px-6 py-4 rounded-tl-lg">Batch ID</th>
                <th className="px-6 py-4">Species</th>
                <th className="px-6 py-4">Stage Progress</th>
                <th className="px-6 py-4 rounded-tr-lg">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {ACTIVE_BATCHES.map((batch) => {
                const stageStyles = STAGE_DATA.find(s => s.id === batch.stageId)?.color || '';
                const barColor = stageStyles.split(' ')[0].replace('text-', 'bg-'); 
                
                return (
                  <tr key={batch.id} className="hover:bg-slate-50/80 transition-colors group cursor-default">
                    <td className="px-6 py-5">
                      <span className="font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded-md text-xs">
                        #{batch.id}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-semibold text-slate-600">{batch.species}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-2 max-w-[140px]">
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase">
                          <span className={`${stageStyles.split(' ')[0]}`}>{batch.stageName}</span>
                          <span className="text-slate-400">{batch.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div className={`h-2 rounded-full ${barColor}`} style={{ width: `${batch.progress}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                       <Badge className={`${stageStyles} border bg-white`}>
                         Active
                       </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Activity Feed */}
      <Card className="p-0 overflow-hidden flex flex-col h-full border-slate-100">
        <div className="p-6 border-b border-slate-50">
          <h3 className="font-bold text-slate-800 text-lg">Recent Logs</h3>
        </div>
        <div className="p-6 space-y-8">
          {RECENT_ACTIVITY.map((activity) => (
            <div key={activity.id} className="flex gap-4 relative group">
              {/* Timeline Line */}
              <div className="absolute left-[11px] top-3 bottom-[-32px] w-[2px] bg-slate-100 last:hidden group-hover:bg-emerald-100 transition-colors"></div>
              
              <div className="mt-1.5 w-6 h-6 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center z-10 shadow-sm group-hover:border-emerald-400 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-emerald-500 transition-colors"></div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-700">{activity.action}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-md">
                    <User className="w-3 h-3" /> {activity.user}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    {activity.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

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
      <div className="flex flex-col items-center justify-center h-[60vh] animate-in zoom-in duration-300">
        <div className="relative">
          <div className="absolute inset-0 bg-emerald-200 blur-xl opacity-50 rounded-full"></div>
          <div className="relative w-24 h-24 bg-gradient-to-tr from-emerald-100 to-emerald-50 rounded-full flex items-center justify-center ring-1 ring-emerald-100 shadow-xl">
            <CheckCircle2 className="w-12 h-12 text-emerald-600" />
          </div>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mt-8 tracking-tight">Batch Registered</h2>
        <p className="text-slate-500 mt-3 text-center max-w-xs font-medium">
          Batch <span className="text-slate-800 font-bold bg-slate-100 px-1 rounded">#2025-050</span> has been successfully initialized.
        </p>
        <div className="mt-8 w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 animate-progress-indeterminate rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <button 
          onClick={() => setActivePage('home')}
          className="group text-slate-500 hover:text-slate-800 text-xs font-bold uppercase tracking-wide flex items-center gap-2 mb-6 transition-colors"
        >
          <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:border-slate-400 transition-colors">
             <ArrowRight className="w-3 h-3 rotate-180" /> 
          </div>
          Back to Dashboard
        </button>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">New Batch Entry</h1>
        <p className="text-slate-500 font-medium">Input harvest parameters to generate a unique tracking ID.</p>
      </div>

      <Card className="p-8 border-t-4 border-t-emerald-500 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1 */}
          <div className="space-y-6">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">1</span> 
              Harvest Origin
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Source Location</label>
                <div className="relative group">
                  <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Sector 7-A" 
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all text-sm font-semibold"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Harvest Date</label>
                <div className="relative group">
                  <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                  <input 
                    type="date" 
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all text-sm font-semibold text-slate-600"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-6">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">2</span> 
              Material Specs
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Species</label>
                <div className="relative">
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none text-sm font-semibold text-slate-700 appearance-none">
                    <option>Bambusa Blumeana (Tinik)</option>
                    <option>Dendrocalamus Asper (Giant)</option>
                    <option>Bambusa Vulgaris</option>
                  </select>
                  <div className="absolute right-4 top-3.5 pointer-events-none text-slate-400">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Culm Count</label>
                <input 
                  type="number" 
                  placeholder="0"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none text-sm font-semibold"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Inspection Notes</label>
              <textarea 
                rows="3"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none resize-none text-sm font-medium"
                placeholder="Describe visual defects, discoloration, or handling requirements..."
              ></textarea>
            </div>
          </div>

          <div className="pt-6 flex gap-4 justify-end border-t border-slate-100">
            <Button variant="secondary" onClick={() => setActivePage('home')}>Cancel</Button>
            <Button type="submit" className="bg-slate-900 hover:bg-black text-white px-8">
              Initialize Batch
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

const SettingsPage = () => (
  <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
    <div className="mb-10">
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Config</h1>
      <p className="text-slate-500 font-medium mt-1">Manage sensor calibration, user roles, and security protocols.</p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar for Settings */}
      <div className="lg:col-span-3 space-y-1">
        {['General', 'Notifications', 'Sensors & IoT', 'Users', 'Security'].map((item, idx) => (
          <button key={item} className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${idx === 2 ? 'bg-white text-emerald-600 shadow-sm ring-1 ring-emerald-100' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}>
            {item}
          </button>
        ))}
      </div>

      {/* Main Settings Content */}
      <div className="lg:col-span-9 space-y-6">
        <Card>
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                <ThermometerSun className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Sensor Calibration</h3>
                <p className="text-xs text-slate-500 font-medium">Define IoT trigger thresholds.</p>
              </div>
            </div>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="space-y-3">
               <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Target Moisture</label>
               <div className="flex items-center gap-3">
                 <input type="number" defaultValue="12" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-bold text-slate-800 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all" />
                 <span className="text-slate-400 font-bold text-sm">%</span>
               </div>
               <p className="text-[10px] text-slate-400 leading-tight">Optimal level for export-grade structural bamboo.</p>
             </div>
             <div className="space-y-3">
               <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Kiln Max Temp</label>
               <div className="flex items-center gap-3">
                 <input type="number" defaultValue="65" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-bold text-slate-800 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all" />
                 <span className="text-slate-400 font-bold text-sm">°C</span>
               </div>
               <p className="text-[10px] text-slate-400 leading-tight">Safety cutoff to prevent fiber degradation.</p>
             </div>
             <div className="md:col-span-2 pt-2">
               <div className="flex items-start gap-3 p-4 bg-blue-50 text-blue-800 rounded-xl text-xs border border-blue-100">
                 <Activity className="w-5 h-5 shrink-0 mt-0.5" />
                 <div>
                   <span className="font-bold block mb-1">Adaptive Mode Active</span>
                   <span className="opacity-80">System is currently auto-adjusting based on local ambient humidity sensors. Manual overrides will pause adaptive mode for 24h.</span>
                 </div>
               </div>
             </div>
          </div>
        </Card>

        <Card className="border-red-100 overflow-hidden">
          <div className="bg-red-50/50 p-6 border-b border-red-100 flex items-center gap-3">
             <div className="p-2 bg-red-100 rounded-lg text-red-600">
               <Terminal className="w-5 h-5" />
             </div>
             <div>
                <h3 className="font-bold text-red-900 text-sm">Danger Zone</h3>
                <p className="text-xs text-red-700/70 font-medium">Irreversible administrative actions.</p>
             </div>
          </div>
          <div className="p-6 flex items-center justify-between">
             <div>
               <p className="text-sm font-bold text-slate-800">Purge Historical Data</p>
               <p className="text-xs text-slate-500 mt-1">Delete all closed batch records older than 365 days.</p>
             </div>
             <Button variant="danger" className="text-xs px-4 py-2">Purge Data</Button>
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
      {/* INJECT GOOGLE FONTS: PLUS JAKARTA SANS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        :root {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent; 
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1; 
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8; 
        }
      `}</style>

      <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
        {/* Background Decor */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent opacity-80"></div>
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          <Header activePage={activePage} setActivePage={setActivePage} />
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-4 max-w-7xl">
            {(() => {
              switch (activePage) {
                case 'home': return <HomePage setActivePage={setActivePage} />;
                case 'new-batch': return <NewBatchPage setActivePage={setActivePage} />;
                case 'settings': return <SettingsPage />;
                default: return <HomePage setActivePage={setActivePage} />;
              }
            })()}
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}