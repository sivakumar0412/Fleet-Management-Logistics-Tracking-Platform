import React, { useState } from 'react';
import { logisticsService } from '../services/logisticsService';
import { LiveMap } from '../components/LiveMap';
import { Navigation, Compass, Zap, Shield, ArrowRight } from 'lucide-react';

export const RouteOptimizerPage = () => {
  const [origin, setOrigin] = useState('New York');
  const [destination, setDestination] = useState('Chicago');
  const [criteria, setCriteria] = useState('Fastest');
  const [routeResult, setRouteResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await logisticsService.optimizeRoute(origin, destination, criteria);
      setRouteResult(data);
    } catch (err) {
      alert('Failed to calculate optimized route.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">AI & GPS Route Optimizer</h1>
          <p className="text-xs text-slate-400">Calculate shortest, fastest, and fuel-efficient routes with dynamic waypoints.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Compass className="h-5 w-5 text-indigo-400" />
            <span>Route Parameters</span>
          </h2>

          <form onSubmit={handleCalculate} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Origin City / Hub</label>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              >
                <option value="New York">New York Hub (NY)</option>
                <option value="Chicago">Chicago Terminal (IL)</option>
                <option value="Houston">Houston Logistics Center (TX)</option>
                <option value="Miami">Miami Port Terminal (FL)</option>
                <option value="Los Angeles">Los Angeles Depot (CA)</option>
                <option value="San Francisco">San Francisco Hub (CA)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Destination City / Hub</label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-indigo-500"
              >
                <option value="Chicago">Chicago Terminal (IL)</option>
                <option value="New York">New York Hub (NY)</option>
                <option value="San Francisco">San Francisco Hub (CA)</option>
                <option value="Dallas">Dallas Freight Station (TX)</option>
                <option value="Seattle">Seattle Logistics Center (WA)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Optimization Goal</label>
              <div className="grid grid-cols-3 gap-2">
                {['Fastest', 'Shortest', 'Fuel Efficient'].map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setCriteria(opt)}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition ${
                      criteria === opt
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition"
            >
              <Zap className="h-4 w-4" />
              <span>{loading ? 'Optimizing Route...' : 'Calculate Optimal Path'}</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white flex items-center space-x-2">
                <Navigation className="h-5 w-5 text-emerald-400" />
                <span>Optimized Route Overview</span>
              </h2>
              {routeResult && (
                <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full">
                  {routeResult.route_type} Mode
                </span>
              )}
            </div>

            {routeResult ? (
              <div className="grid grid-cols-3 gap-4 text-center py-3 bg-slate-950/80 border border-slate-800 rounded-xl">
                <div>
                  <span className="text-[11px] uppercase text-slate-500 font-bold">Total Distance</span>
                  <p className="text-xl font-extrabold text-white">{routeResult.distance_km} KM</p>
                </div>
                <div>
                  <span className="text-[11px] uppercase text-slate-500 font-bold">Estimated Time</span>
                  <p className="text-xl font-extrabold text-emerald-400">{Math.floor(routeResult.estimated_time_mins / 60)}h {routeResult.estimated_time_mins % 60}m</p>
                </div>
                <div>
                  <span className="text-[11px] uppercase text-slate-500 font-bold">Fuel Efficiency Rating</span>
                  <p className="text-xl font-extrabold text-indigo-400">94.8%</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">Select origin and destination to preview optimal GPS polyline paths.</p>
            )}

            <LiveMap
              center={routeResult ? [routeResult.origin_lat, routeResult.origin_lng] : [39.8283, -98.5795]}
              zoom={5}
              vehicles={
                routeResult
                  ? [
                      { reg: routeResult.origin_name, lat: routeResult.origin_lat, lng: routeResult.origin_lng, speed: 0, status: "Origin Hub" },
                      { reg: routeResult.destination_name, lat: routeResult.destination_lat, lng: routeResult.destination_lng, speed: 0, status: "Destination" }
                    ]
                  : []
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};
