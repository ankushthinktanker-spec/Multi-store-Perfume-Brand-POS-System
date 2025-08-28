const express = require('express')
const router = express.Router()
const { requireRole, requirePermission } = require('../middleware/auth')
const { asyncHandler } = require('../middleware/errorHandler')
const User = require('../models/User')
const Store = require('../models/Store')
const Product = require('../models/Product')
const Sale = require('../models/Sale')

// Admin Dashboard Stats
router.get('/dashboard/stats', requireRole('admin'), asyncHandler(async (req, res) => {
  const totalSales = await Sale.aggregate([
    { $group: { _id: null, total: { $sum: '$total' } } }
  ])

  const totalItems = await Sale.aggregate([
    { $unwind: '$items' },
    { $group: { _id: null, total: { $sum: '$items.quantity' } } }
  ])

  const activeStores = await Store.countDocuments({ isActive: true })
  
  const lowStockProducts = await Product.countDocuments({
    'variants.stockQuantity': { $lte: 10 }
  })

  res.json({
    totalSales: totalSales[0]?.total || 0,
    totalItems: totalItems[0]?.total || 0,
    activeStores,
    lowStockProducts
  })
}))

// Store Management
router.get('/stores', requireRole('admin'), asyncHandler(async (req, res) => {
  const stores = await Store.find().populate('manager', 'firstName lastName email')
  res.json(stores)
}))

router.post('/stores', requireRole('admin'), asyncHandler(async (req, res) => {
  const store = new Store(req.body)
  await store.save()
  res.status(201).json(store)
}))

router.put('/stores/:id', requireRole('admin'), asyncHandler(async (req, res) => {
  const store = await Store.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(store)
}))

router.delete('/stores/:id', requireRole('admin'), asyncHandler(async (req, res) => {
  await Store.findByIdAndDelete(req.params.id)
  res.status(204).send()
}))

// User Management
router.get('/users', requireRole('admin'), asyncHandler(async (req, res) => {
  const users = await User.find().populate('store', 'name')
  res.json(users)
}))

router.post('/users', requireRole('admin'), asyncHandler(async (req, res) => {
  const user = new User(req.body)
  await user.save()
  res.status(201).json(user)
}))

router.put('/users/:id', requireRole('admin'), asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(user)
}))

router.delete('/users/:id', requireRole('admin'), asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.params.id)
  res.status(204).send()
}))

// Product Management
router.get('/products', requireRole('admin'), asyncHandler(async (req, res) => {
  const products = await Product.find()
  res.json(products)
}))

router.post('/products', requireRole('admin'), asyncHandler(async (req, res) => {
  const product = new Product(req.body)
  await product.save()
  res.status(201).json(product)
}))

router.put('/products/:id', requireRole('admin'), asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(product)
}))

router.delete('/products/:id', requireRole('admin'), asyncHandler(async (req, res) => {
  await Product.findByIdAndDelete(req.params.id)
  res.status(204).send()
}))

// Inventory Management
router.get('/inventory/low-stock', requireRole('admin'), asyncHandler(async (req, res) => {
  const lowStockProducts = await Product.find({
    'variants.stockQuantity': { $lte: 10 }
  })
  res.json(lowStockProducts)
}))

router.post('/inventory/stock-in', requireRole('admin'), asyncHandler(async (req, res) => {
  const { productId, variantId, quantity, reason } = req.body
  
  const product = await Product.findById(productId)
  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }

  const variant = product.variants.id(variantId)
  if (!variant) {
    return res.status(404).json({ message: 'Variant not found' })
  }

  variant.stockQuantity += quantity
  
  await product.save()
  res.json(product)
}))

router.post('/inventory/stock-out', requireRole('admin'), asyncHandler(async (req, res) => {
  const { productId, variantId, quantity, reason } = req.body
  
  const product = await Product.findById(productId)
  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }

  const variant = product.variants.id(variantId)
  if (!variant) {
    return res.status(404).json({ message: 'Variant not found' })
  }

  if (variant.stockQuantity < quantity) {
    return res.status(400).json({ message: 'Insufficient stock' })
  }

  variant.stockQuantity -= quantity
  
  await product.save()
  res.json(product)
}))

// Reports
router.get('/reports/sales', requireRole('admin'), asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query
  
  const matchStage = {}
  if (startDate && endDate) {
    matchStage.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    }
  }

  const salesReport = await Sale.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
        },
        totalSales: { $sum: '$total' },
        totalOrders: { $sum: 1 },
        totalItems: { $sum: { $size: '$items' } }
      }
    },
    { $sort: { _id: 1 } }
  ])

  res.json(salesReport)
}))

router.get('/reports/inventory', requireRole('admin'), asyncHandler(async (req, res) => {
  const inventoryReport = await Product.aggregate([
    {
      $project: {
        name: 1,
        category: 1,
        totalStock: {
          $sum: '$variants.stockQuantity'
        },
        lowStockVariants: {
          $size: {
            $filter: {
              input: '$variants',
              cond: { $lte: ['$$this.stockQuantity', 10] }
            }
          }
        }
      }
    }
  ])

  res.json(inventoryReport)
}))

// System Settings
router.get('/settings', requireRole('admin'), asyncHandler(async (req, res) => {
  // Mock settings - in real app, these would come from a Settings model
  res.json({
    companyName: 'Perfume Store',
    defaultCurrency: 'USD',
    taxRate: 8,
    notifications: {
      lowStock: true,
      sales: true,
      systemUpdates: false
    }
  })
}))

router.put('/settings', requireRole('admin'), asyncHandler(async (req, res) => {
  // In real app, save to Settings model
  res.json({ message: 'Settings updated successfully' })
}))

// System Logs
router.get('/logs', requireRole('admin'), asyncHandler(async (req, res) => {
  // Mock logs - in real app, these would come from a Logs model
  const logs = [
    {
      timestamp: new Date(),
      user: 'john@perfumestore.com',
      action: 'Login',
      details: 'Successful login',
      status: 'success'
    },
    {
      timestamp: new Date(Date.now() - 300000),
      user: 'sarah@perfumestore.com',
      action: 'Product Update',
      details: 'Updated Chanel N°5 price',
      status: 'success'
    }
  ]

  res.json(logs)
}))

module.exports = router 