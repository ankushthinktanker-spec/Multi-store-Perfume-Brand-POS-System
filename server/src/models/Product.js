const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [200, 'Product name cannot exceed 200 characters']
  },
  sku: {
    type: String,
    required: [true, 'SKU is required'],
    uppercase: true,
    trim: true
  },
  barcode: {
    type: String,
    sparse: true,
    trim: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required']
  },
  brand: {
    type: String,
    required: [true, 'Brand is required'],
    trim: true
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  variants: [{
    name: {
      type: String,
      required: [true, 'Variant name is required'],
      trim: true
    },
    size: {
      type: String,
      trim: true
    },
    volume: {
      type: String,
      trim: true
    },
    concentration: {
      type: String,
      enum: ['EDT', 'EDP', 'Parfum', 'Cologne', 'Body Mist'],
      default: 'EDT'
    },
    gender: {
      type: String,
      enum: ['Men', 'Women', 'Unisex'],
      default: 'Unisex'
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    costPrice: {
      type: Number,
      min: [0, 'Cost price cannot be negative']
    },
    stockQuantity: {
      type: Number,
      default: 0,
      min: [0, 'Stock quantity cannot be negative']
    },
    lowStockThreshold: {
      type: Number,
      default: 10,
      min: [0, 'Low stock threshold cannot be negative']
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  tags: [{
    type: String,
    trim: true
  }],
  specifications: {
    fragranceFamily: {
      type: String,
      trim: true
    },
    topNotes: [String],
    middleNotes: [String],
    baseNotes: [String],
    longevity: {
      type: String,
      enum: ['Very Short', 'Short', 'Medium', 'Long', 'Very Long']
    },
    sillage: {
      type: String,
      enum: ['Light', 'Moderate', 'Strong', 'Very Strong']
    },
    season: {
      type: String,
      enum: ['Spring', 'Summer', 'Fall', 'Winter', 'All Season']
    },
    occasion: {
      type: String,
      enum: ['Casual', 'Formal', 'Evening', 'Sport', 'Office']
    }
  },
  taxCode: {
    type: String,
    trim: true
  },
  hsnCode: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  meta: {
    seoTitle: String,
    seoDescription: String,
    keywords: [String]
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for primary image
productSchema.virtual('primaryImage').get(function() {
  const primary = this.images.find(img => img.isPrimary);
  return primary ? primary.url : (this.images[0] ? this.images[0].url : null);
});

// Virtual for total stock
productSchema.virtual('totalStock').get(function() {
  return this.variants.reduce((total, variant) => total + variant.stockQuantity, 0);
});

// Virtual for average price
productSchema.virtual('averagePrice').get(function() {
  const activeVariants = this.variants.filter(v => v.isActive);
  if (activeVariants.length === 0) return 0;
  
  const totalPrice = activeVariants.reduce((sum, variant) => sum + variant.price, 0);
  return totalPrice / activeVariants.length;
});

// Virtual for stock status
productSchema.virtual('stockStatus').get(function() {
  const lowStockVariants = this.variants.filter(v => 
    v.isActive && v.stockQuantity <= v.lowStockThreshold && v.stockQuantity > 0
  );
  const outOfStockVariants = this.variants.filter(v => 
    v.isActive && v.stockQuantity === 0
  );
  
  if (outOfStockVariants.length === this.variants.filter(v => v.isActive).length) {
    return 'Out of Stock';
  } else if (lowStockVariants.length > 0) {
    return 'Low Stock';
  } else {
    return 'In Stock';
  }
});

// Indexes for better query performance
productSchema.index({ sku: 1 });
productSchema.index({ category: 1 });
productSchema.index({ brand: 1 });
productSchema.index({ isActive: 1 });
productSchema.index({ isFeatured: 1 });
productSchema.index({ 'variants.isActive': 1 });
productSchema.index({ tags: 1 });

// Pre-save middleware to generate SKU and barcode if not provided
productSchema.pre('save', function(next) {
  if (this.isNew && !this.sku) {
    this.sku = `PRD-${uuidv4().substring(0, 8).toUpperCase()}`;
  }
  
  if (this.isNew && !this.barcode) {
    this.barcode = `BAR-${uuidv4().substring(0, 12)}`;
  }
  
  next();
});

// Method to update stock quantity
productSchema.methods.updateStock = function(variantIndex, quantity, type = 'add') {
  if (variantIndex >= 0 && variantIndex < this.variants.length) {
    const variant = this.variants[variantIndex];
    if (type === 'add') {
      variant.stockQuantity += quantity;
    } else if (type === 'subtract') {
      variant.stockQuantity = Math.max(0, variant.stockQuantity - quantity);
    } else if (type === 'set') {
      variant.stockQuantity = Math.max(0, quantity);
    }
    return this.save();
  }
  throw new Error('Invalid variant index');
};

// Method to check if product has low stock
productSchema.methods.hasLowStock = function() {
  return this.variants.some(variant => 
    variant.isActive && 
    variant.stockQuantity <= variant.lowStockThreshold && 
    variant.stockQuantity > 0
  );
};

// Method to check if product is out of stock
productSchema.methods.isOutOfStock = function() {
  const activeVariants = this.variants.filter(v => v.isActive);
  return activeVariants.length > 0 && activeVariants.every(v => v.stockQuantity === 0);
};

// Static method to find products by stock status
productSchema.statics.findByStockStatus = function(status) {
  switch (status) {
    case 'in_stock':
      return this.find({
        'variants': {
          $elemMatch: {
            'isActive': true,
            'stockQuantity': { $gt: 0 }
          }
        }
      });
    case 'low_stock':
      return this.find({
        'variants': {
          $elemMatch: {
            'isActive': true,
            'stockQuantity': { $gt: 0, $lte: '$lowStockThreshold' }
          }
        }
      });
    case 'out_of_stock':
      return this.find({
        'variants': {
          $not: {
            $elemMatch: {
              'isActive': true,
              'stockQuantity': { $gt: 0 }
            }
          }
        }
      });
    default:
      return this.find();
  }
};

// Static method to search products
productSchema.statics.search = function(query) {
  return this.find({
    $or: [
      { name: { $regex: query, $options: 'i' } },
      { brand: { $regex: query, $options: 'i' } },
      { sku: { $regex: query, $options: 'i' } },
      { barcode: { $regex: query, $options: 'i' } },
      { tags: { $in: [new RegExp(query, 'i')] } }
    ],
    isActive: true
  }).populate('category');
};

module.exports = mongoose.model('Product', productSchema); 