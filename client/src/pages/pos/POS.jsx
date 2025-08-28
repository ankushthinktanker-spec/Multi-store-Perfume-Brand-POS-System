import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const POS = () => {
  const { user } = useAuth()
  const [cart, setCart] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: ''
  })
  const [showReceipt, setShowReceipt] = useState(false)
  const [currentSale, setCurrentSale] = useState(null)

  // Mock products data
  const products = [
    { id: 1, name: 'Chanel N°5', price: 180, category: 'Luxury', stock: 25, sku: 'CHN001' },
    { id: 2, name: 'Dior Sauvage', price: 95, category: 'Men', stock: 30, sku: 'DS001' },
    { id: 3, name: 'YSL Black Opium', price: 120, category: 'Women', stock: 20, sku: 'YSL001' },
    { id: 4, name: 'Tom Ford Tobacco Vanille', price: 250, category: 'Unisex', stock: 15, sku: 'TFT001' },
    { id: 5, name: 'Jo Malone Wood Sage', price: 85, category: 'Unisex', stock: 35, sku: 'JMW001' },
    { id: 6, name: 'Bleu de Chanel', price: 110, category: 'Men', stock: 28, sku: 'BDC001' },
    { id: 7, name: 'Miss Dior', price: 135, category: 'Women', stock: 22, sku: 'MD001' },
    { id: 8, name: 'Acqua di Gio', price: 90, category: 'Men', stock: 40, sku: 'ADG001' },
    { id: 9, name: 'La Vie Est Belle', price: 145, category: 'Women', stock: 18, sku: 'LVEB001' },
    { id: 10, name: 'Sauvage Elixir', price: 180, category: 'Men', stock: 12, sku: 'SE001' }
  ]

  const categories = ['all', 'Luxury', 'Men', 'Women', 'Unisex']

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Add to cart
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

  // Update quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart(cart.filter(item => item.id !== productId))
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      ))
    }
  }

  // Remove from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  // Process payment
  const processPayment = () => {
    if (cart.length === 0) return

    const sale = {
      id: Date.now(),
      items: cart,
      subtotal,
      tax,
      total,
      paymentMethod,
      customerInfo,
      date: new Date().toISOString(),
      cashier: user?.fullName || 'Unknown'
    }

    setCurrentSale(sale)
    setShowReceipt(true)
    setCart([])
    setCustomerInfo({ name: '', email: '', phone: '' })
  }

  if (showReceipt) {
    return (
      <div className="p-4">
        <div className="max-w-md mx-auto">
          <div className="bg-white p-6 border rounded">
            <h2 className="text-2xl font-bold mb-4">Receipt</h2>
            
            {currentSale && (
              <>
                <div className="mb-4">
                  <p><strong>Sale ID:</strong> #{currentSale.id}</p>
                  <p><strong>Date:</strong> {new Date(currentSale.date).toLocaleDateString()}</p>
                  <p><strong>Cashier:</strong> {currentSale.cashier}</p>
                  {currentSale.customerInfo.name && (
                    <p><strong>Customer:</strong> {currentSale.customerInfo.name}</p>
                  )}
                </div>

                <div className="border-t border-b py-3 mb-4">
                  {currentSale.items.map(item => (
                    <div key={item.id} className="flex justify-between mb-2">
                      <span>{item.name} x{item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-4">
                  <p><strong>Subtotal:</strong> ${currentSale.subtotal.toFixed(2)}</p>
                  <p><strong>Tax:</strong> ${currentSale.tax.toFixed(2)}</p>
                  <p><strong>Total:</strong> ${currentSale.total.toFixed(2)}</p>
                </div>

                <div className="text-center">
                  <p>Payment Method: {currentSale.paymentMethod}</p>
                  <p>Thank you!</p>
                </div>

                <button
                  onClick={() => setShowReceipt(false)}
                  className="mt-4 px-4 py-2 bg-gray-500 text-white rounded"
                >
                  New Sale
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white p-6 border rounded mb-6">
          <h1 className="text-2xl font-bold mb-2">Point of Sale</h1>
          <p>Welcome, {user?.fullName || user?.username || 'User'}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Products */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 border rounded">
              <div className="flex gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 p-2 border rounded"
                />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="p-2 border rounded"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="p-4 border rounded cursor-pointer hover:bg-gray-50"
                    onClick={() => addToCart(product)}
                  >
                    <h3 className="font-bold mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-1">{product.category}</p>
                    <p className="text-sm text-gray-600 mb-2">SKU: {product.sku}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold">${product.price}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        product.stock > 10 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        Stock: {product.stock}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cart and Payment */}
          <div className="space-y-6">
            {/* Customer Info */}
            <div className="bg-white p-4 border rounded">
              <h3 className="font-bold mb-3">Customer Information</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Customer Name"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  className="w-full p-2 border rounded"
                />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  className="w-full p-2 border rounded"
                />
                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            {/* Cart */}
            <div className="bg-white p-4 border rounded">
              <h3 className="font-bold mb-3">Cart ({cart.length} items)</h3>
              
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Cart is empty</p>
              ) : (
                <div className="space-y-3">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div>
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-sm text-gray-600">${item.price} x {item.quantity}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="w-6 h-6 bg-red-200 text-red-800 rounded flex items-center justify-center"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Payment */}
            <div className="bg-white p-4 border rounded">
              <h3 className="font-bold mb-3">Payment</h3>
              
              <div className="mb-3">
                <label className="block text-sm mb-2">Payment Method</label>
                <div className="grid grid-cols-3 gap-2">
                  {['cash', 'card', 'mobile'].map(method => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      className={`p-2 text-sm rounded ${
                        paymentMethod === method
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200'
                      }`}
                    >
                      {method.charAt(0).toUpperCase() + method.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-3 mb-4">
                <div className="flex justify-between mb-2">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Tax (8%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={processPayment}
                disabled={cart.length === 0}
                className={`w-full p-3 rounded ${
                  cart.length === 0
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                Process Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default POS
