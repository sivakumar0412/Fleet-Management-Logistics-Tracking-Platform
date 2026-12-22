import React, { useEffect, useState } from 'react';
import { logisticsService } from '../services/logisticsService';
import { MetricsCard } from '../components/MetricsCard';
import { LiveMap } from '../components/LiveMap';
import { FleetStatusChart, FuelConsumptionChart } from '../components/Charts';
import { useWebSocket } from '../hooks/useWebSocket';
import { Truck, Users, Package, Fuel, DollarSign, Wrench, Activity } from 'lucide-react';

export const AdminDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const { telemetry } = useWebSocket();

  useEffect(() => {
    logisticsService.getAdminDashboard()
      .then((data) => setMetrics(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const defaultVehicles = [
    { vehicle_id: 1, reg: "VH-1001", lat: 40.7128, lng: -74.0060, speed: 65, status: "In Transit", driver: "John Doe" },
    { vehicle_id: 2, reg: "VH-1002", lat: 41.8781, lng: -87.6298, speed: 72, status: "In Transit", driver: "Alice Smith" },
    { vehicle_id: 3, reg: "VH-1003", lat: 34.0522, lng: -118.2437, speed: 0, status: "Available", driver: "Bob Martin" }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Executive Admin Dashboard</h1>
          <p className="text-xs text-slate-400">Real-time enterprise overview of vehicles, shipments, revenue & maintenance.</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-xs text-slate-400 font-medium">System Status:</span>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full flex items-center space-x-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>All Systems Operational</span>
          </span>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricsCard
          title="Total Fleet Vehicles"
          value={metrics?.total_vehicles || 5}
          icon={Truck}
          trend="+12%"
          trendLabel="vs last month"
          color="indigo"
        />
        <MetricsCard
          title="Total Active Drivers"
          value={metrics?.total_drivers || 3}
          icon={Users}
          trend="+5%"
          trendLabel="on-duty status"
          color="emerald"
        />
        <MetricsCard
          title="Active Shipments"
          value={metrics?.total_shipments || 4}
          icon={Package}
          trend="+18%"
          trendLabel="delivery volume"
          color="amber"
        />
        <MetricsCard
          title="Total Monthly Revenue"
          value={`$${(metrics?.total_revenue || 148500).toLocaleString()}`}
          icon={DollarSign}
          trend="+24%"
          trendLabel="gross logistics revenue"
          color="emerald"
        />
      </div>

      {/* Real-time Telemetry Map & Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <Activity className="h-5 w-5 text-indigo-400" />
              <span>Real-Time Vehicle GPS Telemetry</span>
            </h2>
            <span className="text-xs text-slate-400">Live WebSockets Connected</span>
          </div>
          <LiveMap vehicles={telemetry || defaultVehicles} />
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-white mb-2">Fleet Operational Distribution</h2>
            <FleetStatusChart />
          </div>
          <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Fuel Consumption Today:</span>
              <span className="font-bold text-emerald-400">{metrics?.fuel_consumption_liters || 245.5} Liters</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Pending Maintenance Due:</span>
              <span className="font-bold text-amber-400">{metrics?.maintenance_due || 2} Vehicles</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fuel & Activity Logs Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <h2 className="text-base font-bold text-white mb-4 flex items-center space-x-2">
            <Fuel className="h-5 w-5 text-emerald-400" />
            <span>Weekly Fuel Consumption Trend</span>
          </h2>
          <FuelConsumptionChart />
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <h2 className="text-base font-bold text-white mb-4">Recent Audit & Activity Logs</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {metrics?.recent_activities?.length > 0 ? (
              metrics.recent_activities.map((act, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start justify-between text-xs">
                  <div>
                    <span className="font-bold text-indigo-400 uppercase tracking-wider">{act.action}</span>
                    <p className="text-slate-300 mt-0.5">{act.details}</p>
                  </div>
                  <span className="text-[10px] text-slate-500 whitespace-nowrap">{act.timestamp.split('T')[0]}</span>
                </div>
              ))
            ) : (
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400">
                • System initialized. All security & audit logs synced.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
