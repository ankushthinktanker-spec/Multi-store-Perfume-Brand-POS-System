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
  Tag,
  DollarSign,
  BarChart3,
  Upload,
  Download,
  MoreHorizontal,
  Grid,
  List
} from 'lucide-react'
import { productService } from '../../services/productService'
import toast from 'react-hot-toast'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [viewMode, setViewMode] = useState('table')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showBulkImportModal, setShowBulkImportModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [bulkImportFile, setBulkImportFile] = useState(null)
  const [bulkImportPreview, setBulkImportPreview] = useState([])
  const [bulkImportLoading, setBulkImportLoading] = useState(false)
  const [bulkImportProgress, setBulkImportProgress] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalProducts, setTotalProducts] = useState(0)
  const [categories, setCategories] = useState(['All Categories'])
  const [brands, setBrands] = useState(['All Brands'])
  const [statuses, setStatuses] = useState(['All Status', 'active', 'inactive', 'low_stock', 'discontinued'])
  const limit = 12

  useEffect(() => {
    loadProducts()
    loadCategories()
    loadBrands()
  }, [currentPage, searchTerm, selectedCategory, selectedBrand, selectedStatus])

  const loadProducts = async () => {
    try {
      setLoading(true)
      
      const filters = {
        page: currentPage,
        limit: limit,
        search: searchTerm || undefined,
        category: selectedCategory !== 'All Categories' ? selectedCategory : undefined,
        brand: selectedBrand !== 'All Brands' ? selectedBrand : undefined,
        stockStatus: selectedStatus !== 'All Status' ? selectedStatus : undefined,
      }

      // Remove undefined values
      Object.keys(filters).forEach(key => filters[key] === undefined && delete filters[key])

      const response = await productService.getProducts(filters)
      
      if (response.success && response.data) {
        const productsData = response.data.docs || response.data || []
        setProducts(productsData)
        setTotalPages(response.data.totalPages || 1)
        setTotalProducts(response.data.totalDocs || response.data.total || 0)
      } else {
        setProducts([])
        setTotalPages(1)
        setTotalProducts(0)
      }
    } catch (error) {
      console.error('Error loading products:', error)
      toast.error('Failed to load products')
      setProducts([])
      setTotalPages(1)
      setTotalProducts(0)
    } finally {
      setLoading(false)
    }
  }

  const loadCategories = async () => {
    try {
      const response = await productService.getCategories()
      if (response.success && response.data) {
        const categoryNames = response.data.map(cat => cat.name)
        setCategories(['All Categories', ...categoryNames])
      }
    } catch (error) {
      console.error('Error loading categories:', error)
    }
  }

  const loadBrands = async () => {
    try {
      const response = await productService.getBrands()
      if (response.success && response.data) {
        setBrands(['All Brands', ...response.data])
      }
    } catch (error) {
      console.error('Error loading brands:', error)
    }
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1)
  }

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value)
    setCurrentPage(1)
  }

  const handleBrandChange = (e) => {
    setSelectedBrand(e.target.value)
    setCurrentPage(1)
  }

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value)
    setCurrentPage(1)
  }

  const handleRefresh = () => {
    setSearchTerm('')
    setSelectedCategory('All Categories')
    setSelectedBrand('All Brands')
    setSelectedStatus('All Status')
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleAddProduct = () => {
    setSelectedProduct(null)
    setSelectedImage(null)
    setShowAddModal(true)
  }

  const handleEditProduct = (product) => {
    setSelectedProduct(product)
    setSelectedImage(null)
    setShowEditModal(true)
  }

  const handleDeleteProduct = (product) => {
    setSelectedProduct(product)
    setShowDeleteModal(true)
  }

  const confirmDeleteProduct = async () => {
    if (!selectedProduct) return;
    
    try {
      const response = await productService.deleteProduct(selectedProduct._id || selectedProduct.id);
      
      if (response.success) {
        toast.success('Product deleted successfully!');
        // Reload products to reflect the deletion
        loadProducts();
      } else {
        toast.error(response.message || 'Failed to delete product');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product. Please try again.');
    }
    setShowDeleteModal(false);
    setSelectedProduct(null);
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product)
    setShowViewModal(true)
  }

  const handleBulkImport = () => {
    setShowBulkImportModal(true)
  }

  const handleBulkFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBulkImportFile(file);
      parseBulkImportFile(file);
    }
  };

  const parseBulkImportFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const csv = e.target.result;
        const lines = csv.split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        
        const preview = lines.slice(1, 6).map((line, index) => {
          const values = line.split(',').map(v => v.trim());
          const product = {};
          headers.forEach((header, i) => {
            product[header] = values[i] || '';
          });
          return { ...product, id: `preview-${index}` };
        }).filter(p => p.name && p.sku); // Only show products with name and SKU
        
        setBulkImportPreview(preview);
      } catch (error) {
        console.error('Error parsing CSV:', error);
        setBulkImportPreview([]);
      }
    };
    reader.readAsText(file);
  };

  const handleEditProductSubmit = async (e) => {
    e.preventDefault();
    if (!selectedProduct) return;
    
    try {
      const formData = new FormData(e.target);
      
      // Prepare product data for API update
      const productData = {
        name: formData.get('name'),
        sku: formData.get('sku'),
        barcode: formData.get('barcode') || undefined,
        brand: formData.get('brand'),
        category: formData.get('category'),
        variants: [{
          name: `${formData.get('volume')}ml`,
          price: parseFloat(formData.get('price')),
          costPrice: parseFloat(formData.get('cost')),
          stockQuantity: parseInt(formData.get('stock')),
          lowStockThreshold: parseInt(formData.get('lowStockThreshold')) || 5,
        }],
        description: formData.get('description') || undefined,
        tags: formData.get('tags') ? formData.get('tags').split(',').map(t => t.trim()).filter(t => t) : [],
        isActive: formData.get('status') === 'active',
        taxPercentage: parseFloat(formData.get('taxPercentage')) || 0,
      };

      // Remove undefined values
      Object.keys(productData).forEach(key => productData[key] === undefined && delete productData[key]);

      const response = await productService.updateProduct(selectedProduct._id || selectedProduct.id, productData);
      
      if (response.success) {
        toast.success('Product updated successfully!');
        setShowEditModal(false);
        setSelectedProduct(null);
        // Reload products to show the updated one
        loadProducts();
      } else {
        toast.error(response.message || 'Failed to update product');
      }
    } catch (error) {
      console.error('Error updating product:', error);
      toast.error('Failed to update product. Please try again.');
    }
  };

  const handleBulkImportSubmit = async (e) => {
    e.preventDefault();
    if (!bulkImportFile) return;

    setBulkImportLoading(true);
    setBulkImportProgress(0);

    const reader = new FileReader();
    
    reader.onload = async (e) => {
      try {
        const csv = e.target.result;
        const lines = csv.split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        
        const newProducts = lines.slice(1).map((line, index) => {
          const values = line.split(',').map(v => v.trim());
          const product = {};
          headers.forEach((header, i) => {
            product[header] = values[i] || '';
          });
          
          // Create product object with proper structure for API
          return {
            name: product.name || product.productName || 'Unknown Product',
            sku: product.sku || product.SKU || `SKU-${Date.now()}-${index}`,
            barcode: product.barcode || product.Barcode || undefined,
            brand: product.brand || product.Brand || 'Unknown Brand',
            category: product.category || product.Category || 'Unknown Category',
            variants: [{
              name: `${product.volume || product.Volume || '50'}ml`,
              price: parseFloat(product.price || product.sellingPrice || product.Price || '0'),
              costPrice: parseFloat(product.cost || product.costPrice || product.Cost || '0'),
              stockQuantity: parseInt(product.stock || product.Stock || '0'),
              lowStockThreshold: parseInt(product.lowStockThreshold || '5'),
            }],
            description: product.description || product.Description || undefined,
            tags: product.tags ? product.tags.split(';').map(t => t.trim()).filter(t => t) : [],
            isActive: (product.status || product.Status || 'active') === 'active',
            taxPercentage: parseFloat(product.taxPercentage || product.tax || product.Tax || '0'),
          };
        }).filter(p => p.name && p.sku); // Only import products with name and SKU

        // Simulate progress
        const totalProducts = newProducts.length;
        let processed = 0;
        
        // Process products one by one through the API
        for (const product of newProducts) {
          try {
            // Remove undefined values
            const cleanProduct = { ...product };
            Object.keys(cleanProduct).forEach(key => cleanProduct[key] === undefined && delete cleanProduct[key]);
            
            await productService.createProduct(cleanProduct);
            processed++;
            setBulkImportProgress(Math.round((processed / totalProducts) * 100));
          } catch (error) {
            console.error(`Error importing product ${product.name}:`, error);
            // Continue with other products even if one fails
          }
        }

        // Reset and close modal
        setBulkImportFile(null);
        setBulkImportPreview([]);
        setBulkImportProgress(0);
        setShowBulkImportModal(false);
        
        // Reload products to show the new ones
        loadProducts();
        
        // Show success message
        toast.success(`Successfully imported ${processed} out of ${totalProducts} products!`);
        
      } catch (error) {
        console.error('Error processing bulk import:', error);
        toast.error('Error processing bulk import. Please check your file format.');
      } finally {
        setBulkImportLoading(false);
        setBulkImportProgress(0);
      }
    };
    
    reader.readAsText(bulkImportFile);
  };

  const downloadSampleCSV = () => {
    const sampleData = [
      ['name', 'sku', 'barcode', 'brand', 'category', 'volume', 'cost', 'price', 'taxPercentage', 'stock', 'status', 'description', 'variants', 'tags'],
      ['Chanel N°5 Eau de Parfum', 'CHN-001', '1234567890123', 'Chanel', 'Eau de Parfum', '50', '85.00', '150.00', '8.5', '25', 'active', 'Classic floral aldehyde fragrance', '50ml;100ml', 'luxury;classic;floral'],
      ['Dior Sauvage Eau de Toilette', 'DIR-002', '1234567890124', 'Dior', 'Eau de Toilette', '100', '65.00', '120.00', '8.5', '18', 'active', 'Fresh and powerful fragrance', '60ml;100ml;200ml', 'fresh;masculine;modern']
    ];
    
    const csvContent = sampleData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample-products-import.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  const handleAddProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(e.target);
      
      // Prepare product data for API
      const productData = {
        name: formData.get('name'),
        sku: formData.get('sku'),
        barcode: formData.get('barcode') || undefined,
        brand: formData.get('brand'),
        category: formData.get('category'),
        variants: [{
          name: `${formData.get('volume')}ml`,
          price: parseFloat(formData.get('price')),
          costPrice: parseFloat(formData.get('cost')),
          stockQuantity: parseInt(formData.get('stock')),
          lowStockThreshold: parseInt(formData.get('lowStockThreshold')) || 5,
        }],
        description: formData.get('description') || undefined,
        tags: formData.get('tags') ? formData.get('tags').split(',').map(t => t.trim()).filter(t => t) : [],
        isActive: formData.get('status') === 'active',
        taxPercentage: parseFloat(formData.get('taxPercentage')) || 0,
      };

      // Remove undefined values
      Object.keys(productData).forEach(key => productData[key] === undefined && delete productData[key]);

      const response = await productService.createProduct(productData);
      
      if (response.success) {
        toast.success('Product created successfully!');
        setShowAddModal(false);
        setSelectedImage(null);
        // Reload products to show the new one
        loadProducts();
      } else {
        toast.error(response.message || 'Failed to create product');
      }
    } catch (error) {
      console.error('Error creating product:', error);
      toast.error('Failed to create product. Please try again.');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-gray-100 text-gray-800'
      case 'low_stock':
        return 'bg-yellow-100 text-yellow-800'
      case 'discontinued':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <div className="w-2 h-2 bg-green-500 rounded-full"></div>
      case 'inactive':
        return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
      case 'low_stock':
        return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
      case 'discontinued':
        return <div className="w-2 h-2 bg-red-500 rounded-full"></div>
      default:
        return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
    }
  }

  const renderGridView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div key={product._id || product.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
          <div className="aspect-square bg-gray-100 flex items-center justify-center">
            <Package className="w-16 h-16 text-gray-400" />
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium text-gray-900 text-sm line-clamp-2">{product.name}</h3>
              <div className="flex items-center gap-1">
                {getStatusIcon(product.isActive ? 'active' : 'inactive')}
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(product.isActive ? 'active' : 'inactive')}`}>
                  {product.isActive ? 'active' : 'inactive'}
                </span>
              </div>
            </div>
            <div className="space-y-1 mb-3">
              <p className="text-xs text-gray-500">SKU: {product.sku}</p>
              <p className="text-xs text-gray-500">{product.brand} • {product.category?.name || product.category}</p>
              <p className="text-xs text-gray-500">{product.variants?.[0]?.name || 'N/A'}</p>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-semibold text-gray-900">${product.variants?.[0]?.price || product.price || 0}</span>
              <span className="text-sm text-gray-500">Stock: {product.variants?.[0]?.stockQuantity || product.stock || 0}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleViewProduct(product)}
                className="flex-1 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm"
              >
                <Eye className="w-4 h-4 mx-auto" />
              </button>
              <button
                onClick={() => handleEditProduct(product)}
                className="flex-1 p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors text-sm"
              >
                <Edit className="w-4 h-4 mx-auto" />
              </button>
              <button
                onClick={() => handleDeleteProduct(product)}
                className="flex-1 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
              >
                <Trash2 className="w-4 h-4 mx-auto" />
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
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">SKU/Barcode</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Brand/Category</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Price & Cost</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Stock</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
            <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id || product.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-400" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-gray-500">{product.variants?.[0]?.name || 'N/A'}</div>
                  </div>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-gray-900">{product.sku}</div>
                  <div className="text-xs text-gray-500">{product.barcode || 'N/A'}</div>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-gray-900">{product.brand}</div>
                  <div className="text-xs text-gray-500">{product.category?.name || product.category}</div>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-gray-900">${product.variants?.[0]?.price || product.price || 0}</div>
                  <div className="text-xs text-gray-500">Cost: ${product.variants?.[0]?.costPrice || product.cost || 0}</div>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="text-sm font-medium text-gray-900">{product.variants?.[0]?.stockQuantity || product.stock || 0}</div>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  {getStatusIcon(product.isActive ? 'active' : 'inactive')}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(product.isActive ? 'active' : 'inactive')}`}>
                    {product.isActive ? 'active' : 'inactive'}
                  </span>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewProduct(product)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleEditProduct(product)}
                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(product)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
  )

  return (
    <div className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="mb-3">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Products Management</h1>
        <p className="text-gray-600 text-sm">Manage your perfume products, variants, and inventory</p>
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
                placeholder="Search products by name, SKU, barcode, or brand..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {/* Filters and Actions */}
          <div className="flex flex-wrap gap-3">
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
              value={selectedBrand}
              onChange={handleBrandChange}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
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
              onClick={handleBulkImport}
              className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Bulk Import
            </button>
            
            <button
              onClick={handleAddProduct}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </button>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-600">
            Showing {products.length} of {totalProducts} products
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

        {/* Products Display */}
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-8">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No products found.</p>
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

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Add New Product</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleAddProductSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Chanel N°5 Eau de Parfum"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SKU *
                  </label>
                  <input
                    type="text"
                    name="sku"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., CHN-001"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Barcode
                  </label>
                  <input
                    type="text"
                    name="barcode"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 1234567890123"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brand *
                  </label>
                  <select
                    name="brand"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Brand</option>
                    {brands.filter(b => b !== 'All Brands').map(brand => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Category</option>
                    {categories.filter(c => c !== 'All Categories').map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Volume (ml) *
                  </label>
                  <input
                    type="number"
                    name="volume"
                    required
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 50"
                  />
                </div>
              </div>
              
              {/* Pricing */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cost Price ($) *
                  </label>
                  <input
                    type="number"
                    name="cost"
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 85.00"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Selling Price ($) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 150.00"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tax Percentage (%)
                  </label>
                  <input
                    type="number"
                    name="taxPercentage"
                    min="0"
                    max="100"
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 8.5"
                  />
                </div>
              </div>
              
              {/* Inventory */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Initial Stock *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    required
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 25"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Low Stock Threshold
                  </label>
                  <input
                    type="number"
                    name="lowStockThreshold"
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 5"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    name="status"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Status</option>
                    {statuses.filter(s => s !== 'All Status').map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Product Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Image
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-gray-400 transition-colors">
                  <div className="space-y-1 text-center">
                    <Package className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <label
                        htmlFor="product-image"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                      >
                        <span>Upload a file</span>
                        <input
                          id="product-image"
                          name="image"
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={handleImageChange}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    {selectedImage && (
                      <div className="mt-2">
                        <img
                          src={selectedImage}
                          alt="Preview"
                          className="mx-auto h-20 w-20 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter product description..."
                />
              </div>
              
              {/* Variants */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Variants (comma-separated)
                </label>
                <input
                  type="text"
                  name="variants"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 50ml, 100ml, 200ml"
                />
              </div>
              
              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  name="tags"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., luxury, classic, floral"
                />
              </div>
              
              {/* Form Actions */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showViewModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Product Details</h2>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Product Header */}
              <div className="flex items-start gap-6">
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-16 h-16 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <span className="font-medium">SKU: {selectedProduct.sku}</span>
                    <span className="font-medium">Brand: {selectedProduct.brand}</span>
                    <span className="font-medium">Category: {selectedProduct.category?.name || selectedProduct.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(selectedProduct.isActive ? 'active' : 'inactive')}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedProduct.isActive ? 'active' : 'inactive')}`}>
                      {selectedProduct.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Product Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Basic Information</h4>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Barcode:</span>
                        <span className="text-sm font-medium text-gray-900">{selectedProduct.barcode || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Description:</span>
                        <span className="text-sm font-medium text-gray-900">{selectedProduct.description || 'No description available'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Tax Rate:</span>
                        <span className="text-sm font-medium text-gray-900">{selectedProduct.taxPercentage || 0}%</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Variants</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      {selectedProduct.variants && selectedProduct.variants.length > 0 ? (
                        <div className="space-y-3">
                          {selectedProduct.variants.map((variant, index) => (
                            <div key={index} className="flex justify-between items-center p-3 bg-white rounded-lg border">
                              <div>
                                <span className="text-sm font-medium text-gray-900">{variant.name}</span>
                                <div className="text-xs text-gray-500">Cost: ${variant.costPrice || 0}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-lg font-bold text-gray-900">${variant.price || 0}</div>
                                <div className="text-sm text-gray-500">Stock: {variant.stockQuantity || 0}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">No variants available</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Inventory Status</h4>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Stock:</span>
                        <span className="text-sm font-medium text-gray-900">
                          {selectedProduct.variants?.reduce((total, v) => total + (v.stockQuantity || 0), 0) || selectedProduct.stock || 0}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Low Stock Threshold:</span>
                        <span className="text-sm font-medium text-gray-900">
                          {selectedProduct.variants?.[0]?.lowStockThreshold || 5}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Stock Status:</span>
                        <span className={`text-sm font-medium ${
                          (selectedProduct.variants?.reduce((total, v) => total + (v.stockQuantity || 0), 0) || selectedProduct.stock || 0) <= 
                          (selectedProduct.variants?.[0]?.lowStockThreshold || 5) 
                            ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {(selectedProduct.variants?.reduce((total, v) => total + (v.stockQuantity || 0), 0) || selectedProduct.stock || 0) <= 
                           (selectedProduct.variants?.[0]?.lowStockThreshold || 5) ? 'Low Stock' : 'In Stock'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Tags</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      {selectedProduct.tags && selectedProduct.tags.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.tags.map((tag, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">No tags available</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Timestamps</h4>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Created:</span>
                        <span className="text-sm font-medium text-gray-900">
                          {selectedProduct.createdAt ? new Date(selectedProduct.createdAt).toLocaleDateString() : 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Last Updated:</span>
                        <span className="text-sm font-medium text-gray-900">
                          {selectedProduct.updatedAt ? new Date(selectedProduct.updatedAt).toLocaleDateString() : 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    handleEditProduct(selectedProduct);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Edit Product
                </button>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Edit Product</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleEditProductSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Chanel N°5 Eau de Parfum"
                    defaultValue={selectedProduct?.name}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SKU *
                  </label>
                  <input
                    type="text"
                    name="sku"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., CHN-001"
                    defaultValue={selectedProduct?.sku}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Barcode
                  </label>
                  <input
                    type="text"
                    name="barcode"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 1234567890123"
                    defaultValue={selectedProduct?.barcode}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brand *
                  </label>
                  <select
                    name="brand"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Brand</option>
                    {brands.filter(b => b !== 'All Brands').map(brand => (
                      <option key={brand} value={brand} selected={selectedProduct?.brand === brand}>{brand}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Category</option>
                    {categories.filter(c => c !== 'All Categories').map(category => (
                      <option key={category} value={category} selected={selectedProduct?.category?.name === category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Volume (ml) *
                  </label>
                  <input
                    type="number"
                    name="volume"
                    required
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 50"
                    defaultValue={selectedProduct?.variants?.[0]?.name?.replace('ml', '')}
                  />
                </div>
              </div>
              
              {/* Pricing */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cost Price ($) *
                  </label>
                  <input
                    type="number"
                    name="cost"
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 85.00"
                    defaultValue={selectedProduct?.variants?.[0]?.costPrice}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Selling Price ($) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 150.00"
                    defaultValue={selectedProduct?.variants?.[0]?.price}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tax Percentage (%)
                  </label>
                  <input
                    type="number"
                    name="taxPercentage"
                    min="0"
                    max="100"
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 8.5"
                    defaultValue={selectedProduct?.taxPercentage}
                  />
                </div>
              </div>
              
              {/* Inventory */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Initial Stock *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    required
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 25"
                    defaultValue={selectedProduct?.variants?.[0]?.stockQuantity}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Low Stock Threshold
                  </label>
                  <input
                    type="number"
                    name="lowStockThreshold"
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 5"
                    defaultValue={selectedProduct?.variants?.[0]?.lowStockThreshold}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    name="status"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Status</option>
                    {statuses.filter(s => s !== 'All Status').map(status => (
                      <option key={status} value={status} selected={selectedProduct?.isActive ? 'active' : 'inactive' === status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Product Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Image
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-gray-400 transition-colors">
                  <div className="space-y-1 text-center">
                    <Package className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <label
                        htmlFor="product-image"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                      >
                        <span>Upload a file</span>
                        <input
                          id="product-image"
                          name="image"
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={handleImageChange}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    {selectedImage && (
                      <div className="mt-2">
                        <img
                          src={selectedImage}
                          alt="Preview"
                          className="mx-auto h-20 w-20 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter product description..."
                  defaultValue={selectedProduct?.description}
                />
              </div>
              
              {/* Variants */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Variants (comma-separated)
                </label>
                <input
                  type="text"
                  name="variants"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 50ml, 100ml, 200ml"
                  defaultValue={selectedProduct?.variants?.map(v => v.name).join(',')}
                />
              </div>
              
              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  name="tags"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., luxury, classic, floral"
                  defaultValue={selectedProduct?.tags?.join(',')}
                />
              </div>
              
              {/* Form Actions */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Update Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Delete Product</h2>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete "{selectedProduct?.name}"? This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDeleteProduct}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showBulkImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Bulk Import Products</h2>
              <button
                onClick={() => setShowBulkImportModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-6">
              {/* File Upload Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload CSV File
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-gray-400 transition-colors">
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <label
                        htmlFor="bulk-import-file"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                      >
                        <span>Upload a file</span>
                        <input
                          id="bulk-import-file"
                          name="file"
                          type="file"
                          accept=".csv"
                          className="sr-only"
                          onChange={handleBulkFileChange}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">CSV files only, up to 10MB</p>
                  </div>
                </div>
              </div>

              {/* Sample CSV Download */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-blue-900">Need a template?</h3>
                    <p className="text-sm text-blue-700">Download our sample CSV file to see the required format</p>
                  </div>
                  <button
                    onClick={downloadSampleCSV}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    Download Sample CSV
                  </button>
                </div>
              </div>

              {/* File Preview */}
              {bulkImportFile && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    File Preview ({bulkImportFile.name})
                  </h3>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">
                        {bulkImportPreview.length} products ready for import
                      </span>
                      <button
                        onClick={() => {
                          setBulkImportFile(null);
                          setBulkImportPreview([]);
                        }}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove File
                      </button>
                    </div>
                    
                    {bulkImportPreview.length > 0 && (
                      <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                          <thead className="bg-white">
                            <tr>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Brand</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {bulkImportPreview.map((product, index) => (
                              <tr key={product.id} className="bg-white">
                                <td className="px-3 py-2 text-gray-900">{product.name}</td>
                                <td className="px-3 py-2 text-gray-900 font-mono">{product.sku}</td>
                                <td className="px-3 py-2 text-gray-900">{product.brand}</td>
                                <td className="px-3 py-2 text-gray-900">{product.category}</td>
                                <td className="px-3 py-2 text-gray-900">${product.price || '0.00'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Progress Bar */}
              {bulkImportLoading && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Importing products...</span>
                    <span className="text-sm text-gray-500">{bulkImportProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${bulkImportProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Import Button */}
              {bulkImportFile && !bulkImportLoading && (
                <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowBulkImportModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleBulkImportSubmit}
                    disabled={bulkImportPreview.length === 0}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Import {bulkImportPreview.length} Products
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Products 