const express = require('express');
const { body, validationResult } = require('express-validator');
const Sale = require('../models/Sale');
const Product = require('../models/Product');
const { asyncHandler } = require('../middleware/errorHandler');
const { requirePermission } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/sales
// @desc    Get all sales
// @access  Private
router.get('/', asyncHandler(async (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    startDate, 
    endDate, 
    status,
    store,
    cashier 
  } = req.query;
  
  const query = {};
  
  if (startDate && endDate) {
    query.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    };
  }
  
  if (status) {
    query.status = status;
  }
  
  if (store) {
    query.store = store;
  }
  
  if (cashier) {
    query.cashier = cashier;
  }
  
  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
    populate: [
      { path: 'store', select: 'name code' },
      { path: 'cashier', select: 'firstName lastName' },
      { path: 'customer', select: 'firstName lastName email' }
    ],
    sort: { createdAt: -1 }
  };
  
  const sales = await Sale.paginate(query, options);
  
  res.json({
    success: true,
    data: sales
  });
}));

// @route   POST /api/sales
// @desc    Create a new sale
// @access  Private (Requires sales create permission)
router.post('/', [
  requirePermission('sales', 'create'),
  body('store').isMongoId().withMessage('Valid store ID is required'),
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('items.*.product').isMongoId().withMessage('Valid product ID is required'),
  body('items.*.variantIndex').isInt({ min: 0 }).withMessage('Valid variant index is required'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('payment.method').isIn(['cash', 'card', 'upi', 'wallet', 'bank_transfer', 'split']).withMessage('Valid payment method is required'),
  body('payment.amountPaid').isFloat({ min: 0 }).withMessage('Amount paid must be positive')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }

  const { store, customer, items, payment, notes } = req.body;

  // Create new sale
  const sale = new Sale({
    store,
    cashier: req.user._id,
    customer,
    items: [],
    subtotal: 0,
    discount: 0,
    tax: 0,
    total: 0,
    payment,
    notes
  });

  // Process each item
  for (const itemData of items) {
    const product = await Product.findById(itemData.product);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product not found: ${itemData.product}`
      });
    }

    const variant = product.variants[itemData.variantIndex];
    if (!variant || !variant.isActive) {
      return res.status(400).json({
        success: false,
        message: `Invalid variant for product: ${product.name}`
      });
    }

    if (variant.stockQuantity < itemData.quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for ${product.name} - ${variant.name}`
      });
    }

    // Add item to sale
    sale.addItem(product, itemData.variantIndex, itemData.quantity, variant.price);

    // Update product stock
    await product.updateStock(itemData.variantIndex, itemData.quantity, 'subtract');
  }

  // Calculate totals
  sale.calculateTotals();

  // Process payment
  sale.processPayment(payment.method, payment.amountPaid, payment.details);

  await sale.save();

  const populatedSale = await Sale.findById(sale._id)
    .populate('store', 'name code')
    .populate('cashier', 'firstName lastName')
    .populate('customer', 'firstName lastName email')
    .populate('items.product', 'name brand');

  res.status(201).json({
    success: true,
    message: 'Sale completed successfully',
    data: populatedSale
  });
}));

// @route   GET /api/sales/:id
// @desc    Get sale by ID
// @access  Private
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const sale = await Sale.findById(id)
    .populate('store', 'name code')
    .populate('cashier', 'firstName lastName')
    .populate('customer', 'firstName lastName email')
    .populate('items.product', 'name brand');
  
  if (!sale) {
    return res.status(404).json({
      success: false,
      message: 'Sale not found'
    });
  }

  res.json({
    success: true,
    data: sale
  });
}));

// @route   GET /api/sales/stats
// @desc    Get sales statistics
// @access  Private
router.get('/stats', asyncHandler(async (req, res) => {
  const { startDate, endDate, store } = req.query;
  
  const query = { status: 'completed' };
  
  if (startDate && endDate) {
    query.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    };
  }
  
  if (store) {
    query.store = store;
  }

  const stats = await Sale.getStats(store, new Date(startDate), new Date(endDate));

  res.json({
    success: true,
    data: stats
  });
}));

// @route   GET /api/sales/reports
// @desc    Get sales reports
// @access  Private
router.get('/reports', asyncHandler(async (req, res) => {
  const { 
    type = 'daily',
    startDate, 
    endDate, 
    store 
  } = req.query;

  // This would implement different report types
  // For now, return a placeholder response
  res.json({
    success: true,
    data: {
      type,
      period: { startDate, endDate },
      summary: {
        totalSales: 0,
        totalOrders: 0,
        averageOrderValue: 0
      },
      details: []
    },
    message: 'Sales reports feature coming soon'
  });
}));

module.exports = router; 