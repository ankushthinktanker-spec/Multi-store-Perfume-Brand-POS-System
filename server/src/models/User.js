const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  role: {
    type: String,
    enum: ['admin', 'store_manager', 'cashier'],
    default: 'cashier',
    required: true
  },
  store: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Store',
    required: function() {
      return this.role !== 'admin';
    }
  },
  phone: {
    type: String,
    trim: true,
    match: [/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  },
  loginHistory: [{
    timestamp: {
      type: Date,
      default: Date.now
    },
    ip: String,
    userAgent: String
  }],
  profileImage: {
    type: String
  },
  permissions: [{
    module: {
      type: String,
      enum: ['users', 'stores', 'products', 'inventory', 'sales', 'customers', 'suppliers', 'reports']
    },
    actions: [{
      type: String,
      enum: ['create', 'read', 'update', 'delete']
    }]
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Index for better query performance
userSchema.index({ email: 1 });
userSchema.index({ store: 1 });
userSchema.index({ role: 1 });
userSchema.index({ isActive: 1 });

// Pre-save middleware to hash password
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_ROUNDS) || 12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Method to check if user has permission
userSchema.methods.hasPermission = function(module, action) {
  if (this.role === 'admin') return true;
  
  const permission = this.permissions.find(p => p.module === module);
  return permission && permission.actions.includes(action);
};

// Method to get user permissions
userSchema.methods.getPermissions = function() {
  if (this.role === 'admin') {
    return {
      users: ['create', 'read', 'update', 'delete'],
      stores: ['create', 'read', 'update', 'delete'],
      products: ['create', 'read', 'update', 'delete'],
      inventory: ['create', 'read', 'update', 'delete'],
      sales: ['create', 'read', 'update', 'delete'],
      customers: ['create', 'read', 'update', 'delete'],
      suppliers: ['create', 'read', 'update', 'delete'],
      reports: ['read']
    };
  }
  
  const permissions = {};
  this.permissions.forEach(p => {
    permissions[p.module] = p.actions;
  });
  return permissions;
};

// Static method to create default permissions based on role
userSchema.statics.getDefaultPermissions = function(role) {
  const permissions = {
    store_manager: [
      { module: 'products', actions: ['create', 'read', 'update'] },
      { module: 'inventory', actions: ['create', 'read', 'update'] },
      { module: 'sales', actions: ['create', 'read', 'update'] },
      { module: 'customers', actions: ['create', 'read', 'update'] },
      { module: 'reports', actions: ['read'] }
    ],
    cashier: [
      { module: 'products', actions: ['read'] },
      { module: 'inventory', actions: ['read'] },
      { module: 'sales', actions: ['create', 'read'] },
      { module: 'customers', actions: ['create', 'read'] }
    ]
  };
  
  return permissions[role] || [];
};

module.exports = mongoose.model('User', userSchema); 