import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { logisticsService } from '../services/logisticsService';
import { StatusBadge } from '../components/StatusBadge';
import { Package, ArrowLeft, MapPin, Clock, User, CheckCircle2 } from 'lucide-react';

export const ShipmentDetailPage = () => {
  const { id } = useParams();
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    logisticsService.getShipmentById(id)
      .then((res) => setShipment(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center text-slate-400">Loading shipment tracking details...</div>;
  }

  if (!shipment) {
    return <div className="p-8 text-center text-rose-400">Shipment record not found.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <Link to="/shipments" className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 transition">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-extrabold text-white tracking-tight">{shipment.tracking_number}</h1>
              <StatusBadge status={shipment.status} />
            </div>
            <p className="text-xs text-slate-400">{shipment.sender_name} ➔ {shipment.receiver_name}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-indigo-400" />
            <span>Origin & Destination</span>
          </h2>
          <div className="space-y-3 text-xs text-slate-300">
            <div>
              <span className="text-slate-500 block">Origin Location:</span>
              <p className="font-bold text-slate-100">{shipment.origin}</p>
              <p className="text-slate-400">{shipment.sender_address}</p>
            </div>
            <div className="pt-2 border-t border-slate-800/60">
              <span className="text-slate-500 block">Destination Location:</span>
              <p className="font-bold text-slate-100">{shipment.destination}</p>
              <p className="text-slate-400">{shipment.receiver_address}</p>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Package className="h-5 w-5 text-emerald-400" />
            <span>Cargo Specifications</span>
          </h2>
          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">Weight (KG):</span>
              <span className="font-bold text-slate-100">{shipment.weight_kg} kg</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">Estimated ETA:</span>
              <span className="font-bold text-emerald-400">{shipment.eta || '3.5 Hours'}</span>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Clock className="h-5 w-5 text-amber-400" />
            <span>Milestone Timeline</span>
          </h2>
          <div className="space-y-3 text-xs">
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-200">Shipment Created</p>
                <p className="text-[11px] text-slate-400">{shipment.created_at.split('T')[0]}</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-200">In Transit & Telemetry Live</p>
                <p className="text-[11px] text-slate-400">Driver En Route</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
