import React, { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Package,
  Star,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  RefreshCw,
  BarChart3,
  Calendar,
  Target
} from 'lucide-react'

const CashierDashboardEnhanced = () => {
  const [timeRange, setTimeRange] = useState('today')
  const [isLoading, setIsLoading] = useState(false)

  // Mock data for enhanced dashboard
  const dashboardData = {
    today: {
      sales: 2450,
      salesChange: 12,
      items: 23,
      itemsChange: 8,
      customers: 18,
      customersChange: 15,
      transactions: 15,
      transactionsChange: 5,
      avgTransaction: 136.11,
      avgTransactionChange: 8,
      productsScanned: 156,
      returnRate: 2.3,
      returnRateChange: -5
    },
    week: {
      sales: 15800,
      salesChange: 18,
      items: 145,
      itemsChange: 22,
      customers: 89,
      customersChange: 25,
      transactions: 89,
      transactionsChange: 18,
      avgTransaction: 177.53,
      avgTransactionChange: 12,
      productsScanned: 892,
      returnRate: 1.8,
      returnRateChange: -12
    },
    month: {
      sales: 62400,
      salesChange: 25,
      items: 567,
      itemsChange: 31,
      customers: 234,
      customersChange: 42,
      transactions: 234,
      transactionsChange: 25,
      avgTransaction: 266.67,
      avgTransactionChange: 18,
      productsScanned: 3245,
      returnRate: 1.5,
      returnRateChange: -18
    }
  }

  const currentData = dashboardData[timeRange]

  const recentSales = [
    { id: 1, product: 'Chanel N°5', quantity: '2 units', total: '$180.00', time: '2 min ago', status: 'completed' },
    { id: 2, product: 'Dior Sauvage', quantity: '1 unit', total: '$95.00', time: '5 min ago', status: 'completed' },
    { id: 3, product: 'YSL Black Opium', quantity: '3 units', total: '$120.00', time: '8 min ago', status: 'completed' },
    { id: 4, product: 'Tom Ford Tobacco Vanille', quantity: '1 unit', total: '$250.00', time: '12 min ago', status: 'completed' },
    { id: 5, product: 'Jo Malone Wood Sage', quantity: '2 units', total: '$85.00', time: '15 min ago', status: 'completed' }
  ]

  const popularProducts = [
    { name: 'Chanel N°5', sales: '8 units', revenue: '$1,440', trend: 'up', change: '+15%' },
    { name: 'Dior Sauvage', sales: '6 units', revenue: '$570', trend: 'up', change: '+8%' },
    { name: 'YSL Black Opium', sales: '5 units', revenue: '$600', trend: 'up', change: '+12%' },
    { name: 'Tom Ford Tobacco Vanille', sales: '3 units', revenue: '$750', trend: 'down', change: '-5%' },
    { name: 'Jo Malone Wood Sage', sales: '4 units', revenue: '$340', trend: 'up', change: '+20%' }
  ]

  const customerInsights = [
    { customer: 'Alice Johnson', visit: '3rd time', preference: 'Luxury fragrances', total: '$450', status: 'VIP' },
    { customer: 'Bob Smith', visit: '1st time', preference: 'Men\'s cologne', total: '$95', status: 'New' },
    { customer: 'Carol Davis', visit: '5th time', preference: 'Gift sets', total: '$320', status: 'VIP' },
    { customer: 'David Wilson', visit: '2nd time', preference: 'Unisex scents', total: '$180', status: 'Regular' },
    { customer: 'Eva Brown', visit: '4th time', preference: 'Limited editions', total: '$280', status: 'Regular' }
  ]

  const performanceMetrics = [
    { metric: 'Sales Target', current: 2450, target: 3000, unit: '$', color: 'blue' },
    { metric: 'Customer Goal', current: 18, target: 25, unit: '', color: 'green' },
    { metric: 'Product Scans', current: 156, target: 200, unit: '', color: 'purple' },
    { metric: 'Return Rate', current: 2.3, target: 2.0, unit: '%', color: 'red' }
  ]

  const getTrendIcon = (change) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-600" />
    return <TrendingUp className="h-4 w-4 text-gray-600" />
  }

  const getTrendColor = (change) => {
    if (change > 0) return 'text-green-600'
    if (change < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'VIP':
        return 'bg-purple-100 text-purple-800'
      case 'Regular':
        return 'bg-blue-100 text-blue-800'
      case 'New':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPerformanceColor = (color) => {
    switch (color) {
      case 'blue': return 'bg-blue-500'
      case 'green': return 'bg-green-500'
      case 'purple': return 'bg-purple-500'
      case 'red': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const refreshData = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Enhanced Cashier Dashboard</h1>
            <p className="text-gray-600">Professional performance monitoring and insights</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            <button
              onClick={refreshData}
              disabled={isLoading}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-green-400 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
            <div className="flex items-center gap-1">
              {getTrendIcon(currentData.salesChange)}
              <span className="text-sm font-medium">{currentData.salesChange > 0 ? '+' : ''}{currentData.salesChange}%</span>
            </div>
          </div>
          <h3 className="text-green-100 text-sm font-medium">Total Sales</h3>
          <p className="text-3xl font-bold">${currentData.sales.toLocaleString()}</p>
          <p className="text-green-100 text-sm">vs previous period</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <div className="flex items-center gap-1">
              {getTrendIcon(currentData.itemsChange)}
              <span className="text-sm font-medium">{currentData.itemsChange > 0 ? '+' : ''}{currentData.itemsChange}%</span>
            </div>
          </div>
          <h3 className="text-blue-100 text-sm font-medium">Items Sold</h3>
          <p className="text-3xl font-bold">{currentData.items}</p>
          <p className="text-blue-100 text-sm">products sold today</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-purple-400 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div className="flex items-center gap-1">
              {getTrendIcon(currentData.customersChange)}
              <span className="text-sm font-medium">{currentData.customersChange > 0 ? '+' : ''}{currentData.customersChange}%</span>
            </div>
          </div>
          <h3 className="text-purple-100 text-sm font-medium">Customers Served</h3>
          <p className="text-3xl font-bold">{currentData.customers}</p>
          <p className="text-purple-100 text-sm">unique customers</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-orange-400 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div className="flex items-center gap-1">
              {getTrendIcon(currentData.transactionsChange)}
              <span className="text-sm font-medium">{currentData.transactionsChange > 0 ? '+' : ''}{currentData.transactionsChange}%</span>
            </div>
          </div>
          <h3 className="text-orange-100 text-sm font-medium">Transactions</h3>
          <p className="text-3xl font-bold">{currentData.transactions}</p>
          <p className="text-orange-100 text-sm">completed sales</p>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Performance Metrics</h3>
            <Target className="h-6 w-6 text-blue-600" />
          </div>
          <div className="space-y-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{metric.metric}</span>
                  <span className="font-medium text-gray-900">
                    {metric.current}{metric.unit} / {metric.target}{metric.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getPerformanceColor(metric.color)}`}
                    style={{ width: `${Math.min((metric.current / metric.target) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Quick Stats</h3>
            <BarChart3 className="h-6 w-6 text-green-600" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Avg Transaction</span>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-green-600">${currentData.avgTransaction}</span>
                <span className={`text-sm ${getTrendColor(currentData.avgTransactionChange)}`}>
                  {currentData.avgTransactionChange > 0 ? '+' : ''}{currentData.avgTransactionChange}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Products Scanned</span>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-blue-600">{currentData.productsScanned}</span>
                <span className="text-sm text-gray-500">items</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Return Rate</span>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-red-600">{currentData.returnRate}%</span>
                <span className={`text-sm ${getTrendColor(currentData.returnRateChange)}`}>
                  {currentData.returnRateChange > 0 ? '+' : ''}{currentData.returnRateChange}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Today's Goals</h3>
            <Calendar className="h-6 w-6 text-purple-600" />
          </div>
          <div className="space-y-4">
            <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">${currentData.sales.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Sales Target: $3,000</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                  style={{ width: `${Math.min((currentData.sales / 3000) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{currentData.customers}</div>
              <div className="text-sm text-gray-600">Customer Goal: 25</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                  style={{ width: `${Math.min((currentData.customers / 25) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Sales Performance Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales Performance</h3>
            <div className="flex space-x-1">
              {['1H', '4H', '1D', '1W', '1M'].map((period, index) => (
                <button
                  key={period}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    period === '1D' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="h-48 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-blue-400 mx-auto mb-2" />
              <p className="text-gray-500 text-sm mb-1">Enhanced Sales Chart</p>
              <p className="text-xs text-gray-400">Interactive sales performance visualization</p>
            </div>
          </div>
        </div>

        {/* Popular Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
            <select className="px-3 py-1 border border-gray-300 rounded-md text-xs">
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="space-y-3">
            {popularProducts.map((product, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center">
                  <Package className="h-5 w-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sales} • {product.revenue}</p>
                </div>
                <div className="text-right">
                  <div className={`text-xs font-medium ${
                    product.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {product.change}
                  </div>
                  <div className="w-2 h-2 bg-gray-300 rounded-full mx-auto mt-1"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity and Customer Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Sales */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Sales</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3">
            {recentSales.map((sale, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-green-100 rounded-md flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{sale.product}</p>
                  <p className="text-xs text-gray-500">{sale.quantity} • {sale.time}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-green-600">{sale.total}</div>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">
                    {sale.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Insights */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Customer Insights</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3">
            {customerInsights.map((customer, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs font-medium">
                    {customer.customer.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{customer.customer}</p>
                  <p className="text-xs text-gray-500">{customer.visit} • {customer.preference}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">{customer.total}</div>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(customer.status)}`}>
                    {customer.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: 'New Sale', icon: '🛒', color: 'bg-green-100 text-green-600', action: () => window.location.href = '/pos' },
            { title: 'Customer Lookup', icon: '👤', color: 'bg-blue-100 text-blue-600', action: () => window.location.href = '/customers' },
            { title: 'Product Search', icon: '🔍', color: 'bg-purple-100 text-purple-600', action: () => window.location.href = '/products' },
            { title: 'View Reports', icon: '📊', color: 'bg-orange-100 text-orange-600', action: () => window.location.href = '/reports' }
          ].map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className="p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 text-center group cursor-pointer"
            >
              <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                <span className="text-xl">{action.icon}</span>
              </div>
              <h4 className="text-sm font-medium text-gray-900">{action.title}</h4>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CashierDashboardEnhanced
