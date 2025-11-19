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
  Terminal
} from 'lucide-react';

/**
 * SENIOR DEV NOTE:
 * 2025 Design Update - v2.3 "Clean Industrial"
 * - Font Stack: Switched to 'Inter' for main UI (clean, modern, legible).
 * - Typography: Retained 'font-mono' ONLY for data values (IDs, numbers) for contrast.
 * - Visuals: Softened shadows and spacing to match the sans-serif typeface.
 */

// --- MOCK DATA ---
const DETAILED_STATS = [
  { 
    id: 'wip',
    label: 'Work In Progress', 
    subLabel: 'Active: Stages 1-4',
    value: '12', 
    unit: 'BATCHES',
    icon: Sprout, 
    color: 'text-emerald-500', 
    bg: 'bg-emerald-500/10',
    footer: '2 Batches entering Final Stage'
  },
  { 
    id: 'inventory',
    label: 'Total Inventory', 
    value: '840', 
    unit: 'CULMS', 
    icon: BarChart3, 
    color: 'text-blue-500', 
    bg: 'bg-blue-500/10',
    breakdown: [
      { label: 'Ready to Sell', val: 121, color: 'text-emerald-600' },
      { label: 'Unready / Process', val: 719, color: 'text-amber-600' }
    ]
  },
  { 
    id: 'yield',
    label: 'Yield Efficiency', 
    value: '98.2%', 
    icon: Activity, 
    color: 'text-purple-500', 
    bg: 'bg-purple-500/10',
    breakdown: [
      { label: 'Total Harvested', val: '1,200' },
      { label: 'Market Ready', val: '1,178' }
    ]
  },
];

const STAGE_DATA = [
  { id: 1, title: 'Growing', count: 450, icon: Sprout, status: 'active', color: 'border-emerald-500 text-emerald-600 bg-emerald-50' },
  { id: 2, title: 'Pre-Treatment', count: 120, icon: Droplets, status: 'warning', color: 'border-blue-500 text-blue-600 bg-blue-50' },
  { id: 3, title: 'Treatment', count: 85, icon: FlaskConical, status: 'active', color: 'border-purple-500 text-purple-600 bg-purple-50' },
  { id: 4, title: 'Drying', count: 64, icon: Wind, status: 'active', color: 'border-orange-500 text-orange-600 bg-orange-50' },
  { id: 5, title: 'Final Product', count: 121, icon: PackageCheck, status: 'success', color: 'border-slate-500 text-slate-600 bg-slate-50' },
];

// Sorted by Stage (Descending) so nearest to finish is at top
const ACTIVE_BATCHES = [
  { id: '2025-041', species: 'Bambusa Blumeana', stageId: 4, stageName: 'DRYING', progress: 80 },
  { id: '2025-044', species: 'Dendrocalamus Asper', stageId: 3, stageName: 'TREATMENT', progress: 60 },
  { id: '2025-048', species: 'Bambusa Vulgaris', stageId: 2, stageName: 'PRE-TREAT', progress: 40 },
  { id: '2025-050', species: 'Bambusa Blumeana', stageId: 1, stageName: 'GROWING', progress: 20 },
];

const RECENT_ACTIVITY = [
  { id: 1, action: 'Batch #2025-042 Created', time: '09:42:15', user: 'J. Dela Cruz' },
  { id: 2, action: 'Stage 2: Curing Completed', time: '08:15:00', user: 'SYSTEM' },
  { id: 3, action: 'Quality Check Failed', time: 'YESTERDAY', user: 'M. Santos' },
];

// --- SHARED UI COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-200 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, className }) => {
  return (
    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wide ${className}`}>
      {children}
    </span>
  );
};

const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
  const baseStyle = "px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-150 flex items-center justify-center gap-2 active:translate-y-0.5";
  const variants = {
    primary: "bg-slate-900 hover:bg-slate-800 text-white shadow-md shadow-slate-900/10",
    secondary: "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300",
    ghost: "text-slate-600 hover:bg-slate-100",
    danger: "text-red-600 border border-red-200 hover:bg-red-50"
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
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 h-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => setActivePage('home')}
        >
          <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center shadow-lg group-hover:bg-emerald-600 transition-colors">
            <Terminal className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-base font-bold text-slate-900 leading-none">
              KAWAYAN<span className="text-emerald-600">TRACKER</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">v2.5 PROD</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 p-1.5 bg-slate-100/50 rounded-xl border border-slate-200/50">
          {[
            { id: 'home', label: 'Dashboard', icon: Home },
            { id: 'new-batch', label: 'New Batch', icon: PlusCircle },
            { id: 'settings', label: 'System', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`
                flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
                ${activePage === item.id 
                  ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-slate-200' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'}
              `}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User / Actions */}
        <div className="flex items-center gap-3">
          <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block"></div>
          <button className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>
          <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200 cursor-pointer hover:border-emerald-400 transition-colors">
            <span className="text-xs font-bold text-slate-600">JD</span>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 text-slate-400 py-8 mt-auto border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-sm text-slate-300 tracking-wide">KAWAYAN_OS</span>
      </div>
      <p className="text-[11px] text-slate-500 font-medium">System Operational | Latency: 24ms</p>
      <div className="flex gap-6 text-[11px] font-semibold tracking-wider uppercase text-slate-500">
        <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
        <a href="#" className="hover:text-emerald-400 transition-colors">Docs</a>
        <a href="#" className="hover:text-emerald-400 transition-colors">Support</a>
      </div>
    </div>
  </footer>
);

// --- COMPONENT: PROCESS PIPELINE ---
const ProcessPipeline = () => (
  <div className="w-full bg-white border border-slate-200 rounded-xl shadow-sm p-1 overflow-hidden">
     <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-slate-100">
       {STAGE_DATA.map((stage, idx) => (
         <div key={stage.id} className="bg-white p-4 relative group hover:bg-slate-50 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Step 0{idx + 1}</span>
              <stage.icon className={`w-4 h-4 ${stage.color.split(' ')[1]}`} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-slate-700 mb-1">{stage.title}</span>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold text-slate-900 font-mono tracking-tight">{stage.count}</span>
                <span className="text-[10px] text-slate-400 mb-1 uppercase font-medium">units</span>
              </div>
            </div>
            
            <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent to-current w-full opacity-0 group-hover:opacity-100 transition-opacity ${stage.color.split(' ')[1]}`}></div>
            
            {idx !== 4 && (
              <div className="hidden md:block absolute top-1/2 -right-3 z-10 text-slate-200">
                 <ArrowRight className="w-4 h-4" />
              </div>
            )}
         </div>
       ))}
     </div>
  </div>
);

// --- PAGE COMPONENTS ---

const HomePage = ({ setActivePage }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    
    {/* Page Header */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Mission Control</h2>
        <p className="text-slate-500 text-sm font-medium">Real-time telemetry & batch processing.</p>
      </div>
      <Button onClick={() => setActivePage('new-batch')}>
        <PlusCircle className="w-4 h-4" />
        Initiate Batch
      </Button>
    </div>

    {/* FEATURE: 5-Container Pipeline */}
    <section>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-600" />
          Pipeline Status
        </h3>
        <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">LIVE UPDATES</span>
      </div>
      <ProcessPipeline />
    </section>

    {/* UPDATED Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {DETAILED_STATS.map((stat, index) => (
        <Card key={index} className="p-5 relative overflow-hidden flex flex-col justify-between min-h-[160px]">
          <div className="flex justify-between items-start relative z-10 mb-4">
            <div>
              <div className="flex flex-col gap-1">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">{stat.label}</p>
                 {stat.subLabel && <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 w-fit font-medium">{stat.subLabel}</span>}
              </div>
              <div className="flex items-baseline gap-2 mt-3">
                <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">{stat.value}</h3>
                {stat.unit && <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.unit}</span>}
              </div>
            </div>
            <div className={`p-2.5 rounded-lg border ${stat.bg} ${stat.color.replace('text-', 'border-').replace('600', '200').replace('500', '200')}`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </div>

          {/* Granular Breakdowns */}
          <div className="relative z-10 border-t border-dashed border-slate-200 pt-3 mt-auto">
            {stat.breakdown ? (
              <div className="space-y-2">
                {stat.breakdown.map((item, i) => (
                  <div key={i} className="flex justify-between text-[11px] uppercase tracking-wide font-medium">
                    <span className="text-slate-500">{item.label}</span>
                    <span className={`font-bold ${item.color || 'text-slate-800'} font-mono`}>{item.val}</span>
                  </div>
                ))}
              </div>
            ) : (
               <div className="flex items-center text-[11px] font-bold uppercase tracking-wide text-emerald-600">
                 <ArrowUpRight className="w-3.5 h-3.5 mr-1" /> {stat.footer}
               </div>
            )}
          </div>
        </Card>
      ))}
    </div>

    {/* Main Content Area */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* UPDATED Active Batches Table */}
      <Card className="lg:col-span-2 overflow-hidden flex flex-col">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex flex-col">
             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wide">
                <PackageCheck className="w-4 h-4 text-slate-500" />
                Work in Progress
             </h3>
             <span className="text-[10px] text-slate-400 mt-1 font-medium">Sort: Completion Time (Ascending)</span>
          </div>
          <Button variant="secondary" className="text-[10px] h-8 px-3">Filter View</Button>
        </div>
        <div className="overflow-x-auto flex-grow">
          <table className="w-full text-sm text-left">
            <thead className="bg-white text-slate-400 text-[11px] uppercase font-bold tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Species</th>
                <th className="px-6 py-3">Stage Status</th>
                <th className="px-6 py-3">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ACTIVE_BATCHES.map((batch) => {
                const stageStyles = STAGE_DATA.find(s => s.id === batch.stageId)?.color || '';
                const borderColor = stageStyles.split(' ')[0].replace('border-', 'bg-'); 
                
                return (
                  <tr key={batch.id} className="hover:bg-slate-50 transition-colors group cursor-pointer">
                    <td className="px-6 py-4 font-bold text-slate-700 font-mono group-hover:text-emerald-700">
                      #{batch.id}
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium">{batch.species}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center text-[10px] uppercase tracking-wide font-bold">
                          <span className={`${stageStyles.split(' ')[1]}`}>{batch.stageName}</span>
                          <span className="text-slate-400 font-mono">{batch.progress}%</span>
                        </div>
                        <div className="w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div className={`h-1.5 rounded-full ${borderColor.replace('bg-', 'bg-')}`} style={{ width: `${batch.progress}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <Badge className={`${stageStyles} bg-opacity-0`}>
                         ON GOING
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
      <Card className="p-0 overflow-hidden flex flex-col h-full">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">System Logs</h3>
        </div>
        <div className="p-5 space-y-6">
          {RECENT_ACTIVITY.map((activity) => (
            <div key={activity.id} className="flex gap-4 relative">
              {/* Timeline Line */}
              <div className="absolute left-[9px] top-2 bottom-[-24px] w-px bg-slate-200 last:hidden border-l border-dashed border-slate-300"></div>
              
              <div className="mt-1 w-5 h-5 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center z-10">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wide">{activity.action}</p>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                    <User className="w-3 h-3" /> {activity.user}
                  </span>
                  <span className="text-[10px] font-mono font-medium text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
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
        <div className="w-20 h-20 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mb-6 ring-4 ring-emerald-50/50">
          <CheckCircle2 className="w-10 h-10 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Batch Initiated</h2>
        <p className="text-slate-500 mt-2 text-center max-w-xs text-sm">
          Successfully registered Batch <span className="font-mono font-bold text-slate-800">#2025-050</span> to the pipeline.
        </p>
        <div className="mt-8 w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 animate-pulse w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <button 
          onClick={() => setActivePage('home')}
          className="text-slate-400 hover:text-slate-800 text-xs font-bold uppercase tracking-wide flex items-center gap-2 mb-4 transition-colors"
        >
          <ArrowRight className="w-4 h-4 rotate-180" /> Return to Dashboard
        </button>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">New Batch Entry</h1>
        <p className="text-slate-500 mt-1 text-sm">Input harvest parameters to generate a tracking ID.</p>
      </div>

      <Card className="p-8 border-t-4 border-t-emerald-600">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1 */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
              01. Harvest Origin
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Source Location</label>
                <div className="relative group">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                  <input 
                    type="text" 
                    required
                    placeholder="Sector ID" 
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Harvest Date</label>
                <div className="relative group">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                  <input 
                    type="date" 
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
              02. Material Specs
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Species Select</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 outline-none text-sm font-medium">
                  <option>Bambusa Blumeana (Tinik)</option>
                  <option>Dendrocalamus Asper (Giant)</option>
                  <option>Bambusa Vulgaris</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Culm Count</label>
                <input 
                  type="number" 
                  placeholder="0"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 outline-none text-sm font-medium font-mono"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Inspection Log</label>
              <textarea 
                rows="3"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 outline-none resize-none text-sm"
                placeholder="Notes on visual defects..."
              ></textarea>
            </div>
          </div>

          <div className="pt-6 flex gap-4 justify-end border-t border-slate-100">
            <Button variant="secondary" onClick={() => setActivePage('home')}>Cancel</Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 border-none shadow-lg shadow-emerald-600/20">
              Initialize <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

const SettingsPage = () => (
  <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
    <div className="mb-8">
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">System Config</h1>
      <p className="text-slate-500 text-sm">IoT Sensor calibration & User Protocols.</p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Sidebar for Settings (Visual Only) */}
      <div className="lg:col-span-1 space-y-2">
        {['General', 'Notifications', 'Sensors & IoT', 'Users', 'Security'].map((item, idx) => (
          <button key={item} className={`w-full text-left px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${idx === 2 ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-200 hover:text-slate-800'}`}>
            {item}
          </button>
        ))}
      </div>

      {/* Main Settings Content */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wide">
              <ThermometerSun className="w-4 h-4 text-emerald-600" /> 
              Sensor Calibration
            </h3>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wide">Define trigger thresholds.</p>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
               <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Target Moisture</label>
               <div className="flex items-center gap-2">
                 <input type="number" defaultValue="12" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono font-medium" />
                 <span className="text-slate-400 text-xs font-bold">%</span>
               </div>
             </div>
             <div className="space-y-2">
               <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Kiln Max Temp</label>
               <div className="flex items-center gap-2">
                 <input type="number" defaultValue="65" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono font-medium" />
                 <span className="text-slate-400 text-xs font-bold">°C</span>
               </div>
             </div>
             <div className="md:col-span-2 pt-2">
               <div className="flex items-center gap-3 p-3 bg-blue-50 text-blue-800 rounded-lg text-xs border border-blue-100">
                 <Activity className="w-4 h-4" />
                 <span className="font-medium uppercase tracking-wide">Auto-adjust: <strong>ACTIVE</strong> (Ambient Mode)</span>
               </div>
             </div>
          </div>
        </Card>

        <Card className="border-red-100 overflow-hidden">
          <div className="bg-red-50/30 p-6 border-b border-red-100">
             <h3 className="font-bold text-red-700 text-sm uppercase tracking-wide">Danger Zone</h3>
             <p className="text-[10px] text-red-600/80 mt-1 uppercase">Irreversible Admin Actions.</p>
          </div>
          <div className="p-6 flex items-center justify-between">
             <div>
               <p className="text-xs font-bold text-slate-800 uppercase">Purge Batch Data</p>
               <p className="text-[10px] text-slate-500 uppercase">Delete closed batches &gt; 1 year.</p>
             </div>
             <Button variant="danger" className="text-[10px] px-3 py-1.5">EXECUTE PURGE</Button>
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
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Roboto+Mono:wght@400;500&display=swap');
        
        :root {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
        <Header activePage={activePage} setActivePage={setActivePage} />
        <main className="flex-grow container mx-auto px-4 sm:px-6 py-8 max-w-7xl">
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
    </>
  );
}