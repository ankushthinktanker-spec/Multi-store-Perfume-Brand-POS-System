import { apiService, endpoints } from "./api"

export const customerService = {
  getCustomers: async (params = {}) => apiService.get(endpoints.customers.list, { params }),
  getCustomerById: async (id) => apiService.get(endpoints.customers.details(id)),
  createCustomer: async (data) => apiService.post(endpoints.customers.create, data),
  updateCustomer: async (id, data) => apiService.put(endpoints.customers.update(id), data),
  deleteCustomer: async (id) => apiService.delete(endpoints.customers.delete(id)),
  searchCustomers: async (params = {}) => apiService.get(endpoints.customers.search, { params }),
}
