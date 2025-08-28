import React from 'react'
import { useAuth } from '../../contexts/AuthContext'

const CashierDashboard = () => {
  const { user } = useAuth()

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome, Cashier</h1>
        <p className="text-gray-600 text-sm">You have 18+ Transactions, Today</p>
      </div>

      {/* Alert Banner */}
      <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-orange-100 rounded-md flex items-center justify-center">
              <span className="text-orange-600 text-sm">💡</span>
            </div>
            <div>
              <p className="text-sm font-medium text-orange-900">
                Quick Tip: Use the search bar to find products quickly during transactions
              </p>
            </div>
          </div>
          <button className="px-3 py-1 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors text-sm">
            Start Sale
          </button>
        </div>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 text-lg">💰</span>
            </div>
            <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+12%</span>
          </div>
          <h3 className="text-gray-500 text-xs font-medium">Today's Sales</h3>
          <p className="text-xl font-bold text-gray-800">$2,450</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 text-lg">📦</span>
            </div>
            <span className="text-blue-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+8%</span>
          </div>
          <h3 className="text-gray-500 text-xs font-medium">Items Sold</h3>
          <p className="text-xl font-bold text-gray-800">23</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600 text-lg">👥</span>
            </div>
            <span className="text-purple-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+15%</span>
          </div>
          <h3 className="text-gray-500 text-xs font-medium">Customers</h3>
          <p className="text-xl font-bold text-gray-800">18</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <span className="text-indigo-600 text-lg">📊</span>
            </div>
            <span className="text-indigo-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+5%</span>
          </div>
          <h3 className="text-gray-500 text-xs font-medium">Transactions</h3>
          <p className="text-xl font-bold text-gray-800">15</p>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-800">Average Transaction</h3>
            <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">+8% vs Yesterday</span>
          </div>
          <p className="text-xl font-bold text-gray-800 mb-2">$136.11</p>
          <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View Details</button>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-800">Products Scanned</h3>
            <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center">
              <span className="text-blue-600 text-xs">📱</span>
            </div>
          </div>
          <p className="text-xl font-bold text-gray-800 mb-2">156</p>
          <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View History</button>
        </div>

        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-800">Return Rate</h3>
            <div className="w-6 h-6 bg-green-100 rounded-md flex items-center justify-center">
              <span className="text-green-600 text-xs">📈</span>
            </div>
          </div>
          <p className="text-xl font-bold text-gray-800 mb-2">2.3%</p>
          <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View Reports</button>
        </div>
      </div>

      {/* Charts and Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Sales Performance Chart */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Sales Performance</h3>
            <div className="flex space-x-1">
              {['1H', '4H', '1D', '1W', '1M'].map((period, index) => (
                <button
                  key={period}
                  className={`px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                    period === '1D' 
                      ? 'bg-orange-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="h-40 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <p className="text-gray-500 text-sm mb-1">Sales Performance Chart</p>
              <p className="text-xs text-gray-400">Hourly sales performance for today</p>
            </div>
          </div>
        </div>

        {/* Popular Products */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Popular Products</h3>
            <select className="px-2 py-1 border border-gray-300 rounded-md text-xs">
              <option>Today</option>
            </select>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Chanel N°5', sales: '8 units', revenue: '$1,440' },
              { name: 'Dior Sauvage', sales: '6 units', revenue: '$570' },
              { name: 'YSL Black Opium', sales: '5 units', revenue: '$600' },
              { name: 'Tom Ford Tobacco Vanille', sales: '3 units', revenue: '$750' },
              { name: 'Jo Malone Wood Sage', sales: '4 units', revenue: '$340' }
            ].map((product, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-gray-200 rounded-md flex items-center justify-center">
                  <span className="text-gray-500 text-xs">🧴</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-800">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sales} • {product.revenue}</p>
                </div>
                <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded-full">
                  Hot
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Lists Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* Recent Sales */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Recent Sales</h3>
            <select className="px-2 py-1 border border-gray-300 rounded-md text-xs">
              <option>Last Hour</option>
            </select>
          </div>
          <div className="space-y-2">
            {[
              { product: 'Chanel N°5', quantity: '2 units', total: '$180.00', time: '2 min ago' },
              { product: 'Dior Sauvage', quantity: '1 unit', total: '$95.00', time: '5 min ago' },
              { product: 'YSL Black Opium', quantity: '3 units', total: '$120.00', time: '8 min ago' },
              { product: 'Tom Ford Tobacco Vanille', quantity: '1 unit', total: '$250.00', time: '12 min ago' },
              { product: 'Jo Malone Wood Sage', quantity: '2 units', total: '$85.00', time: '15 min ago' }
            ].map((sale, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-gray-200 rounded-md flex items-center justify-center">
                  <span className="text-gray-500 text-xs">🧴</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-800">{sale.product}</p>
                  <p className="text-xs text-gray-500">{sale.quantity} • {sale.time}</p>
                </div>
                <span className="text-xs font-medium text-gray-800">{sale.total}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Quick Actions</h3>
            <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View All</button>
          </div>
          <div className="space-y-2">
            {[
              { action: 'New Sale', description: 'Start a new transaction', icon: '🛒', color: 'bg-green-100 text-green-600', path: '/pos' },
              { action: 'Customer Lookup', description: 'Find customer information', icon: '👤', color: 'bg-blue-100 text-blue-600', path: '/customers' },
              { action: 'Product Search', description: 'Find product details', icon: '🔍', color: 'bg-purple-100 text-purple-600', path: '/products' },
              { action: 'Returns', description: 'Process returns & exchanges', icon: '🔄', color: 'bg-orange-100 text-orange-600', path: '/sales' },
              { action: 'Reports', description: 'View daily reports', icon: '📊', color: 'bg-indigo-100 text-indigo-600', path: '/reports' }
            ].map((action, index) => (
              <button 
                key={index} 
                onClick={() => window.location.href = action.path}
                className="w-full text-left p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-md flex items-center justify-center ${action.color}`}>
                    <span className="text-sm">{action.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-800">{action.action}</p>
                    <p className="text-xs text-gray-500">{action.description}</p>
                  </div>
                  <span className="text-indigo-600 text-sm group-hover:translate-x-1 transition-transform duration-200">→</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Customer Insights */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Customer Insights</h3>
            <select className="px-2 py-1 border border-gray-300 rounded-md text-xs">
              <option>Today</option>
            </select>
          </div>
          <div className="space-y-2">
            {[
              { customer: 'Alice Johnson', visit: '3rd time', preference: 'Luxury fragrances', total: '$450' },
              { customer: 'Bob Smith', visit: '1st time', preference: 'Men\'s cologne', total: '$95' },
              { customer: 'Carol Davis', visit: '5th time', preference: 'Gift sets', total: '$320' },
              { customer: 'David Wilson', visit: '2nd time', preference: 'Unisex scents', total: '$180' },
              { customer: 'Eva Brown', visit: '4th time', preference: 'Limited editions', total: '$280' }
            ].map((customer, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-indigo-600 text-xs font-medium">
                    {customer.customer.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-800">{customer.customer}</p>
                  <p className="text-xs text-gray-500">{customer.visit} • {customer.preference}</p>
                </div>
                <span className="text-xs font-medium text-gray-800">{customer.total}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Transaction History */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Transaction History</h3>
            <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View All</button>
          </div>
          <div className="space-y-2">
            {[
              { time: '2:45 PM', items: '3 items', total: '$180.00', status: 'Completed' },
              { time: '2:30 PM', items: '1 item', total: '$95.00', status: 'Completed' },
              { time: '2:15 PM', items: '2 items', total: '$120.00', status: 'Completed' },
              { time: '2:00 PM', items: '4 items', total: '$250.00', status: 'Completed' },
              { time: '1:45 PM', items: '2 items', total: '$85.00', status: 'Completed' }
            ].map((transaction, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs font-medium text-gray-800">{transaction.time}</p>
                  <p className="text-xs text-gray-500">{transaction.items}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-gray-800">{transaction.total}</p>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Recommendations */}
        <div className="bg-white p-3 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Product Recommendations</h3>
            <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">View All</button>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Chanel N°5', reason: 'Popular with current customer', price: '$180', stock: 'In Stock' },
              { name: 'Dior Sauvage', reason: 'Matches customer preference', price: '$95', stock: 'In Stock' },
              { name: 'YSL Black Opium', reason: 'High conversion rate', price: '$120', stock: 'Low Stock' },
              { name: 'Tom Ford Tobacco Vanille', reason: 'Premium segment', price: '$250', stock: 'In Stock' },
              { name: 'Jo Malone Wood Sage', reason: 'Gift season favorite', price: '$85', stock: 'In Stock' }
            ].map((product, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-gray-200 rounded-md flex items-center justify-center">
                  <span className="text-gray-500 text-xs">🧴</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-800">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.reason} • {product.price}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  product.stock === 'In Stock' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {product.stock}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CashierDashboard 