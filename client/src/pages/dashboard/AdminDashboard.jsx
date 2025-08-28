import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useLocation, useNavigate } from 'react-router-dom'
import { inventoryService } from '../../services/inventoryService'
import { productService } from '../../services/productService'
import { 
  TrendingUp, 
  Package, 
  Store, 
  AlertTriangle, 
  Users, 
  ShoppingCart,
  BarChart3,
  Settings,
  FileText,
  Truck,
  CreditCard,
  UserPlus,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Home,
  Info,
  Eye,
  Download,
  Filter,
  ChevronDown,
  Plus,
  RefreshCw,
  TrendingDown,
  Gift,
  ArrowDown,
  Circle,
  RotateCcw,
  Crown,
  Monitor,
  Clock,
  Activity,
  User
} from 'lucide-react'

const AdminDashboard = () => {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  
  // Get current tab from URL path
  const getCurrentTab = () => {
    const path = location.pathname
    if (path === '/dashboard') return 'dashboard'
    if (path === '/stores') return 'stores'
    if (path === '/products') return 'products'
    if (path === '/inventory') return 'inventory'
    if (path === '/pos') return 'pos'
    if (path === '/sales') return 'sales'
    if (path === '/customers') return 'customers'
    if (path === '/users') return 'users'
    if (path === '/reports') return 'reports'
    if (path === '/settings') return 'settings'
    if (path === '/logs') return 'logs'
    return 'dashboard'
  }

  const activeTab = getCurrentTab()
  const [showAddStoreModal, setShowAddStoreModal] = useState(false)
  const [showAddProductModal, setShowAddProductModal] = useState(false)
  const [showImportProductsModal, setShowImportProductsModal] = useState(false)
  const [showStockOutModal, setShowStockOutModal] = useState(false)
  const [showStockInModal, setShowStockInModal] = useState(false)
  const [showLowStockModal, setShowLowStockModal] = useState(false)
  const [showEditInventoryModal, setShowEditInventoryModal] = useState(false)
  const [showViewInventoryModal, setShowViewInventoryModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  
  // Inventory state - now using API
  const [inventoryData, setInventoryData] = useState([])
  const [inventoryLoading, setInventoryLoading] = useState(false)
  const [inventoryError, setInventoryError] = useState(null)
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(5)
  
  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('')
  const [storeFilter, setStoreFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  // Fetch inventory data from API
  const fetchInventoryData = async () => {
    try {
      setInventoryLoading(true)
      setInventoryError(null)
      
      const filters = {
        page: currentPage,
        limit: itemsPerPage,
        search: searchTerm,
        store: storeFilter,
        category: categoryFilter,
        status: statusFilter
      }
      
      const response = await inventoryService.getInventory(filters)
      setInventoryData(response.data || [])
    } catch (error) {
      console.error('Error fetching inventory:', error)
      setInventoryError('Failed to fetch inventory data')
      // Fallback to empty array
      setInventoryData([])
    } finally {
      setInventoryLoading(false)
    }
  }

  // Fetch inventory data when component mounts or filters change
  useEffect(() => {
    if (activeTab === 'inventory') {
      fetchInventoryData()
    }
  }, [activeTab, currentPage, searchTerm, storeFilter, categoryFilter, statusFilter])

  // Refresh inventory data
  const handleRefreshInventory = () => {
    fetchInventoryData()
  }

  // Helper function for activity type colors
  const getActivityTypeColor = (type) => {
    switch (type) {
      case 'inventory': return 'bg-blue-100'
      case 'sale': return 'bg-green-100'
      case 'settings': return 'bg-purple-100'
      case 'product': return 'bg-orange-100'
      case 'refund': return 'bg-red-100'
      default: return 'bg-gray-100'
    }
  }

  const handleAddStore = () => {
    setShowAddStoreModal(true)
  }

  const handleImportProducts = () => {
    setShowImportProductsModal(true)
  }

  const handleAddProduct = () => {
    setShowAddProductModal(true)
  }

  const handleEditProduct = (product) => {
    // TODO: Implement edit product functionality
    console.log('Edit Product:', product)
  }

  const handleDeleteProduct = (product) => {
    // TODO: Implement delete product functionality
    console.log('Delete Product:', product)
  }

  const handleStockOut = () => {
    setShowStockOutModal(true)
  }

  const handleStockIn = () => {
    setShowStockInModal(true)
  }

  const handleViewLowStock = () => {
    setShowLowStockModal(true)
  }

  const handleEditInventory = (product) => {
    setSelectedProduct(product)
    setShowEditInventoryModal(true)
  }

  const handleViewInventory = (product) => {
    setSelectedProduct(product)
    setShowViewInventoryModal(true)
  }

  const handleStockOutSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const productId = parseInt(formData.get('product'))
    const quantity = parseInt(formData.get('quantity'))
    
    if (productId && quantity > 0) {
      const product = inventoryData.find(item => item.id === productId)
      if (product && product.quantity >= quantity) {
        const newQuantity = product.quantity - quantity
        updateInventoryItem(productId, newQuantity, 'stock-out')
        console.log(`Stock Out: ${product.name} - ${quantity} units removed`)
      } else {
        alert('Insufficient stock or invalid quantity')
        return
      }
    }
    setShowStockOutModal(false)
  }

  const handleStockInSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const productId = parseInt(formData.get('product'))
    const quantity = parseInt(formData.get('quantity'))
    
    if (productId && quantity > 0) {
      const product = inventoryData.find(item => item.id === productId)
      if (product) {
        const newQuantity = product.quantity + quantity
        updateInventoryItem(productId, newQuantity, 'stock-in')
        console.log(`Stock In: ${product.name} - ${quantity} units added`)
      }
    }
    setShowStockInModal(false)
  }

  const handleAddProductSubmit = (e) => {
    e.preventDefault()
    // TODO: Implement add product submission
    console.log('Add Product submitted')
    setShowAddProductModal(false)
  }

  const handleImportProductsSubmit = (e) => {
    e.preventDefault()
    // TODO: Implement import products submission
    console.log('Import Products submitted')
    setShowImportProductsModal(false)
  }

  const handleAddStoreSubmit = (e) => {
    e.preventDefault()
    // TODO: Implement add store submission
    console.log('Add Store submitted')
    setShowAddStoreModal(false)
  }

  // Filter and search functions
  const filteredInventory = inventoryData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStore = !storeFilter || item.store === storeFilter
    const matchesCategory = !categoryFilter || item.category === categoryFilter
    const matchesStatus = !statusFilter || item.status === statusFilter
    
    return matchesSearch && matchesStore && matchesCategory && matchesStatus
  })

  // Pagination functions
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredInventory.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredInventory.length / itemsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  // Stock operations
  const updateInventoryItem = (productId, newQuantity, operation) => {
    setInventoryData(prevData => 
      prevData.map(item => 
        item.id === productId 
          ? { 
              ...item, 
              quantity: newQuantity,
              status: newQuantity === 0 ? 'out-of-stock' : 
                      newQuantity <= item.threshold ? 'low-stock' : 'in-stock'
            }
          : item
      )
    )
  }

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome, Admin</h1>
          <p className="text-gray-600">Dashboard Overview</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>08/01/2025 - 08/07/2025</span>
        </div>
      </div>

      {/* Main KPI Cards - Reduced to 2 essential ones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Sales */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full text-xs">
              <ArrowDownRight className="w-3 h-3" />
              <span>-22%</span>
            </div>
          </div>
          <h3 className="text-sm opacity-90 mb-1">Total Sales</h3>
          <p className="text-2xl font-bold">$48,988,078</p>
        </div>

        {/* Total Purchase */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Gift className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full text-xs">
              <ArrowUpRight className="w-3 h-3" />
              <span>+22%</span>
            </div>
          </div>
          <h3 className="text-sm opacity-90 mb-1">Total Purchase</h3>
          <p className="text-2xl font-bold">$24,145,789</p>
        </div>
      </div>

      {/* Simple Overview Section */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-700">Customers</span>
            </div>
            <span className="text-xl font-bold text-gray-900">4,896</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-700">Orders</span>
            </div>
            <span className="text-xl font-bold text-gray-900">487</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-700">Products</span>
            </div>
            <span className="text-xl font-bold text-gray-900">156</span>
          </div>
        </div>
      </div>

      {/* Secondary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Profit</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">$8,458,798</p>
          <p className="text-sm text-green-600">+35% vs Last Month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Invoice Due</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">$4,898,878</p>
          <p className="text-sm text-green-600">+35% vs Last Month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Total Expenses</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">$8,980,097</p>
          <p className="text-sm text-green-600">+41% vs Last Month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Payment Returns</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">$78,458,798</p>
          <p className="text-sm text-red-600">-20% vs Last Month</p>
        </div>
      </div>

      {/* Sales vs Expense Card and Order Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales vs Expenses</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">Total Sales</span>
              </div>
              <span className="text-xl font-bold text-green-600">$48,988,078</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                </div>
                <span className="text-gray-700">Total Expenses</span>
              </div>
              <span className="text-xl font-bold text-red-600">$8,980,097</span>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Net Profit</span>
                <span className="text-2xl font-bold text-green-600">$40,007,981</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Heatmap */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Order Heatmap</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>This Week</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
          
          {/* Heatmap Grid */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day} className="text-center text-xs text-gray-600 py-2">{day}</div>
            ))}
            {Array.from({ length: 35 }, (_, i) => {
              const intensity = Math.floor(Math.random() * 4) + 1
              return (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-sm ${
                    intensity === 1 ? 'bg-gray-100' :
                    intensity === 2 ? 'bg-blue-200' :
                    intensity === 3 ? 'bg-blue-400' : 'bg-blue-600'
                  }`}
                ></div>
              )
            })}
          </div>
          
          <div className="flex items-center justify-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-gray-100 rounded-sm"></div>
              <span className="text-gray-600">Less</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-200 rounded-sm"></div>
              <span className="text-gray-600">More</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-400 rounded-sm"></div>
              <span className="text-gray-600">High</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-600 rounded-sm"></div>
              <span className="text-gray-600">Peak</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Transaction ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { id: '#TXN-001', customer: 'Sarah Johnson', amount: '$180.00', status: 'Completed', date: '2 hours ago' },
                { id: '#TXN-002', customer: 'Michael Chen', amount: '$95.00', status: 'Processing', date: '4 hours ago' },
                { id: '#TXN-003', customer: 'Emma Davis', amount: '$250.00', status: 'Completed', date: '6 hours ago' },
                { id: '#TXN-004', customer: 'David Wilson', amount: '$120.00', status: 'Cancelled', date: '1 day ago' },
                { id: '#TXN-005', customer: 'Lisa Brown', amount: '$85.00', status: 'Completed', date: '1 day ago' }
              ].map((transaction, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{transaction.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{transaction.customer}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{transaction.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      transaction.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      transaction.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                      transaction.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{transaction.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Products - Compact Design */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">Low Stock Products</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
        </div>
        
        <div className="divide-y divide-gray-100 ">
          {[
            { name: 'Chanel N°5', stock: 5, threshold: 10, status: 'critical' },
            { name: 'Dior Sauvage', stock: 8, threshold: 15, status: 'warning' },
            { name: 'YSL Black Opium', stock: 3, threshold: 10, status: 'critical' },
            { name: 'Tom Ford Tobacco Vanille', stock: 12, threshold: 20, status: 'warning' },
            { name: 'Jo Malone Wood Sage', stock: 2, threshold: 10, status: 'critical' }
          ].map((product, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-red-400 to-red-600 rounded-lg flex items-center justify-center">
                  <Package className="text-white text-xs" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{product.name}</p>
                  <p className="text-xs text-gray-500">Threshold: {product.threshold}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${
                  product.status === 'critical' ? 'text-red-600' : 'text-yellow-600'
                }`}>
                  {product.stock} units
                </p>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  product.status === 'critical' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {product.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Selling Products */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Selling Products</h3>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Today</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
        
        <div className="space-y-4">
          {[
            { name: 'Chanel N°5', price: '$180', sales: '245+ Sales', badge: '25%', color: 'green' },
            { name: 'Dior Sauvage', price: '$95', sales: '198+ Sales', badge: '22%', color: 'green' },
            { name: 'YSL Black Opium', price: '$120', sales: '156+ Sales', badge: '20%', color: 'green' },
            { name: 'Tom Ford Tobacco Vanille', price: '$250', sales: '89+ Sales', badge: '21%', color: 'red' },
            { name: 'Jo Malone London', price: '$85', sales: '87+ Sales', badge: '18%', color: 'green' }
          ].map((product, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{product.name}</p>
                <p className="text-xs text-gray-500">{product.sales}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{product.price}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  product.color === 'green' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {product.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Sales with Status Tags */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Sales</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
        </div>
        
        <div className="space-y-4">
          {[
            { id: '#SALE-001', customer: 'Sarah Johnson', amount: '$180.00', status: 'Completed', time: '2 hours ago' },
            { id: '#SALE-002', customer: 'Michael Chen', amount: '$95.00', status: 'Processing', time: '4 hours ago' },
            { id: '#SALE-003', customer: 'Emma Davis', amount: '$250.00', status: 'Completed', time: '6 hours ago' },
            { id: '#SALE-004', customer: 'David Wilson', amount: '$120.00', status: 'Cancelled', time: '1 day ago' },
            { id: '#SALE-005', customer: 'Lisa Brown', amount: '$85.00', status: 'Completed', time: '1 day ago' }
          ].map((sale, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{sale.id}</p>
                  <p className="text-xs text-gray-600">{sale.customer}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{sale.amount}</p>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  sale.status === 'Completed' ? 'bg-green-100 text-green-700' :
                  sale.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                  sale.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                  sale.status === 'On Hold' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {sale.status}
                </span>
                <p className="text-xs text-gray-500 mt-1">{sale.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Overview with Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Customer Overview</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Today</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
          
          {/* Donut Chart Placeholder */}
          <div className="flex items-center justify-center h-48 mb-4">
            <div className="relative w-32 h-32">
              <div className="w-32 h-32 rounded-full border-8 border-green-200"></div>
              <div className="absolute inset-0 w-32 h-32 rounded-full border-8 border-blue-500 border-r-transparent transform rotate-45"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">5.5K First Time</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">25%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">3.5K Return</span>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">21%</span>
            </div>
          </div>
        </div>

        {/* Top Customers Leaderboard */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Customers</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          
          <div className="space-y-4">
            {[
              { name: 'Sarah Johnson', spent: '$12,450', orders: 45, lastPurchase: '2 days ago', vip: true },
              { name: 'Michael Chen', spent: '$9,875', orders: 32, lastPurchase: '1 week ago', vip: true },
              { name: 'Emma Davis', spent: '$8,230', orders: 28, lastPurchase: '3 days ago', vip: false },
              { name: 'David Wilson', spent: '$7,650', orders: 25, lastPurchase: '5 days ago', vip: false },
              { name: 'Lisa Brown', spent: '$6,890', orders: 22, lastPurchase: '1 week ago', vip: false }
            ].map((customer, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-sm">{customer.name.charAt(0)}</span>
                    </div>
                    {customer.vip && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                        <Crown className="w-2 h-2 text-white" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{customer.name}</p>
                    <p className="text-xs text-gray-600">{customer.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{customer.spent}</p>
                  <p className="text-xs text-gray-600">{customer.lastPurchase}</p>
                  {customer.vip && (
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full mt-1">
                      VIP
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Categories */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Categories</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Luxury', count: 45, color: 'purple' },
            { name: 'Men', count: 38, color: 'blue' },
            { name: 'Women', count: 32, color: 'pink' },
            { name: 'Unisex', count: 28, color: 'green' }
          ].map((category, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className={`w-8 h-8 bg-${category.color}-100 rounded-lg flex items-center justify-center`}>
                  <Package className={`w-4 h-4 text-${category.color}-600`} />
                </div>
                <span className="text-xs text-gray-500">{category.count} products</span>
              </div>
              <h4 className="text-sm font-medium text-gray-900">{category.name}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* Stock Transfers Summary */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Stock Transfers</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
        </div>
        
        <div className="space-y-4 max-h-64 overflow-y-auto">
          {[
            { from: 'Main Store', to: 'Downtown Store', product: 'Chanel N°5', quantity: 25, date: '2 hours ago', status: 'completed' },
            { from: 'Mall Location', to: 'Airport Store', product: 'Dior Sauvage', quantity: 15, date: '4 hours ago', status: 'in-transit' },
            { from: 'Online Store', to: 'Main Store', product: 'YSL Black Opium', quantity: 30, date: '6 hours ago', status: 'completed' },
            { from: 'Downtown Store', to: 'Mall Location', product: 'Tom Ford Tobacco Vanille', quantity: 12, date: '1 day ago', status: 'completed' },
            { from: 'Airport Store', to: 'Online Store', product: 'Jo Malone Wood Sage', quantity: 20, date: '2 days ago', status: 'completed' }
          ].map((transfer, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                  <Truck className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{transfer.product}</p>
                  <p className="text-xs text-gray-600">
                    {transfer.from} → {transfer.to}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{transfer.quantity} units</p>
                <p className="text-xs text-gray-600">{transfer.date}</p>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full mt-1 ${
                  transfer.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {transfer.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Store-wise Performance Table */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Store Performance Summary</h3>
          <div className="flex items-center gap-2">
            <select className="text-sm border border-gray-300 rounded-md px-3 py-1">
              <option>All Regions</option>
              <option>North</option>
              <option>South</option>
              <option>East</option>
              <option>West</option>
            </select>
            <select className="text-sm border border-gray-300 rounded-md px-3 py-1">
              <option>This Month</option>
              <option>Last Month</option>
              <option>Last 3 Months</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Store Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Sales This Month</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Total Customers</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Last Active</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { name: 'Main Store', sales: '$125,450', customers: 1247, lastActive: '2 hours ago', status: 'active' },
                { name: 'Downtown Store', sales: '$98,320', customers: 892, lastActive: '1 hour ago', status: 'active' },
                { name: 'Mall Location', sales: '$87,650', customers: 756, lastActive: '30 mins ago', status: 'active' },
                { name: 'Airport Store', sales: '$65,890', customers: 543, lastActive: '5 hours ago', status: 'active' },
                { name: 'Online Store', sales: '$45,230', customers: 2156, lastActive: '1 min ago', status: 'active' }
              ].map((store, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                        <Store className="text-white text-sm" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{store.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{store.sales}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{store.customers.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{store.lastActive}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${store.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {store.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Activity Log */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">User Activity</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
        </div>
        
        <div className="space-y-4 max-h-64 overflow-y-auto">
          {[
            { user: 'Admin', action: 'added 20 units of Dior Sauvage', time: '5 minutes ago', type: 'inventory' },
            { user: 'Cashier', action: 'processed Sale #1123', time: '12 minutes ago', type: 'sale' },
            { user: 'Manager', action: 'updated store settings', time: '25 minutes ago', type: 'settings' },
            { user: 'Admin', action: 'created new product: Gucci Bloom', time: '1 hour ago', type: 'product' },
            { user: 'Cashier', action: 'processed refund #1120', time: '2 hours ago', type: 'refund' },
            { user: 'Manager', action: 'transferred 15 units to Downtown Store', time: '3 hours ago', type: 'transfer' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getActivityTypeColor(activity.type)}`}>
                {activity.type === 'inventory' && <Package className="w-4 h-4 text-blue-600" />}
                {activity.type === 'sale' && <ShoppingCart className="w-4 h-4 text-green-600" />}
                {activity.type === 'settings' && <Settings className="w-4 h-4 text-purple-600" />}
                {activity.type === 'product' && <Plus className="w-4 h-4 text-orange-600" />}
                {activity.type === 'refund' && <RotateCcw className="w-4 h-4 text-red-600" />}
                {activity.type === 'transfer' && <Truck className="w-4 h-4 text-gray-600" />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  <span className="text-blue-600">{activity.user}</span> {activity.action}
                </p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* POS Device Status Bar */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">POS Device Status</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Manage Devices</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <Monitor className="text-white text-sm" />
              </div>
              <span className="text-xs font-medium text-green-700">Online</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Active Terminals</p>
            <p className="text-2xl font-bold text-gray-900">5</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Clock className="text-white text-sm" />
              </div>
              <span className="text-xs font-medium text-blue-700">Synced</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Last Sync</p>
            <p className="text-2xl font-bold text-gray-900">10m</p>
          </div>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                <Activity className="text-white text-sm" />
              </div>
              <span className="text-xs font-medium text-purple-700">Status</span>
            </div>
            <p className="text-sm font-medium text-gray-900">System Health</p>
            <p className="text-lg font-semibold text-gray-900">Excellent</p>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Total Devices:</span>
            <span className="font-medium text-gray-900">8</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Offline Devices:</span>
            <span className="font-medium text-red-600">3</span>
          </div>
        </div>
      </div>
    </div>
  )

  const renderStores = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Store Management</h2>
        <button 
          onClick={() => handleAddStore()}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
        >
          Add New Store
        </button>
      </div>

      {/* Store Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Downtown Store', location: 'New York, NY', status: 'active', sales: '$450K', staff: 8 },
          { name: 'Mall Location', location: 'Los Angeles, CA', status: 'active', sales: '$380K', staff: 6 },
          { name: 'Airport Store', location: 'Miami, FL', status: 'active', sales: '$320K', staff: 4 },
          { name: 'Online Store', location: 'Virtual', status: 'active', sales: '$280K', staff: 3 },
          { name: 'Plaza Store', location: 'Chicago, IL', status: 'maintenance', sales: '$0', staff: 0 },
          { name: 'Beach Store', location: 'San Diego, CA', status: 'active', sales: '$210K', staff: 5 }
        ].map((store, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                <Store className="text-white text-xl" />
              </div>
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                store.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {store.status}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{store.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{store.location}</p>
            <div className="flex items-center justify-between">
              <div className="text-sm">
                <span className="text-gray-600">Sales: </span>
                <span className="font-semibold text-gray-900">{store.sales}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-600">Staff: </span>
                <span className="font-semibold text-gray-900">{store.staff}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderProducts = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Product Management</h2>
        <div className="flex gap-3">
          <button 
            onClick={() => handleImportProducts()}
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            Import Products
          </button>
          <button 
            onClick={() => handleAddProduct()}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            Add Product
          </button>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { name: 'Chanel N°5', category: 'Luxury', price: '$180', stock: 25, status: 'active' },
                { name: 'Dior Sauvage', category: 'Men', price: '$95', stock: 30, status: 'active' },
                { name: 'YSL Black Opium', category: 'Women', price: '$120', stock: 20, status: 'active' },
                { name: 'Tom Ford Tobacco Vanille', category: 'Unisex', price: '$250', stock: 15, status: 'active' },
                { name: 'Jo Malone Wood Sage', category: 'Unisex', price: '$85', stock: 35, status: 'active' }
              ].map((product, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                        <Package className="text-white text-sm" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.category}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.price}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      product.stock > 20 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-3">
                      <button 
                        onClick={() => handleEditProduct(product)}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteProduct(product)}
                        className="text-sm text-red-600 hover:text-red-800 font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderInventory = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Inventory Management</h2>
        <div className="flex gap-3">
          <button 
            onClick={() => handleStockOut()}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            Stock Out
          </button>
          <button 
            onClick={() => handleStockIn()}
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            Stock In
          </button>
        </div>
      </div>

      {/* Low Stock Alert Banner */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-400 rounded-lg flex items-center justify-center">
              <AlertTriangle className="text-white text-sm" />
            </div>
            <div>
              <p className="text-sm font-medium text-orange-900">
                8 products are running low on stock
              </p>
            </div>
          </div>
          <button 
            onClick={() => handleViewLowStock()}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg"
          >
            View All
          </button>
        </div>
      </div>

      {/* Inventory Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Products Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center">
              <Package className="text-white text-lg" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Products</h3>
          <p className="text-3xl font-bold text-gray-900">156</p>
        </div>

        {/* Low Stock Items Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
              <AlertTriangle className="text-white text-lg" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">Low Stock Items</h3>
          <p className="text-3xl font-bold text-gray-900">8</p>
        </div>

        {/* Out of Stock Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-red-400 to-pink-500 rounded-lg flex items-center justify-center">
              <Package className="text-white text-lg" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">Out of Stock</h3>
          <p className="text-3xl font-bold text-gray-900">3</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by product name or SKU"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Store</label>
              <select 
                value={storeFilter}
                onChange={(e) => setStoreFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">All Stores</option>
                <option value="Main Store">Main Store</option>
                <option value="Downtown Store">Downtown Store</option>
                <option value="Mall Location">Mall Location</option>
                <option value="Airport Store">Airport Store</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">All Categories</option>
                <option value="Luxury">Luxury</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Unisex">Unisex</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stock Status</label>
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">All</option>
                <option value="in-stock">In Stock</option>
                <option value="low-stock">Low Stock</option>
                <option value="out-of-stock">Out of Stock</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Product Name</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Store</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Quantity Available</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Min Threshold</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Stock Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentItems.map((product, index) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                        <Package className="text-white text-sm" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.sku}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.store}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.quantity}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.threshold}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      product.status === 'in-stock' ? 'bg-green-100 text-green-700' :
                      product.status === 'low-stock' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {product.status === 'in-stock' ? 'In Stock' :
                       product.status === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-3">
                      <button 
                        onClick={() => handleEditInventory(product)}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleViewInventory(product)}
                        className="text-sm text-green-600 hover:text-green-800 font-medium"
                      >
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to <span className="font-medium">{Math.min(indexOfLastItem, filteredInventory.length)}</span> of <span className="font-medium">{filteredInventory.length}</span> results
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-3 py-1 text-sm rounded-md border ${
                  currentPage === 1 
                    ? 'text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed' 
                    : 'text-gray-500 bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNumber => (
                <button
                  key={pageNumber}
                  onClick={() => handlePageChange(pageNumber)}
                  className={`px-3 py-1 text-sm rounded-md border ${
                    currentPage === pageNumber
                      ? 'text-white bg-purple-600 border-purple-600'
                      : 'text-gray-500 bg-white border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}
              
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 text-sm rounded-md border ${
                  currentPage === totalPages 
                    ? 'text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed' 
                    : 'text-gray-500 bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Logs Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Stock Logs / History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Store</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">User</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { date: '2024-01-15', product: 'Chanel N°5', type: 'Stock In', quantity: '+50', store: 'Main Store', user: 'John Admin' },
                { date: '2024-01-14', product: 'Dior Sauvage', type: 'Stock Out', quantity: '-5', store: 'Downtown Store', user: 'Sarah Manager' },
                { date: '2024-01-13', product: 'YSL Black Opium', type: 'Transfer', quantity: '-10', store: 'Mall Location', user: 'Mike Cashier' },
                { date: '2024-01-12', product: 'Tom Ford Tobacco Vanille', type: 'Stock In', quantity: '+25', store: 'Airport Store', user: 'Emma Manager' },
                { date: '2024-01-11', product: 'Jo Malone Wood Sage', type: 'Stock Out', quantity: '-8', store: 'Main Store', user: 'Alex Cashier' }
              ].map((log, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3 text-sm text-gray-600">{log.date}</td>
                  <td className="px-6 py-3 text-sm font-medium text-gray-900">{log.product}</td>
                  <td className="px-6 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      log.type === 'Stock In' ? 'bg-green-100 text-green-700' :
                      log.type === 'Stock Out' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {log.type}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm font-medium text-gray-900">{log.quantity}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{log.store}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{log.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderPOS = () => (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-gray-800">POS Management</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* POS Devices */}
        <div className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center">
              <CreditCard className="text-white text-lg" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">Online</span>
          </div>
          <h3 className="font-medium text-gray-800 mb-1">POS Terminal #1</h3>
          <p className="text-xs text-gray-500 mb-2">Downtown Store</p>
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">Last Transaction: 2 min ago</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
              <CreditCard className="text-white text-lg" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">Online</span>
          </div>
          <h3 className="font-medium text-gray-800 mb-1">POS Terminal #2</h3>
          <p className="text-xs text-gray-500 mb-2">Mall Location</p>
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">Last Transaction: 5 min ago</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
              <CreditCard className="text-white text-lg" />
            </div>
            <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded-full">Offline</span>
          </div>
          <h3 className="font-medium text-gray-800 mb-1">POS Terminal #3</h3>
          <p className="text-xs text-gray-500 mb-2">Airport Store</p>
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">Last Transaction: 1 hour ago</span>
          </div>
        </div>
      </div>

      {/* POS Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { title: 'Active Terminals', value: '8', icon: CreditCard, color: 'from-green-400 to-emerald-500' },
          { title: 'Today\'s Transactions', value: '156', icon: ShoppingCart, color: 'from-blue-400 to-cyan-500' },
          { title: 'Average Transaction', value: '$85', icon: DollarSign, color: 'from-purple-400 to-pink-500' }
        ].map((stat, index) => (
          <div key={index} className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="text-white text-lg" />
              </div>
            </div>
            <h3 className="text-gray-600 text-xs font-medium mt-2">{stat.title}</h3>
            <p className="text-xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )

  const renderSales = () => (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-gray-800">Sales Management</h2>
      
      {/* Sales Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {[
          { title: 'Today\'s Sales', value: '$12,450', change: '+15%', icon: DollarSign, color: 'from-green-400 to-emerald-500' },
          { title: 'This Week', value: '$89,230', change: '+8%', icon: Calendar, color: 'from-blue-400 to-cyan-500' },
          { title: 'This Month', value: '$345,670', change: '+22%', icon: TrendingUp, color: 'from-purple-400 to-pink-500' },
          { title: 'Total Orders', value: '1,247', change: '+12%', icon: ShoppingCart, color: 'from-orange-400 to-red-500' }
        ].map((stat, index) => (
          <div key={index} className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-10 h-10 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="text-white text-lg" />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">{stat.change}</span>
            </div>
            <h3 className="text-gray-600 text-xs font-medium">{stat.title}</h3>
            <p className="text-xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Sales Table */}
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { id: '#INV-001', customer: 'Sarah Johnson', amount: '$180', status: 'completed', date: '2024-01-15' },
                { id: '#INV-002', customer: 'Mike Chen', amount: '$95', status: 'pending', date: '2024-01-15' },
                { id: '#INV-003', customer: 'Emma Davis', amount: '$250', status: 'completed', date: '2024-01-14' },
                { id: '#INV-004', customer: 'Alex Brown', amount: '$145', status: 'processing', date: '2024-01-14' }
              ].map((sale, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{sale.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{sale.customer}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{sale.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      sale.status === 'completed' ? 'bg-green-100 text-green-600' :
                      sale.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {sale.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{sale.date}</td>
                  <td className="px-4 py-3">
                    <div className="flex space-x-2">
                      <button className="text-xs text-blue-600 hover:text-blue-800">View</button>
                      <button className="text-xs text-green-600 hover:text-green-800">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderCustomers = () => (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-gray-800">Customer Management</h2>
      
      {/* Customer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {[
          { title: 'Total Customers', value: '2,847', icon: Users, color: 'from-blue-400 to-cyan-500' },
          { title: 'New This Month', value: '156', icon: UserPlus, color: 'from-green-400 to-emerald-500' },
          { title: 'VIP Customers', value: '89', icon: Users, color: 'from-purple-400 to-pink-500' },
          { title: 'Average Order Value', value: '$125', icon: DollarSign, color: 'from-orange-400 to-red-500' }
        ].map((stat, index) => (
          <div key={index} className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="text-white text-lg" />
              </div>
            </div>
            <h3 className="text-gray-600 text-xs font-medium mt-2">{stat.title}</h3>
            <p className="text-xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Customer Table */}
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Total Spent</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Orders</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { name: 'Sarah Johnson', email: 'sarah@email.com', spent: '$2,450', orders: 15, status: 'VIP' },
                { name: 'Mike Chen', email: 'mike@email.com', spent: '$1,890', orders: 12, status: 'Regular' },
                { name: 'Emma Davis', email: 'emma@email.com', spent: '$3,120', orders: 18, status: 'VIP' },
                { name: 'Alex Brown', email: 'alex@email.com', spent: '$950', orders: 8, status: 'Regular' }
              ].map((customer, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center mr-3">
                        <Users className="text-white text-sm" />
                      </div>
                      <span className="text-sm font-medium text-gray-800">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{customer.email}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{customer.spent}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{customer.orders}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      customer.status === 'VIP' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex space-x-2">
                      <button className="text-xs text-blue-600 hover:text-blue-800">View</button>
                      <button className="text-xs text-green-600 hover:text-green-800">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderSettings = () => (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-gray-800">System Settings</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* General Settings */}
        <div className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">General Settings</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" defaultValue="Perfume Store" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Default Currency</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tax Rate (%)</label>
              <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" defaultValue="8" />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Low Stock Alerts</span>
              <button className="w-10 h-6 bg-green-500 rounded-full relative">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Sales Notifications</span>
              <button className="w-10 h-6 bg-green-500 rounded-full relative">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">System Updates</span>
              <button className="w-10 h-6 bg-gray-300 rounded-full relative">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderLogs = () => (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-gray-800">System Logs</h2>
      
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Timestamp</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Action</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Details</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { timestamp: '2024-01-15 14:30:25', user: 'john@perfumestore.com', action: 'Login', details: 'Successful login', status: 'success' },
                { timestamp: '2024-01-15 14:25:10', user: 'sarah@perfumestore.com', action: 'Product Update', details: 'Updated Chanel N°5 price', status: 'success' },
                { timestamp: '2024-01-15 14:20:15', user: 'mike@perfumestore.com', action: 'Sale', details: 'Completed sale #INV-001', status: 'success' },
                { timestamp: '2024-01-15 14:15:30', user: 'system', action: 'Backup', details: 'Daily backup completed', status: 'success' },
                { timestamp: '2024-01-15 14:10:45', user: 'emma@perfumestore.com', action: 'Login Failed', details: 'Invalid password attempt', status: 'error' }
              ].map((log, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-gray-600">{log.timestamp}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{log.user}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{log.action}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{log.details}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      log.status === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )



  const renderUsers = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg">
          Add User
        </button>
      </div>

      {/* User Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Store</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Last Login</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { name: 'Admin User', email: 'admin@perfumepos.com', role: 'Admin', store: 'All Stores', status: 'Active', lastLogin: '2024-01-15 14:30' },
                { name: 'Store Manager', email: 'manager@perfumepos.com', role: 'Store Manager', store: 'Main Store', status: 'Active', lastLogin: '2024-01-15 13:45' },
                { name: 'Cashier User', email: 'cashier@perfumepos.com', role: 'Cashier', store: 'Main Store', status: 'Active', lastLogin: '2024-01-15 12:20' }
              ].map((user, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                        <User className="text-white text-sm" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.role}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.store}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.lastLogin}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-3">
                      <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                        Edit
                      </button>
                      <button className="text-sm text-red-600 hover:text-red-800 font-medium">
                        Deactivate
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderReports = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg">
            Export Report
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg">
            Generate Report
          </button>
        </div>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Sales</p>
              <p className="text-2xl font-bold text-gray-900">$48,988,078</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-red-600">-22% from last month</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">487</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-green-600">+15% from last month</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Products Sold</p>
              <p className="text-2xl font-bold text-gray-900">156</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="text-purple-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-green-600">+8% from last month</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Customers</p>
              <p className="text-2xl font-bold text-gray-900">4,896</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Users className="text-orange-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-green-600">+12% from last month</span>
          </div>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Sales Trend</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">Sales trend chart will be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    try {
      switch (activeTab) {
        case 'dashboard':
          return renderDashboard()
        case 'stores':
          return renderStores()
        case 'products':
          return renderProducts()
        case 'inventory':
          return renderInventory()
        case 'pos':
          return renderPOS()
        case 'sales':
          return renderSales()
        case 'customers':
          return renderCustomers()
        case 'users':
          return renderUsers()
        case 'reports':
          return renderReports()
        case 'settings':
          return renderSettings()
        case 'logs':
          return renderLogs()
        default:
          return renderDashboard()
      }
    } catch (error) {
      console.error('Error rendering content:', error)
      return (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Error Loading Content</h2>
          <p className="text-gray-600">There was an error loading the dashboard content. Please try refreshing the page.</p>
        </div>
      )
    }
  }

  return (
    <div className="w-full">
      {/* Main content */}
      <main className="w-full">
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            {/* Content */}
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard 