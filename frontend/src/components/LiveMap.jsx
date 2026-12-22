import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Truck, Navigation } from 'lucide-react';

// Custom Marker Icon SVG
const vehicleIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-indigo.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export const LiveMap = ({ vehicles = [], center = [39.8283, -98.5795], zoom = 4 }) => {
  return (
    <div className="h-96 w-full rounded-2xl overflow-hidden glass-panel border border-slate-800 relative z-10">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {vehicles.map((v, idx) => (
          <Marker key={v.vehicle_id || idx} position={[v.lat || 40.7128, v.lng || -74.0060]} icon={vehicleIcon}>
            <Popup>
              <div className="p-2 space-y-1 text-xs">
                <div className="font-bold text-sm text-indigo-400 flex items-center space-x-1">
                  <Truck className="h-4 w-4" />
                  <span>{v.reg || 'Vehicle'}</span>
                </div>
                <p><strong>Status:</strong> {v.status || 'Active'}</p>
                <p><strong>Speed:</strong> {v.speed || 0} km/h</p>
                {v.driver && <p><strong>Driver:</strong> {v.driver}</p>}
                {v.shipment && <p><strong>Shipment:</strong> {v.shipment}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
