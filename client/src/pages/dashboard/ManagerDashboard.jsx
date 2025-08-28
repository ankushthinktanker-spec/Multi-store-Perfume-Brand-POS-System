import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useLocation, useNavigate } from 'react-router-dom'
import ManagerProducts from '../manager/ManagerProducts'
import ManagerInventory from '../manager/ManagerInventory'
import ManagerSales from '../manager/ManagerSales'
import ManagerReports from '../manager/ManagerReports'
import StockAlerts from '../../components/manager/StockAlerts'
import QuickActions from '../../components/manager/QuickActions'
import CustomerInsights from '../../components/manager/CustomerInsights'
import ManagerPOS from '../../components/manager/ManagerPOS'

const ManagerDashboard = () => {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const getCurrentTab = () => {
    const path = location.pathname
    if (path === '/dashboard') return 'dashboard'
    if (path === '/products') return 'products'
    if (path === '/inventory') return 'inventory'
    if (path === '/sales') return 'sales'
    if (path === '/customers') return 'customers'
    if (path === '/pos') return 'pos'
    if (path === '/reports') return 'reports'
    return 'dashboard'
  }
  const activeTab = getCurrentTab()

  const renderDashboard = () => (
    <div className="p-2 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome, Store Manager</h1>
        <p className="text-gray-600 text-sm">You have 45+ Orders, Today</p>
      </div>

      {/* Stock Alerts Component */}
      <StockAlerts />

      {/* Quick Actions Panel */}
      <QuickActions />

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 text-lg">💰</span>
            </div>
            <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+15%</span>
          </div>
          <h3 className="text-gray-500 text-xs font-medium">Store Sales</h3>
          <p className="text-xl font-bold text-gray-800">$24,000</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 text-lg">📦</span>
            </div>
            <span className="text-blue-600 text-xs font-medium bg-blue-100 px-2 py-1 rounded-full">+8%</span>
          </div>
          <h3 className="text-gray-500 text-xs font-medium">Products Sold</h3>
          <p className="text-xl font-bold text-gray-800">156</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-red-600 text-lg">⚠️</span>
            </div>
            <span className="text-red-600 text-xs font-medium bg-red-100 px-2 py-1 rounded-full">-12%</span>
          </div>
          <h3 className="text-gray-500 text-xs font-medium">Low Stock Items</h3>
          <p className="text-xl font-bold text-gray-800">8</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600 text-lg">👥</span>
            </div>
            <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+5%</span>
          </div>
          <h3 className="text-gray-500 text-xs font-medium">Staff Members</h3>
          <p className="text-xl font-bold text-gray-800">6</p>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-800">Inventory Value</h3>
            <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+18% vs Last Month</span>
          </div>
          <p className="text-xl font-bold text-gray-800 mb-2">$125,000</p>
          <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View Details</button>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-800">Customer Satisfaction</h3>
            <div className="w-6 h-6 bg-yellow-100 rounded-md flex items-center justify-center">
              <span className="text-yellow-600 text-xs">⭐</span>
            </div>
          </div>
          <p className="text-xl font-bold text-gray-800 mb-2">4.8/5.0</p>
          <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View Reviews</button>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-800">Store Performance</h3>
            <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+22% vs Last Month</span>
          </div>
          <p className="text-xl font-bold text-gray-800 mb-2">Excellent</p>
          <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View Details</button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-3 rounded-xl shadow-md mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-800">Recent Orders</h3>
          <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View All</button>
        </div>
        <div className="space-y-2">
          {[
            { order: '#ORD001', customer: 'Alice Johnson', total: '$180', status: 'Completed' },
            { order: '#ORD002', customer: 'Bob Smith', total: '$95', status: 'Processing' },
            { order: '#ORD003', customer: 'Carol Davis', total: '$250', status: 'Shipped' },
            { order: '#ORD004', customer: 'David Wilson', total: '$120', status: 'Completed' },
            { order: '#ORD005', customer: 'Eva Brown', total: '$85', status: 'Processing' }
          ].map((order, index) => (
            <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-gray-200 rounded-md flex items-center justify-center">
                <span className="text-gray-500 text-xs">📋</span>
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-800">{order.order}</p>
                <p className="text-xs text-gray-500">{order.customer} • {order.total}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                order.status === 'Completed' ? 'bg-green-100 text-green-600' :
                order.status === 'Processing' ? 'bg-purple-100 text-purple-600' :
                'bg-blue-100 text-blue-600'
              }`}>
                {order.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Inventory Alerts */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Inventory Alerts</h3>
            <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View All</button>
          </div>
          <div className="space-y-2">
            {[
              { product: 'Tom Ford Tobacco Vanille', stock: '2 left', action: 'Reorder', priority: 'High' },
              { product: 'Jo Malone Wood Sage', stock: '1 left', action: 'Reorder', priority: 'High' },
              { product: 'Bleu de Chanel', stock: '3 left', action: 'Reorder', priority: 'Medium' },
              { product: 'Dior Sauvage', stock: '5 left', action: 'Monitor', priority: 'Low' }
            ].map((alert, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs font-medium text-gray-800">{alert.product}</p>
                  <p className="text-xs text-red-600">Only {alert.stock}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    alert.priority === 'High' ? 'bg-red-100 text-red-600' :
                    alert.priority === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    {alert.priority}
                  </span>
                  <button className="text-indigo-600 hover:text-indigo-700 text-xs font-medium">
                    {alert.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Activity */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Staff Activity</h3>
            <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View All</button>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Cashier User', activity: 'Processing sales', time: '2 min ago', status: 'Active' },
              { name: 'John Smith', activity: 'Customer service', time: '5 min ago', status: 'Active' },
              { name: 'Sarah Johnson', activity: 'Inventory check', time: '10 min ago', status: 'Active' },
              { name: 'Mike Wilson', activity: 'Break time', time: '15 min ago', status: 'Break' }
            ].map((staff, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-indigo-600 text-xs font-medium">
                    {staff.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-800">{staff.name}</p>
                  <p className="text-xs text-gray-500">{staff.activity} • {staff.time}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  staff.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {staff.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  // Render different components based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard()
      case 'products':
        return <ManagerProducts />
      case 'inventory':
        return <ManagerInventory />
      case 'sales':
        return <ManagerSales />
      case 'customers':
        return <CustomerInsights />
      case 'pos':
        return <ManagerPOS />
      case 'reports':
        return <ManagerReports />
      default:
        return renderDashboard()
    }
  }

  return (
    <div className="w-full">
      {renderContent()}
    </div>
  )
}

export default ManagerDashboard 