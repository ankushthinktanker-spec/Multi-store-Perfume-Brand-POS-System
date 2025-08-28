import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

import { authService } from '../services/authService'

const AuthContext = createContext()

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  loading: true,
  permissions: {},
}

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
      }
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.accessToken,
        isAuthenticated: true,
        loading: false,
        permissions: action.payload.permissions,
      }
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        permissions: {},
      }
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        permissions: {},
      }
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload,
      }
    case 'UPDATE_PERMISSIONS':
      return {
        ...state,
        permissions: action.payload,
      }
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      }
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)
  const navigate = useNavigate()

  // Check if user is authenticated on app load
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token')
      
      if (token) {
        try {
          dispatch({ type: 'SET_LOADING', payload: true })
          
          // Mock authentication check - bypass API call
          if (token.startsWith('mock_token_')) {
            console.log('AuthContext: Found mock token, checking stored user data')
            // Extract user info from token or use stored user data
            const storedUser = localStorage.getItem('user')
            if (storedUser) {
              const user = JSON.parse(storedUser)
              console.log('AuthContext: Found stored user data:', user)
              dispatch({
                type: 'LOGIN_SUCCESS',
                payload: {
                  user: user,
                  accessToken: token,
                  permissions: user.permissions || [],
                },
              })
            } else {
              // If no stored user data, we can't determine the role, so logout
              console.error('No stored user data found for mock token')
              localStorage.removeItem('token')
              localStorage.removeItem('refreshToken')
              localStorage.removeItem('user')
              dispatch({ type: 'LOGIN_FAILURE' })
            }
          } else {
            // Try real API call for non-mock tokens
            const response = await authService.getProfile()
            
            // Validate user data before setting state
            if (response.data && response.data.user) {
              const user = response.data.user
              // Ensure user has an ID
              if (!user._id && !user.id) {
                console.error('User profile missing ID:', user)
                throw new Error('Invalid user profile data')
              }
              
              dispatch({
                type: 'LOGIN_SUCCESS',
                payload: {
                  user: user,
                  accessToken: token,
                  permissions: response.data.permissions || {},
                },
              })
            } else {
              throw new Error('Invalid profile response')
            }
          }
        } catch (error) {
          console.error('Auth check failed:', error)
          localStorage.removeItem('token')
          localStorage.removeItem('refreshToken')
          localStorage.removeItem('user')
          dispatch({ type: 'LOGIN_FAILURE' })
        }
      } else {
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    }

    checkAuth()
  }, [])

  // Debug authentication state changes
  useEffect(() => {
    console.log('AuthContext: Authentication state changed:', {
      isAuthenticated: state.isAuthenticated,
      user: state.user,
      loading: state.loading,
      token: state.token
    })
  }, [state.isAuthenticated, state.user, state.loading, state.token])

  const login = async (credentials) => {
    try {
      console.log('AuthContext: Mock login attempt with credentials:', credentials)
      dispatch({ type: 'LOGIN_START' })
      
      // Mock login - bypass API call
      const mockUsers = [
        {
          email: 'admin@perfumepos.com',
          password: 'admin123',
          role: 'admin',
          name: 'Admin User',
          store: { name: 'Main Store', code: 'MS001' }
        },
        {
          email: 'manager@perfumepos.com',
          password: 'manager123',
          role: 'store_manager',
          name: 'Store Manager',
          store: { name: 'Main Store', code: 'MS001' }
        },
        {
          email: 'cashier@perfumepos.com',
          password: 'cashier123',
          role: 'cashier',
          name: 'Cashier User',
          store: { name: 'Main Store', code: 'MS001' }
        }
      ];

      const mockUser = mockUsers.find(u => u.email === credentials.email && u.password === credentials.password);
      
      if (!mockUser) {
        throw new Error('Invalid email or password');
      }

      // Generate mock tokens
      const mockAccessToken = `mock_token_${Date.now()}`;
      const mockRefreshToken = `mock_refresh_${Date.now()}`;

      // Store tokens in localStorage
      localStorage.setItem('token', mockAccessToken);
      localStorage.setItem('refreshToken', mockRefreshToken);
      
      // Store user data in localStorage for persistence
      const userResponse = {
        _id: `mock_${mockUser.email}`,
        email: mockUser.email,
        name: mockUser.name,
        role: mockUser.role,
        store: mockUser.store,
        isActive: true,
        lastLogin: new Date(),
      };
      localStorage.setItem('user', JSON.stringify(userResponse));
      
      console.log('AuthContext: User data stored in localStorage:', userResponse)
      console.log('AuthContext: Mock login successful, dispatching LOGIN_SUCCESS')
      
      // Get mock permissions based on role
      const getMockPermissions = (role) => {
        switch (role) {
          case 'admin':
            return ['dashboard', 'stores', 'products', 'inventory', 'sales', 'customers', 'reports', 'users', 'settings', 'logs'];
          case 'store_manager':
            return ['dashboard', 'products', 'inventory', 'sales', 'customers', 'reports', 'settings'];
          case 'cashier':
            return ['dashboard', 'pos', 'products', 'inventory', 'sales', 'customers'];
          default:
            return [];
        }
      };

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          user: userResponse,
          accessToken: mockAccessToken,
          permissions: getMockPermissions(mockUser.role),
        },
      })
      
      console.log('AuthContext: State updated, current state:', {
        user: userResponse,
        token: mockAccessToken,
        permissions: getMockPermissions(mockUser.role)
      })
      
      console.log('AuthContext: Mock login successful, showing toast and navigating')
      toast.success('Login successful! (Mock Mode)')
      navigate('/dashboard')
      
      return { success: true }
    } catch (error) {
      console.error('AuthContext: Mock login error:', error)
      dispatch({ type: 'LOGIN_FAILURE' })
      
      const message = error.message || 'Login failed'
      console.log('AuthContext: Showing error toast with message:', message)
      toast.error(message)
      
      return { success: false, error: message }
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear localStorage
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('user')
      
      dispatch({ type: 'LOGOUT' })
      navigate('/auth/login')
      
      toast.success('Logged out successfully')
    }
  }

  const refreshToken = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (!refreshToken) {
        throw new Error('No refresh token')
      }
      
      const response = await authService.refreshToken(refreshToken)
      
      localStorage.setItem('token', response.data.accessToken)
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          user: state.user,
          accessToken: response.data.accessToken,
          permissions: response.data.permissions,
        },
      })
      
      return response.data.accessToken
    } catch (error) {
      console.error('Token refresh failed:', error)
      logout()
      throw error
    }
  }

  const updateProfile = async (userData) => {
    try {
      const response = await authService.updateProfile(userData)
      
      dispatch({
        type: 'UPDATE_USER',
        payload: response.data.user,
      })
      
      toast.success('Profile updated successfully')
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Profile update failed'
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const changePassword = async (passwordData) => {
    try {
      await authService.changePassword(passwordData)
      toast.success('Password changed successfully')
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Password change failed'
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const hasPermission = (module, action) => {
    if (!state.permissions) return false
    
    if (state.user?.role === 'admin') return true
    
    const modulePermissions = state.permissions[module]
    return modulePermissions && modulePermissions.includes(action)
  }

  const canAccess = (module, action = 'read') => {
    return hasPermission(module, action)
  }

  // Safe user access function to prevent _id errors
  const getSafeUser = () => {
    if (!state.user) return null
    return {
      ...state.user,
      _id: state.user._id || state.user.id || null,
      id: state.user.id || state.user._id || null
    }
  }

  // Safe user ID access
  const getUserId = () => {
    const user = getSafeUser()
    return user?._id || user?.id || null
  }

  const value = {
    user: getSafeUser(),
    userId: getUserId(),
    token: state.token,
    isAuthenticated: state.isAuthenticated,
    loading: state.loading,
    permissions: state.permissions,
    login,
    logout,
    refreshToken,
    updateProfile,
    changePassword,
    hasPermission,
    canAccess,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
} 