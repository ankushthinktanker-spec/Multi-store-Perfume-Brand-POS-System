import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

// Layout Components
import Layout from './components/layout/Layout'
import AuthLayout from './components/layout/AuthLayout'

// Auth Pages
import Login from './pages/auth/Login'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'

// Dashboard Pages
import Dashboard from './pages/dashboard/Dashboard'
import AdminDashboard from './pages/dashboard/AdminDashboard'
import POS from './pages/pos/POS'
import Products from './pages/products/Products'
import Inventory from './pages/inventory/Inventory'
import Sales from './pages/sales/Sales'
import Customers from './pages/customers/Customers'
import Reports from './pages/reports/Reports'
import Settings from './pages/settings/Settings'
import Stores from './pages/stores/Stores'
import UsersManagement from './pages/users/Users'
import Logs from './pages/logs/Logs'

// Cashier Routes
import CashierProducts from './routes/cashier/products'

// Protected Route Component
import ProtectedRoute from './components/auth/ProtectedRoute'

// Context
import { useAuth } from './contexts/AuthContext'

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <>
      <Helmet>
        <title>Perfume POS System</title>
        <meta name="description" content="Multi-store Perfume Brand POS System" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>

      <Routes>
        {/* Public Routes */}
        <Route path="/auth" element={<AuthLayout />}>
          <Route index element={<Navigate to="/auth/login" replace />} />
          <Route path="login" element={<Login />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="reset-password" element={<ResetPassword />} />
        </Route>

        {/* Protected Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
                    <Route path="stores" element={<Stores />} />
          <Route path="products" element={<Products />} />
          <Route path="pos" element={<POS />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="sales" element={<Sales />} />
          <Route path="customers" element={<Customers />} />
          <Route path="reports" element={<Reports />} />
          <Route path="users" element={<UsersManagement />} />
          <Route path="settings" element={<Settings />} />
          <Route path="logs" element={<Logs />} />
          
          {/* Cashier Routes */}
          <Route path="cashier/products" element={<CashierProducts />} />
        </Route>

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App 