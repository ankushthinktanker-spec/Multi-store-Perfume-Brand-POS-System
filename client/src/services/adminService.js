import api from './api'

// Dashboard Stats
export const getDashboardStats = () => {
  return api.get('/admin/dashboard/stats')
}

// Store Management
export const getStores = () => {
  return api.get('/admin/stores')
}

export const createStore = (storeData) => {
  return api.post('/admin/stores', storeData)
}

export const updateStore = (id, storeData) => {
  return api.put(`/admin/stores/${id}`, storeData)
}

export const deleteStore = (id) => {
  return api.delete(`/admin/stores/${id}`)
}

// User Management
export const getUsers = () => {
  return api.get('/admin/users')
}

export const createUser = (userData) => {
  return api.post('/admin/users', userData)
}

export const updateUser = (id, userData) => {
  return api.put(`/admin/users/${id}`, userData)
}

export const deleteUser = (id) => {
  return api.delete(`/admin/users/${id}`)
}

// Product Management
export const getProducts = () => {
  return api.get('/admin/products')
}

export const createProduct = (productData) => {
  return api.post('/admin/products', productData)
}

export const updateProduct = (id, productData) => {
  return api.put(`/admin/products/${id}`, productData)
}

export const deleteProduct = (id) => {
  return api.delete(`/admin/products/${id}`)
}

// Inventory Management
export const getLowStockProducts = () => {
  return api.get('/admin/inventory/low-stock')
}

export const stockIn = (stockData) => {
  return api.post('/admin/inventory/stock-in', stockData)
}

export const stockOut = (stockData) => {
  return api.post('/admin/inventory/stock-out', stockData)
}

// Reports
export const getSalesReport = (startDate, endDate) => {
  return api.get('/admin/reports/sales', {
    params: { startDate, endDate }
  })
}

export const getInventoryReport = () => {
  return api.get('/admin/reports/inventory')
}

// Settings
export const getSettings = () => {
  return api.get('/admin/settings')
}

export const updateSettings = (settingsData) => {
  return api.put('/admin/settings', settingsData)
}

// Logs
export const getLogs = () => {
  return api.get('/admin/logs')
}

// Export functions for reports
export const exportSalesReport = (startDate, endDate) => {
  return api.get('/admin/reports/sales/export', {
    params: { startDate, endDate },
    responseType: 'blob'
  })
}

export const exportInventoryReport = () => {
  return api.get('/admin/reports/inventory/export', {
    responseType: 'blob'
  })
} 