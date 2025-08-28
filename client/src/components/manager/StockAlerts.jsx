import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { inventoryService } from '../../services/inventoryService'
import { 
  AlertTriangle, 
  Package, 
  TrendingDown, 
  Bell, 
  X, 
  RefreshCw,
  CheckCircle,
  Clock
} from 'lucide-react'

const StockAlerts = () => {
  const { user } = useAuth()
  const [alerts, setAlerts] = useState([])
  const [isExpanded, setIsExpanded] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadAlerts()
    // Set up real-time updates every 30 seconds
    const interval = setInterval(loadAlerts, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadAlerts = async () => {
    try {
      setIsLoading(true)
      const params = {
        store: user?.store?._id || user?.store || undefined,
        lowStock: true,
        limit: 50,
      }
      const res = await inventoryService.getLowStock(params)
      const items = (res.data || res || []).map((i) => {
        const currentStock = i.quantity ?? i.stockQuantity ?? 0
        const minThreshold = i.minThreshold ?? i.lowStockThreshold ?? 10
        const daysUntilStockout = Math.max(0, Math.ceil(currentStock / 2)) // Rough estimate
        
        let type = 'info'
        let priority = 'Low'
        let action = 'Normal levels'
        
        if (currentStock === 0) {
          type = 'critical'
          priority = 'High'
          action = 'Out of stock - reorder immediately'
        } else if (currentStock <= minThreshold) {
          type = 'warning'
          priority = 'Medium'
          action = 'Monitor closely'
        }
        
        return {
          id: i._id || i.id,
          type,
          product: i.product?.name || i.name || i.productName || 'Product',
          sku: i.sku || i.product?.sku || '',
          currentStock,
          minThreshold,
          daysUntilStockout,
          lastUpdated: i.updatedAt ? new Date(i.updatedAt).toLocaleString() : '',
          priority,
          action,
        }
      })
      setAlerts(items)
    } catch (e) {
      console.error('Failed to load stock alerts:', e)
      setAlerts([])
    } finally {
      setIsLoading(false)
    }
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      case 'warning':
        return <TrendingDown className="h-5 w-5 text-yellow-600" />
      case 'info':
        return <Package className="h-5 w-5 text-blue-600" />
      default:
        return <Package className="h-5 w-5 text-gray-600" />
    }
  }

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'info':
        return 'bg-blue-50 border-blue-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800'
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'Low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const dismissAlert = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId))
  }

  const criticalAlerts = alerts.filter(alert => alert.type === 'critical')
  const warningAlerts = alerts.filter(alert => alert.type === 'warning')
  const totalAlerts = criticalAlerts.length + warningAlerts.length

  if (totalAlerts === 0) {
    return null
  }

  return (
    <div className="mb-6">
      {/* Alert Summary Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-red-600" />
              <span className="text-sm font-medium text-gray-900">Stock Alerts</span>
            </div>
            <div className="flex items-center gap-2">
              {criticalAlerts.length > 0 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  {criticalAlerts.length} Critical
                </span>
              )}
              {warningAlerts.length > 0 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  {warningAlerts.length} Warnings
                </span>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={loadAlerts}
              disabled={isLoading}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              title="Refresh Alerts"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {isExpanded ? 'Hide Details' : 'View Details'}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Alert Details */}
      {isExpanded && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Stock Alert Details</h3>
            <p className="text-sm text-gray-600">Monitor and manage inventory issues</p>
          </div>
          
          <div className="divide-y divide-gray-200">
            {alerts.map((alert) => (
              <div key={alert.id} className={`p-4 ${getAlertColor(alert.type)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="mt-1">
                      {getAlertIcon(alert.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-sm font-medium text-gray-900">{alert.product}</h4>
                        <span className="text-xs text-gray-500 font-mono">{alert.sku}</span>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(alert.priority)}`}>
                          {alert.priority}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Current Stock:</span>
                          <span className={`ml-2 font-semibold ${
                            alert.currentStock <= alert.minThreshold ? 'text-red-600' : 'text-gray-900'
                          }`}>
                            {alert.currentStock}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">Min Threshold:</span>
                          <span className="ml-2 font-semibold text-gray-900">{alert.minThreshold}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Days Until Stockout:</span>
                          <span className={`ml-2 font-semibold ${
                            alert.daysUntilStockout <= 3 ? 'text-red-600' : 
                            alert.daysUntilStockout <= 7 ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {alert.daysUntilStockout}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">Action:</span>
                          <span className="ml-2 font-medium text-gray-900">{alert.action}</span>
                        </div>
                      </div>
                      
                      <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                        <span>Last updated: {alert.lastUpdated}</span>
                        <span>•</span>
                        <span>Priority: {alert.priority}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => {/* Handle reorder action */}}
                      className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Reorder
                    </button>
                    <button
                      onClick={() => dismissAlert(alert.id)}
                      className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100 transition-colors"
                      title="Dismiss Alert"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                Showing {alerts.length} active alerts
              </span>
              <button
                onClick={() => {/* View all alerts page */}}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                View All Alerts
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StockAlerts
