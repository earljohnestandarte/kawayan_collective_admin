import { Activity, BarChart3, Zap, Sprout, Droplets, FlaskConical, Wind, Package } from 'lucide-react';

export const DETAILED_STATS = [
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

export const STAGE_DATA = [
  { id: 1, title: 'Growing', count: 450, icon: Sprout, status: 'active' },
  { id: 2, title: 'Pre-Treatment', count: 120, icon: Droplets, status: 'warning' },
  { id: 3, title: 'Treatment', count: 85, icon: FlaskConical, status: 'active' },
  { id: 4, title: 'Drying', count: 64, icon: Wind, status: 'active' },
  { id: 5, title: 'Finished', count: 121, icon: Package, status: 'success' },
];

export const ACTIVE_BATCHES = [
  { 
    id: '2025-044', 
    date: '2025-11-01',
    species: 'Dendrocalamus Asper', 
    stageId: 3, 
    stageName: 'Treatment', 
    quantity: 85, // Added Quantity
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
    quantity: 450, // Added Quantity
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
    quantity: 121, // Added Quantity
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
    quantity: 120, // Added Quantity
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
    quantity: 64, // Added Quantity
    progress: 80, 
    status: 'Processing',
    daysLeft: 12
  },
];

export const RECENT_ACTIVITY = [
  { id: 1, action: 'Batch #2025-042 Created', time: '09:42 AM', user: 'J. Dela Cruz' },
  { id: 2, action: 'Stage 2: Curing Completed', time: '08:15 AM', user: 'System Automated' },
  { id: 3, action: 'Quality Check Failed', time: 'Yesterday', user: 'M. Santos' },
  { id: 4, action: 'Kiln Temp Anomaly', time: 'Yesterday', user: 'System Alert' },
];