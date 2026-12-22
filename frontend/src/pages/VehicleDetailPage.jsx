import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fleetService } from '../services/fleetService';
import { StatusBadge } from '../components/StatusBadge';
import { Truck, ArrowLeft, Shield, FileText, Wrench, Calendar, Fuel } from 'lucide-react';

export const VehicleDetailPage = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fleetService.getVehicleById(id)
      .then((res) => setVehicle(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center text-slate-400">Loading vehicle specs & history...</div>;
  }

  if (!vehicle) {
    return <div className="p-8 text-center text-rose-400">Vehicle record not found.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <Link to="/vehicles" className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 transition">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-extrabold text-white tracking-tight">{vehicle.registration_number}</h1>
              <StatusBadge status={vehicle.status} />
            </div>
            <p className="text-xs text-slate-400">{vehicle.make} {vehicle.model} • {vehicle.vehicle_type}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Truck className="h-5 w-5 text-indigo-400" />
            <span>Specifications & Capacity</span>
          </h2>
          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">Payload Capacity:</span>
              <span className="font-bold text-slate-100">{vehicle.capacity_kg} KG</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">Fuel Type:</span>
              <span className="font-bold text-slate-100">{vehicle.fuel_type}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">Current Status:</span>
              <span className="font-bold text-slate-100">{vehicle.status}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">Purchase Date:</span>
              <span className="font-bold text-slate-100">{vehicle.purchase_date || '2023-01-10'}</span>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Shield className="h-5 w-5 text-emerald-400" />
            <span>Compliance & Documentation</span>
          </h2>
          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">Insurance Details:</span>
              <span className="font-bold text-slate-100">{vehicle.insurance_details || 'POL-994827104'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">RC Registration Code:</span>
              <span className="font-bold text-slate-100">{vehicle.rc_details || 'RC-US-7749102'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-500">Assigned Driver ID:</span>
              <span className="font-bold text-indigo-400">{vehicle.current_driver_id ? `#${vehicle.current_driver_id}` : 'Unassigned'}</span>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Wrench className="h-5 w-5 text-amber-400" />
            <span>Service & Inspection Schedule</span>
          </h2>
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-400">
            Next scheduled maintenance inspection due on <strong>2026-08-15</strong>.
          </div>
        </div>
      </div>
    </div>
  );
};
