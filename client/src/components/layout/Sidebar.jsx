import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Home,
  Store,
  Package,
  Box,
  ShoppingCart,
  DollarSign,
  Users,
  User,
  FileText,
  Settings,
  Activity,
  Menu,
  X
} from 'lucide-react'

const Sidebar = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = [
      { id: 'dashboard', name: 'Dashboard', icon: Home, path: '/dashboard' },
      { id: 'pos', name: 'POS', icon: ShoppingCart, path: '/pos' },
      { id: 'products', name: 'Products', icon: Package, path: '/products' },
      { id: 'inventory', name: 'Inventory', icon: Box, path: '/inventory' },
      { id: 'sales', name: 'Sales', icon: DollarSign, path: '/sales' },
      { id: 'customers', name: 'Customers', icon: Users, path: '/customers' },
    ]

    // Admin gets access to everything
    if (user?.role === 'admin') {
      return [
        ...baseItems,
        { id: 'stores', name: 'Stores', icon: Store, path: '/stores' },
        { id: 'users', name: 'Users', icon: User, path: '/users' },
        { id: 'reports', name: 'Reports', icon: FileText, path: '/reports' },
        { id: 'settings', name: 'Settings', icon: Settings, path: '/settings' },
        { id: 'logs', name: 'Logs', icon: Activity, path: '/logs' },
      ]
    }

    // Store manager gets most access but not system-wide features
    if (user?.role === 'store_manager') {
      return [
        ...baseItems,
        { id: 'reports', name: 'Reports', icon: FileText, path: '/reports' },
        { id: 'settings', name: 'Settings', icon: Settings, path: '/settings' },
      ]
    }

    // Cashier gets limited access
    return baseItems
  }

  const navigationItems = getNavigationItems()

  const handleNavigation = (path) => {
    navigate(path)
    setSidebarOpen(false)
  }

  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 flex z-40 md:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 flex items-center px-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {user?.role === 'admin' ? 'Admin Dashboard' : 
                 user?.role === 'store_manager' ? 'Store Manager' : 'Cashier Dashboard'}
              </h2>
            </div>
            <nav className="mt-5 px-2 space-y-1">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.path)}
                  className={`group flex items-center w-full px-2 py-2 text-base font-medium rounded-md transition-colors ${
                    isActive(item.path)
                      ? 'bg-blue-100 text-blue-900'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon className="mr-4 h-6 w-6" />
                  {item.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-0 flex-1 border-r border-gray-200 bg-white">
            <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
              <div className="flex items-center flex-shrink-0 px-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {user?.role === 'admin' ? 'Admin Dashboard' : 
                   user?.role === 'store_manager' ? 'Store Manager' : 'Cashier Dashboard'}
                </h2>
              </div>
              <nav className="mt-5 flex-1 px-2 space-y-1">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.path)}
                    className={`group flex items-center w-full px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive(item.path)
                        ? 'bg-blue-100 text-blue-900'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </button>
                ))}
              </nav>
            </div>
            
            {/* User profile section */}
            <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center">
                    <User className="text-white text-sm" />
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {user?.role?.replace('_', ' ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu button */}
      <div className="md:hidden">
        <button
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </>
  )
}

export default Sidebar
