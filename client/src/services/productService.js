import { apiService, endpoints } from './api';

export const productService = {
  // Get all products
  getProducts: async (filters = {}) => {
    try {
      const response = await apiService.get(endpoints.products, { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Get product by ID
  getProductById: async (productId) => {
    try {
      const response = await apiService.get(`${endpoints.products}/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  },

  // Get products by store
  getProductsByStore: async (storeId) => {
    try {
      const response = await apiService.get(`${endpoints.products}/store/${storeId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching store products:', error);
      throw error;
    }
  },

  // Search products
  searchProducts: async (searchTerm, filters = {}) => {
    try {
      const response = await apiService.get(`${endpoints.products}/search`, { 
        params: { q: searchTerm, ...filters } 
      });
      return response.data;
    } catch (error) {
      console.error('Error searching products:', error);
      throw error;
    }
  },

  // Create new product
  createProduct: async (productData) => {
    try {
      const response = await apiService.post(endpoints.products, productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Update product
  updateProduct: async (productId, updateData) => {
    try {
      const response = await apiService.put(`${endpoints.products}/${productId}`, updateData);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  // Delete product
  deleteProduct: async (productId) => {
    try {
      const response = await apiService.delete(`${endpoints.products}/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  },

  // Get product categories
  getCategories: async () => {
    try {
      const response = await apiService.get(`${endpoints.products}/categories`);
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  // Get product brands
  getBrands: async () => {
    try {
      const response = await apiService.get(`${endpoints.products}/brands`);
      return response.data;
    } catch (error) {
      console.error('Error fetching brands:', error);
      throw error;
    }
  },

  // Bulk import products
  bulkImport: async (productsData) => {
    try {
      const response = await apiService.post(`${endpoints.products}/bulk-import`, productsData);
      return response.data;
    } catch (error) {
      console.error('Error bulk importing products:', error);
      throw error;
    }
  },

  // Get product analytics
  getProductAnalytics: async (filters = {}) => {
    try {
      const response = await apiService.get(`${endpoints.products}/analytics`, { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching product analytics:', error);
      throw error;
    }
  }
};
