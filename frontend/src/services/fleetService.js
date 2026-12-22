import API from './api';

export const fleetService = {
  getVehicles: async (params = {}) => {
    const response = await API.get('/vehicles/', { params });
    return response.data;
  },
  getVehicleById: async (id) => {
    const response = await API.get(`/vehicles/${id}`);
    return response.data;
  },
  createVehicle: async (data) => {
    const response = await API.post('/vehicles/', data);
    return response.data;
  },
  updateVehicle: async (id, data) => {
    const response = await API.put(`/vehicles/${id}`, data);
    return response.data;
  },
  deleteVehicle: async (id) => {
    const response = await API.delete(`/vehicles/${id}`);
    return response.data;
  },

  // Drivers
  getDrivers: async () => {
    const response = await API.get('/drivers/');
    return response.data;
  },
  createDriver: async (data) => {
    const response = await API.post('/drivers/', data);
    return response.data;
  },

  // Maintenance & Fuel
  getMaintenance: async () => {
    const response = await API.get('/maintenance/');
    return response.data;
  },
  scheduleMaintenance: async (data) => {
    const response = await API.post('/maintenance/', data);
    return response.data;
  },
  getFuelLogs: async () => {
    const response = await API.get('/fuel/');
    return response.data;
  },
  createFuelLog: async (data) => {
    const response = await API.post('/fuel/', data);
    return response.data;
  }
};
