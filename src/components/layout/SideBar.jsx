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
  Package, 
  BarChart3,
  FileText
} from 'lucide-react';

// --- NAVIGATION STRUCTURE CONFIGURATION ---
const NAV_STRUCTURE = [
  {
    id: 'dashboard-group',
    label: 'Dashboard',
    icon: LayoutGrid,
    children: [
      { id: 'home', label: 'Overview' },
      { id: 'analytics', label: 'Analytics' },
      { id: 'reports', label: 'Reports' },
    ]
  },
  {
    id: 'inventory-group',
    label: 'Inventory',
    icon: Package,
    children: [
      { id: 'stock-levels', label: 'Stock Levels' },
      { id: 'movements', label: 'Movements' },
    ]
  },
  {
    // Single item (no children)
    id: 'configuration', 
    label: 'Configuration', 
    icon: Settings 
  }
];

export const Sidebar = ({ activePage, setActivePage, isMobileOpen, setIsMobileOpen }) => {
  // State to track which parent menus are expanded
  // Default: 'dashboard-group' is open initially
  const [expandedGroups, setExpandedGroups] = useState(['dashboard-group']);

  // Handle clicking a parent category (Toggle expansion)
  const toggleGroup = (groupId) => {
    setExpandedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId) // Collapse
        : [...prev, groupId] // Expand
    );
  };

  // Handle clicking a specific page link
  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setIsMobileOpen(false); // Close sidebar on mobile
  };

  // Ensure the group containing the active page is always expanded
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
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-white border-r border-slate-200 shadow-xl lg:shadow-none
          transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* 1. Logo Section */}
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

        {/* 2. Scrollable Navigation Area */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto no-scrollbar">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2 mt-2">
            Main Menu
          </div>

          {NAV_STRUCTURE.map((item) => {
            // --- Logic for Parent Items with Children ---
            if (item.children) {
              const isExpanded = expandedGroups.includes(item.id);
              const isActiveGroup = item.children.some(c => c.id === activePage);

              return (
                <div key={item.id} className="mb-2">
                  {/* Parent Button */}
                  <button
                    onClick={() => toggleGroup(item.id)}
                    className={`
                      w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                      ${isActiveGroup 
                        ? 'text-emerald-800 bg-emerald-50/50' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-5 h-5 ${isActiveGroup ? 'text-emerald-600' : 'text-slate-400'}`} />
                      {item.label}
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </button>

                  {/* Children Sub-menu */}
                  {isExpanded && (
                    <div className="mt-1 ml-4 pl-4 border-l border-slate-100 space-y-1 animate-in slide-in-from-top-1 duration-200">
                      {item.children.map((child) => (
                        <button
                          key={child.id}
                          onClick={() => handleNavClick(child.id)}
                          className={`
                            w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors
                            ${activePage === child.id 
                              ? 'text-emerald-700 bg-emerald-50 font-medium' 
                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}
                          `}
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // --- Logic for Single Items (No Children) ---
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-1
                  ${activePage === item.id 
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <item.icon className={`w-5 h-5 ${activePage === item.id ? 'text-emerald-600' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* 3. User Profile / Footer */}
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