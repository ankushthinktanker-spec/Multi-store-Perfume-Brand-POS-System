import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import AdminDashboard from './AdminDashboard'
import ManagerDashboard from './ManagerDashboard'
import CashierDashboard from './CashierDashboard'

const Dashboard = () => {
  const { user } = useAuth()

  // Render role-specific dashboard
  const renderDashboard = () => {
    const userRole = user?.role?.toLowerCase?.() || user?.role || ''
    
    switch (userRole) {
      case 'admin':
        return <AdminDashboard />
      case 'store_manager':
        return <ManagerDashboard />
      case 'cashier':
        return <CashierDashboard />
      default:
        return <CashierDashboard />
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-700">
          Welcome back, {user?.fullName || user?.firstName} {user?.lastName}! Here's what's happening with your {user?.role === 'admin' ? 'system' : 'store'} today.
        </p>
      </div>
      
      {renderDashboard()}
    </div>
  )
}

export default Dashboard 