import React from 'react';

export const MetricsCard = ({ title, value, icon: Icon, trend, trendLabel, color = 'indigo' }) => {
  const colorStyles = {
    indigo: 'from-indigo-500/10 to-indigo-600/5 text-indigo-400 border-indigo-500/20',
    emerald: 'from-emerald-500/10 to-emerald-600/5 text-emerald-400 border-emerald-500/20',
    amber: 'from-amber-500/10 to-amber-600/5 text-amber-400 border-amber-500/20',
    rose: 'from-rose-500/10 to-rose-600/5 text-rose-400 border-rose-500/20',
  };

  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${colorStyles[color]} border glass-panel glass-panel-hover flex flex-col justify-between`}>
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase font-bold tracking-wider text-slate-400">{title}</span>
        {Icon && (
          <div className={`p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 ${colorStyles[color].split(' ')[2]}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-extrabold text-white tracking-tight">{value}</h3>
        {trend && (
          <div className="mt-2 flex items-center space-x-1 text-xs font-semibold">
            <span className={trend.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}>{trend}</span>
            <span className="text-slate-500">{trendLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
};
