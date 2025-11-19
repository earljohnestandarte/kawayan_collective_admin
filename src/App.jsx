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
  ChevronRight,
  Zap
} from 'lucide-react';

/**
 * SENIOR DEV NOTE:
 * 2025 Design Update - v3.1 "Warm Modern"
 * - Philosophy: Blend minimalism with user-friendliness. Focus on subtle depth and clear content separation.
 * - Font: 'Inter' for readability and modern appeal.
 * - Palette: Soft grays with emerald accents.
 * - Visuals: Subtle borders, light shadows, distinct card elements.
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

const ACTIVE_BATCHES = [
  { id: '2025-041', species: 'Bambusa Blumeana', stageId: 4, stageName: 'Drying', progress: 80 },
  { id: '2025-044', species: 'Dendrocalamus Asper', stageId: 3, stageName: 'Treatment', progress: 60 },
  { id: '2025-048', species: 'Bambusa Vulgaris', stageId: 2, stageName: 'Pre-Treatment', progress: 40 },
  { id: '2025-050', species: 'Bambusa Blumeana', stageId: 1, stageName: 'Growing', progress: 20 },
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

const Badge = ({ children, variant = 'neutral' }) => {
  const styles = {
    neutral: "bg-slate-100 text-slate-600",
    active: "bg-emerald-50 text-emerald-700",
    alert: "bg-red-50 text-red-700",
  };
  return (
    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${styles[variant]}`}>
      {children}
    </span>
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

// --- COMPONENT: PROCESS PIPELINE ---
const ProcessPipeline = () => (
  <Card className="p-6">
     <div className="flex justify-between items-start relative">
       {/* Connecting Line */}
       <div className="absolute left-10 right-10 top-7 w-auto h-px bg-slate-200 -z-10"></div>
       
       {STAGE_DATA.map((stage, idx) => {
         const isActive = stage.status === 'active' || stage.status === 'warning';
         
         return (
           <div key={stage.id} className="flex flex-col items-center gap-3 w-32 shrink-0 group">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                ${isActive ? 'border-emerald-500 bg-emerald-50 text-emerald-600 shadow-md shadow-emerald-500/10' : 
                  'border-slate-200 bg-slate-50 text-slate-400 group-hover:border-slate-300'}
              `}>
                <stage.icon className="w-5 h-5" />
              </div>
              <div className="text-center mt-1">
                <p className={`text-sm font-medium ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>{stage.title}</p>
                <p className="text-xs font-mono text-slate-500 mt-1">{stage.count} units</p>
              </div>
           </div>
         );
       })}
     </div>
  </Card>
);

// --- PAGE COMPONENTS ---

const HomePage = ({ setActivePage }) => (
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
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-700 uppercase tracking-wider">{stat.label}</h3>
            <div className={`p-2 rounded-full ${stat.icon.name === 'Zap' ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'}`}>
                <stat.icon className="w-4 h-4" />
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
              <span className="text-base font-medium text-slate-400">{stat.unit}</span>
            </div>
            <p className={`text-xs font-medium mt-1 ${stat.trendColor}`}>{stat.trend}</p>
          </div>
          
          <div className="pt-4 border-t border-slate-100">
            {stat.breakdown ? (
              <div className="flex justify-between text-sm">
                {stat.breakdown.map((item, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-slate-500">{item.label}</span>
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
        <h3 className="text-lg font-semibold text-slate-900">Production Pipeline</h3>
        <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
          View All Stages <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <ProcessPipeline />
    </section>

    {/* Main Content Area */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Active Batches Table */}
      <Card className="lg:col-span-2 p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Active Batches</h3>
          <Button variant="ghost" className="px-3 py-1.5 text-sm">Manage</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-medium tracking-wide">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Species</th>
                <th className="px-6 py-3">Current Stage</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ACTIVE_BATCHES.map((batch) => (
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
                     <Badge variant="active">Processing</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Activity Feed */}
      <Card className="p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
        </div>
        <div className="p-6 space-y-7">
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
                  <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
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