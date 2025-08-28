import { Product, ProductSearchParams, ProductsResponse, Brand, Category } from './types'
import { mockProducts, mockBrands, mockCategories } from './__mocks__/products'

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const fetchProducts = async (params: ProductSearchParams): Promise<ProductsResponse> => {
  // Simulate API call delay
  await delay(300)
  
  let filteredProducts = [...mockProducts]
  
  // Apply search filter
  if (params.search) {
    const searchLower = params.search.toLowerCase()
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchLower) ||
      product.sku.toLowerCase().includes(searchLower) ||
      product.barcode.includes(searchLower)
    )
  }
  
  // Apply brand filter
  if (params.filters?.brandId) {
    const brand = mockBrands.find(b => b.id === params.filters!.brandId)
    if (brand) {
      filteredProducts = filteredProducts.filter(product => product.brand === brand.name)
    }
  }
  
  // Apply category filter
  if (params.filters?.categoryId) {
    const category = mockCategories.find(c => c.id === params.filters!.categoryId)
    if (category) {
      filteredProducts = filteredProducts.filter(product => product.category === category.name)
    }
  }
  
  const total = filteredProducts.length
  const totalPages = Math.ceil(total / params.limit)
  const startIndex = (params.page - 1) * params.limit
  const endIndex = startIndex + params.limit
  
  const products = filteredProducts.slice(startIndex, endIndex)
  
  return {
    products,
    total,
    page: params.page,
    limit: params.limit,
    totalPages
  }
}

export const fetchBrands = async (): Promise<Brand[]> => {
  await delay(200)
  return mockBrands
}

export const fetchCategories = async (): Promise<Category[]> => {
  await delay(200)
  return mockCategories
}

// For future backend integration, replace the above functions with:
/*
export const fetchProducts = async (params: ProductSearchParams): Promise<ProductsResponse> => {
  const response = await fetch('/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  
  return response.json()
}
*/
