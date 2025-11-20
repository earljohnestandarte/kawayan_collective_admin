import React from 'react';
import { Clock, CheckCircle, AlertCircle, Activity } from 'lucide-react';

export const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${className}`}>
    {children}
  </div>
);

export const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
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

export const StatusBadge = ({ status, daysLeft, issueContext }) => {
  let styles = "bg-slate-100 text-slate-600 border-slate-200";
  let icon = <Clock className="w-3 h-3" />;
  let label = status;
  let subtext = daysLeft ? `${daysLeft}d left` : '';

  switch (status) {
    case 'Complete':
      styles = "bg-emerald-50 text-emerald-700 border-emerald-200";
      icon = <CheckCircle className="w-3 h-3" />;
      subtext = "";
      break;
    case 'Overdue':
      styles = "bg-amber-50 text-amber-700 border-amber-200";
      icon = <AlertCircle className="w-3 h-3" />;
      subtext = daysLeft ? `${Math.abs(daysLeft)}d overdue` : 'Late';
      break;
    case 'Issue':
      styles = "bg-red-50 text-red-700 border-red-200";
      icon = <AlertCircle className="w-3 h-3" />;
      subtext = issueContext || 'Attention needed';
      break;
    case 'Processing':
    default:
      styles = "bg-blue-50 text-blue-700 border-blue-200";
      icon = <Activity className="w-3 h-3" />;
      break;
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium ${styles}`}>
      {icon}
      <span>{label}</span>
      {subtext && (
        <>
          <span className="opacity-40">•</span>
          <span className="opacity-90">{subtext}</span>
        </>
      )}
    </div>
  );
};