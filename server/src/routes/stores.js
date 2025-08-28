const express = require('express');
const { body, validationResult } = require('express-validator');
const Store = require('../models/Store');
const { asyncHandler } = require('../middleware/errorHandler');
const { requireRole, requirePermission } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/stores
// @desc    Get all stores
// @access  Private
router.get('/', asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search, country, isActive } = req.query;
  
  const query = {};
  
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { code: { $regex: search, $options: 'i' } },
      { 'address.city': { $regex: search, $options: 'i' } }
    ];
  }
  
  if (country) {
    query['address.country'] = country;
  }
  
  if (isActive !== undefined) {
    query.isActive = isActive === 'true';
  }
  
  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
    populate: 'manager'
  };
  
  const stores = await Store.paginate(query, options);
  
  res.json({
    success: true,
    data: stores
  });
}));

// @route   POST /api/stores
// @desc    Create a new store
// @access  Private (Admin only)
router.post('/', [
  requireRole('admin'),
  body('name').notEmpty().withMessage('Store name is required'),
  body('code').notEmpty().withMessage('Store code is required'),
  body('address.street').notEmpty().withMessage('Street address is required'),
  body('address.city').notEmpty().withMessage('City is required'),
  body('address.state').notEmpty().withMessage('State is required'),
  body('address.country').notEmpty().withMessage('Country is required'),
  body('contact.phone').notEmpty().withMessage('Phone number is required'),
  body('settings.currency').isIn(['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD']).withMessage('Invalid currency'),
  body('settings.taxRate').isFloat({ min: 0, max: 100 }).withMessage('Tax rate must be between 0 and 100')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }

  const store = new Store(req.body);
  await store.save();

  res.status(201).json({
    success: true,
    message: 'Store created successfully',
    data: store
  });
}));

// @route   GET /api/stores/:id
// @desc    Get store by ID
// @access  Private
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const store = await Store.findById(id).populate('manager');
  
  if (!store) {
    return res.status(404).json({
      success: false,
      message: 'Store not found'
    });
  }

  res.json({
    success: true,
    data: store
  });
}));

// @route   PUT /api/stores/:id
// @desc    Update store
// @access  Private (Admin only)
router.put('/:id', [
  requireRole('admin'),
  body('name').optional().notEmpty().withMessage('Store name cannot be empty'),
  body('code').optional().notEmpty().withMessage('Store code cannot be empty'),
  body('settings.currency').optional().isIn(['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD']).withMessage('Invalid currency'),
  body('settings.taxRate').optional().isFloat({ min: 0, max: 100 }).withMessage('Tax rate must be between 0 and 100')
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
  const store = await Store.findByIdAndUpdate(
    id,
    req.body,
    { new: true, runValidators: true }
  ).populate('manager');

  if (!store) {
    return res.status(404).json({
      success: false,
      message: 'Store not found'
    });
  }

  res.json({
    success: true,
    message: 'Store updated successfully',
    data: store
  });
}));

// @route   DELETE /api/stores/:id
// @desc    Delete store
// @access  Private (Admin only)
router.delete('/:id', requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  const store = await Store.findById(id);
  if (!store) {
    return res.status(404).json({
      success: false,
      message: 'Store not found'
    });
  }

  await Store.findByIdAndDelete(id);

  res.json({
    success: true,
    message: 'Store deleted successfully'
  });
}));

// @route   GET /api/stores/:id/status
// @desc    Get store operating status
// @access  Private
router.get('/:id/status', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const store = await Store.findById(id);
  
  if (!store) {
    return res.status(404).json({
      success: false,
      message: 'Store not found'
    });
  }

  const isOpen = store.isOpen();
  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'lowercase' });
  const daySchedule = store.getDayHours(currentDay);

  res.json({
    success: true,
    data: {
      isOpen,
      daySchedule,
      store: {
        name: store.name,
        code: store.code
      }
    }
  });
}));

module.exports = router; 