import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  PlusCircle, 
  Settings, 
  Home, 
  BarChart3, 
  Search, 
  Bell, 
  User, 
  Calendar, 
  MapPin, 
  ArrowRight,
  CheckCircle2,
  Leaf,
  Droplets,
  ThermometerSun,
  PackageCheck,
  Activity,
  FlaskConical,
  Wind,
  ArrowUpRight
} from 'lucide-react';

/**
 * SENIOR DEV NOTE:
 * 2025 Modern Tech Overhaul - v2.1 Updates
 * - Refined Stats Cards: Added granular breakdown for Yield and Inventory.
 * - Smart Table Logic: Batches are now sorted by "Nearest to Completion".
 * - Dynamic Coloring: Batch rows inherit the color of their specific stage.
 */

// --- MOCK DATA ---
const DETAILED_STATS = [
  { 
    id: 'wip',
    label: 'Work In Progress', 
    subLabel: 'Active in Stages 1-4',
    value: '12', 
    unit: 'Batches',
    icon: Sprout, 
    color: 'text-emerald-500', 
    bg: 'bg-emerald-500/10',
    footer: '2 Batches entering Final Stage'
  },
  { 
    id: 'inventory',
    label: 'Total Inventory', 
    value: '840', 
    unit: 'Culms', 
    icon: BarChart3, 
    color: 'text-blue-500', 
    bg: 'bg-blue-500/10',
    breakdown: [
      { label: 'Ready to Sell', val: 121, color: 'text-emerald-600' },
      { label: 'Unready / Processing', val: 719, color: 'text-amber-600' }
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
  { id: '2025-041', species: 'Bambusa Blumeana', stageId: 4, stageName: 'Drying', progress: 80 },
  { id: '2025-044', species: 'Dendrocalamus Asper', stageId: 3, stageName: 'Treatment', progress: 60 },
  { id: '2025-048', species: 'Bambusa Vulgaris', stageId: 2, stageName: 'Pre-Treatment', progress: 40 },
  { id: '2025-050', species: 'Bambusa Blumeana', stageId: 1, stageName: 'Growing', progress: 20 },
];

const RECENT_ACTIVITY = [
  { id: 1, action: 'Batch #2025-042 Created', time: '09:42 AM', user: 'J. Dela Cruz' },
  { id: 2, action: 'Stage 2: Curing Completed', time: '08:15 AM', user: 'System' },
  { id: 3, action: 'Quality Check Failed (Batch #2025-039)', time: 'Yesterday', user: 'M. Santos' },
];

// --- SHARED UI COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, className }) => {
  return (
    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider ${className}`}>
      {children}
    </span>
  );
};

const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
  const baseStyle = "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm tracking-wide";
  const variants = {
    primary: "bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20",
    secondary: "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400",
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
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 h-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => setActivePage('home')}
        >
          <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center shadow-emerald-500/30 shadow-lg group-hover:scale-105 transition-transform">
            <Sprout className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-tight">
              KAWAYAN<span className="text-emerald-600">TRACKER</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Automation Sys v2.5</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center p-1 bg-slate-100/50 rounded-lg border border-slate-200/50 backdrop-blur-sm">
          {[
            { id: 'home', label: 'Dashboard', icon: Home },
            { id: 'new-batch', label: 'New Batch', icon: PlusCircle },
            { id: 'settings', label: 'System', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`
                flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200
                ${activePage === item.id 
                  ? 'bg-white text-emerald-600 shadow-sm ring-1 ring-slate-200' 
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
          <div className="h-8 w-[1px] bg-slate-200 mx-1 hidden sm:block"></div>
          <button className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>
          <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200 cursor-pointer hover:ring-2 hover:ring-slate-200 transition-all">
            <User className="w-4 h-4 text-slate-600" />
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
        <div className="w-6 h-6 bg-emerald-900/50 rounded flex items-center justify-center border border-emerald-900">
            <Sprout className="text-emerald-500 w-3 h-3" />
        </div>
        <span className="font-mono text-sm text-slate-300 tracking-wider">KAWAYAN_OS</span>
      </div>
      <p className="text-xs text-slate-500 font-mono">SYSTEM STATUS: OPERATIONAL | © 2025 AGRITECH</p>
      <div className="flex gap-6 text-xs font-medium tracking-wide uppercase">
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
     <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-slate-200/50">
       {STAGE_DATA.map((stage, idx) => (
         <div key={stage.id} className="bg-white p-4 relative group hover:bg-slate-50 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Step 0{idx + 1}</span>
              <stage.icon className={`w-4 h-4 ${stage.color.split(' ')[1]}`} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-slate-700 mb-1">{stage.title}</span>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold text-slate-900">{stage.count}</span>
                <span className="text-xs text-slate-400 mb-1">units</span>
              </div>
            </div>
            
            <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent to-current w-full opacity-0 group-hover:opacity-100 transition-opacity ${stage.color.split(' ')[1]}`}></div>
            
            {idx !== 4 && (
              <div className="hidden md:block absolute top-1/2 -right-3 z-10 text-slate-200">
                 <ArrowRight className="w-5 h-5" />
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
        <p className="text-slate-500 text-sm">Real-time telemetry and batch processing overview.</p>
      </div>
      <Button onClick={() => setActivePage('new-batch')}>
        <PlusCircle className="w-4 h-4" />
        Initiate Batch
      </Button>
    </div>

    {/* FEATURE: 5-Container Pipeline */}
    <section>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-600" />
          Live Pipeline Status
        </h3>
        <span className="text-xs text-slate-500 font-mono">UPDATED: JUST NOW</span>
      </div>
      <ProcessPipeline />
    </section>

    {/* UPDATED Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {DETAILED_STATS.map((stat, index) => (
        <Card key={index} className="p-5 relative overflow-hidden flex flex-col justify-between min-h-[160px]">
          <div className="flex justify-between items-start relative z-10 mb-4">
            <div>
              <div className="flex items-center gap-2">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">{stat.label}</p>
                 {stat.subLabel && <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-400">{stat.subLabel}</span>}
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
                {stat.unit && <span className="text-xs text-slate-400">{stat.unit}</span>}
              </div>
            </div>
            <div className={`p-2.5 rounded-lg ${stat.bg}`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </div>

          {/* Granular Breakdowns */}
          <div className="relative z-10 border-t border-slate-100 pt-3 mt-auto">
            {stat.breakdown ? (
              <div className="space-y-1.5">
                {stat.breakdown.map((item, i) => (
                  <div key={i} className="flex justify-between text-xs">
                    <span className="text-slate-500">{item.label}</span>
                    <span className={`font-semibold ${item.color || 'text-slate-700'}`}>{item.val}</span>
                  </div>
                ))}
              </div>
            ) : (
               <div className="flex items-center text-xs font-medium text-emerald-600">
                 <ArrowUpRight className="w-3 h-3 mr-1" /> {stat.footer}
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
             <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-slate-500" />
                Active Batches
             </h3>
             <span className="text-[10px] text-slate-400 mt-0.5">Sorted by nearest to completion</span>
          </div>
          <Button variant="secondary" className="text-xs h-8 px-3">Filter View</Button>
        </div>
        <div className="overflow-x-auto flex-grow">
          <table className="w-full text-sm text-left">
            <thead className="bg-white text-slate-400 text-xs uppercase font-semibold tracking-wider border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Batch ID</th>
                <th className="px-6 py-4">Species</th>
                <th className="px-6 py-4">Current Stage</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {ACTIVE_BATCHES.map((batch) => {
                // Get styles based on stage ID
                const stageStyles = STAGE_DATA.find(s => s.id === batch.stageId)?.color || '';
                const borderColor = stageStyles.split(' ')[0].replace('border-', 'bg-'); // Hack to get bg color equivalent
                
                return (
                  <tr key={batch.id} className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                    <td className="px-6 py-4 font-mono text-slate-700 group-hover:text-emerald-700">
                      #{batch.id}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{batch.species}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className={`font-medium ${stageStyles.split(' ')[1]}`}>{batch.stageName}</span>
                          <span className="text-slate-400">{batch.progress}%</span>
                        </div>
                        <div className="w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div className={`h-1.5 rounded-full ${borderColor.replace('bg-', 'bg-')}`} style={{ width: `${batch.progress}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <Badge className={`${stageStyles} bg-opacity-10 border-opacity-30`}>
                         On Going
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
          <h3 className="font-semibold text-slate-800">System Logs</h3>
        </div>
        <div className="p-5 space-y-6">
          {RECENT_ACTIVITY.map((activity) => (
            <div key={activity.id} className="flex gap-4 relative">
              {/* Timeline Line */}
              <div className="absolute left-[9px] top-2 bottom-[-24px] w-px bg-slate-200 last:hidden"></div>
              
              <div className="mt-1 w-5 h-5 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center z-10">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-700">{activity.action}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <User className="w-3 h-3" /> {activity.user}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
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
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6 ring-4 ring-emerald-50/50">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">Batch Initiated</h2>
        <p className="text-slate-500 mt-2 text-center max-w-xs">
          Batch #2025-050 has been registered into the pipeline successfully.
        </p>
        <div className="mt-8 w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 animate-progress-indeterminate"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <button 
          onClick={() => setActivePage('home')}
          className="text-slate-400 hover:text-slate-700 text-sm flex items-center gap-2 mb-4 transition-colors"
        >
          <ArrowRight className="w-4 h-4 rotate-180" /> Return to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">New Batch Entry</h1>
        <p className="text-slate-500 mt-1">Fill in the harvest data to generate a tracking ID.</p>
      </div>

      <Card className="p-8 border-t-4 border-t-emerald-500">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1 */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
              01. Harvest Origin
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Source Location</label>
                <div className="relative group">
                  <MapPin className="absolute left-3 top-2.5 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                  <input 
                    type="text" 
                    required
                    placeholder="Sector ID" 
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Harvest Date</label>
                <div className="relative group">
                  <Calendar className="absolute left-3 top-2.5 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                  <input 
                    type="date" 
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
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
                <label className="text-sm font-medium text-slate-700">Bamboo Species</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none">
                  <option>Bambusa Blumeana (Kawayan Tinik)</option>
                  <option>Dendrocalamus Asper (Giant Bamboo)</option>
                  <option>Bambusa Vulgaris</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Count (Culms)</label>
                <input 
                  type="number" 
                  placeholder="0"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Visual Inspection Notes</label>
              <textarea 
                rows="3"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none resize-none"
                placeholder="Describe any initial defects, color variations, or specific handling instructions..."
              ></textarea>
            </div>
          </div>

          <div className="pt-6 flex gap-4 justify-end border-t border-slate-100">
            <Button variant="secondary" onClick={() => setActivePage('home')}>Cancel Entry</Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 border-none shadow-emerald-500/30">
              Initialize Tracking <ArrowRight className="w-4 h-4" />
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
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">System Configuration</h1>
      <p className="text-slate-500 text-sm">Manage sensor thresholds and notification protocols.</p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Sidebar for Settings (Visual Only) */}
      <div className="lg:col-span-1 space-y-2">
        {['General', 'Notifications', 'Sensors & Devices', 'Users', 'Security'].map((item, idx) => (
          <button key={item} className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${idx === 2 ? 'bg-white text-emerald-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-100'}`}>
            {item}
          </button>
        ))}
      </div>

      {/* Main Settings Content */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <ThermometerSun className="w-5 h-5 text-emerald-600" /> 
              IoT Sensor Calibration
            </h3>
            <p className="text-sm text-slate-500 mt-1">Define acceptable ranges for automated alerts.</p>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
               <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Target Moisture %</label>
               <div className="flex items-center gap-2">
                 <input type="number" defaultValue="12" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-mono" />
                 <span className="text-slate-400 text-sm font-medium">%</span>
               </div>
             </div>
             <div className="space-y-2">
               <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Kiln Max Temp</label>
               <div className="flex items-center gap-2">
                 <input type="number" defaultValue="65" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-mono" />
                 <span className="text-slate-400 text-sm font-medium">°C</span>
               </div>
             </div>
             <div className="md:col-span-2 pt-2">
               <div className="flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-lg text-sm border border-blue-100">
                 <Activity className="w-4 h-4" />
                 <span>Auto-adjustment is currently <strong>ENABLED</strong> based on ambient humidity.</span>
               </div>
             </div>
          </div>
        </Card>

        <Card className="border-red-100 overflow-hidden">
          <div className="bg-red-50/50 p-6 border-b border-red-100">
             <h3 className="font-bold text-red-700">Danger Zone</h3>
             <p className="text-sm text-red-600/80 mt-1">Advanced administration controls.</p>
          </div>
          <div className="p-6 flex items-center justify-between">
             <div>
               <p className="text-sm font-medium text-slate-800">Purge Batch Data</p>
               <p className="text-xs text-slate-500">Permanently delete all closed batches older than 2024.</p>
             </div>
             <Button variant="danger" className="text-xs px-3 py-1.5">Execute Purge</Button>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

// --- MAIN APP COMPONENT ---

export default function App() {
  const [activePage, setActivePage] = useState('home');

  <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@300;400;500;700&display=swap');
        
        :root {
          font-family: 'Roboto Mono', monospace;
        }
      `}</style>

  const renderContent = () => {
    switch (activePage) {
      case 'home': return <HomePage setActivePage={setActivePage} />;
      case 'new-batch': return <NewBatchPage setActivePage={setActivePage} />;
      case 'settings': return <SettingsPage />;
      default: return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-slate-900 flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      <Header activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 py-8 max-w-7xl">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}