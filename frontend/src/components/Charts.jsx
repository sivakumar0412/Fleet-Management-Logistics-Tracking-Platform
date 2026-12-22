import React from 'react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';

export const FleetStatusChart = ({ data }) => {
  const chartData = [
    { name: 'Available', count: data?.Available || 4 },
    { name: 'In Transit', count: data?.['In Transit'] || 6 },
    { name: 'Maintenance', count: data?.Maintenance || 2 },
    { name: 'Out of Service', count: data?.['Out of Service'] || 1 },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
          <YAxis stroke="#94a3b8" fontSize={12} />
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem' }} />
          <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const FuelConsumptionChart = () => {
  const data = [
    { day: 'Mon', liters: 450 },
    { day: 'Tue', liters: 520 },
    { day: 'Wed', liters: 480 },
    { day: 'Thu', liters: 610 },
    { day: 'Fri', liters: 590 },
    { day: 'Sat', liters: 340 },
    { day: 'Sun', liters: 290 },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
          <YAxis stroke="#94a3b8" fontSize={12} />
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem' }} />
          <Line type="monotone" dataKey="liters" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ShipmentStatusPie = ({ counts }) => {
  const data = [
    { name: 'Delivered', value: counts?.Delivered || 45, color: '#10b981' },
    { name: 'In Transit', value: counts?.['In Transit'] || 25, color: '#6366f1' },
    { name: 'Assigned', value: counts?.Assigned || 15, color: '#3b82f6' },
    { name: 'Delayed', value: counts?.Delayed || 8, color: '#f59e0b' },
    { name: 'Created', value: counts?.Created || 7, color: '#64748b' },
  ];

  return (
    <div className="h-64 w-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
