import { apiService, endpoints } from './api';

export const inventoryService = {
  getInventory: async (params = {}) => apiService.get(endpoints.inventory.list, { params }),
  getLowStock: async (params = {}) => apiService.get(endpoints.inventory.lowStock, { params }),
  getHistory: async (params = {}) => apiService.get(endpoints.inventory.history, { params }),
  stockIn: async (data) => apiService.post(endpoints.inventory.stockIn, data),
  stockOut: async (data) => apiService.post(endpoints.inventory.stockOut, data),
  transfer: async (data) => apiService.post(endpoints.inventory.transfer, data),
}
