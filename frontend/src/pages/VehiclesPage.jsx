import React, { useEffect, useState } from 'react';
import { fleetService } from '../services/fleetService';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';
import { Truck, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const VehiclesPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    registration_number: '',
    vehicle_type: 'Truck',
    make: '',
    model: '',
    capacity_kg: 10000,
    fuel_type: 'Diesel',
    status: 'Available'
  });

  const loadVehicles = () => {
    setLoading(true);
    fleetService.getVehicles()
      .then((data) => setVehicles(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await fleetService.createVehicle(newVehicle);
      setIsModalOpen(false);
      loadVehicles();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to register vehicle.');
    }
  };

  const columns = [
    { header: 'Registration', accessor: 'registration_number', cell: (r) => <span className="font-bold text-indigo-400">{r.registration_number}</span> },
    { header: 'Vehicle Type', accessor: 'vehicle_type' },
    { header: 'Make & Model', accessor: 'make', cell: (r) => `${r.make} ${r.model}` },
    { header: 'Capacity (KG)', accessor: 'capacity_kg', cell: (r) => `${r.capacity_kg.toLocaleString()} kg` },
    { header: 'Fuel Type', accessor: 'fuel_type' },
    { header: 'Status', accessor: 'status', cell: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Fleet Vehicle Management</h1>
          <p className="text-xs text-slate-400">Register, monitor, assign, and manage vehicle fleet records.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition"
        >
          <Plus className="h-4 w-4" />
          <span>Register New Vehicle</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={vehicles}
        searchPlaceholder="Filter by registration, make or model..."
        actions={(row) => (
          <div className="flex items-center justify-end space-x-2">
            <Link
              to={`/vehicles/${row.id}`}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition"
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Link>
          </div>
        )}
      />

      {/* Modal for Creating Vehicle */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register Fleet Vehicle">
        <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Registration Number</label>
            <input
              type="text"
              required
              placeholder="VH-2005"
              value={newVehicle.registration_number}
              onChange={(e) => setNewVehicle({ ...newVehicle, registration_number: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Vehicle Type</label>
              <select
                value={newVehicle.vehicle_type}
                onChange={(e) => setNewVehicle({ ...newVehicle, vehicle_type: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              >
                <option value="Freight Truck">Freight Truck</option>
                <option value="Cargo Van">Cargo Van</option>
                <option value="Flatbed Truck">Flatbed Truck</option>
                <option value="EV Transport">EV Transport</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Fuel Type</label>
              <select
                value={newVehicle.fuel_type}
                onChange={(e) => setNewVehicle({ ...newVehicle, fuel_type: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              >
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
                <option value="Petrol">Petrol</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Make</label>
              <input
                type="text"
                required
                placeholder="Volvo"
                value={newVehicle.make}
                onChange={(e) => setNewVehicle({ ...newVehicle, make: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Model</label>
              <input
                type="text"
                required
                placeholder="FH16 Heavy"
                value={newVehicle.model}
                onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Payload Capacity (KG)</label>
            <input
              type="number"
              required
              value={newVehicle.capacity_kg}
              onChange={(e) => setNewVehicle({ ...newVehicle, capacity_kg: parseFloat(e.target.value) })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full mt-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition"
          >
            Submit Vehicle Registration
          </button>
        </form>
      </Modal>
    </div>
  );
};
