import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  Users,
  Store,
  Calendar,
  Download
} from 'lucide-react'

const ManagerReports = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [periodFilter, setPeriodFilter] = useState('week')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const periods = ['today', 'week', 'month', 'quarter', 'year']
  const categories = ['all', 'Men', 'Women', 'Unisex', 'Limited Edition', 'Seasonal']

  // Mock data for store-specific reports
  const mockData = {
    overview: {
      totalSales: 12450,
      totalOrders: 89,
      avgOrderValue: 139.89,
      topCategory: 'Women',
      topProduct: 'Chanel N°5',
      customerCount: 67
    },
    sales: {
      daily: [1200, 1350, 980, 1450, 1100, 1600, 1400],
      categories: [
        { name: 'Women', value: 45, color: 'bg-pink-500' },
        { name: 'Men', value: 30, color: 'bg-blue-500' },
        { name: 'Unisex', value: 25, color: 'bg-purple-500' }
      ]
    },
    inventory: {
      totalItems: 156,
      lowStock: 8,
      outOfStock: 3,
      totalValue: 23450
    }
  }

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Sales</p>
              <p className="text-2xl font-bold text-gray-900">${mockData.overview.totalSales.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">+12% from last period</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.overview.totalOrders}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">+8% from last period</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-gray-900">${mockData.overview.avgOrderValue}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">+5% from last period</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Top Category:</span>
              <span className="text-sm font-medium text-gray-900">{mockData.overview.topCategory}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Top Product:</span>
              <span className="text-sm font-medium text-gray-900">{mockData.overview.topProduct}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Customers:</span>
              <span className="text-sm font-medium text-gray-900">{mockData.overview.customerCount}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Download className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-900">Export Sales Report</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-gray-900">View Low Stock Items</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-900">Customer Analysis</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSalesAnalytics = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales by Category</h3>
        <div className="space-y-3">
          {mockData.sales.categories.map((category, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-900">{category.name}</span>
              <div className="flex items-center gap-3">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${category.color}`}
                    style={{ width: `${category.value}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">{category.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Sales Trend</h3>
        <div className="flex items-end justify-between h-32">
          {mockData.sales.daily.map((value, index) => (
            <div key={index} className="flex flex-col items-center">
              <div 
                className="w-8 bg-blue-500 rounded-t"
                style={{ height: `${(value / 1600) * 100}%` }}
              ></div>
              <span className="text-xs text-gray-500 mt-2">${value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderInventoryReports = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Items:</span>
              <span className="text-lg font-semibold text-gray-900">{mockData.inventory.totalItems}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Low Stock:</span>
              <span className="text-lg font-semibold text-yellow-600">{mockData.inventory.lowStock}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Out of Stock:</span>
              <span className="text-lg font-semibold text-red-600">{mockData.inventory.outOfStock}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Value:</span>
              <span className="text-lg font-semibold text-green-600">${mockData.inventory.totalValue.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Alerts</h3>
          <div className="space-y-3">
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-yellow-600" />
                <span className="text-sm text-yellow-800">3 items need restocking</span>
              </div>
            </div>
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-red-600" />
                <span className="text-sm text-red-800">2 items out of stock</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCustomerInsights = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{mockData.overview.customerCount}</div>
            <div className="text-sm text-gray-600">Total Customers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">23</div>
            <div className="text-sm text-gray-600">New This Month</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">4.2</div>
            <div className="text-sm text-gray-600">Avg Rating</div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Segments</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">VIP Customers</span>
            <span className="text-sm text-gray-600">12 customers</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">Regular Customers</span>
            <span className="text-sm text-gray-600">35 customers</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">New Customers</span>
            <span className="text-sm text-gray-600">20 customers</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Store Reports & Analytics</h1>
        <p className="text-gray-600">Analytics and insights for {user?.store || 'your store'}</p>
      </div>

      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-center gap-3">
          <Store className="h-6 w-6 text-blue-600" />
          <div>
            <h3 className="font-medium text-blue-900">Store: {user?.store || 'Main Store'}</h3>
            <p className="text-sm text-blue-700">All reports are filtered to show data only from your assigned store</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('sales')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'sales'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Sales Analytics
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'inventory'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Inventory Reports
            </button>
            <button
              onClick={() => setActiveTab('customers')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'customers'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Customer Insights
            </button>
          </div>

          <div className="flex gap-3">
            <select
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {periods.map(period => (
                <option key={period} value={period}>
                  {period === 'today' ? 'Today' :
                   period === 'week' ? 'This Week' :
                   period === 'month' ? 'This Month' :
                   period === 'quarter' ? 'This Quarter' :
                   period === 'year' ? 'This Year' : period}
                </option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>

            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        <div className="min-h-[400px]">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'sales' && renderSalesAnalytics()}
          {activeTab === 'inventory' && renderInventoryReports()}
          {activeTab === 'customers' && renderCustomerInsights()}
        </div>
      </div>
    </div>
  )
}

export default ManagerReports
