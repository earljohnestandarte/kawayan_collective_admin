import React, { useState } from 'react';
import { 
  Sprout, 
  Plus, 
  Settings, 
  LayoutGrid, 
  BarChart3, 
  Bell, 
  User, 
  Calendar, 
  MapPin, 
  ArrowRight,
  CheckCircle2,
  Droplets,
  Thermometer,
  Package,
  Activity,
  FlaskConical,
  Wind,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';

/**
 * SENIOR DEV NOTE:
 * 2025 Design Update - v3.0 "Modern Minimalist"
 * - Philosophy: "Content over Chrome". Reduced decorative elements to focus on data.
 * - Font: 'Inter' with tight tracking for a technical, precision feel.
 * - Palette: Monochrome (Slate-50 to Slate-900) with a single signal color (Emerald).
 * - Visuals: 1px borders, no drop shadows (flat design), plenty of whitespace.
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
    footer: '2 entering Final Stage'
  },
  { 
    id: 'inventory',
    label: 'Inventory', 
    value: '840', 
    unit: 'CULMS', 
    trend: 'Stable',
    trendColor: 'text-slate-400',
    breakdown: [
      { label: 'Ready', val: 121 },
      { label: 'Processing', val: 719 }
    ]
  },
  { 
    id: 'yield',
    label: 'Efficiency', 
    value: '98.2%', 
    unit: 'YIELD',
    trend: '+0.4%',
    trendColor: 'text-emerald-600',
    breakdown: [
      { label: 'Input', val: '1,200' },
      { label: 'Output', val: '1,178' }
    ]
  },
];

const STAGE_DATA = [
  { id: 1, title: 'Growing', count: 450, icon: Sprout, status: 'active' },
  { id: 2, title: 'Pre-Treat', count: 120, icon: Droplets, status: 'warning' },
  { id: 3, title: 'Treatment', count: 85, icon: FlaskConical, status: 'active' },
  { id: 4, title: 'Drying', count: 64, icon: Wind, status: 'active' },
  { id: 5, title: 'Finished', count: 121, icon: Package, status: 'success' },
];

const ACTIVE_BATCHES = [
  { id: '2025-041', species: 'Bambusa Blumeana', stageId: 4, stageName: 'Drying', progress: 80 },
  { id: '2025-044', species: 'Dendrocalamus Asper', stageId: 3, stageName: 'Treatment', progress: 60 },
  { id: '2025-048', species: 'Bambusa Vulgaris', stageId: 2, stageName: 'Pre-Treat', progress: 40 },
  { id: '2025-050', species: 'Bambusa Blumeana', stageId: 1, stageName: 'Growing', progress: 20 },
];

const RECENT_ACTIVITY = [
  { id: 1, action: 'Batch #2025-042 Created', time: '09:42 AM', user: 'J. Dela Cruz' },
  { id: 2, action: 'Stage 2: Curing Completed', time: '08:15 AM', user: 'System' },
  { id: 3, action: 'Quality Check Failed', time: 'Yesterday', user: 'M. Santos' },
];

// --- SHARED UI COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl border border-slate-200 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, variant = 'neutral' }) => {
  const styles = {
    neutral: "bg-slate-100 text-slate-600",
    active: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/20",
  };
  return (
    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${styles[variant]}`}>
      {children}
    </span>
  );
};

const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
  const baseStyle = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]";
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800",
    secondary: "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300",
    ghost: "text-slate-500 hover:text-slate-900 hover:bg-slate-50",
    danger: "text-red-600 hover:bg-red-50"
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
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 h-14">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" 
          onClick={() => setActivePage('home')}
        >
          <div className="w-5 h-5 bg-emerald-600 rounded-sm"></div>
          <h1 className="text-sm font-bold text-slate-900 tracking-tight">
            Kawayan<span className="text-slate-400 font-normal">Tracker</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {[
            { id: 'home', label: 'Dashboard', icon: LayoutGrid },
            { id: 'new-batch', label: 'New Batch', icon: Plus },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`
                flex items-center gap-2 text-sm transition-colors
                ${activePage === item.id 
                  ? 'text-slate-900 font-medium' 
                  : 'text-slate-500 hover:text-slate-900'}
              `}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* User / Actions */}
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-slate-600">
            <Bell className="w-4 h-4" />
          </button>
          <div className="w-6 h-6 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
             JD
          </div>
        </div>
      </div>
    </header>
  );
};

// --- COMPONENT: MINIMAL PIPELINE ---
const ProcessPipeline = () => (
  <div className="w-full bg-white border border-slate-200 rounded-xl p-6">
     <div className="flex justify-between items-center relative">
       {/* Connecting Line */}
       <div className="absolute left-0 top-1/2 w-full h-px bg-slate-100 -z-10"></div>
       
       {STAGE_DATA.map((stage, idx) => {
         // Determine active state for styling
         const isActive = stage.status === 'active' || stage.status === 'warning';
         const isPast = idx < 2; // Mock logic for "past" stages

         return (
           <div key={stage.id} className="flex flex-col items-center gap-3 bg-white px-2">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center border transition-all
                ${isActive ? 'border-emerald-600 bg-emerald-50 text-emerald-600' : 
                  isPast ? 'border-slate-200 bg-slate-50 text-slate-400' : 'border-slate-100 text-slate-300'}
              `}>
                <stage.icon className="w-4 h-4" />
              </div>
              <div className="text-center">
                <p className={`text-xs font-medium ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>{stage.title}</p>
                <p className="text-[10px] font-mono text-slate-400 mt-0.5">{stage.count}</p>
              </div>
           </div>
         );
       })}
     </div>
  </div>
);

// --- PAGE COMPONENTS ---

const HomePage = ({ setActivePage }) => (
  <div className="space-y-10 animate-in fade-in duration-500">
    
    {/* Page Header */}
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Overview</h2>
        <p className="text-sm text-slate-500">Tue, Nov 19, 2025</p>
      </div>
      <Button onClick={() => setActivePage('new-batch')} className="bg-slate-900 text-white px-3 py-2 text-xs">
        <Plus className="w-4 h-4" /> New Batch
      </Button>
    </div>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {DETAILED_STATS.map((stat, index) => (
        <div key={index} className="flex flex-col h-full">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">{stat.label}</p>
          <div className="flex items-baseline gap-2 mb-2">
            <h3 className="text-3xl font-semibold text-slate-900 tracking-tight">{stat.value}</h3>
            <span className="text-[10px] font-medium text-slate-400">{stat.unit}</span>
          </div>
          <div className="mt-auto pt-3 border-t border-slate-100">
            {stat.breakdown ? (
              <div className="flex gap-4">
                {stat.breakdown.map((item, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-[10px] text-slate-400">{item.label}</span>
                    <span className="text-xs font-medium text-slate-700">{item.val}</span>
                  </div>
                ))}
              </div>
            ) : (
               <p className="text-xs text-slate-500">{stat.footer}</p>
            )}
          </div>
        </div>
      ))}
    </div>

    {/* Pipeline Section */}
    <section>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-900">Pipeline Status</h3>
        <button className="text-xs text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
          View Details <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      <ProcessPipeline />
    </section>

    {/* Main Content Area */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      {/* Active Batches Table */}
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-slate-900">Recent Batches</h3>
          <Button variant="ghost" className="text-xs h-auto py-1 px-2">Filter</Button>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-semibold tracking-wider">
              <tr>
                <th className="px-6 py-3 font-medium">ID</th>
                <th className="px-6 py-3 font-medium">Species</th>
                <th className="px-6 py-3 font-medium">Stage</th>
                <th className="px-6 py-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ACTIVE_BATCHES.map((batch) => (
                <tr key={batch.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs text-slate-600">
                    #{batch.id}
                  </td>
                  <td className="px-6 py-4 text-slate-900 font-medium">{batch.species}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-16 bg-slate-100 rounded-full h-1 overflow-hidden">
                        <div className="bg-emerald-600 h-1 rounded-full" style={{ width: `${batch.progress}%` }}></div>
                      </div>
                      <span className="text-xs text-slate-500">{batch.stageName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <Badge variant="active">Active</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Feed */}
      <div>
        <h3 className="text-sm font-medium text-slate-900 mb-4">Activity Log</h3>
        <div className="space-y-6">
          {RECENT_ACTIVITY.map((activity) => (
            <div key={activity.id} className="flex gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-200 shrink-0"></div>
              <div>
                <p className="text-sm text-slate-700">{activity.action}</p>
                <p className="text-xs text-slate-400 mt-1">{activity.user} • {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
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
      <div className="flex flex-col items-center justify-center h-[60vh] animate-in fade-in zoom-in duration-300">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-4" />
        <h2 className="text-lg font-semibold text-slate-900">Batch Registered</h2>
        <p className="text-slate-500 mt-1 text-sm">Redirecting to dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto animate-in slide-in-from-bottom-2 duration-500 pt-10">
      <button 
        onClick={() => setActivePage('home')}
        className="text-slate-400 hover:text-slate-600 text-xs font-medium flex items-center gap-2 mb-6 transition-colors"
      >
        <ArrowRight className="w-3 h-3 rotate-180" /> Back
      </button>
      
      <h1 className="text-2xl font-semibold text-slate-900 tracking-tight mb-8">New Batch</h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        <div className="space-y-4">
          <h4 className="text-xs font-medium text-slate-900 uppercase tracking-wider">1. Origin Data</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-slate-500">Location ID</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  required
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  placeholder="Sector-01"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-slate-500">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input 
                  type="date" 
                  required
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-medium text-slate-900 uppercase tracking-wider">2. Specifications</h4>
          <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
              <label className="text-xs text-slate-500">Species</label>
              <select className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none">
                <option>Bambusa Blumeana</option>
                <option>Dendrocalamus Asper</option>
                <option>Bambusa Vulgaris</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-500">Quantity</label>
              <input 
                type="number" 
                placeholder="0"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <label className="text-xs text-slate-500">Notes</label>
            <textarea 
              rows="3"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none resize-none"
              placeholder="Optional observations..."
            ></textarea>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <Button type="submit" className="bg-slate-900 text-white w-full sm:w-auto">
            Create Batch
          </Button>
        </div>
      </form>
    </div>
  );
};

const SettingsPage = () => (
  <div className="max-w-3xl mx-auto animate-in fade-in duration-500 pt-10">
    <h1 className="text-2xl font-semibold text-slate-900 tracking-tight mb-8">Settings</h1>
    
    <div className="flex gap-8">
      <div className="w-48 space-y-1 shrink-0">
        {['General', 'Sensors', 'Team', 'Billing'].map((item, idx) => (
          <button key={item} className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${idx === 1 ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>
            {item}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-8">
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Thermometer className="w-4 h-4 text-slate-400" />
            <h3 className="text-sm font-medium text-slate-900">Sensor Configuration</h3>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
             <div className="grid grid-cols-2 gap-6">
               <div className="space-y-1.5">
                 <label className="text-xs text-slate-500">Target Moisture</label>
                 <div className="flex items-center gap-2">
                   <input type="number" defaultValue="12" className="w-full p-2 border border-slate-200 rounded-lg text-sm font-medium outline-none focus:border-emerald-500" />
                   <span className="text-xs text-slate-400">%</span>
                 </div>
               </div>
               <div className="space-y-1.5">
                 <label className="text-xs text-slate-500">Kiln Limit</label>
                 <div className="flex items-center gap-2">
                   <input type="number" defaultValue="65" className="w-full p-2 border border-slate-200 rounded-lg text-sm font-medium outline-none focus:border-emerald-500" />
                   <span className="text-xs text-slate-400">°C</span>
                 </div>
               </div>
             </div>
             
             <div className="flex items-center justify-between pt-2">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-4 bg-emerald-600 rounded-full relative cursor-pointer">
                   <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                 </div>
                 <span className="text-xs font-medium text-slate-700">Adaptive Mode</span>
               </div>
               <span className="text-[10px] text-slate-400">Adjusts based on ambient humidity</span>
             </div>
          </div>
        </section>

        <section>
          <div className="bg-red-50 border border-red-100 rounded-xl p-6 flex items-center justify-between">
             <div>
               <p className="text-sm font-medium text-red-900">Delete Data</p>
               <p className="text-xs text-red-600/70 mt-0.5">Remove closed batches older than 1 year.</p>
             </div>
             <button className="text-xs font-medium text-red-600 border border-red-200 bg-white px-3 py-1.5 rounded-lg hover:bg-red-50">
               Execute
             </button>
          </div>
        </section>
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
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        :root {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      <div className="min-h-screen bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
        <Header activePage={activePage} setActivePage={setActivePage} />
        
        <main className="max-w-7xl mx-auto px-6 py-8">
          {(() => {
            switch (activePage) {
              case 'home': return <HomePage setActivePage={setActivePage} />;
              case 'new-batch': return <NewBatchPage setActivePage={setActivePage} />;
              case 'settings': return <SettingsPage />;
              default: return <HomePage setActivePage={setActivePage} />;
            }
          })()}
        </main>
        
        <div className="fixed bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      </div>
    </>
  );
}