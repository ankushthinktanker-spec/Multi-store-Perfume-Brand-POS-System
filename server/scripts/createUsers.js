const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../src/models/User');
const Store = require('../src/models/Store');

const defaultStore = {
  name: 'Main Store',
  code: 'MAIN001',
  address: {
    street: '123 Main Street',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    postalCode: '10001'
  },
  contact: {
    phone: '+1234567890',
    email: 'mainstore@perfumepos.com'
  },
  settings: {
    currency: 'USD',
    timezone: 'America/New_York',
    taxRate: 8.5,
    taxName: 'Sales Tax'
  },
  isActive: true
};

const defaultUsers = [
  {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@perfumepos.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1234567890',
    isActive: true
  },
  {
    firstName: 'Store',
    lastName: 'Manager',
    email: 'manager@perfumepos.com',
    password: 'manager123',
    role: 'store_manager',
    phone: '+1234567891',
    isActive: true
  },
  {
    firstName: 'Cashier',
    lastName: 'User',
    email: 'cashier@perfumepos.com',
    password: 'cashier123',
    role: 'cashier',
    phone: '+1234567892',
    isActive: true
  }
];

async function createUsers() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('🔧 Creating default store and users...');
    
    // Create default store first
    let defaultStoreDoc = await Store.findOne({ code: defaultStore.code });
    if (!defaultStoreDoc) {
      defaultStoreDoc = new Store(defaultStore);
      await defaultStoreDoc.save();
      console.log(`✅ Created default store: ${defaultStore.name}`);
    } else {
      console.log(`✅ Default store already exists: ${defaultStore.name}`);
    }
    
    for (const userData of defaultUsers) {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email });
      
      if (existingUser) {
        console.log(`⚠️  User ${userData.email} already exists`);
        continue;
      }
      
      // Hash password
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      
      // Create user with store assignment for non-admin users
      const userDataWithStore = {
        ...userData,
        password: hashedPassword
      };
      
      // Assign store to non-admin users
      if (userData.role !== 'admin') {
        userDataWithStore.store = defaultStoreDoc._id;
      }
      
      const user = new User(userDataWithStore);
      
      await user.save();
      console.log(`✅ Created user: ${userData.email} (${userData.role})`);
    }
    
    console.log('\n🎉 Default users created successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👑 Admin:     admin@perfumepos.com / admin123');
    console.log('🏪 Manager:   manager@perfumepos.com / manager123');
    console.log('💼 Cashier:   cashier@perfumepos.com / cashier123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
  } catch (error) {
    console.error('❌ Error creating users:', error.message);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
}

// Run the script
createUsers(); 