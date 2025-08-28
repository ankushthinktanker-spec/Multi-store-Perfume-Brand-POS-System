const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  contactPerson: {
    name: String,
    email: String,
    phone: String,
    position: String
  },
  taxId: {
    type: String,
    trim: true
  },
  paymentTerms: {
    type: String,
    enum: ['net30', 'net60', 'net90', 'immediate'],
    default: 'net30'
  },
  creditLimit: {
    type: Number,
    default: 0
  },
  currentBalance: {
    type: Number,
    default: 0
  },
  categories: [{
    type: String,
    trim: true
  }],
  notes: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  documents: [{
    name: String,
    url: String,
    type: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  meta: {
    type: Map,
    of: String
  }
}, {
  timestamps: true
});

// Indexes
supplierSchema.index({ code: 1 });
supplierSchema.index({ email: 1 });
supplierSchema.index({ name: 1 });
supplierSchema.index({ isActive: 1 });

// Virtuals
supplierSchema.virtual('fullAddress').get(function() {
  const addr = this.address;
  if (!addr) return '';
  
  const parts = [addr.street, addr.city, addr.state, addr.zipCode, addr.country];
  return parts.filter(Boolean).join(', ');
});

supplierSchema.virtual('status').get(function() {
  return this.isActive ? 'Active' : 'Inactive';
});

// Methods
supplierSchema.methods.updateBalance = function(amount) {
  this.currentBalance += amount;
  return this.save();
};

supplierSchema.methods.isOverCreditLimit = function() {
  return this.currentBalance > this.creditLimit;
};

// Statics
supplierSchema.statics.findByCategory = function(category) {
  return this.find({ categories: category, isActive: true });
};

supplierSchema.statics.findActive = function() {
  return this.find({ isActive: true });
};

supplierSchema.statics.findOverCreditLimit = function() {
  return this.find({
    $expr: { $gt: ['$currentBalance', '$creditLimit'] }
  });
};

module.exports = mongoose.model('Supplier', supplierSchema); 