const express = require('express');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const Category = require('../models/Category');
const { asyncHandler } = require('../middleware/errorHandler');
const { requirePermission } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/products
// @desc    Get all products
// @access  Private
router.get('/', asyncHandler(async (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    search, 
    category, 
    brand, 
    stockStatus,
    isActive = true 
  } = req.query;
  
  const query = { isActive: isActive === 'true' };
  
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { sku: { $regex: search, $options: 'i' } },
      { barcode: { $regex: search, $options: 'i' } }
    ];
  }
  
  if (category) {
    query.category = category;
  }
  
  if (brand) {
    query.brand = brand;
  }
  
  if (stockStatus) {
    // This would need to be implemented with aggregation
    // For now, we'll filter in the application layer
  }
  
  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
    populate: 'category',
    sort: { createdAt: -1 }
  };
  
  const products = await Product.paginate(query, options);
  
  res.json({
    success: true,
    data: products
  });
}));

// @route   POST /api/products
// @desc    Create a new product
// @access  Private (Requires product create permission)
router.post('/', [
  requirePermission('products', 'create'),
  body('name').notEmpty().withMessage('Product name is required'),
  body('category').isMongoId().withMessage('Valid category is required'),
  body('brand').notEmpty().withMessage('Brand is required'),
  body('variants').isArray({ min: 1 }).withMessage('At least one variant is required'),
  body('variants.*.name').notEmpty().withMessage('Variant name is required'),
  body('variants.*.price').isFloat({ min: 0 }).withMessage('Valid price is required')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }

  const product = new Product(req.body);
  await product.save();

  const populatedProduct = await Product.findById(product._id).populate('category');

  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: populatedProduct
  });
}));

// @route   GET /api/products/:id
// @desc    Get product by ID
// @access  Private
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id).populate('category');
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  res.json({
    success: true,
    data: product
  });
}));

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private (Requires product update permission)
router.put('/:id', [
  requirePermission('products', 'update'),
  body('name').optional().notEmpty().withMessage('Product name cannot be empty'),
  body('category').optional().isMongoId().withMessage('Valid category is required'),
  body('brand').optional().notEmpty().withMessage('Brand cannot be empty')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }

  const { id } = req.params;
  const product = await Product.findByIdAndUpdate(
    id,
    req.body,
    { new: true, runValidators: true }
  ).populate('category');

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  res.json({
    success: true,
    message: 'Product updated successfully',
    data: product
  });
}));

// @route   DELETE /api/products/:id
// @desc    Delete product
// @access  Private (Requires product delete permission)
router.delete('/:id', requirePermission('products', 'delete'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  await Product.findByIdAndDelete(id);

  res.json({
    success: true,
    message: 'Product deleted successfully'
  });
}));

// @route   GET /api/products/search
// @desc    Search products
// @access  Private
router.get('/search', asyncHandler(async (req, res) => {
  const { q, limit = 20 } = req.query;
  
  if (!q) {
    return res.status(400).json({
      success: false,
      message: 'Search query is required'
    });
  }

  const products = await Product.search(q).limit(parseInt(limit));

  res.json({
    success: true,
    data: products
  });
}));

// @route   GET /api/products/categories
// @desc    Get product categories
// @access  Private
router.get('/categories', asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ name: 1 });

  res.json({
    success: true,
    data: categories
  });
}));

// @route   GET /api/products/brands
// @desc    Get unique product brands
// @access  Private
router.get('/brands', asyncHandler(async (req, res) => {
  const brands = await Product.distinct('brand', { isActive: true });
  
  res.json({
    success: true,
    data: brands.sort()
  });
}));

module.exports = router; 