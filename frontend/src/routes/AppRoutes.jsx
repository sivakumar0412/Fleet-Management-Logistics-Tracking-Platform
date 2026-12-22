import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { ProtectedRoute } from './ProtectedRoute';

import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { AdminDashboard } from '../pages/AdminDashboard';
import { FleetDashboard } from '../pages/FleetDashboard';
import { LogisticsDashboard } from '../pages/LogisticsDashboard';
import { VehiclesPage } from '../pages/VehiclesPage';
import { VehicleDetailPage } from '../pages/VehicleDetailPage';
import { DriversPage } from '../pages/DriversPage';
import { ShipmentsPage } from '../pages/ShipmentsPage';
import { ShipmentDetailPage } from '../pages/ShipmentDetailPage';
import { RouteOptimizerPage } from '../pages/RouteOptimizerPage';
import { MaintenancePage } from '../pages/MaintenancePage';
import { FuelTrackerPage } from '../pages/FuelTrackerPage';
import { ReportsPage } from '../pages/ReportsPage';
import { ProfileSettingsPage } from '../pages/ProfileSettingsPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Protected Dashboard & Module Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/admin-dashboard" replace />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/fleet-dashboard" element={<FleetDashboard />} />
          <Route path="/logistics-dashboard" element={<LogisticsDashboard />} />
          <Route path="/vehicles" element={<VehiclesPage />} />
          <Route path="/vehicles/:id" element={<VehicleDetailPage />} />
          <Route path="/drivers" element={<DriversPage />} />
          <Route path="/shipments" element={<ShipmentsPage />} />
          <Route path="/shipments/:id" element={<ShipmentDetailPage />} />
          <Route path="/route-optimizer" element={<RouteOptimizerPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="/fuel-tracker" element={<FuelTrackerPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<ProfileSettingsPage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/admin-dashboard" replace />} />
    </Routes>
  );
};
