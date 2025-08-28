import { apiService, endpoints } from './api'

export const salesService = {
  getSales: async (params = {}) => apiService.get(endpoints.sales.list, { params }),
  getSaleById: async (id) => apiService.get(endpoints.sales.details(id)),
  createSale: async (data) => apiService.post(endpoints.sales.create, data),
  updateSale: async (id, data) => apiService.put(endpoints.sales.update(id), data),
  deleteSale: async (id) => apiService.delete(endpoints.sales.delete(id)),
  getSalesStats: async (params = {}) => apiService.get(endpoints.sales.stats, { params }),
  getSalesReports: async (params = {}) => apiService.get(endpoints.sales.reports, { params }),
}
