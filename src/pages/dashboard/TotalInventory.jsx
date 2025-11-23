import React from 'react';
import { Card } from '../../components/ui/SharedComponents';

export const TotalInventory = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Total Inventory</h2>
        <p className="text-base text-slate-500 mt-1">Manage and view all registered bamboo stock.</p>
      </div>

      <Card className="p-12 text-center border-dashed">
        <div className="flex flex-col items-center justify-center text-slate-400">
          <p className="text-lg font-medium">Inventory Table Container</p>
          <p className="text-sm">Connect your database here to display real-time stock.</p>
        </div>
      </Card>
    </div>
  );
};