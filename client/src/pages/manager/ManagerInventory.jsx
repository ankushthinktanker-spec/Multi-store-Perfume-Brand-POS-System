import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { inventoryService } from '../../services/inventoryService'
import { 
  Search, 
  Filter, 
  RefreshCw, 
  Eye, 
  Edit, 
  Plus, 
  Minus, 
  ArrowRight,
  Package,
  Store,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Download,
  Upload
} from 'lucide-react'

const ManagerInventory = () => {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [stockStatusFilter, setStockStatusFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [showStockInModal, setShowStockInModal] = useState(false)
  const [showStockOutModal, setShowStockOutModal] = useState(false)
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const itemsPerPage = 20

  // Inventory from API
  const [inventory, setInventory] = useState([])
  const [filteredInventory, setFilteredInventory] = useState([])

  const categories = ['all', 'Men', 'Women', 'Unisex', 'Limited Edition', 'Seasonal']
  const stockStatuses = ['all', 'In Stock', 'Low Stock', 'Out of Stock', 'Overstock']

  useEffect(() => {
    loadInventory()
  }, [])

  useEffect(() => {
    filterInventory()
  }, [inventory, searchTerm, categoryFilter, stockStatusFilter])

  const loadInventory = async () => {
    try {
      setIsLoading(true)
      const params = {
        store: user?.store?._id || user?.store || undefined,
        search: searchTerm || undefined,
        category: categoryFilter !== 'all' ? categoryFilter : undefined,
        status: stockStatusFilter !== 'all' ? stockStatusFilter : undefined,
        page: currentPage,
        limit: 200,
      }
      const res = await inventoryService.getInventory(params)
      const items = (res.data || res || []).map((i) => ({
        id: i._id || i.id,
        productName: i.product?.name || i.name || i.productName || 'Product',
        sku: i.sku || i.product?.sku || '',
        category: typeof i.category === 'string' ? i.category : (i.category?.name || ''),
        store: i.store?.name || user?.store || 'Store',
        quantity: i.quantity ?? i.stockQuantity ?? 0,
        minThreshold: i.minThreshold ?? i.lowStockThreshold ?? 10,
        maxThreshold: i.maxThreshold ?? 0,
        unitCost: i.unitCost ?? i.costPrice ?? 0,
        totalValue: (i.unitCost ?? i.costPrice ?? 0) * (i.quantity ?? i.stockQuantity ?? 0),
        stockStatus: (i.quantity ?? 0) === 0 ? 'Out of Stock' : ((i.quantity ?? 0) <= (i.minThreshold ?? 10) ? 'Low Stock' : 'In Stock'),
        lastUpdated: i.updatedAt ? new Date(i.updatedAt).toLocaleString() : '',
        supplier: i.supplier?.name || i.supplier || '',
        location: i.location || '',
      }))
      setInventory(items)
    } catch (e) {
      console.error('Failed to load inventory:', e)
      setInventory([])
    } finally {
      setIsLoading(false)
    }
  }

  const filterInventory = () => {
    let filtered = [...inventory]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by category
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(item => item.category === categoryFilter)
    }

    // Filter by stock status
    if (stockStatusFilter !== 'all') {
      filtered = filtered.filter(item => item.stockStatus === stockStatusFilter)
    }

    setFilteredInventory(filtered)
    setCurrentPage(1)
  }

  const getCurrentPageItems = () => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredInventory.slice(startIndex, endIndex)
  }

  const totalPages = Math.ceil(filteredInventory.length / itemsPerPage)

  const getStockStatusColor = (status) => {
    switch (status) {
      case 'In Stock':
        return 'bg-green-100 text-green-800'
      case 'Low Stock':
        return 'bg-yellow-100 text-yellow-800'
      case 'Out of Stock':
        return 'bg-red-100 text-red-800'
      case 'Overstock':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStockStatusIcon = (status) => {
    switch (status) {
      case 'In Stock':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'Low Stock':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case 'Out of Stock':
        return <Package className="h-4 w-4 text-red-600" />
      case 'Overstock':
        return <TrendingDown className="h-4 w-4 text-blue-600" />
      default:
        return <Package className="h-4 w-4 text-gray-600" />
    }
  }

  const getQuantityColor = (quantity, minThreshold) => {
    if (quantity === 0) return 'text-red-600'
    if (quantity <= minThreshold) return 'text-yellow-600'
    return 'text-green-600'
  }

  // Calculate inventory statistics
  const totalItems = inventory.length
  const totalValue = inventory.reduce((sum, item) => sum + item.totalValue, 0)
  const lowStockItems = inventory.filter(item => item.stockStatus === 'Low Stock').length
  const outOfStockItems = inventory.filter(item => item.stockStatus === 'Out of Stock').length

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Store Inventory</h1>
            <p className="text-gray-600">Manage inventory for {user?.store || 'your store'}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowTransferModal(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <ArrowRight className="h-5 w-5" />
              Transfer Stock
            </button>
            <button
              onClick={() => setShowStockOutModal(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Minus className="h-5 w-5" />
              Stock Out
            </button>
            <button
              onClick={() => setShowStockInModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="h-5 w-5" />
              Stock In
            </button>
          </div>
        </div>
      </div>

      {/* Store Info Banner */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-center gap-3">
          <Store className="h-6 w-6 text-blue-600" />
          <div>
            <h3 className="font-medium text-blue-900">Store: {user?.store || 'Main Store'}</h3>
            <p className="text-sm text-blue-700">You can only view and manage inventory from your assigned store</p>
          </div>
        </div>
      </div>

      {/* Inventory Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Items</p>
              <p className="text-3xl font-bold">{totalItems}</p>
              <p className="text-blue-100 text-sm">Products in stock</p>
            </div>
            <Package className="h-12 w-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Total Value</p>
              <p className="text-3xl font-bold">${totalValue.toLocaleString()}</p>
              <p className="text-green-100 text-sm">Inventory worth</p>
            </div>
            <BarChart3 className="h-12 w-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm font-medium">Low Stock</p>
              <p className="text-3xl font-bold">{lowStockItems}</p>
              <p className="text-yellow-100 text-sm">Needs attention</p>
            </div>
            <AlertTriangle className="h-12 w-12 text-yellow-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">Out of Stock</p>
              <p className="text-3xl font-bold">{outOfStockItems}</p>
              <p className="text-red-100 text-sm">Requires restocking</p>
            </div>
            <Package className="h-12 w-12 text-red-200" />
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search inventory..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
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

            {/* Stock Status Filter */}
            <select
              value={stockStatusFilter}
              onChange={(e) => setStockStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {stockStatuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : status}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadInventory}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className="h-5 w-5" />
              Refresh
            </button>
            <button
              onClick={() => {/* Export functionality */}}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="h-5 w-5" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Min Threshold</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Cost</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan="9" className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <RefreshCw className="h-6 w-6 animate-spin text-blue-500 mr-2" />
                      Loading inventory...
                    </div>
                  </td>
                </tr>
              ) : getCurrentPageItems().length === 0 ? (
                <tr>
                  <td colSpan="9" className="px-6 py-4 text-center text-gray-500">
                    No inventory items found matching the current filters.
                  </td>
                </tr>
              ) : (
                getCurrentPageItems().map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg mr-3">
                          🧴
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{item.productName}</div>
                          <div className="text-sm text-gray-500">{item.supplier}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 font-mono">{item.sku}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-semibold ${getQuantityColor(item.quantity, item.minThreshold)}`}>
                        {item.quantity}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.minThreshold}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getStockStatusIcon(item.stockStatus)}
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStockStatusColor(item.stockStatus)}`}>
                          {item.stockStatus}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">${item.unitCost.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-green-600">${item.totalValue.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedItem(item)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => {/* Edit functionality */}}
                          className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                          title="Edit Item"
                        >
                          <Edit className="h-4 w-4" />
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
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredInventory.length)} of {filteredInventory.length} results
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

      {/* Stock In Modal Placeholder */}
      {showStockInModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Stock In</h2>
              <button onClick={() => setShowStockInModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="text-center py-8">
              <Plus className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600">Stock In form will be implemented here</p>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowStockInModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
              <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">Process Stock In</button>
            </div>
          </div>
        </div>
      )}

      {/* Stock Out Modal Placeholder */}
      {showStockOutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Stock Out</h2>
              <button onClick={() => setShowStockOutModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="text-center py-8">
              <Minus className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-gray-600">Stock Out form will be implemented here</p>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowStockOutModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
              <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">Process Stock Out</button>
            </div>
          </div>
        </div>
      )}

      {/* Transfer Stock Modal Placeholder */}
      {showTransferModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Transfer Stock</h2>
              <button onClick={() => setShowTransferModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="text-center py-8">
              <ArrowRight className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <p className="text-gray-600">Transfer Stock form will be implemented here</p>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowTransferModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Process Transfer</button>
            </div>
          </div>
        </div>
      )}

      {/* View Item Modal Placeholder */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Inventory Item Details</h2>
              <button onClick={() => setSelectedItem(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">
                  🧴
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{selectedItem.productName}</h3>
                  <p className="text-gray-600">{selectedItem.supplier}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">SKU:</span>
                  <span className="ml-2 font-mono">{selectedItem.sku}</span>
                </div>
                <div>
                  <span className="text-gray-500">Category:</span>
                  <span className="ml-2">{selectedItem.category}</span>
                </div>
                <div>
                  <span className="text-gray-500">Quantity:</span>
                  <span className={`ml-2 font-semibold ${getQuantityColor(selectedItem.quantity, selectedItem.minThreshold)}`}>
                    {selectedItem.quantity}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Min Threshold:</span>
                  <span className="ml-2">{selectedItem.minThreshold}</span>
                </div>
                <div>
                  <span className="text-gray-500">Stock Status:</span>
                  <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getStockStatusColor(selectedItem.stockStatus)}`}>
                    {selectedItem.stockStatus}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Location:</span>
                  <span className="ml-2">{selectedItem.location}</span>
                </div>
                <div>
                  <span className="text-gray-500">Unit Cost:</span>
                  <span className="ml-2">${selectedItem.unitCost.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-gray-500">Total Value:</span>
                  <span className="ml-2 font-semibold text-green-600">${selectedItem.totalValue.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-gray-500">Last Updated:</span>
                  <span className="ml-2">{selectedItem.lastUpdated}</span>
                </div>
                <div>
                  <span className="text-gray-500">Store:</span>
                  <span className="ml-2">{selectedItem.store}</span>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setSelectedItem(null)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Close</button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Edit Item</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManagerInventory
