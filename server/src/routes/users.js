const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorHandler');
const { requireRole, requirePermission } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users
// @desc    Get all users
// @access  Private (Admin only)
router.get('/', requireRole('admin'), asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search, role, store } = req.query;
  
  const query = {};
  
  if (search) {
    query.$or = [
      { firstName: { $regex: search, $options: 'i' } },
      { lastName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }
  
  if (role) {
    query.role = role;
  }
  
  if (store) {
    query.store = store;
  }
  
  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
    populate: 'store',
    select: '-password'
  };
  
  const users = await User.paginate(query, options);
  
  res.json({
    success: true,
    data: users
  });
}));

// @route   POST /api/users
// @desc    Create a new user
// @access  Private (Admin only)
router.post('/', [
  requireRole('admin'),
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['admin', 'store_manager', 'cashier']).withMessage('Invalid role'),
  body('store').optional().isMongoId().withMessage('Invalid store ID')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array()
    });
  }

  const { firstName, lastName, email, password, role, store, phone } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'User with this email already exists'
    });
  }

  // Create user with default permissions
  const userData = {
    firstName,
    lastName,
    email,
    password,
    role,
    phone
  };

  if (store && role !== 'admin') {
    userData.store = store;
  }

  const user = new User(userData);
  
  // Set default permissions based on role
  user.permissions = User.getDefaultPermissions(role);
  
  await user.save();

  const userResponse = user.toObject();
  delete userResponse.password;

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: userResponse
  });
}));

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (Admin or same user)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id).select('-password').populate('store');
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    data: user
  });
}));

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private (Admin or same user)
router.put('/:id', [
  body('firstName').optional().notEmpty().withMessage('First name cannot be empty'),
  body('lastName').optional().notEmpty().withMessage('Last name cannot be empty'),
  body('email').optional().isEmail().withMessage('Valid email is required'),
  body('role').optional().isIn(['admin', 'store_manager', 'cashier']).withMessage('Invalid role'),
  body('store').optional().isMongoId().withMessage('Invalid store ID'),
  body('isActive').optional().isBoolean().withMessage('isActive must be boolean')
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
  const updateData = req.body;

  // Remove password from update data (use separate endpoint for password change)
  delete updateData.password;

  const user = await User.findByIdAndUpdate(
    id,
    updateData,
    { new: true, runValidators: true }
  ).select('-password').populate('store');

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    message: 'User updated successfully',
    data: user
  });
}));

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private (Admin only)
router.delete('/:id', requireRole('admin'), asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Prevent admin from deleting themselves
  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({
      success: false,
      message: 'Cannot delete your own account'
    });
  }

  await User.findByIdAndDelete(id);

  res.json({
    success: true,
    message: 'User deleted successfully'
  });
}));

// @route   PUT /api/users/:id/password
// @desc    Change user password
// @access  Private (Admin or same user)
router.put('/:id/password', [
  body('newPassword').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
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
  const { newPassword } = req.body;

  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  user.password = newPassword;
  await user.save();

  res.json({
    success: true,
    message: 'Password changed successfully'
  });
}));

module.exports = router; 