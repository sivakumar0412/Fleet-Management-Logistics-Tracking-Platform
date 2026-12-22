import React, { useEffect, useState } from 'react';
import { logisticsService } from '../services/logisticsService';
import { MetricsCard } from '../components/MetricsCard';
import { FleetStatusChart } from '../components/Charts';
import { StatusBadge } from '../components/StatusBadge';
import { Truck, Fuel, Wrench, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';

export const FleetDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    logisticsService.getFleetDashboard()
      .then((res) => setData(res))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Fleet Operations Dashboard</h1>
          <p className="text-xs text-slate-400">Monitor vehicle status, fleet utilization, fuel usage and pending service alerts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricsCard
          title="Fleet Utilization Rate"
          value={`${data?.fleet_utilization_rate || 75}%`}
          icon={Activity}
          trend="+8%"
          trendLabel="active deployment"
          color="emerald"
        />
        <MetricsCard
          title="Available Vehicles"
          value={data?.available_vehicles_count || 3}
          icon={CheckCircle2}
          trend="Ready"
          trendLabel="for immediate assignment"
          color="indigo"
        />
        <MetricsCard
          title="Total Fuel Usage"
          value={`${data?.fuel_usage_liters || 245.5} L`}
          icon={Fuel}
          trend="-3%"
          trendLabel="efficiency optimal"
          color="emerald"
        />
        <MetricsCard
          title="Maintenance Alerts"
          value={data?.pending_maintenance_count || 2}
          icon={Wrench}
          trend="Attention Needed"
          trendLabel="scheduled maintenance"
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800">
          <h2 className="text-base font-bold text-white mb-4">Fleet Status & Availability Distribution</h2>
          <FleetStatusChart data={data?.vehicle_status_summary} />
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-amber-400" />
            <span>Pending Maintenance Alerts</span>
          </h2>
          <div className="space-y-3">
            {data?.recent_maintenance_alerts?.map((alert, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-200">Vehicle ID: #{alert.vehicle_id}</span>
                  <p className="text-slate-400 mt-0.5">{alert.type}</p>
                </div>
                <StatusBadge status="Pending" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
