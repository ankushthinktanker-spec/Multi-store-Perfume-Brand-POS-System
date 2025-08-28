import axios from 'axios'
import toast from 'react-hot-toast'

// Function to get the correct API base URL
const getApiBaseURL = () => {
  // In development, always use the proxy path
  if (import.meta.env.DEV) {
    return '/api';
  }
  return '/api';
};

// Create axios instance
const api = axios.create({
  baseURL: getApiBaseURL(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log('API: Making request to:', config.url, 'with method:', config.method)
    console.log('API: Request data:', config.data)
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
      console.log('API: Added authorization header')
    }
    return config
  },
  (error) => {
    console.error('API: Request interceptor error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.config.url, response.data)
    return response
  },
  async (error) => {
    console.error('API Error:', error.config?.url, error.response?.data)
    const originalRequest = error.config

    // Handle 401 errors (unauthorized)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem('refreshToken')
        if (refreshToken) {
          const response = await axios.post('/api/auth/refresh', {
            refreshToken,
          })

          const newToken = response.data.data.accessToken
          localStorage.setItem('token', newToken)

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${newToken}`
          return api(originalRequest)
        }
      } catch (refreshError) {
        // Refresh token failed, redirect to login
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
        window.location.href = '/auth/login'
        return Promise.reject(refreshError)
      }
    }

    // Handle other errors
    const message = error.response?.data?.message || 'An error occurred'
    
    // Don't show toast for 401 errors (handled above)
    if (error.response?.status !== 401) {
      toast.error(message)
    }

    return Promise.reject(error)
  }
)

// API endpoints
export const endpoints = {
  // Auth
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    profile: '/auth/me',
    changePassword: '/auth/change-password',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
  },
  
  // Users
  users: {
    list: '/users',
    create: '/users',
    update: (id) => `/users/${id}`,
    delete: (id) => `/users/${id}`,
    profile: '/users/profile',
  },
  
  // Stores
  stores: {
    list: '/stores',
    create: '/stores',
    update: (id) => `/stores/${id}`,
    delete: (id) => `/stores/${id}`,
    details: (id) => `/stores/${id}`,
  },
  
  // Products
  products: {
    list: '/products',
    create: '/products',
    update: (id) => `/products/${id}`,
    delete: (id) => `/products/${id}`,
    details: (id) => `/products/${id}`,
    search: '/products/search',
    categories: '/products/categories',
  },
  
  // Inventory
  inventory: {
    list: '/inventory',
    stockIn: '/inventory/stock-in',
    stockOut: '/inventory/stock-out',
    transfer: '/inventory/transfer',
    lowStock: '/inventory/low-stock',
    history: '/inventory/history',
  },
  
  // Sales
  sales: {
    list: '/sales',
    create: '/sales',
    update: (id) => `/sales/${id}`,
    delete: (id) => `/sales/${id}`,
    details: (id) => `/sales/${id}`,
    reports: '/sales/reports',
    stats: '/sales/stats',
  },
  
  // Customers
  customers: {
    list: '/customers',
    create: '/customers',
    update: (id) => `/customers/${id}`,
    delete: (id) => `/customers/${id}`,
    details: (id) => `/customers/${id}`,
    search: '/customers/search',
  },
  
  // Suppliers
  suppliers: {
    list: '/suppliers',
    create: '/suppliers',
    update: (id) => `/suppliers/${id}`,
    delete: (id) => `/suppliers/${id}`,
    details: (id) => `/suppliers/${id}`,
  },
  
  // Reports
  reports: {
    sales: '/reports/sales',
    inventory: '/reports/inventory',
    customers: '/reports/customers',
    products: '/reports/products',
    dashboard: '/reports/dashboard',
  },
}

// Generic API methods
export const apiService = {
  // GET request
  get: async (url, config = {}) => {
    const response = await api.get(url, config)
    return response.data
  },

  // POST request
  post: async (url, data = {}, config = {}) => {
    const response = await api.post(url, data, config)
    return response.data
  },

  // PUT request
  put: async (url, data = {}, config = {}) => {
    const response = await api.put(url, data, config)
    return response.data
  },

  // PATCH request
  patch: async (url, data = {}, config = {}) => {
    const response = await api.patch(url, data, config)
    return response.data
  },

  // DELETE request
  delete: async (url, config = {}) => {
    const response = await api.delete(url, config)
    return response.data
  },

  // File upload
  upload: async (url, formData, config = {}) => {
    const response = await api.post(url, formData, {
      ...config,
      headers: {
        ...config.headers,
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },
}

export default api 