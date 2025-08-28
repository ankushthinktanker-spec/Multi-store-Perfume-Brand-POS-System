const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  invoiceNumber: {
    type: String,
    required: [true, 'Invoice number is required'],
    trim: true
  },
  store: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Store',
    required: [true, 'Store is required']
  },
  cashier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Cashier is required']
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    default: null
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'Product is required']
    },
    variant: {
      name: String,
      size: String,
      volume: String,
      concentration: String,
      gender: String
    },
    variantIndex: {
      type: Number,
      required: [true, 'Variant index is required']
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1']
    },
    unitPrice: {
      type: Number,
      required: [true, 'Unit price is required'],
      min: [0, 'Unit price cannot be negative']
    },
    discount: {
      type: Number,
      default: 0,
      min: [0, 'Discount cannot be negative']
    },
    tax: {
      type: Number,
      default: 0,
      min: [0, 'Tax cannot be negative']
    },
    total: {
      type: Number,
      required: [true, 'Total is required'],
      min: [0, 'Total cannot be negative']
    }
  }],
  subtotal: {
    type: Number,
    required: [true, 'Subtotal is required'],
    min: [0, 'Subtotal cannot be negative']
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'Discount cannot be negative']
  },
  tax: {
    type: Number,
    default: 0,
    min: [0, 'Tax cannot be negative']
  },
  total: {
    type: Number,
    required: [true, 'Total is required'],
    min: [0, 'Total cannot be negative']
  },
  payment: {
    method: {
      type: String,
      required: [true, 'Payment method is required'],
      enum: ['cash', 'card', 'upi', 'wallet', 'bank_transfer', 'split']
    },
    details: {
      cardType: String,
      cardLast4: String,
      upiId: String,
      walletName: String,
      bankName: String,
      transactionId: String,
      splitPayments: [{
        method: String,
        amount: Number,
        details: mongoose.Schema.Types.Mixed
      }]
    },
    amountPaid: {
      type: Number,
      required: [true, 'Amount paid is required'],
      min: [0, 'Amount paid cannot be negative']
    },
    change: {
      type: Number,
      default: 0,
      min: [0, 'Change cannot be negative']
    }
  },
  status: {
    type: String,
    enum: ['completed', 'pending', 'cancelled', 'refunded'],
    default: 'completed'
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  loyaltyPoints: {
    earned: {
      type: Number,
      default: 0
    },
    redeemed: {
      type: Number,
      default: 0
    }
  },
  receipt: {
    printed: {
      type: Boolean,
      default: false
    },
    printedAt: Date,
    printedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for profit calculation
saleSchema.virtual('profit').get(function() {
  let totalCost = 0;
  this.items.forEach(item => {
    // This would need to be calculated based on product cost price
    // For now, we'll use a placeholder
    totalCost += (item.unitPrice * 0.6) * item.quantity; // Assuming 60% cost
  });
  return this.total - totalCost;
});

// Virtual for profit margin
saleSchema.virtual('profitMargin').get(function() {
  if (this.total === 0) return 0;
  return (this.profit / this.total) * 100;
});

// Virtual for items count
saleSchema.virtual('itemsCount').get(function() {
  return this.items.reduce((total, item) => total + item.quantity, 0);
});

// Indexes for better query performance
saleSchema.index({ invoiceNumber: 1 });
saleSchema.index({ store: 1 });
saleSchema.index({ cashier: 1 });
saleSchema.index({ customer: 1 });
saleSchema.index({ status: 1 });
saleSchema.index({ createdAt: -1 });
saleSchema.index({ 'payment.method': 1 });

// Pre-save middleware to generate invoice number
saleSchema.pre('save', async function(next) {
  if (this.isNew && !this.invoiceNumber) {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    // Get count of sales for today
    const todayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
    
    const count = await this.constructor.countDocuments({
      createdAt: { $gte: todayStart, $lt: todayEnd }
    });
    
    this.invoiceNumber = `INV-${year}${month}${day}-${String(count + 1).padStart(4, '0')}`;
  }
  
  next();
});

// Method to calculate totals
saleSchema.methods.calculateTotals = function() {
  let subtotal = 0;
  let totalDiscount = 0;
  let totalTax = 0;
  
  this.items.forEach(item => {
    const itemTotal = item.unitPrice * item.quantity;
    subtotal += itemTotal;
    totalDiscount += item.discount;
    totalTax += item.tax;
  });
  
  this.subtotal = subtotal;
  this.discount = totalDiscount;
  this.tax = totalTax;
  this.total = subtotal - totalDiscount + totalTax;
  
  return this;
};

// Method to add item to sale
saleSchema.methods.addItem = function(product, variantIndex, quantity, unitPrice) {
  const variant = product.variants[variantIndex];
  if (!variant) {
    throw new Error('Invalid variant index');
  }
  
  const item = {
    product: product._id,
    variant: {
      name: variant.name,
      size: variant.size,
      volume: variant.volume,
      concentration: variant.concentration,
      gender: variant.gender
    },
    variantIndex,
    quantity,
    unitPrice,
    discount: 0,
    tax: 0,
    total: unitPrice * quantity
  };
  
  this.items.push(item);
  this.calculateTotals();
  return this;
};

// Method to remove item from sale
saleSchema.methods.removeItem = function(itemIndex) {
  if (itemIndex >= 0 && itemIndex < this.items.length) {
    this.items.splice(itemIndex, 1);
    this.calculateTotals();
  }
  return this;
};

// Method to update item quantity
saleSchema.methods.updateItemQuantity = function(itemIndex, quantity) {
  if (itemIndex >= 0 && itemIndex < this.items.length) {
    this.items[itemIndex].quantity = quantity;
    this.items[itemIndex].total = this.items[itemIndex].unitPrice * quantity;
    this.calculateTotals();
  }
  return this;
};

// Method to apply discount
saleSchema.methods.applyDiscount = function(discountType, value) {
  if (discountType === 'percentage') {
    this.discount = (this.subtotal * value) / 100;
  } else if (discountType === 'fixed') {
    this.discount = Math.min(value, this.subtotal);
  }
  this.calculateTotals();
  return this;
};

// Method to process payment
saleSchema.methods.processPayment = function(paymentMethod, amount, details = {}) {
  this.payment.method = paymentMethod;
  this.payment.amountPaid = amount;
  this.payment.details = { ...this.payment.details, ...details };
  this.payment.change = Math.max(0, amount - this.total);
  return this;
};

// Static method to get sales statistics
saleSchema.statics.getStats = async function(storeId, startDate, endDate) {
  const matchStage = {
    store: storeId,
    status: 'completed',
    createdAt: { $gte: startDate, $lte: endDate }
  };
  
  const stats = await this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: null,
        totalSales: { $sum: '$total' },
        totalItems: { $sum: { $sum: '$items.quantity' } },
        totalOrders: { $sum: 1 },
        averageOrderValue: { $avg: '$total' }
      }
    }
  ]);
  
  return stats[0] || {
    totalSales: 0,
    totalItems: 0,
    totalOrders: 0,
    averageOrderValue: 0
  };
};

// Static method to get top selling products
saleSchema.statics.getTopProducts = async function(storeId, limit = 10) {
  return this.aggregate([
    { $match: { store: storeId, status: 'completed' } },
    { $unwind: '$items' },
    {
      $group: {
        _id: '$items.product',
        totalQuantity: { $sum: '$items.quantity' },
        totalRevenue: { $sum: '$items.total' }
      }
    },
    { $sort: { totalQuantity: -1 } },
    { $limit: limit },
    {
      $lookup: {
        from: 'products',
        localField: '_id',
        foreignField: '_id',
        as: 'product'
      }
    },
    { $unwind: '$product' }
  ]);
};

module.exports = mongoose.model('Sale', saleSchema); 