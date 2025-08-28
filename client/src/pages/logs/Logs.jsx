import React, { useState, useEffect } from 'react'
import { 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  XCircle,
  User,
  Store,
  Database,
  Shield,
  Eye,
  Trash2,
  Calendar,
  Clock
} from 'lucide-react'

const Logs = () => {
  const [activeTab, setActiveTab] = useState('system')
  const [searchTerm, setSearchTerm] = useState('')
  const [logLevel, setLogLevel] = useState('all')
  const [userFilter, setUserFilter] = useState('all')
  const [dateRange, setDateRange] = useState('today')
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const itemsPerPage = 20

  // Mock log data
  const [logs, setLogs] = useState([])
  const [filteredLogs, setFilteredLogs] = useState([])

  const logLevels = ['all', 'error', 'warning', 'info', 'success']
  const users = ['all', 'admin@perfumepos.com', 'manager@perfumepos.com', 'cashier@perfumepos.com']
  const dateRanges = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'week', label: 'Last 7 Days' },
    { value: 'month', label: 'Last 30 Days' },
    { value: 'custom', label: 'Custom Range' }
  ]

  useEffect(() => {
    loadLogs()
  }, [])

  useEffect(() => {
    filterLogs()
  }, [logs, searchTerm, logLevel, userFilter, dateRange])

  const loadLogs = async () => {
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockLogs = [
      // System Logs
      {
        id: 1,
        timestamp: '2024-01-15 14:30:25',
        level: 'info',
        category: 'system',
        message: 'System startup completed successfully',
        user: 'system',
        ip: '127.0.0.1',
        details: 'All services initialized, database connected, cache warmed up'
      },
      {
        id: 2,
        timestamp: '2024-01-15 14:25:18',
        level: 'success',
        category: 'system',
        message: 'Database backup completed',
        user: 'system',
        ip: '127.0.0.1',
        details: 'Backup file: backup_2024_01_15_14_25.sql, Size: 45.2 MB'
      },
      {
        id: 3,
        timestamp: '2024-01-15 14:20:45',
        level: 'warning',
        category: 'system',
        message: 'Low disk space detected',
        user: 'system',
        ip: '127.0.0.1',
        details: 'Available space: 2.1 GB, Threshold: 5 GB'
      },
      
      // User Activity Logs
      {
        id: 4,
        timestamp: '2024-01-15 14:15:32',
        level: 'info',
        category: 'user',
        message: 'User login successful',
        user: 'admin@perfumepos.com',
        ip: '192.168.1.100',
        details: 'Login from Chrome browser, Session ID: sess_abc123'
      },
      {
        id: 5,
        timestamp: '2024-01-15 14:10:15',
        level: 'info',
        category: 'user',
        message: 'Product updated',
        user: 'manager@perfumepos.com',
        ip: '192.168.1.101',
        details: 'Product ID: 12345, Name: Chanel N°5, Price updated to $89.99'
      },
      {
        id: 6,
        timestamp: '2024-01-15 14:05:42',
        level: 'info',
        category: 'user',
        message: 'Sale completed',
        user: 'cashier@perfumepos.com',
        ip: '192.168.1.102',
        details: 'Sale ID: SALE_001, Amount: $156.78, Items: 3'
      },
      
      // Security Logs
      {
        id: 7,
        timestamp: '2024-01-15 14:00:18',
        level: 'warning',
        category: 'security',
        message: 'Failed login attempt',
        user: 'unknown@email.com',
        ip: '203.45.67.89',
        details: 'Invalid credentials, Account locked for 15 minutes'
      },
      {
        id: 8,
        timestamp: '2024-01-15 13:55:30',
        level: 'info',
        category: 'security',
        message: 'Password changed',
        user: 'admin@perfumepos.com',
        ip: '192.168.1.100',
        details: 'Password updated successfully, 2FA enabled'
      },
      
      // Error Logs
      {
        id: 9,
        timestamp: '2024-01-15 13:50:12',
        level: 'error',
        category: 'system',
        message: 'Database connection timeout',
        user: 'system',
        ip: '127.0.0.1',
        details: 'Connection to MongoDB failed after 30 seconds, Retrying...'
      },
      {
        id: 10,
        timestamp: '2024-01-15 13:45:25',
        level: 'error',
        category: 'user',
        message: 'Payment processing failed',
        user: 'cashier@perfumepos.com',
        ip: '192.168.1.102',
        details: 'Transaction ID: TXN_789, Error: Insufficient funds'
      },
      
      // Store Operations
      {
        id: 11,
        timestamp: '2024-01-15 13:40:18',
        level: 'info',
        category: 'inventory',
        message: 'Stock transfer initiated',
        user: 'manager@perfumepos.com',
        ip: '192.168.1.101',
        details: 'From: Main Store, To: Downtown Store, Items: 25, Status: Pending'
      },
      {
        id: 12,
        timestamp: '2024-01-15 13:35:42',
        level: 'success',
        category: 'inventory',
        message: 'Stock count completed',
        user: 'manager@perfumepos.com',
        ip: '192.168.1.101',
        details: 'Store: Main Store, Total items: 1,247, Variance: 0.02%'
      }
    ]
    
    setLogs(mockLogs)
    setIsLoading(false)
  }

  const filterLogs = () => {
    let filtered = [...logs]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(log => 
        log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.details.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by log level
    if (logLevel !== 'all') {
      filtered = filtered.filter(log => log.level === logLevel)
    }

    // Filter by user
    if (userFilter !== 'all') {
      filtered = filtered.filter(log => log.user === userFilter)
    }

    // Filter by date range (simplified for demo)
    if (dateRange === 'today') {
      filtered = filtered.filter(log => log.timestamp.includes('2024-01-15'))
    } else if (dateRange === 'yesterday') {
      filtered = filtered.filter(log => log.timestamp.includes('2024-01-14'))
    }

    setFilteredLogs(filtered)
    setCurrentPage(1)
  }

  const getLogLevelIcon = (level) => {
    switch (level) {
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'info':
        return <Info className="w-4 h-4 text-blue-500" />
      default:
        return <Info className="w-4 h-4 text-gray-500" />
    }
  }

  const getLogLevelColor = (level) => {
    switch (level) {
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'info':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'system':
        return <Database className="w-4 h-4" />
      case 'user':
        return <User className="w-4 h-4" />
      case 'security':
        return <Shield className="w-4 h-4" />
      case 'inventory':
        return <Store className="w-4 h-4" />
      default:
        return <Info className="w-4 h-4" />
    }
  }

  const exportLogs = () => {
    const csvContent = [
      'Timestamp,Level,Category,Message,User,IP,Details',
      ...filteredLogs.map(log => 
        `"${log.timestamp}","${log.level}","${log.category}","${log.message}","${log.user}","${log.ip}","${log.details}"`
      )
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `logs_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const clearLogs = () => {
    if (window.confirm('Are you sure you want to clear all logs? This action cannot be undone.')) {
      setLogs([])
      setFilteredLogs([])
    }
  }

  const getCurrentPageLogs = () => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredLogs.slice(startIndex, endIndex)
  }

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage)

  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">System Logs</h1>
        <p className="text-gray-600">Monitor system activity, user actions, and security events</p>
      </div>

      {/* Logs Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Logs</p>
              <p className="text-3xl font-bold">{logs.length}</p>
              <p className="text-blue-100 text-sm">Last 24 hours</p>
            </div>
            <Database className="h-12 w-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">Errors</p>
              <p className="text-3xl font-bold">{logs.filter(log => log.level === 'error').length}</p>
              <p className="text-red-100 text-sm">Requires attention</p>
            </div>
            <XCircle className="h-12 w-12 text-red-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm font-medium">Warnings</p>
              <p className="text-3xl font-bold">{logs.filter(log => log.level === 'warning').length}</p>
              <p className="text-yellow-100 text-sm">Monitor closely</p>
            </div>
            <AlertTriangle className="h-12 w-12 text-yellow-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Active Users</p>
              <p className="text-3xl font-bold">{new Set(logs.filter(log => log.category === 'user').map(log => log.user)).size}</p>
              <p className="text-green-100 text-sm">Today</p>
            </div>
            <User className="h-12 w-12 text-green-200" />
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Log Level Filter */}
            <select
              value={logLevel}
              onChange={(e) => setLogLevel(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {logLevels.map(level => (
                <option key={level} value={level}>
                  {level === 'all' ? 'All Levels' : level.charAt(0).toUpperCase() + level.slice(1)}
                </option>
              ))}
            </select>

            {/* User Filter */}
            <select
              value={userFilter}
              onChange={(e) => setUserFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {users.map(user => (
                <option key={user} value={user}>
                  {user === 'all' ? 'All Users' : user}
                </option>
              ))}
            </select>

            {/* Date Range Filter */}
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {dateRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadLogs}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className="h-5 w-5" />
              Refresh
            </button>
            <button
              onClick={exportLogs}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="h-5 w-5" />
              Export
            </button>
            <button
              onClick={clearLogs}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Trash2 className="h-5 w-5" />
              Clear Logs
            </button>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <RefreshCw className="h-6 w-6 animate-spin text-blue-500 mr-2" />
                      Loading logs...
                    </div>
                  </td>
                </tr>
              ) : getCurrentPageLogs().length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                    No logs found matching the current filters.
                  </td>
                </tr>
              ) : (
                getCurrentPageLogs().map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{log.timestamp}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getLogLevelIcon(log.level)}
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getLogLevelColor(log.level)}`}>
                          {log.level}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getCategoryIcon(log.category)}
                        <span className="ml-2 text-sm text-gray-900 capitalize">{log.category}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-xs truncate" title={log.message}>
                        {log.message}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{log.user}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500 font-mono">{log.ip}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => alert(`Log Details:\n\n${log.details}`)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-700">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredLogs.length)} of {filteredLogs.length} results
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 border rounded-lg transition-colors ${
                  currentPage === page
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Logs
