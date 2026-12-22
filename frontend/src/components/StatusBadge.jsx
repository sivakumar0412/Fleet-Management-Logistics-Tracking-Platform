import React from 'react';

export const StatusBadge = ({ status }) => {
  const getBadgeStyle = (statusStr) => {
    switch (statusStr) {
      case 'Available':
      case 'Delivered':
      case 'Present':
      case 'Completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'In Transit':
      case 'On Duty':
      case 'Assigned':
      case 'In Progress':
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
      case 'Maintenance':
      case 'Delayed':
      case 'Pending':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Out of Service':
      case 'Cancelled':
      case 'Suspended':
      case 'Absent':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getBadgeStyle(status)}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current mr-1.5"></span>
      {status}
    </span>
  );
};
