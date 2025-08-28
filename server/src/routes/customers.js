const express = require('express');
const { body, validationResult } = require('express-validator');
const { asyncHandler } = require('../middleware/errorHandler');
const { requirePermission } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/customers
// @desc    Get all customers
// @access  Private
router.get('/', asyncHandler(async (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    search, 
    country 
  } = req.query;
  
  // This would query a Customer model
  // For now, return placeholder data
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
    message: 'Customer management feature coming soon'
  });
}));

// @route   POST /api/customers
// @desc    Create a new customer
// @access  Private (Requires customer create permission)
router.post('/', [
  requirePermission('customers', 'create'),
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').optional().isString().withMessage('Phone must be a string')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }

  // This would create a customer in the database
  // For now, return a placeholder response
  res.status(201).json({
    success: true,
    message: 'Customer created successfully',
    data: req.body
  });
}));

module.exports = router; 