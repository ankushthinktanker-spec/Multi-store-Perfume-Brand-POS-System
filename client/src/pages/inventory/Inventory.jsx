import React, { useState, useEffect } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  RefreshCw, 
  Eye, 
  Edit, 
  Trash2, 
  Package,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ArrowRight,
  Store,
  BarChart3,
  Download,
  Upload,
  Grid,
  List,
  AlertCircle
} from 'lucide-react'

const Inventory = () => {
  const [inventory, setInventory] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [viewMode, setViewMode] = useState('table')
  const [showStockInModal, setShowStockInModal] = useState(false)
  const [showStockOutModal, setShowStockOutModal] = useState(false)
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [showLowStockModal, setShowLowStockModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const limit = 12

  // Mock data for inventory
  const mockInventory = [
    {
      id: '1',
      productId: '1',
      productName: 'Chanel N°5 Eau de Parfum',
      sku: 'CHN-001',
      barcode: '1234567890123',
      category: 'Eau de Parfum',
      store: 'Perfume Paradise - Downtown',
      currentStock: 25,
      minStock: 10,
      maxStock: 100,
      unitCost: 85.00,
      totalValue: 2125.00,
      lastUpdated: '2024-01-15T10:00:00Z',
      status: 'normal',
      lowStockAlert: false,
      lastStockIn: '2024-01-10T10:00:00Z',
      lastStockOut: '2024-01-14T10:00:00Z'
    },
    {
      id: '2',
      productId: '2',
      productName: 'Dior Sauvage Eau de Toilette',
      sku: 'DIR-002',
      barcode: '1234567890124',
      category: 'Eau de Toilette',
      store: 'Perfume Paradise - Uptown',
      currentStock: 8,
      minStock: 15,
      maxStock: 80,
      unitCost: 65.00,
      totalValue: 520.00,
      lastUpdated: '2024-01-20T10:00:00Z',
      status: 'low_stock',
      lowStockAlert: true,
      lastStockIn: '2024-01-18T10:00:00Z',
      lastStockOut: '2024-01-19T10:00:00Z'
    },
    {
      id: '3',
      productId: '3',
      productName: 'Gucci Bloom Eau de Parfum',
      sku: 'GUC-003',
      barcode: '1234567890125',
      category: 'Eau de Parfum',
      store: 'Perfume Paradise - Brooklyn',
      currentStock: 12,
      minStock: 8,
      maxStock: 60,
      unitCost: 75.00,
      totalValue: 900.00,
      lastUpdated: '2024-02-01T10:00:00Z',
      status: 'warning',
      lowStockAlert: false,
      lastStockIn: '2024-01-28T10:00:00Z',
      lastStockOut: '2024-01-30T10:00:00Z'
    },
    {
      id: '4',
      productId: '4',
      productName: 'Versace Eros Eau de Toilette',
      sku: 'VER-004',
      barcode: '1234567890126',
      category: 'Eau de Toilette',
      store: 'Perfume Paradise - Queens',
      currentStock: 0,
      minStock: 5,
      maxStock: 50,
      unitCost: 45.00,
      totalValue: 0.00,
      lastUpdated: '2024-02-15T10:00:00Z',
      status: 'out_of_stock',
      lowStockAlert: true,
      lastStockIn: '2024-02-10T10:00:00Z',
      lastStockOut: '2024-02-12T10:00:00Z'
    }
  ]

  const stores = ['All Stores', 'Perfume Paradise - Downtown', 'Perfume Paradise - Uptown', 'Perfume Paradise - Brooklyn', 'Perfume Paradise - Queens']
  const categories = ['All Categories', 'Eau de Parfum', 'Eau de Toilette', 'Cologne', 'Body Mist', 'Gift Sets']
  const statuses = ['All Status', 'normal', 'low_stock', 'warning', 'out_of_stock']

  useEffect(() => {
    loadInventory()
  }, [currentPage, searchTerm, selectedStore, selectedCategory, selectedStatus])

  const loadInventory = async () => {
    setLoading(true)
    setTimeout(() => {
      let filteredInventory = [...mockInventory]
      
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        filteredInventory = filteredInventory.filter(item =>
          item.productName.toLowerCase().includes(searchLower) ||
          item.sku.toLowerCase().includes(searchLower) ||
          item.barcode.toLowerCase().includes(searchLower) ||
          item.store.toLowerCase().includes(searchLower)
        )
      }
      
      if (selectedStore && selectedStore !== 'All Stores') {
        filteredInventory = filteredInventory.filter(item => item.store === selectedStore)
      }
      
      if (selectedCategory && selectedCategory !== 'All Categories') {
        filteredInventory = filteredInventory.filter(item => item.category === selectedCategory)
      }
      
      if (selectedStatus && selectedStatus !== 'All Status') {
        filteredInventory = filteredInventory.filter(item => item.status === selectedStatus)
      }
      
      const total = filteredInventory.length
      const totalPages = Math.ceil(total / limit)
      const startIndex = (currentPage - 1) * limit
      const endIndex = startIndex + limit
      
      setInventory(filteredInventory.slice(startIndex, endIndex))
      setTotalPages(totalPages)
      setLoading(false)
    }, 500)
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1)
  }

  const handleStoreChange = (e) => {
    setSelectedStore(e.target.value)
    setCurrentPage(1)
  }

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value)
    setCurrentPage(1)
  }

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value)
    setCurrentPage(1)
  }

  const handleRefresh = () => {
    setSearchTerm('')
    setSelectedStore('All Stores')
    setSelectedCategory('All Categories')
    setSelectedStatus('All Status')
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleStockIn = (item) => {
    setSelectedItem(item)
    setShowStockInModal(true)
  }

  const handleStockOut = (item) => {
    setSelectedItem(item)
    setShowStockOutModal(true)
  }

  const handleTransfer = (item) => {
    setSelectedItem(item)
    setShowTransferModal(true)
  }

  const handleLowStockAlert = () => {
    setShowLowStockModal(true)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal':
        return 'bg-green-100 text-green-800'
      case 'low_stock':
        return 'bg-yellow-100 text-yellow-800'
      case 'warning':
        return 'bg-orange-100 text-orange-800'
      case 'out_of_stock':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'normal':
        return <div className="w-2 h-2 bg-green-500 rounded-full"></div>
      case 'low_stock':
        return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
      case 'warning':
        return <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
      case 'out_of_stock':
        return <div className="w-2 h-2 bg-red-500 rounded-full"></div>
      default:
        return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
    }
  }

  const getStockStatus = (current, min) => {
    if (current === 0) return 'Out of Stock'
    if (current <= min) return 'Low Stock'
    if (current <= min * 1.5) return 'Warning'
    return 'Normal'
  }

  const renderGridView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {inventory.map((item) => (
        <div key={item.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 text-sm line-clamp-2 mb-1">{item.productName}</h3>
                <p className="text-xs text-gray-500">{item.sku}</p>
              </div>
              <div className="flex items-center gap-1">
                {getStatusIcon(item.status)}
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                  {getStockStatus(item.currentStock, item.minStock)}
                </span>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Store:</span>
                <span className="text-gray-900 font-medium">{item.store.split(' - ')[1]}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Category:</span>
                <span className="text-gray-900">{item.category}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Stock:</span>
                <span className={`font-medium ${
                  item.currentStock === 0 ? 'text-red-600' : 
                  item.currentStock <= item.minStock ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {item.currentStock} units
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Value:</span>
                <span className="text-gray-900 font-medium">${item.totalValue.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleStockIn(item)}
                className="w-full p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <TrendingUp className="w-4 h-4" />
                Stock In
              </button>
              <button
                onClick={() => handleStockOut(item)}
                className="w-full p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <TrendingDown className="w-4 h-4" />
                Stock Out
              </button>
              <button
                onClick={() => handleTransfer(item)}
                className="w-full p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                Transfer
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  const renderTableView = () => (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Store</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Stock Level</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Value</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Last Updated</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-400" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{item.productName}</div>
                    <div className="text-sm text-gray-500">{item.sku} • {item.category}</div>
                  </div>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="text-sm text-gray-900">{item.store}</div>
              </td>
              <td className="py-3 px-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-gray-900">{item.currentStock} units</div>
                  <div className="text-xs text-gray-500">Min: {item.minStock} • Max: {item.maxStock}</div>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-gray-900">${item.totalValue.toFixed(2)}</div>
                  <div className="text-xs text-gray-500">Cost: ${item.unitCost}</div>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  {getStatusIcon(item.status)}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {getStockStatus(item.currentStock, item.minStock)}
                  </span>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="text-sm text-gray-900">
                  {new Date(item.lastUpdated).toLocaleDateString()}
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleStockIn(item)}
                    className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                    title="Stock In"
                  >
                    <TrendingUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleStockOut(item)}
                    className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    title="Stock Out"
                  >
                    <TrendingDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleTransfer(item)}
                    className="p-1 text-purple-600 hover:bg-purple-50 rounded transition-colors"
                    title="Transfer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Calculate summary statistics
  const totalItems = mockInventory.length
  const lowStockItems = mockInventory.filter(item => item.lowStockAlert).length
  const outOfStockItems = mockInventory.filter(item => item.status === 'out_of_stock').length
  const totalValue = mockInventory.reduce((sum, item) => sum + item.totalValue, 0)

  return (
    <div className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="mb-3">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Inventory Management</h1>
        <p className="text-gray-600 text-sm">Manage stock levels, transfers, and monitor inventory across all stores</p>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Items</p>
              <p className="text-2xl font-bold text-gray-900">{totalItems}</p>
            </div>
            <Package className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Low Stock Alerts</p>
              <p className="text-2xl font-bold text-yellow-600">{lowStockItems}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Out of Stock</p>
              <p className="text-2xl font-bold text-red-600">{outOfStockItems}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-green-600">${totalValue.toFixed(2)}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-md border border-gray-100">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search inventory by product name, SKU, barcode, or store..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {/* Filters and Actions */}
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedStore}
              onChange={handleStoreChange}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {stores.map(store => (
                <option key={store} value={store}>{store}</option>
              ))}
            </select>
            
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <select
              value={selectedStatus}
              onChange={handleStatusChange}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            
            <button
              onClick={handleRefresh}
              className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            
            <button
              onClick={handleLowStockAlert}
              className="px-3 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4" />
              Low Stock
            </button>
            
            <button
              onClick={() => setShowStockInModal(true)}
              className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              Stock In
            </button>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-600">
            Showing {inventory.length} of {mockInventory.length} inventory items
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-blue-100 text-blue-600' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'table' 
                  ? 'bg-blue-100 text-blue-600' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Inventory Display */}
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading inventory...</p>
          </div>
        ) : inventory.length === 0 ? (
          <div className="text-center py-8">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No inventory items found.</p>
          </div>
        ) : (
          viewMode === 'grid' ? renderGridView() : renderTableView()
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-between items-center mt-6">
            <div className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-2 border rounded-lg ${
                    page === currentPage
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Stock In Modal */}
      {showStockInModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Stock In</h2>
              <button
                onClick={() => setShowStockInModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <form className="space-y-6">
              {/* Product Selection */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Product Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="">Select a product</option>
                      {mockInventory.map(item => (
                        <option key={item.id} value={item.id}>
                          {item.productName} ({item.sku})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Store *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="">Select a store</option>
                      {stores.slice(1).map(store => (
                        <option key={store} value={store}>{store}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Stock Details */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Stock Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity to Add *</label>
                    <input
                      type="number"
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., 50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Unit Cost *</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., 85.00"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Total Value</label>
                    <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900">
                      $0.00
                    </div>
                  </div>
                </div>
              </div>

              {/* Supplier Information */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Supplier Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Supplier Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Chanel Inc."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Number</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., INV-2024-001"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Date</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Delivery</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Additional Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Any additional notes about this stock in..."
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Batch/Lot Number</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., BATCH-2024-001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowStockInModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Process Stock In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stock Out Modal */}
      {showStockOutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Stock Out</h2>
              <button
                onClick={() => setShowStockOutModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <form className="space-y-6">
              {/* Product Information */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Product Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="">Select a product</option>
                      {mockInventory.map(item => (
                        <option key={item.id} value={item.id}>
                          {item.productName} ({item.sku}) - Current Stock: {item.currentStock}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Store *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="">Select a store</option>
                      {stores.slice(1).map(store => (
                        <option key={store} value={store}>{store}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Stock Details */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Stock Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity to Remove *</label>
                    <input
                      type="number"
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., 5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reason *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="">Select reason</option>
                      <option value="sale">Sale</option>
                      <option value="damaged">Damaged/Expired</option>
                      <option value="transfer">Transfer to Another Store</option>
                      <option value="adjustment">Stock Adjustment</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Remaining Stock</label>
                    <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900">
                      -- units
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer/Sale Information */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Sale Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sale Invoice</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., INV-2024-001"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sale Date</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sale Amount</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., 150.00"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Additional Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Any additional notes about this stock out..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Processed By</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Cashier Name"
                    />
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowStockOutModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Process Stock Out
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showTransferModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Transfer Stock</h2>
              <button
                onClick={() => setShowTransferModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="text-center py-8">
              <p className="text-gray-600">Transfer form will be implemented here</p>
            </div>
          </div>
        </div>
      )}

      {showLowStockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Low Stock Alerts</h2>
              <button
                onClick={() => setShowLowStockModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="text-center py-8">
              <p className="text-gray-600">Low stock alerts will be implemented here</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Inventory 