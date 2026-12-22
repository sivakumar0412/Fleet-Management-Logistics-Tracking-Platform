import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Truck, Users, Package, Navigation, Wrench, Fuel,
  FileBarChart, Settings, ShieldCheck, MapPin, Activity
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const Sidebar = () => {
  const { user } = useAuth();
  const role = user?.role?.name || 'Administrator';

  const navigation = [
    { name: 'Admin Dashboard', to: '/admin-dashboard', icon: LayoutDashboard, roles: ['Administrator'] },
    { name: 'Fleet Dashboard', to: '/fleet-dashboard', icon: Activity, roles: ['Administrator', 'Fleet Manager'] },
    { name: 'Logistics Dashboard', to: '/logistics-dashboard', icon: Package, roles: ['Administrator', 'Fleet Manager', 'Dispatcher'] },
    { name: 'Vehicles', to: '/vehicles', icon: Truck, roles: ['Administrator', 'Fleet Manager', 'Dispatcher', 'Driver'] },
    { name: 'Drivers', to: '/drivers', icon: Users, roles: ['Administrator', 'Fleet Manager'] },
    { name: 'Shipments', to: '/shipments', icon: Package, roles: ['Administrator', 'Fleet Manager', 'Dispatcher', 'Driver'] },
    { name: 'Route Optimizer', to: '/route-optimizer', icon: Navigation, roles: ['Administrator', 'Fleet Manager', 'Dispatcher'] },
    { name: 'Maintenance', to: '/maintenance', icon: Wrench, roles: ['Administrator', 'Fleet Manager'] },
    { name: 'Fuel Tracker', to: '/fuel-tracker', icon: Fuel, roles: ['Administrator', 'Fleet Manager', 'Driver'] },
    { name: 'Reports & Export', to: '/reports', icon: FileBarChart, roles: ['Administrator', 'Fleet Manager'] },
    { name: 'Account Settings', to: '/settings', icon: Settings, roles: ['Administrator', 'Fleet Manager', 'Dispatcher', 'Driver'] },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between sticky top-0 h-screen z-40">
      <div>
        {/* Brand Logo Header */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Truck className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-none">FleetFlow</h1>
            <span className="text-[10px] uppercase tracking-wider text-indigo-400 font-semibold">Logistics Pro</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-10rem)]">
          {navigation
            .filter(item => item.roles.includes(role))
            .map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
        </nav>
      </div>

      {/* System Status Footer */}
      <div className="p-4 border-t border-slate-800 m-2 rounded-xl bg-slate-950/60">
        <div className="flex items-center space-x-3">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          <div>
            <p className="text-xs font-semibold text-slate-300">FastAPI & PostgreSQL</p>
            <p className="text-[11px] text-slate-500">Connected & Synced</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
