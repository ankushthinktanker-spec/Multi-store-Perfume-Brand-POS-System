import React from 'react'
import { 
  Plus, 
  Minus, 
  Package, 
  Users, 
  DollarSign, 
  BarChart3, 
  Settings, 
  ShoppingCart,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Download
} from 'lucide-react'

const QuickActions = () => {
  const actions = [
    {
      id: 'stock-in',
      title: 'Stock In',
      description: 'Add new inventory items',
      icon: Plus,
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
      action: () => {/* Open stock in modal */}
    },
    {
      id: 'stock-out',
      title: 'Stock Out',
      description: 'Remove inventory items',
      icon: Minus,
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600',
      action: () => {/* Open stock out modal */}
    },
    {
      id: 'add-product',
      title: 'Add Product',
      description: 'Create new product listing',
      icon: Package,
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600',
      action: () => {/* Open add product modal */}
    },
    {
      id: 'add-customer',
      title: 'Add Customer',
      description: 'Register new customer',
      icon: Users,
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600',
      action: () => {/* Open add customer modal */}
    },
    {
      id: 'new-sale',
      title: 'New Sale',
      description: 'Process customer purchase',
      icon: ShoppingCart,
      color: 'bg-indigo-500',
      hoverColor: 'hover:bg-indigo-600',
      action: () => {/* Navigate to POS */}
    },
    {
      id: 'reports',
      title: 'View Reports',
      description: 'Access store analytics',
      icon: BarChart3,
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600',
      action: () => {/* Navigate to reports */}
    },
    {
      id: 'export-data',
      title: 'Export Data',
      description: 'Download store reports',
      icon: Download,
      color: 'bg-teal-500',
      hoverColor: 'hover:bg-teal-600',
      action: () => {/* Export functionality */}
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Configure store preferences',
      icon: Settings,
      color: 'bg-gray-500',
      hoverColor: 'hover:bg-gray-600',
      action: () => {/* Navigate to settings */}
    }
  ]

  const recentActivities = [
    {
      id: 1,
      action: 'Stock In',
      product: 'Chanel N°5',
      quantity: 25,
      time: '2 min ago',
      type: 'stock-in'
    },
    {
      id: 2,
      action: 'New Sale',
      product: 'Dior Sauvage',
      amount: '$95.00',
      time: '5 min ago',
      type: 'sale'
    },
    {
      id: 3,
      action: 'Customer Added',
      customer: 'Alice Johnson',
      time: '12 min ago',
      type: 'customer'
    },
    {
      id: 4,
      action: 'Low Stock Alert',
      product: 'Tom Ford Tobacco Vanille',
      time: '15 min ago',
      type: 'alert'
    }
  ]

  const getActivityIcon = (type) => {
    switch (type) {
      case 'stock-in':
        return <Plus className="h-4 w-4 text-green-600" />
      case 'sale':
        return <DollarSign className="h-4 w-4 text-blue-600" />
      case 'customer':
        return <Users className="h-4 w-4 text-purple-600" />
      case 'alert':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      default:
        return <Package className="h-4 w-4 text-gray-600" />
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case 'stock-in':
        return 'bg-green-50 border-green-200'
      case 'sale':
        return 'bg-blue-50 border-blue-200'
      case 'customer':
        return 'bg-purple-50 border-purple-200'
      case 'alert':
        return 'bg-yellow-50 border-yellow-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Quick Actions */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
            <span className="text-sm text-gray-500">Common tasks for quick access</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {actions.map((action) => (
              <button
                key={action.id}
                onClick={action.action}
                className="group p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 text-center"
              >
                <div className={`w-12 h-12 ${action.color} ${action.hoverColor} rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">{action.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{action.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className={`p-3 rounded-lg border ${getActivityColor(activity.type)}`}>
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {getActivityIcon(activity.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {activity.action}
                      </p>
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-sm text-gray-600 truncate">
                        {activity.product || activity.customer}
                      </p>
                      {activity.quantity && (
                        <span className="text-sm font-medium text-green-600">
                          +{activity.quantity}
                        </span>
                      )}
                      {activity.amount && (
                        <span className="text-sm font-medium text-blue-600">
                          {activity.amount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-200">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors">
              <TrendingUp className="h-4 w-4" />
              View Activity Log
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuickActions
