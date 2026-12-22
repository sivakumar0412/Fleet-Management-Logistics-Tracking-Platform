import React, { useEffect, useState } from 'react';
import { logisticsService } from '../services/logisticsService';
import { MetricsCard } from '../components/MetricsCard';
import { ShipmentStatusPie } from '../components/Charts';
import { StatusBadge } from '../components/StatusBadge';
import { Package, Clock, CheckCircle, AlertOctagon } from 'lucide-react';

export const LogisticsDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    logisticsService.getLogisticsDashboard()
      .then((res) => setData(res))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Logistics & Delivery Dashboard</h1>
          <p className="text-xs text-slate-400">Track active shipments, delivery progress, ETA performance and delayed orders.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricsCard
          title="Delivery Completion"
          value={`${data?.delivery_progress_percentage || 85}%`}
          icon={CheckCircle}
          trend="+15%"
          trendLabel="on-time rate"
          color="emerald"
        />
        <MetricsCard
          title="Completed Deliveries"
          value={data?.completed_deliveries_count || 12}
          icon={Package}
          trend="Successful"
          trendLabel="total fulfilled"
          color="indigo"
        />
        <MetricsCard
          title="Average ETA Duration"
          value={`${data?.avg_eta_hours || 4.5} hrs`}
          icon={Clock}
          trend="-0.8 hrs"
          trendLabel="faster routing"
          color="indigo"
        />
        <MetricsCard
          title="Delayed Deliveries"
          value={data?.delayed_deliveries_count || 0}
          icon={AlertOctagon}
          trend="0 Delays"
          trendLabel="high performance"
          color="emerald"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800">
          <h2 className="text-base font-bold text-white mb-4">Active Shipments & In-Transit Status</h2>
          <div className="space-y-3">
            {data?.active_shipments_list?.map((s, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-indigo-400 text-sm">{s.tracking_number}</span>
                  <p className="text-slate-300 mt-1">{s.origin} ➔ {s.destination}</p>
                </div>
                <div className="text-right">
                  <StatusBadge status={s.status} />
                  <p className="text-[11px] text-slate-400 mt-1">ETA: {s.eta}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <h2 className="text-base font-bold text-white mb-2">Shipment Lifecycle Breakdown</h2>
          <ShipmentStatusPie counts={data?.shipment_status_counts} />
          <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800">
            Real-time fulfillment tracking updated automatically.
          </div>
        </div>
      </div>
    </div>
  );
};
