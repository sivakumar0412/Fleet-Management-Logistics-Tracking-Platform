import React, { useEffect, useState } from 'react';
import { logisticsService } from '../services/logisticsService';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';
import { Package, Plus, Eye, MapPin, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ShipmentsPage = () => {
  const [shipments, setShipments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newShipment, setNewShipment] = useState({
    sender_name: '',
    sender_address: '',
    receiver_name: '',
    receiver_address: '',
    origin: 'New York',
    destination: 'Chicago',
    weight_kg: 2500,
    volume_m3: 15.0,
    status: 'Created',
    eta: '6 Hours'
  });

  const loadShipments = () => {
    logisticsService.getShipments()
      .then((data) => setShipments(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadShipments();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await logisticsService.createShipment(newShipment);
      setIsModalOpen(false);
      loadShipments();
    } catch (err) {
      alert('Failed to create shipment.');
    }
  };

  const columns = [
    { header: 'Tracking #', accessor: 'tracking_number', cell: (r) => <span className="font-bold text-indigo-400">{r.tracking_number}</span> },
    { header: 'Sender', accessor: 'sender_name' },
    { header: 'Receiver', accessor: 'receiver_name' },
    { header: 'Route', accessor: 'origin', cell: (r) => `${r.origin} ➔ ${r.destination}` },
    { header: 'Weight (KG)', accessor: 'weight_kg', cell: (r) => `${r.weight_kg.toLocaleString()} kg` },
    { header: 'ETA', accessor: 'eta', cell: (r) => r.eta || 'Pending' },
    { header: 'Status', accessor: 'status', cell: (r) => <StatusBadge status={r.status} /> }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Shipments & Order Dispatch</h1>
          <p className="text-xs text-slate-400">Create, assign, track, and manage cargo shipments and deliveries.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition"
        >
          <Plus className="h-4 w-4" />
          <span>Create New Shipment</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={shipments}
        searchPlaceholder="Search tracking number, sender, receiver..."
        actions={(row) => (
          <Link
            to={`/shipments/${row.id}`}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition"
            title="View Timeline"
          >
            <Eye className="h-4 w-4" />
          </Link>
        )}
      />

      {/* Modal for Creating Shipment */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Cargo Shipment">
        <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Sender Name</label>
              <input
                type="text"
                required
                placeholder="Acme Electronics"
                value={newShipment.sender_name}
                onChange={(e) => setNewShipment({ ...newShipment, sender_name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Receiver Name</label>
              <input
                type="text"
                required
                placeholder="Global Stores"
                value={newShipment.receiver_name}
                onChange={(e) => setNewShipment({ ...newShipment, receiver_name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Sender Address</label>
            <input
              type="text"
              required
              placeholder="100 Tech Blvd, NY"
              value={newShipment.sender_address}
              onChange={(e) => setNewShipment({ ...newShipment, sender_address: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Receiver Address</label>
            <input
              type="text"
              required
              placeholder="500 Logistics Way, Chicago"
              value={newShipment.receiver_address}
              onChange={(e) => setNewShipment({ ...newShipment, receiver_address: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Origin City</label>
              <input
                type="text"
                required
                value={newShipment.origin}
                onChange={(e) => setNewShipment({ ...newShipment, origin: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Destination City</label>
              <input
                type="text"
                required
                value={newShipment.destination}
                onChange={(e) => setNewShipment({ ...newShipment, destination: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Cargo Weight (KG)</label>
            <input
              type="number"
              required
              value={newShipment.weight_kg}
              onChange={(e) => setNewShipment({ ...newShipment, weight_kg: parseFloat(e.target.value) })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full mt-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition"
          >
            Dispatch Shipment Order
          </button>
        </form>
      </Modal>
    </div>
  );
};
