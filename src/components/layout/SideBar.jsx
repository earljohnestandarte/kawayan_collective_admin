import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  LayoutGrid, 
  Settings, 
  X, 
  LogOut, 
  User, 
  ChevronRight, 
  ChevronDown, 
  Shield,
  Users,
  BarChart3,
  FileText,
  TrendingUp
} from 'lucide-react';

// --- NAVIGATION STRUCTURE ---
const NAV_STRUCTURE = [
  {
    id: 'dashboard-group',
    label: 'Dashboard',
    icon: LayoutGrid,
    children: [
      { id: 'home', label: 'Overview', icon: LayoutGrid }, 
      
      { id: 'total-inventory', label: 'Total Inventory', icon: BarChart3 },
      { id: 'yield-efficiency', label: 'Yield Efficiency', icon: TrendingUp },
    ]
  },
  {
    id: 'configuration-group',
    label: 'Configuration',
    icon: Settings,
    children: [
      { id: 'configuration', label: 'Overview', icon: Settings },
    ]
  }
  ,
  {
    id: 'masterdata-group',
    label: 'Master Data',
    icon: FileText,
    children: [
      { id: 'master-lots', label: 'Lots', icon: FileText },
    ]
  }
];

export const Sidebar = ({ activePage, setActivePage, isMobileOpen, setIsMobileOpen }) => {
  const [expandedGroups, setExpandedGroups] = useState(['dashboard-group']);

  // Logic: Clicking parent opens group AND goes to the first child (Overview)
  const handleGroupClick = (group) => {
    const isExpanded = expandedGroups.includes(group.id);
    const overviewId = group.children[0].id;
    const isOverviewActive = activePage === overviewId;

    if (!isExpanded) {
      setExpandedGroups(prev => [...prev, group.id]);
      setActivePage(overviewId);
    } else if (isExpanded && !isOverviewActive) {
      setActivePage(overviewId);
    } else {
      setExpandedGroups(prev => prev.filter(id => id !== group.id));
    }
  };

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setIsMobileOpen(false);
  };

  useEffect(() => {
    const activeGroup = NAV_STRUCTURE.find(group => 
      group.children?.some(child => child.id === activePage)
    );
    if (activeGroup && !expandedGroups.includes(activeGroup.id)) {
      setExpandedGroups(prev => [...prev, activeGroup.id]);
    }
  }, [activePage]);

  return (
    <>
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-white border-r border-slate-200 shadow-xl lg:shadow-none
          transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        <div className="h-16 flex items-center px-6 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight">
              Kawayan<span className="text-slate-500 font-medium">Tracker</span>
            </h1>
          </div>
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="ml-auto lg:hidden text-slate-400 hover:text-slate-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto no-scrollbar">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2 mt-2">
            Menu
          </div>

          {NAV_STRUCTURE.map((group) => {
            const isExpanded = expandedGroups.includes(group.id);
            const isChildActive = group.children.some(c => c.id === activePage);

            return (
              <div key={group.id} className="mb-1">
                <button
                  onClick={() => handleGroupClick(group)}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                    ${isChildActive 
                      ? 'text-emerald-900 bg-emerald-50/80' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <group.icon className={`w-5 h-5 ${isChildActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                    {group.label}
                  </div>
                  {isExpanded ? (
                    <ChevronDown className={`w-4 h-4 ${isChildActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-1 ml-4 pl-4 border-l-2 border-slate-100 space-y-1 animate-in slide-in-from-top-2 duration-200">
                    {group.children.map((child) => {
                      const isActive = activePage === child.id;
                      
                      return (
                        <button
                          key={child.id}
                          onClick={() => handleNavClick(child.id)}
                          className={`
                            w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors relative
                            ${isActive 
                              ? 'text-emerald-700 bg-white font-medium shadow-sm ring-1 ring-emerald-100' 
                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}
                          `}
                        >
                          {isActive && (
                            <span className="absolute -left-[21px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                          )}
                          {child.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 bg-slate-50/30 shrink-0">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white transition-colors cursor-pointer group border border-transparent hover:border-slate-200 hover:shadow-sm">
            <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow-sm">
              <User className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">Juan Dela Cruz</p>
              <p className="text-xs text-slate-500 truncate">Admin</p>
            </div>
            <LogOut className="w-4 h-4 text-slate-400 group-hover:text-red-500 transition-colors" />
          </div>
        </div>
      </aside>
    </>
  );
};