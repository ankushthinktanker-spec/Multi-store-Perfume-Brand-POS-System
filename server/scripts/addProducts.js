const mongoose = require('mongoose');
const Product = require('../src/models/Product');
const Category = require('../src/models/Category');
require('dotenv').config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/perfume_pos_system';
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

// Create basic categories
const createCategories = async () => {
  const categories = [
    { name: 'Luxury', slug: 'luxury' },
    { name: 'Men', slug: 'men' },
    { name: 'Women', slug: 'women' },
    { name: 'Unisex', slug: 'unisex' }
  ];

  const createdCategories = {};
  
  for (const cat of categories) {
    let category = await Category.findOne({ slug: cat.slug });
    if (!category) {
      category = await Category.create(cat);
      console.log(`✅ Created category: ${category.name}`);
    } else {
      console.log(`ℹ️  Category already exists: ${category.name}`);
    }
    createdCategories[cat.slug] = category._id;
  }
  
  return createdCategories;
};

// Product data
const products = [
  {
    name: 'Chanel N°5',
    sku: 'CHN001',
    barcode: '1234567890123',
    brand: 'Chanel',
    description: 'The most famous fragrance in the world',
    variants: [{
      name: 'Eau de Parfum',
      size: '50ml',
      concentration: 'EDP',
      gender: 'Women',
      price: 180.00,
      costPrice: 120.00,
      stockQuantity: 45,
      lowStockThreshold: 10
    }]
  },
  {
    name: 'Dior Sauvage',
    sku: 'DIR001',
    barcode: '1234567890124',
    brand: 'Dior',
    description: 'A powerful and fresh fragrance',
    variants: [{
      name: 'Eau de Toilette',
      size: '100ml',
      concentration: 'EDT',
      gender: 'Men',
      price: 95.00,
      costPrice: 65.00,
      stockQuantity: 38,
      lowStockThreshold: 12
    }]
  },
  {
    name: 'YSL Black Opium',
    sku: 'YSL001',
    barcode: '1234567890125',
    brand: 'YSL',
    description: 'An addictive gourmand fragrance',
    variants: [{
      name: 'Eau de Parfum',
      size: '50ml',
      concentration: 'EDP',
      gender: 'Women',
      price: 120.00,
      costPrice: 80.00,
      stockQuantity: 32,
      lowStockThreshold: 10
    }]
  }
];

// Add products
const addProducts = async (categories) => {
  console.log('\n🔄 Adding products...');
  
  for (const productData of products) {
    try {
      const existingProduct = await Product.findOne({ sku: productData.sku });
      
      if (existingProduct) {
        console.log(`ℹ️  Product exists: ${productData.name}`);
        continue;
      }
      
      // Assign category
      let categoryId = categories.women;
      if (productData.variants[0].gender === 'Men') {
        categoryId = categories.men;
      }
      
      const product = new Product({
        ...productData,
        category: categoryId,
        images: [{
          url: `https://via.placeholder.com/400x400/cccccc/666666?text=${encodeURIComponent(productData.name)}`,
          alt: productData.name,
          isPrimary: true
        }]
      });
      
      await product.save();
      console.log(`✅ Added: ${product.name}`);
      
    } catch (error) {
      console.error(`❌ Error adding ${productData.name}:`, error.message);
    }
  }
  
  console.log(`\n📦 Total products: ${await Product.countDocuments()}`);
};

// Main function
const main = async () => {
  try {
    await connectDB();
    const categories = await createCategories();
    await addProducts(categories);
    console.log('\n🎉 Setup completed!');
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  } finally {
    mongoose.connection.close();
  }
};

main();
