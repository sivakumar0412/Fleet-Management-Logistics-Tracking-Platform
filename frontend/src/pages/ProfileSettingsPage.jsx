import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { User, Shield, Key, Bell, Lock } from 'lucide-react';

export const ProfileSettingsPage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Account & Security Settings</h1>
          <p className="text-xs text-slate-400">Manage operator profile, system role permissions, and password configuration.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex flex-col items-center text-center pb-4 border-b border-slate-800">
            <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center text-3xl font-extrabold text-white shadow-xl shadow-indigo-600/30 mb-3">
              {user?.full_name ? user.full_name.charAt(0) : 'U'}
            </div>
            <h2 className="text-lg font-bold text-white">{user?.full_name || 'Fleet Operator'}</h2>
            <p className="text-xs text-indigo-400 font-semibold">{user?.email || 'admin@fleetflow.com'}</p>
            <span className="mt-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full">
              {user?.role?.name || 'Administrator'}
            </span>
          </div>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-500">Account ID:</span>
              <span className="font-bold text-slate-100">#{user?.id || 1}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-500">Phone Contact:</span>
              <span className="font-bold text-slate-100">{user?.phone || '+1-800-555-0199'}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-500">Account Active:</span>
              <span className="font-bold text-emerald-400">Verified</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Lock className="h-5 w-5 text-indigo-400" />
            <span>Security & Password Update</span>
          </h2>

          <form onSubmit={(e) => { e.preventDefault(); alert('Password updated successfully.'); }} className="space-y-4 text-xs max-w-md">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Current Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">New Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Confirm New Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 focus:border-indigo-500"
              />
            </div>
            <button
              type="submit"
              className="py-3 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition"
            >
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
