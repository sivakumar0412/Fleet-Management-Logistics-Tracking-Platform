import React, { useEffect, useState } from 'react';
import { fleetService } from '../services/fleetService';
import { DataTable } from '../components/DataTable';
import { Fuel, Plus } from 'lucide-react';
import { Modal } from '../components/Modal';

export const FuelTrackerPage = () => {
  const [logs, setLogs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLog, setNewLog] = useState({
    vehicle_id: 1,
    driver_id: 1,
    fuel_amount_liters: 120.0,
    cost: 228.0,
    odometer_km: 48900.0,
    fuel_date: '2026-07-24',
    receipt_ref: 'RCP-9901'
  });

  const loadLogs = () => {
    fleetService.getFuelLogs()
      .then((data) => setLogs(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const handleLogFuel = async (e) => {
    e.preventDefault();
    try {
      await fleetService.createFuelLog(newLog);
      setIsModalOpen(false);
      loadLogs();
    } catch (err) {
      alert('Failed to log fuel refill.');
    }
  };

  const columns = [
    { header: 'Log ID', accessor: 'id', cell: (r) => <span className="font-bold text-indigo-400">#{r.id}</span> },
    { header: 'Vehicle ID', accessor: 'vehicle_id', cell: (r) => `#${r.vehicle_id}` },
    { header: 'Fuel Amount (L)', accessor: 'fuel_amount_liters', cell: (r) => `${r.fuel_amount_liters} Liters` },
    { header: 'Total Cost ($)', accessor: 'cost', cell: (r) => `$${r.cost.toFixed(2)}` },
    { header: 'Odometer (KM)', accessor: 'odometer_km', cell: (r) => `${r.odometer_km.toLocaleString()} km` },
    { header: 'Date', accessor: 'fuel_date' },
    { header: 'Receipt Reference', accessor: 'receipt_ref' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Fuel Management & Refill Tracker</h1>
          <p className="text-xs text-slate-400">Log fuel expenses, monitor mileage efficiency, and record receipt references.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition"
        >
          <Plus className="h-4 w-4" />
          <span>New Fuel Entry</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={logs}
        searchPlaceholder="Filter fuel logs by receipt or date..."
      />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Record Fuel Refill Entry">
        <form onSubmit={handleLogFuel} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Vehicle ID</label>
              <input
                type="number"
                required
                value={newLog.vehicle_id}
                onChange={(e) => setNewLog({ ...newLog, vehicle_id: parseInt(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Driver ID</label>
              <input
                type="number"
                required
                value={newLog.driver_id}
                onChange={(e) => setNewLog({ ...newLog, driver_id: parseInt(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Fuel Liters</label>
              <input
                type="number"
                required
                value={newLog.fuel_amount_liters}
                onChange={(e) => setNewLog({ ...newLog, fuel_amount_liters: parseFloat(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Total Cost ($)</label>
              <input
                type="number"
                required
                value={newLog.cost}
                onChange={(e) => setNewLog({ ...newLog, cost: parseFloat(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Current Odometer (KM)</label>
            <input
              type="number"
              required
              value={newLog.odometer_km}
              onChange={(e) => setNewLog({ ...newLog, odometer_km: parseFloat(e.target.value) })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full mt-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition"
          >
            Save Fuel Log
          </button>
        </form>
      </Modal>
    </div>
  );
};
