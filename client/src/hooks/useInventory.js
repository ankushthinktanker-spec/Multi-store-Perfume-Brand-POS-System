import { useState, useEffect } from 'react'
import { inventoryService } from '../services/inventoryService'

export const useInventory = (filters = {}) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [totalItems, setTotalItems] = useState(0)

  const fetchInventory = async (newFilters = {}) => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await inventoryService.getInventory({ ...filters, ...newFilters })
      setData(response.data || [])
      setTotalItems(response.total || 0)
    } catch (error) {
      console.error('Error fetching inventory:', error)
      setError('Failed to fetch inventory data')
      setData([])
      setTotalItems(0)
    } finally {
      setLoading(false)
    }
  }

  const refresh = () => {
    fetchInventory()
  }

  useEffect(() => {
    fetchInventory()
  }, [])

  return {
    data,
    loading,
    error,
    totalItems,
    fetchInventory,
    refresh
  }
}
