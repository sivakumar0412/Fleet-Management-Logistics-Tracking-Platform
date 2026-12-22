import React, { useEffect, useState } from 'react';
import { fleetService } from '../services/fleetService';
import { DataTable } from '../components/DataTable';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';
import { Users, Plus, Star, Award, ShieldCheck } from 'lucide-react';

export const DriversPage = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fleetService.getDrivers()
      .then((res) => setDrivers(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { header: 'Driver ID', accessor: 'id', cell: (r) => <span className="font-bold text-indigo-400">#{r.id}</span> },
    { header: 'Full Name', accessor: 'user', cell: (r) => r.user?.full_name || 'John Doe' },
    { header: 'License Number', accessor: 'license_number' },
    { header: 'License Expiry', accessor: 'license_expiry' },
    { header: 'Rating', accessor: 'rating', cell: (r) => (
        <div className="flex items-center space-x-1 text-amber-400 font-bold">
          <Star className="h-4 w-4 fill-amber-400" />
          <span>{r.rating || 4.9}</span>
        </div>
      )
    },
    { header: 'Total Trips', accessor: 'total_trips' },
    { header: 'Status', accessor: 'status', cell: (r) => <StatusBadge status={r.status} /> }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Driver & Personnel Management</h1>
          <p className="text-xs text-slate-400">Monitor driver licenses, attendance, safety ratings, and trip assignments.</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={drivers}
        searchPlaceholder="Filter drivers by license or name..."
      />
    </div>
  );
};
