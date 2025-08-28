const express = require('express');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { asyncHandler } = require('../middleware/errorHandler');
const { requirePermission } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/inventory
// @desc    Get inventory levels
// @access  Private
router.get('/', asyncHandler(async (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    search, 
    category, 
    stockStatus,
    store 
  } = req.query;
  
  const query = { isActive: true };
  
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { sku: { $regex: search, $options: 'i' } }
    ];
  }
  
  if (category) {
    query.category = category;
  }
  
  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
    populate: 'category',
    sort: { name: 1 }
  };
  
  const products = await Product.paginate(query, options);
  
  // Filter by stock status if specified
  if (stockStatus) {
    products.docs = products.docs.filter(product => {
      switch (stockStatus) {
        case 'in_stock':
          return product.stockStatus === 'In Stock';
        case 'low_stock':
          return product.stockStatus === 'Low Stock';
        case 'out_of_stock':
          return product.stockStatus === 'Out of Stock';
        default:
          return true;
      }
    });
  }
  
  res.json({
    success: true,
    data: products
  });
}));

// @route   POST /api/inventory/stock-in
// @desc    Add stock to inventory
// @access  Private (Requires inventory create permission)
router.post('/stock-in', [
  requirePermission('inventory', 'create'),
  body('productId').isMongoId().withMessage('Valid product ID is required'),
  body('variantIndex').isInt({ min: 0 }).withMessage('Valid variant index is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('costPrice').optional().isFloat({ min: 0 }).withMessage('Cost price must be positive'),
  body('notes').optional().isString().withMessage('Notes must be a string')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }

  const { productId, variantIndex, quantity, costPrice, notes } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  // Update stock quantity
  await product.updateStock(variantIndex, quantity, 'add');

  // Update cost price if provided
  if (costPrice !== undefined) {
    product.variants[variantIndex].costPrice = costPrice;
    await product.save();
  }

  res.json({
    success: true,
    message: 'Stock added successfully',
    data: {
      product: product.name,
      variant: product.variants[variantIndex].name,
      quantity,
      newStock: product.variants[variantIndex].stockQuantity
    }
  });
}));

// @route   POST /api/inventory/stock-out
// @desc    Remove stock from inventory
// @access  Private (Requires inventory create permission)
router.post('/stock-out', [
  requirePermission('inventory', 'create'),
  body('productId').isMongoId().withMessage('Valid product ID is required'),
  body('variantIndex').isInt({ min: 0 }).withMessage('Valid variant index is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('reason').optional().isString().withMessage('Reason must be a string')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }

  const { productId, variantIndex, quantity, reason } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  const variant = product.variants[variantIndex];
  if (!variant) {
    return res.status(400).json({
      success: false,
      message: 'Invalid variant index'
    });
  }

  if (variant.stockQuantity < quantity) {
    return res.status(400).json({
      success: false,
      message: 'Insufficient stock'
    });
  }

  // Update stock quantity
  await product.updateStock(variantIndex, quantity, 'subtract');

  res.json({
    success: true,
    message: 'Stock removed successfully',
    data: {
      product: product.name,
      variant: variant.name,
      quantity,
      remainingStock: variant.stockQuantity
    }
  });
}));

// @route   GET /api/inventory/low-stock
// @desc    Get products with low stock
// @access  Private
router.get('/low-stock', asyncHandler(async (req, res) => {
  const { limit = 50 } = req.query;

  const products = await Product.find({
    isActive: true,
    'variants': {
      $elemMatch: {
        'isActive': true,
        'stockQuantity': { $gt: 0 },
        $expr: { $lte: ['$stockQuantity', '$lowStockThreshold'] }
      }
    }
  }).populate('category').limit(parseInt(limit));

  res.json({
    success: true,
    data: products
  });
}));

// @route   GET /api/inventory/history
// @desc    Get inventory movement history
// @access  Private
router.get('/history', asyncHandler(async (req, res) => {
  const { 
    page = 1, 
    limit = 20, 
    productId, 
    type,
    startDate,
    endDate 
  } = req.query;

  // This would typically query a separate inventory history collection
  // For now, we'll return a placeholder response
  res.json({
    success: true,
    data: {
      docs: [],
      totalDocs: 0,
      limit: parseInt(limit),
      page: parseInt(page),
      totalPages: 0,
      hasNextPage: false,
      hasPrevPage: false
    },
    message: 'Inventory history feature coming soon'
  });
}));

module.exports = router; 