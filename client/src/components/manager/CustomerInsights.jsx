import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { customerService } from '../../services/customerService'
import { 
  Users, 
  TrendingUp, 
  Star, 
  ShoppingBag, 
  DollarSign, 
  Calendar,
  MapPin,
  Filter,
  Search,
  Eye,
  Edit,
  Plus,
  Download,
  BarChart3
} from 'lucide-react'

const CustomerInsights = () => {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSegment, setFilterSegment] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const customerSegments = [
    { id: 'all', name: 'All Customers', count: 156, color: 'bg-gray-500' },
    { id: 'vip', name: 'VIP Customers', count: 23, color: 'bg-purple-500' },
    { id: 'regular', name: 'Regular Customers', count: 89, color: 'bg-blue-500' },
    { id: 'new', name: 'New Customers', count: 44, color: 'bg-green-500' }
  ]

  const customerStatuses = [
    { id: 'all', name: 'All Statuses', count: 156 },
    { id: 'active', name: 'Active', count: 142 },
    { id: 'inactive', name: 'Inactive', count: 14 }
  ]

  const mockCustomers = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@email.com',
      phone: '+1 (555) 123-4567',
      segment: 'VIP',
      status: 'Active',
      totalSpent: 2840.50,
      orders: 12,
      lastOrder: '2024-01-15',
      avgOrderValue: 236.71,
      favoriteCategory: 'Women',
      location: 'Downtown'
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob@email.com',
      phone: '+1 (555) 234-5678',
      segment: 'Regular',
      status: 'Active',
      totalSpent: 1245.80,
      orders: 8,
      lastOrder: '2024-01-14',
      avgOrderValue: 155.73,
      favoriteCategory: 'Men',
      location: 'Uptown'
    },
    {
      id: 3,
      name: 'Carol Davis',
      email: 'carol@email.com',
      phone: '+1 (555) 345-6789',
      segment: 'VIP',
      status: 'Active',
      totalSpent: 3560.25,
      orders: 18,
      lastOrder: '2024-01-15',
      avgOrderValue: 197.79,
      favoriteCategory: 'Unisex',
      location: 'Midtown'
    },
    {
      id: 4,
      name: 'David Wilson',
      email: 'david@email.com',
      phone: '+1 (555) 456-7890',
      segment: 'Regular',
      status: 'Active',
      totalSpent: 890.40,
      orders: 5,
      lastOrder: '2024-01-13',
      avgOrderValue: 178.08,
      favoriteCategory: 'Men',
      location: 'Downtown'
    },
    {
      id: 5,
      name: 'Eva Brown',
      email: 'eva@email.com',
      phone: '+1 (555) 567-8901',
      segment: 'New',
      status: 'Active',
      totalSpent: 420.75,
      orders: 2,
      lastOrder: '2024-01-15',
      avgOrderValue: 210.38,
      favoriteCategory: 'Women',
      location: 'Uptown'
    }
  ]

  const filteredCustomers = mockCustomers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSegment = filterSegment === 'all' || customer.segment.toLowerCase() === filterSegment
    const matchesStatus = filterStatus === 'all' || customer.status.toLowerCase() === filterStatus
    
    return matchesSearch && matchesSegment && matchesStatus
  })

  const getSegmentColor = (segment) => {
    switch (segment) {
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

  const getStatusColor = (status) => {
    return status === 'Active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Customer Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Customers</p>
              <p className="text-3xl font-bold">156</p>
              <p className="text-blue-100 text-sm">+12 this month</p>
            </div>
            <Users className="h-12 w-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">VIP Customers</p>
              <p className="text-3xl font-bold">23</p>
              <p className="text-purple-100 text-sm">15% of total</p>
            </div>
            <Star className="h-12 w-12 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Avg Order Value</p>
              <p className="text-3xl font-bold">$189</p>
              <p className="text-green-100 text-sm">+8% vs last month</p>
            </div>
            <DollarSign className="h-12 w-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">Customer Retention</p>
              <p className="text-3xl font-bold">87%</p>
              <p className="text-orange-100 text-sm">+5% vs last month</p>
            </div>
            <TrendingUp className="h-12 w-12 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Customer Segments & Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Segments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Segments</h3>
          <div className="space-y-3">
            {customerSegments.map((segment) => (
              <div key={segment.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${segment.color}`}></div>
                  <span className="text-sm font-medium text-gray-900">{segment.name}</span>
                </div>
                <span className="text-sm text-gray-600">{segment.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Status</h3>
          <div className="space-y-3">
            {customerStatuses.map((status) => (
              <div key={status.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">{status.name}</span>
                <span className="text-sm text-gray-600">{status.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 text-left rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors">
              <Plus className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-900">Add New Customer</span>
            </button>
            <button className="w-full flex items-center gap-3 p-3 text-left rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-colors">
              <Download className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-gray-900">Export Customer List</span>
            </button>
            <button className="w-full flex items-center gap-3 p-3 text-left rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors">
              <BarChart3 className="h-5 w-5 text-purple-600" />
              <span className="text-sm font-medium text-gray-900">View Analytics</span>
            </button>
          </div>
        </div>
      </div>

      {/* Customer Search & Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Customer List</h3>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={filterSegment}
              onChange={(e) => setFilterSegment(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Segments</option>
              <option value="vip">VIP</option>
              <option value="regular">Regular</option>
              <option value="new">New</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Customer Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Segment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Spent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                      <div className="text-sm text-gray-500">{customer.email}</div>
                      <div className="text-sm text-gray-500">{customer.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSegmentColor(customer.segment)}`}>
                      {customer.segment}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(customer.status)}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-green-600">${customer.totalSpent.toFixed(2)}</div>
                    <div className="text-sm text-gray-500">${customer.avgOrderValue.toFixed(2)} avg</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{customer.orders}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{customer.lastOrder}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="View Details">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" title="Edit Customer">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length === 0 && (
          <div className="text-center py-8">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No customers found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerInsights
