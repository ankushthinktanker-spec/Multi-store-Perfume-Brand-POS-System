import React, { useState, useRef } from 'react'
import { 
  Search, 
  Plus, 
  Minus, 
  ShoppingCart, 
  DollarSign, 
  X, 
  Trash2,
  CreditCard,
  Receipt,
  User,
  Package,
  QrCode,
  Star
} from 'lucide-react'
import { salesService } from '../../services/salesService'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

const CashierPOS = () => {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [showCustomerModal, setShowCustomerModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showReceipt, setShowReceipt] = useState(false)
  const [currentSale, setCurrentSale] = useState(null)
  const [barcodeInput, setBarcodeInput] = useState('')
  const [scanMode, setScanMode] = useState(false)
  const [favoriteProducts, setFavoriteProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isProcessing, setIsProcessing] = useState(false)
  
  const barcodeInputRef = useRef(null)

  // Enhanced perfume products data
  const products = [
    { id: 1, name: 'Chanel N°5', sku: 'CHN001', barcode: '1234567890123', price: 180.00, stock: 45, category: 'Luxury', brand: 'Chanel' },
    { id: 2, name: 'Dior Sauvage', sku: 'DIR001', barcode: '1234567890124', price: 95.00, stock: 38, category: 'Men', brand: 'Dior' },
    { id: 3, name: 'YSL Black Opium', sku: 'YSL001', barcode: '1234567890125', price: 120.00, stock: 32, category: 'Women', brand: 'YSL' },
    { id: 4, name: 'Tom Ford Tobacco Vanille', sku: 'TFTV001', barcode: '1234567890126', price: 250.00, stock: 2, category: 'Unisex', brand: 'Tom Ford' },
    { id: 5, name: 'Jo Malone Wood Sage', sku: 'JMW001', barcode: '1234567890127', price: 85.00, stock: 1, category: 'Unisex', brand: 'Jo Malone' },
    { id: 6, name: 'Bleu de Chanel', sku: 'BDC001', barcode: '1234567890128', price: 135.00, stock: 3, category: 'Men', brand: 'Chanel' },
    { id: 7, name: 'Miss Dior', sku: 'MD001', barcode: '1234567890129', price: 145.00, stock: 22, category: 'Women', brand: 'Dior' },
    { id: 8, name: 'Acqua di Gio', sku: 'ADG001', barcode: '1234567890130', price: 90.00, stock: 40, category: 'Men', brand: 'Giorgio Armani' },
    { id: 9, name: 'La Vie Est Belle', sku: 'LVEB001', barcode: '1234567890131', price: 145.00, stock: 18, category: 'Women', brand: 'Lancôme' },
    { id: 10, name: 'Sauvage Elixir', sku: 'SE001', barcode: '1234567890132', price: 180.00, stock: 12, category: 'Men', brand: 'Dior' },
    { id: 11, name: 'Good Girl', sku: 'GG001', barcode: '1234567890133', price: 165.00, stock: 28, category: 'Women', brand: 'Carolina Herrera' },
    { id: 12, name: 'Light Blue', sku: 'LB001', barcode: '1234567890134', price: 75.00, stock: 35, category: 'Women', brand: 'Dolce & Gabbana' },
    { id: 13, name: 'The One', sku: 'TO001', barcode: '1234567890135', price: 95.00, stock: 25, category: 'Women', brand: 'Dolce & Gabbana' },
    { id: 14, name: 'Eros', sku: 'EROS001', barcode: '1234567890136', price: 85.00, stock: 42, category: 'Men', brand: 'Versace' },
    { id: 15, name: 'Dylan Blue', sku: 'DB001', barcode: '1234567890137', price: 95.00, stock: 30, category: 'Men', brand: 'Versace' },
    { id: 16, name: 'My Way', sku: 'MW001', barcode: '1234567890138', price: 105.00, stock: 20, category: 'Women', brand: 'Giorgio Armani' },
    { id: 17, name: 'Si Passione', sku: 'SP001', barcode: '1234567890139', price: 115.00, stock: 15, category: 'Women', brand: 'Giorgio Armani' },
    { id: 18, name: 'Libre', sku: 'LIB001', barcode: '1234567890140', price: 125.00, stock: 33, category: 'Women', brand: 'YSL' },
    { id: 19, name: 'L\'Homme', sku: 'LH001', barcode: '1234567890141', price: 110.00, stock: 27, category: 'Men', brand: 'YSL' },
    { id: 20, name: 'Mon Guerlain', sku: 'MG001', barcode: '1234567890142', price: 155.00, stock: 19, category: 'Women', brand: 'Guerlain' },
    { id: 21, name: 'L\'Instant', sku: 'LI001', barcode: '1234567890143', price: 140.00, stock: 8, category: 'Women', brand: 'Guerlain' },
    { id: 22, name: 'Boss Bottled', sku: 'BB001', barcode: '1234567890144', price: 75.00, stock: 45, category: 'Men', brand: 'Hugo Boss' },
    { id: 23, name: 'Boss The Scent', sku: 'BTS001', barcode: '1234567890145', price: 85.00, stock: 22, category: 'Men', brand: 'Hugo Boss' },
    { id: 24, name: 'Flowerbomb', sku: 'FB001', barcode: '1234567890146', price: 135.00, stock: 16, category: 'Women', brand: 'Viktor&Rolf' },
    { id: 25, name: 'Spicebomb', sku: 'SB001', barcode: '1234567890147', price: 125.00, stock: 29, category: 'Men', brand: 'Viktor&Rolf' },
    { id: 26, name: 'Angel', sku: 'ANG001', barcode: '1234567890148', price: 145.00, stock: 11, category: 'Women', brand: 'Thierry Mugler' },
    { id: 27, name: 'A*Men', sku: 'AM001', barcode: '1234567890149', price: 135.00, stock: 14, category: 'Men', brand: 'Thierry Mugler' },
    { id: 28, name: 'Pleasures', sku: 'PL001', barcode: '1234567890150', price: 95.00, stock: 38, category: 'Women', brand: 'Estée Lauder' },
    { id: 29, name: 'Beautiful', sku: 'BF001', barcode: '1234567890151', price: 105.00, stock: 26, category: 'Women', brand: 'Estée Lauder' },
    { id: 30, name: 'Beyond Paradise', sku: 'BP001', barcode: '1234567890152', price: 115.00, stock: 9, category: 'Women', brand: 'Estée Lauder' }
  ]

  // Mock customers data
  const customers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@email.com', phone: '+1 (555) 123-4567', loyaltyPoints: 450, status: 'VIP' },
    { id: 2, name: 'Bob Smith', email: 'bob@email.com', phone: '+1 (555) 234-5678', loyaltyPoints: 280, status: 'Regular' },
    { id: 3, name: 'Carol Davis', email: 'carol@email.com', phone: '+1 (555) 345-6789', loyaltyPoints: 680, status: 'VIP' }
  ]

  const categories = ['all', 'Luxury', 'Men', 'Women', 'Unisex', 'Fresh', 'Oriental', 'Floral', 'Woody', 'Citrus']

  // Barcode scanning functionality
  const handleBarcodeScan = (barcode) => {
    const product = products.find(p => p.barcode === barcode)
    if (product) {
      addToCart(product)
      setBarcodeInput('')
    } else {
      alert('Product not found for barcode: ' + barcode)
    }
  }

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.barcode.includes(searchTerm) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ))
    }
  }

  const toggleFavorite = (product) => {
    const isFavorite = favoriteProducts.some(p => p.id === product.id)
    if (isFavorite) {
      setFavoriteProducts(favoriteProducts.filter(p => p.id !== product.id))
    } else {
      setFavoriteProducts([...favoriteProducts, product])
    }
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }

  const processPayment = () => {
    if (cart.length === 0) return
    setShowPaymentModal(true)
  }

  const completeSale = async () => {
    if (cart.length === 0) return

    setIsProcessing(true)
    
    try {
      // Prepare sale data according to backend API requirements
      const saleData = {
        store: user?.store?._id || user?.store, // Store ID from user context
        customer: selectedCustomer?.id || null, // Customer ID if selected
        items: cart.map(item => ({
          product: item.id, // Product ID
          variantIndex: 0, // Default variant index (since our mock products don't have variants)
          quantity: item.quantity
        })),
        payment: {
          method: paymentMethod,
          amountPaid: getCartTotal(),
          details: {}
        },
        notes: `Sale completed via POS by ${user?.firstName || user?.username || 'Cashier'}`
      }

      const response = await salesService.createSale(saleData)
      
      if (response.success) {
        setCurrentSale(response.data)
        setShowReceipt(true)
        setShowPaymentModal(false)
        setCart([])
        setSelectedCustomer(null)
        toast.success('Sale completed successfully!')
      } else {
        toast.error('Failed to complete sale: ' + (response.message || 'Unknown error'))
      }
    } catch (error) {
      console.error('Sale completion error:', error)
      toast.error('An error occurred during sale completion: ' + (error.message || 'Unknown error'))
    } finally {
      setIsProcessing(false)
    }
  }

  const getStockStatus = (stock) => {
    if (stock <= 0) return { color: 'bg-red-100 text-red-800', text: 'Out of Stock' }
    if (stock <= 5) return { color: 'bg-yellow-100 text-yellow-800', text: 'Low Stock' }
    return { color: 'bg-green-100 text-green-800', text: 'In Stock' }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Enhanced POS System</h1>
            <p className="text-sm text-gray-600">Professional Cashier Interface</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCustomerModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <User className="h-4 w-4" />
              {selectedCustomer ? selectedCustomer.name : 'Select Customer'}
            </button>
            <button
              onClick={() => setScanMode(!scanMode)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                scanMode 
                  ? 'bg-green-600 text-white hover:bg-green-700' 
                  : 'bg-gray-600 text-white hover:bg-gray-700'
              }`}
            >
              <QrCode className="h-4 w-4" />
              {scanMode ? 'Scanning...' : 'Barcode Mode'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-120px)]">
        {/* Left Panel - Products */}
        <div className="flex-1 p-4">
          {/* Enhanced Search & Filters */}
          <div className="mb-6 space-y-4">
            {/* Barcode Input */}
            {scanMode && (
              <div className="relative">
                <QrCode className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-600" />
                <input
                  ref={barcodeInputRef}
                  type="text"
                  placeholder="Scan barcode or enter manually..."
                  value={barcodeInput}
                  onChange={(e) => setBarcodeInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleBarcodeScan(barcodeInput)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg bg-green-50"
                />
                <button
                  onClick={() => handleBarcodeScan(barcodeInput)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Scan
                </button>
              </div>
            )}

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products by name, SKU, or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
                  ))}
                </select>
              </div>
              <span className="text-sm text-gray-600">Found {filteredProducts.length} products</span>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => addToCart(product)}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl mx-auto mb-3">
                    🧴
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-1 truncate">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-green-600">${product.price.toFixed(2)}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStockStatus(product.stock).color}`}>
                      {getStockStatus(product.stock).text}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
                    <span>SKU: {product.sku}</span>
                    <span>Stock: {product.stock}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(product)
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        favoriteProducts.some(p => p.id === product.id)
                          ? 'text-yellow-600 bg-yellow-100'
                          : 'text-gray-400 hover:text-yellow-600 hover:bg-yellow-50'
                      }`}
                    >
                      <Star className="h-4 w-4" />
                    </button>
                    
                    <button className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center gap-1">
                      <Plus className="h-3 w-3" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600">Try adjusting your search terms</p>
            </div>
          )}
        </div>

        {/* Right Panel - Enhanced Cart */}
        <div className="w-full lg:w-96 bg-white border-l border-gray-200 flex flex-col">
          {/* Cart Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Shopping Cart</h2>
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-gray-600" />
                <span className="text-sm text-gray-600">({getCartCount()} items)</span>
              </div>
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Cart is empty</h3>
                <p className="text-gray-600">Add products to start a sale</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{item.name}</h4>
                        <p className="text-sm text-gray-500">{item.brand} • {item.sku}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        ${item.price.toFixed(2)} each
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <span className="font-semibold text-green-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span className="text-green-600">${getCartTotal().toFixed(2)}</span>
                </div>
                
                <button
                  onClick={processPayment}
                  className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-lg flex items-center justify-center gap-2"
                >
                  <CreditCard className="h-5 w-5" />
                  Process Payment
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Customer Selection Modal */}
      {showCustomerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Select Customer</h2>
              <button onClick={() => setShowCustomerModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => {
                  setSelectedCustomer({ id: 0, name: 'Walk-in Customer', status: 'New' })
                  setShowCustomerModal(false)
                }}
                className="w-full p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="font-medium text-gray-900">Walk-in Customer</div>
                <div className="text-sm text-gray-500">No customer information</div>
              </button>
              
              {customers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => {
                    setSelectedCustomer(customer)
                    setShowCustomerModal(false)
                  }}
                  className="w-full p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{customer.name}</div>
                      <div className="text-sm text-gray-500">{customer.email} • {customer.phone}</div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        customer.status === 'VIP' ? 'bg-purple-100 text-purple-800' :
                        customer.status === 'Regular' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {customer.status}
                      </span>
                      <div className="text-xs text-gray-500 mt-1">
                        {customer.loyaltyPoints} points
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Payment</h2>
              <button onClick={() => setShowPaymentModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-2"
                    />
                    <DollarSign className="h-4 w-4 mr-2" />
                    Cash
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-2"
                    />
                    <CreditCard className="h-4 w-4 mr-2" />
                    Credit/Debit Card
                  </label>
                </div>
              </div>
              
              <div className="text-center py-4">
                <div className="text-2xl font-bold text-green-600">${getCartTotal().toFixed(2)}</div>
                <div className="text-sm text-gray-500">Total Amount</div>
              </div>
              
              <button
                onClick={completeSale}
                disabled={isProcessing}
                className={`w-full py-3 rounded-lg transition-colors font-medium flex items-center justify-center gap-2 ${
                  isProcessing 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-5 w-5" />
                    Complete Sale
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {showReceipt && currentSale && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Sale Receipt</h2>
              <button onClick={() => setShowReceipt(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="text-center border-b border-gray-200 pb-4">
                <h3 className="text-lg font-semibold text-gray-900">Perfume POS System</h3>
                <p className="text-sm text-gray-500">Receipt #{currentSale.id}</p>
                <p className="text-sm text-gray-500">{new Date(currentSale.date).toLocaleString()}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Items:</h4>
                <div className="space-y-2">
                  {currentSale.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.name} x{item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between font-semibold">
                  <span>Total:</span>
                  <span>${currentSale.total.toFixed(2)}</span>
                </div>
                <div className="text-sm text-gray-500 mt-2">
                  Payment: {currentSale.paymentMethod}<br/>
                  Customer: {currentSale.customer?.name || 'Walk-in Customer'}<br/>
                  Cashier: {currentSale.cashier}
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowReceipt(false)}
                  className="flex-1 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Receipt className="h-4 w-4" />
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CashierPOS
