import React, { useEffect, useState } from 'react';
import { fleetService } from '../services/fleetService';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';
import { Wrench, Plus, Calendar, DollarSign } from 'lucide-react';

export const MaintenancePage = () => {
  const [records, setRecords] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMaint, setNewMaint] = useState({
    vehicle_id: 1,
    service_type: 'Oil Change',
    scheduled_date: '2026-08-10',
    cost: 350.0,
    status: 'Pending',
    notes: 'Routine service'
  });

  const loadData = () => {
    fleetService.getMaintenance()
      .then((res) => setRecords(res))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSchedule = async (e) => {
    e.preventDefault();
    try {
      await fleetService.scheduleMaintenance(newMaint);
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      alert('Failed to schedule service.');
    }
  };

  const columns = [
    { header: 'Vehicle ID', accessor: 'vehicle_id', cell: (r) => <span className="font-bold text-indigo-400">#{r.vehicle_id}</span> },
    { header: 'Service Type', accessor: 'service_type' },
    { header: 'Scheduled Date', accessor: 'scheduled_date' },
    { header: 'Cost ($)', accessor: 'cost', cell: (r) => `$${r.cost.toFixed(2)}` },
    { header: 'Status', accessor: 'status', cell: (r) => <StatusBadge status={r.status} /> },
    { header: 'Notes', accessor: 'notes' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Vehicle Maintenance & Service Logs</h1>
          <p className="text-xs text-slate-400">Schedule, track, and monitor vehicle inspections, oil changes, and repairs.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Service</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={records}
        searchPlaceholder="Filter maintenance logs..."
      />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Maintenance Inspection">
        <form onSubmit={handleSchedule} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Target Vehicle ID</label>
            <input
              type="number"
              required
              value={newMaint.vehicle_id}
              onChange={(e) => setNewMaint({ ...newMaint, vehicle_id: parseInt(e.target.value) })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Service Type</label>
            <select
              value={newMaint.service_type}
              onChange={(e) => setNewMaint({ ...newMaint, service_type: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            >
              <option value="Oil Change">Oil Change</option>
              <option value="Brake Service">Brake Service</option>
              <option value="Tyre Replacement">Tyre Replacement</option>
              <option value="Engine Service">Engine Service</option>
              <option value="General Inspection">General Inspection</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Scheduled Date</label>
            <input
              type="date"
              required
              value={newMaint.scheduled_date}
              onChange={(e) => setNewMaint({ ...newMaint, scheduled_date: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Estimated Cost ($)</label>
            <input
              type="number"
              required
              value={newMaint.cost}
              onChange={(e) => setNewMaint({ ...newMaint, cost: parseFloat(e.target.value) })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full mt-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition"
          >
            Confirm Service Schedule
          </button>
        </form>
      </Modal>
    </div>
  );
};
