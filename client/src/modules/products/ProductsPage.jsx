import React, { useState, useEffect } from 'react'
import { Search, Filter, RefreshCw, Eye, Edit, Trash2, Package } from 'lucide-react'
import { fetchProducts, fetchBrands, fetchCategories } from './api'

const ProductsPage = () => {
  const [products, setProducts] = useState([])
  const [brands, setBrands] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalProducts, setTotalProducts] = useState(0)
  
  const limit = 10
  const canEditProducts = false // Cashier role is read-only

  useEffect(() => {
    loadInitialData()
  }, [])

  useEffect(() => {
    loadProducts()
  }, [currentPage, searchTerm, selectedBrand, selectedCategory])

  const loadInitialData = async () => {
    try {
      const [brandsData, categoriesData] = await Promise.all([
        fetchBrands(),
        fetchCategories()
      ])
      setBrands(brandsData)
      setCategories(categoriesData)
    } catch (error) {
      console.error('Error loading initial data:', error)
    }
  }

  const loadProducts = async () => {
    setLoading(true)
    try {
      const response = await fetchProducts({
        page: currentPage,
        limit,
        search: searchTerm,
        filters: {
          brandId: selectedBrand,
          categoryId: selectedCategory
        }
      })
      setProducts(response.products)
      setTotalPages(response.totalPages)
      setTotalProducts(response.total)
    } catch (error) {
      console.error('Error loading products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1)
  }

  const handleBrandChange = (e) => {
    setSelectedBrand(e.target.value)
    setCurrentPage(1)
  }

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value)
    setCurrentPage(1)
  }

  const handleRefresh = () => {
    setSearchTerm('')
    setSelectedBrand('')
    setSelectedCategory('')
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-gray-100 text-gray-800'
      case 'discontinued':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStockColor = (stock) => {
    if (stock <= 5) return 'text-red-600 font-semibold'
    if (stock <= 15) return 'text-yellow-600 font-semibold'
    return 'text-green-600 font-semibold'
  }

  return (
    <div className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="mb-3">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Products Management</h1>
        <p className="text-gray-600 text-sm">Manage your perfume products and inventory</p>
      </div>
      
      <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-md border border-gray-100">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name, SKU, or barcode..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {/* Filters */}
          <div className="flex gap-3">
            <select
              value={selectedBrand}
              onChange={handleBrandChange}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Brands</option>
              {brands.map(brand => (
                <option key={brand.id} value={brand.id}>{brand.name}</option>
              ))}
            </select>
            
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
            
            <button
              onClick={handleRefresh}
              className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-4 text-sm text-gray-600">
          Showing {products.length} of {totalProducts} products
        </div>

        {/* Products Table */}
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">No products found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Image</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">SKU/Barcode</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Brand</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Volume</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Cost</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Price</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Tax %</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Stock</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        {product.image ? (
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        ) : (
                          <Package className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-500">{product.description}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-gray-900">{product.sku}</div>
                        <div className="text-sm text-gray-500">{product.barcode}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-900">{product.brand}</td>
                    <td className="py-3 px-4 text-gray-900">{product.category}</td>
                    <td className="py-3 px-4 text-gray-900">{product.volume} ml</td>
                    <td className="py-3 px-4 text-gray-900">${product.cost.toFixed(2)}</td>
                    <td className="py-3 px-4 text-gray-900">${product.price.toFixed(2)}</td>
                    <td className="py-3 px-4 text-gray-900">{product.taxPercentage}%</td>
                    <td className="py-3 px-4">
                      <span className={getStockColor(product.stock)}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className={`p-1 rounded transition-colors ${
                            canEditProducts 
                              ? 'text-green-600 hover:bg-green-50' 
                              : 'text-gray-400 cursor-not-allowed'
                          }`}
                          title="Edit Product"
                          disabled={!canEditProducts}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          className={`p-1 rounded transition-colors ${
                            canEditProducts 
                              ? 'text-red-600 hover:bg-red-50' 
                              : 'text-gray-400 cursor-not-allowed'
                          }`}
                          title="Delete Product"
                          disabled={!canEditProducts}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
    </div>
  )
}

export default ProductsPage
