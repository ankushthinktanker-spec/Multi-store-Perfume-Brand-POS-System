export interface Product {
  id: string
  name: string
  sku: string
  barcode: string
  brand: string
  category: string
  volume: number // in ml
  cost: number
  price: number
  taxPercentage: number
  stock: number
  status: 'active' | 'inactive' | 'discontinued'
  image?: string
  description?: string
  createdAt: string
  updatedAt: string
}

export interface ProductFilters {
  brandId?: string
  categoryId?: string
}

export interface ProductSearchParams {
  page: number
  limit: number
  search?: string
  filters?: ProductFilters
}

export interface ProductsResponse {
  products: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface Brand {
  id: string
  name: string
}

export interface Category {
  id: string
  name: string
}
