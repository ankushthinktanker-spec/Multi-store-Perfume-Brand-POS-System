import { apiService, endpoints } from './api'

export const authService = {
  // Login user
  login: async (credentials) => {
    console.log('authService: Making login API call to:', endpoints.auth.login)
    console.log('authService: Credentials:', credentials)
    const response = await apiService.post(endpoints.auth.login, credentials)
    console.log('authService: API response received:', response)
    return response
  },

  // Logout user
  logout: async () => {
    return apiService.post(endpoints.auth.logout)
  },

  // Refresh access token
  refreshToken: async (refreshToken) => {
    return apiService.post(endpoints.auth.refresh, { refreshToken })
  },

  // Get user profile
  getProfile: async () => {
    return apiService.get(endpoints.auth.profile)
  },

  // Change password
  changePassword: async (passwordData) => {
    return apiService.post(endpoints.auth.changePassword, passwordData)
  },

  // Forgot password
  forgotPassword: async (email) => {
    return apiService.post(endpoints.auth.forgotPassword, { email })
  },

  // Reset password
  resetPassword: async (token, newPassword) => {
    return apiService.post(endpoints.auth.resetPassword, { token, newPassword })
  },

  // Update profile
  updateProfile: async (userData) => {
    return apiService.put(endpoints.users.profile, userData)
  },
} 