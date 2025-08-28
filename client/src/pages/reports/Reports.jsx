import React, { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Package,
  Calendar,
  Download,
  RefreshCw,
  Filter,
  BarChart3,
  PieChart,
  Activity,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('1M')
  const [selectedStore, setSelectedStore] = useState('All Stores')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [currentTab, setCurrentTab] = useState('overview')

  const periods = ['1D', '1W', '1M', '3M', '6M', '1Y']
  const stores = ['All Stores', 'Downtown Perfume Store', 'Mall Perfume Boutique', 'Airport Duty Free']
  const categories = ['All Categories', 'Floral', 'Oriental', 'Woody', 'Fresh', 'Citrus', 'Masculine', 'Feminine', 'Unisex']

  // Mock data for reports
  const mockData = {
    overview: {
      totalSales: 125847.50,
      totalOrders: 1247,
      totalCustomers: 892,
      totalProducts: 156,
      salesGrowth: 12.5,
      ordersGrowth: 8.3,
      customersGrowth: 15.7,
      productsGrowth: 5.2
    },
    sales: {
      daily: [12500, 13200, 11800, 14500, 13800, 15200, 14100],
      weekly: [85000, 92000, 88000, 95000, 102000, 98000, 105000],
      monthly: [320000, 345000, 310000, 365000, 380000, 395000, 410000],
      categories: [
        { name: 'Floral', value: 35, growth: 8.5 },
        { name: 'Oriental', value: 28, growth: 12.3 },
        { name: 'Woody', value: 22, growth: 6.7 },
        { name: 'Fresh', value: 15, growth: 15.2 }
      ]
    },
    inventory: {
      lowStock: 23,
      outOfStock: 8,
      totalValue: 456789.00,
      turnoverRate: 4.2,
      topProducts: [
        { name: 'Chanel N°5', sku: 'CH001', stock: 15, threshold: 20, value: 1250.00 },
        { name: 'Dior J\'adore', sku: 'DI001', stock: 8, threshold: 25, value: 980.00 },
        { name: 'Tom Ford Black Orchid', sku: 'TF001', stock: 12, threshold: 18, value: 1450.00 }
      ]
    },
    customers: {
      total: 892,
      new: 45,
      returning: 847,
      vip: 89,
      averageOrderValue: 101.25,
      customerSegments: [
        { segment: 'VIP', count: 89, percentage: 10 },
        { segment: 'Regular', count: 623, percentage: 70 },
        { segment: 'Occasional', count: 180, percentage: 20 }
      ]
    }
  }

  const getGrowthColor = (growth) => {
    return growth >= 0 ? 'text-green-600' : 'text-red-600'
  }

  const getGrowthIcon = (growth) => {
    return growth >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />
  }

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Sales</p>
              <p className="text-3xl font-bold">${mockData.overview.totalSales.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(mockData.overview.salesGrowth)}
                <span className="text-blue-100 text-sm ml-1">
                  {mockData.overview.salesGrowth}% from last period
                </span>
              </div>
            </div>
            <DollarSign className="h-12 w-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Total Orders</p>
              <p className="text-3xl font-bold">{mockData.overview.totalOrders.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(mockData.overview.ordersGrowth)}
                <span className="text-green-100 text-sm ml-1">
                  {mockData.overview.ordersGrowth}% from last period
                </span>
              </div>
            </div>
            <ShoppingBag className="h-12 w-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Total Customers</p>
              <p className="text-3xl font-bold">{mockData.overview.totalCustomers.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(mockData.overview.customersGrowth)}
                <span className="text-purple-100 text-sm ml-1">
                  {mockData.overview.customersGrowth}% from last period
                </span>
              </div>
            </div>
            <Users className="h-12 w-12 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">Total Products</p>
              <p className="text-3xl font-bold">{mockData.overview.totalProducts}</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(mockData.overview.productsGrowth)}
                <span className="text-orange-100 text-sm ml-1">
                  {mockData.overview.productsGrowth}% from last period
                </span>
              </div>
            </div>
            <Package className="h-12 w-12 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Sales Trend Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Sales Trend</h3>
          <div className="flex items-center gap-2">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {periods.map(period => (
                <option key={period} value={period}>{period}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Sales trend chart will be displayed here</p>
            <p className="text-sm text-gray-500">Showing data for {selectedPeriod}</p>
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Performance</h3>
          <div className="space-y-4">
            {mockData.sales.categories.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    index === 0 ? 'bg-blue-500' : 
                    index === 1 ? 'bg-green-500' : 
                    index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                  }`} />
                  <span className="text-sm font-medium text-gray-900">{category.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">{category.value}%</span>
                  <div className={`flex items-center ${getGrowthColor(category.growth)}`}>
                    {getGrowthIcon(category.growth)}
                    <span className="text-sm ml-1">{category.growth}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Segments</h3>
          <div className="space-y-4">
            {mockData.customers.customerSegments.map((segment, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    index === 0 ? 'bg-purple-500' : 
                    index === 1 ? 'bg-blue-500' : 'bg-green-500'
                  }`} />
                  <span className="text-sm font-medium text-gray-900">{segment.segment}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">{segment.count}</span>
                  <span className="text-sm text-gray-500">{segment.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderSalesTab = () => (
    <div className="space-y-6">
      {/* Sales Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {periods.map(period => (
                <option key={period} value={period}>{period}</option>
              ))}
            </select>
            <select
              value={selectedStore}
              onChange={(e) => setSelectedStore(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {stores.map(store => (
                <option key={store} value={store}>{store}</option>
              ))}
            </select>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="h-5 w-5" />
              Export Report
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <RefreshCw className="h-5 w-5" />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Sales Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Analysis</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Gross Revenue</span>
              <span className="text-lg font-semibold text-gray-900">${mockData.overview.totalSales.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Net Revenue</span>
              <span className="text-lg font-semibold text-gray-900">${(mockData.overview.totalSales * 0.85).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Profit Margin</span>
              <span className="text-lg font-semibold text-green-600">15%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Orders</span>
              <span className="text-lg font-semibold text-gray-900">{mockData.overview.totalOrders.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Avg. Order Value</span>
              <span className="text-lg font-semibold text-gray-900">${(mockData.overview.totalSales / mockData.overview.totalOrders).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Conversion Rate</span>
              <span className="text-lg font-semibold text-blue-600">3.2%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Growth Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Sales Growth</span>
              <div className={`flex items-center ${getGrowthColor(mockData.overview.salesGrowth)}`}>
                {getGrowthIcon(mockData.overview.salesGrowth)}
                <span className="text-lg font-semibold ml-1">{mockData.overview.salesGrowth}%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Customer Growth</span>
              <div className={`flex items-center ${getGrowthColor(mockData.overview.customersGrowth)}`}>
                {getGrowthIcon(mockData.overview.customersGrowth)}
                <span className="text-lg font-semibold ml-1">{mockData.overview.customersGrowth}%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Market Share</span>
              <span className="text-lg font-semibold text-gray-900">12.5%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sales Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Sales Performance Over Time</h3>
        <div className="h-80 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Advanced sales analytics chart will be displayed here</p>
            <p className="text-sm text-gray-500">Period: {selectedPeriod} | Store: {selectedStore}</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderInventoryTab = () => (
    <div className="space-y-6">
      {/* Inventory Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
              <p className="text-2xl font-bold text-orange-600">{mockData.inventory.lowStock}</p>
            </div>
            <Package className="h-8 w-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Out of Stock</p>
              <p className="text-2xl font-bold text-red-600">{mockData.inventory.outOfStock}</p>
            </div>
            <Package className="h-8 w-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-green-600">${mockData.inventory.totalValue.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Turnover Rate</p>
              <p className="text-2xl font-bold text-blue-600">{mockData.inventory.turnoverRate}x</p>
            </div>
            <Activity className="h-8 w-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Low Stock Alerts</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Threshold</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockData.inventory.topProducts.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.sku}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.stock}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.threshold}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${product.value.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      product.stock <= product.threshold ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {product.stock <= product.threshold ? 'Critical' : 'Low Stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inventory Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Inventory Distribution</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <PieChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Inventory distribution chart will be displayed here</p>
            <p className="text-sm text-gray-500">Showing stock levels by category and store</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCustomersTab = () => (
    <div className="space-y-6">
      {/* Customer Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-blue-600">{mockData.customers.total}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">New Customers</p>
              <p className="text-2xl font-bold text-green-600">{mockData.customers.new}</p>
            </div>
            <Users className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">VIP Customers</p>
              <p className="text-2xl font-bold text-purple-600">{mockData.customers.vip}</p>
            </div>
            <Target className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Order Value</p>
              <p className="text-2xl font-bold text-orange-600">${mockData.customers.averageOrderValue}</p>
            </div>
            <DollarSign className="h-8 w-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Customer Segments Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Customer Segmentation</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <PieChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Customer segmentation chart will be displayed here</p>
            <p className="text-sm text-gray-500">VIP: {mockData.customers.vip}, Regular: {mockData.customers.customerSegments[1].count}, Occasional: {mockData.customers.customerSegments[2].count}</p>
          </div>
        </div>
      </div>

      {/* Customer Growth */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Customer Growth Trend</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Customer growth trend chart will be displayed here</p>
            <p className="text-sm text-gray-500">Showing new vs returning customer trends</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600">Comprehensive insights and performance metrics for your perfume business</p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {[
              { id: 'overview', name: 'Overview', icon: BarChart3 },
              { id: 'sales', name: 'Sales Analytics', icon: TrendingUp },
              { id: 'inventory', name: 'Inventory Reports', icon: Package },
              { id: 'customers', name: 'Customer Insights', icon: Users }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                    currentTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {tab.name}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[600px]">
        {currentTab === 'overview' && renderOverviewTab()}
        {currentTab === 'sales' && renderSalesTab()}
        {currentTab === 'inventory' && renderInventoryTab()}
        {currentTab === 'customers' && renderCustomersTab()}
      </div>
    </div>
  )
}

export default Reports 