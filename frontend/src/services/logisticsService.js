import API from './api';

export const logisticsService = {
  getShipments: async (params = {}) => {
    const response = await API.get('/shipments/', { params });
    return response.data;
  },
  getShipmentById: async (id) => {
    const response = await API.get(`/shipments/${id}`);
    return response.data;
  },
  trackShipment: async (trackingNum) => {
    const response = await API.get(`/shipments/track/${trackingNum}`);
    return response.data;
  },
  createShipment: async (data) => {
    const response = await API.post('/shipments/', data);
    return response.data;
  },
  updateShipment: async (id, data) => {
    const response = await API.put(`/shipments/${id}`, data);
    return response.data;
  },

  // Routes & Trips
  getRoutes: async () => {
    const response = await API.get('/routes/');
    return response.data;
  },
  optimizeRoute: async (origin, destination, criteria = 'Fastest') => {
    const response = await API.post('/routes/optimize', { origin, destination, optimization_criteria: criteria });
    return response.data;
  },
  getTrips: async () => {
    const response = await API.get('/trips/');
    return response.data;
  },
  createTrip: async (data) => {
    const response = await API.post('/trips/', data);
    return response.data;
  },

  // Analytics Dashboards
  getAdminDashboard: async () => {
    const response = await API.get('/dashboard/admin');
    return response.data;
  },
  getFleetDashboard: async () => {
    const response = await API.get('/dashboard/fleet');
    return response.data;
  },
  getLogisticsDashboard: async () => {
    const response = await API.get('/dashboard/logistics');
    return response.data;
  },
  exportReport: async (reportType, fileFormat) => {
    const response = await API.post(`/reports/export?report_type=${reportType}&file_format=${fileFormat}`, {}, {
      responseType: 'blob'
    });
    return response;
  }
};
