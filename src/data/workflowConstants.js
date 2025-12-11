/**
 * Workflow Constants for Kawayan Collective Supply Chain
 * Defines two distinct phases: Logistics (Parent Batches) and Processing (Height-Based Batches)
 */

export const PHASE_1_STATUSES = {
  NEWLY_HARVESTED: { id: 1, name: 'Newly Harvested', label: 'Harvest', order: 1, color: 'bg-blue-50 text-blue-600', borderColor: 'border-blue-500' },
  IN_TRANSIT: { id: 2, name: 'In Transit', label: 'Transit', order: 2, color: 'bg-yellow-50 text-yellow-600', borderColor: 'border-yellow-500' },
  RECEIVED_AT_FACILITY: { id: 3, name: 'Received at Facility', label: 'Received', order: 3, color: 'bg-purple-50 text-purple-600', borderColor: 'border-purple-500' },
  RAW_GRADING: { id: 4, name: 'Raw Grading', label: 'Grading', order: 4, color: 'bg-orange-50 text-orange-600', borderColor: 'border-orange-500' },
  QUEUED_FOR_CUTTING: { id: 5, name: 'Queued for Cutting', label: 'Queued', order: 5, color: 'bg-amber-50 text-amber-600', borderColor: 'border-amber-500' },
  PROCESSED: { id: 6, name: 'Processed', label: 'Complete', order: 6, color: 'bg-emerald-50 text-emerald-600', borderColor: 'border-emerald-500', isTerminal: true },
};

export const PHASE_2_STATUSES = {
  PUNCTURING: { id: 1, name: 'Puncturing', label: 'Puncture', order: 1, color: 'bg-red-50 text-red-600', borderColor: 'border-red-500' },
  WATER_SOAKING: { id: 2, name: 'Water Soaking', label: 'Soaking', order: 2, color: 'bg-cyan-50 text-cyan-600', borderColor: 'border-cyan-500' },
  SCRUBBING: { id: 3, name: 'Scrubbing', label: 'Scrub', order: 3, color: 'bg-blue-50 text-blue-600', borderColor: 'border-blue-500' },
  TREATING: { id: 4, name: 'Treating', label: 'Treat', order: 4, color: 'bg-indigo-50 text-indigo-600', borderColor: 'border-indigo-500' },
  DRYING: { id: 5, name: 'Drying', label: 'Dry', order: 5, color: 'bg-orange-50 text-orange-600', borderColor: 'border-orange-500' },
  READY_FOR_SALE: { id: 6, name: 'Ready for Sale', label: 'Ready', order: 6, color: 'bg-emerald-50 text-emerald-600', borderColor: 'border-emerald-500', isTerminal: true },
};

// Helper to get status by name (case-insensitive)
export const getStatusByName = (name, phase) => {
  if (!name) return null; // Handle undefined/null
  const statuses = phase === 1 ? PHASE_1_STATUSES : PHASE_2_STATUSES;
  const normalized = name.toLowerCase();
  return Object.values(statuses).find(s => s.name.toLowerCase() === normalized);
};

// Helper to get status color
export const getStatusColor = (statusName, phase) => {
  const status = getStatusByName(statusName, phase);
  return status ? status.color : 'bg-slate-50 text-slate-600';
};

// Helper to get status order (for sorting)
export const getStatusOrder = (statusName, phase) => {
  const status = getStatusByName(statusName, phase);
  return status ? status.order : 999;
};
