const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const storeRoutes = require('./routes/stores');
const productRoutes = require('./routes/products');
const inventoryRoutes = require('./routes/inventory');
const salesRoutes = require('./routes/sales');
const customerRoutes = require('./routes/customers');
const supplierRoutes = require('./routes/suppliers');
const reportRoutes = require('./routes/reports');
const adminRoutes = require('./routes/admin');

const { errorHandler } = require('./middleware/errorHandler');
const { authMiddleware } = require('./middleware/auth');
const setupDefaultUsers = require('./utils/setupDefaultUsers');

const app = express();
const PORT = process.env.PORT || 5000; // Changed back to 5000

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/uploads', express.static('uploads'));

// Serve static files from the React app build directory
const path = require('path');
app.use(express.static(path.join(__dirname, '../../client/dist')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV 
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', authMiddleware, userRoutes);
app.use('/api/stores', authMiddleware, storeRoutes);
app.use('/api/products', authMiddleware, productRoutes);
app.use('/api/inventory', authMiddleware, inventoryRoutes);
app.use('/api/sales', authMiddleware, salesRoutes);
app.use('/api/customers', authMiddleware, customerRoutes);
app.use('/api/suppliers', authMiddleware, supplierRoutes);
app.use('/api/reports', authMiddleware, reportRoutes);
app.use('/api/admin', authMiddleware, adminRoutes);

// Catch-all handler: send back React's index.html file for any non-API routes
app.get('*', (req, res) => {
  // Don't serve React app for API routes
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ 
      success: false, 
      message: 'API route not found' 
    });
  }
  
  // Serve React app for all other routes
  res.sendFile(path.join(__dirname, '../../client/dist/index.html'));
});

// Error handling middleware
app.use(errorHandler);

// Database connection with fallback
const startServer = async () => {
  try {
    // Try to connect to MongoDB with shorter timeout
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/perfume_pos_system';
    
    const options = {
      serverSelectionTimeoutMS: 3000, // Reduced timeout to 3 seconds
      socketTimeoutMS: 3000, // Reduced socket timeout
      connectTimeoutMS: 3000, // Connection timeout
    };

    console.log('🔄 Attempting MongoDB connection...');
    
    // Use Promise.race to implement custom timeout
    const connectionPromise = mongoose.connect(mongoURI, options);
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Connection timeout')), 3000)
    );
    
    await Promise.race([connectionPromise, timeoutPromise]);
    console.log('✅ Connected to MongoDB');
    
    // Setup default users only when database is available
    try {
      await setupDefaultUsers();
    } catch (error) {
      console.log('⚠️  Skipping default user setup due to database error');
    }
    
    startListening();
  } catch (error) {
    // Only log the error if it's not a connection timeout (since we're handling it gracefully)
    if (!error.message.includes('Connection timeout') && !error.message.includes('Server selection timed out')) {
      console.error('❌ MongoDB connection error:', error.message);
    }
    
    // Start server in mock mode for any connection failure
    console.log('🔄 Starting server in mock mode (no database connection)...');
    startListening();
  }
};

// Function to start listening on available port
const startListening = () => {
  const tryPort = (port) => {
    const server = app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV}`);
      console.log(`🔗 Health check: http://localhost:${port}/health`);
      
      if (port !== PORT) {
        console.log(`⚠️  Note: Using port ${port} instead of ${PORT} (port ${PORT} was busy)`);
      }
      
      // Check if we're in mock mode
      if (mongoose.connection.readyState !== 1) {
        console.log('⚠️  Running without database - using mock data');
        console.log('🔑 Mock users available: admin@perfumepos.com, manager@perfumepos.com, cashier@perfumepos.com');
      }
    }).on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        const nextPort = port + 1;
        // Ensure we don't exceed valid port range
        if (nextPort > 65535) {
          console.error('❌ No available ports found in valid range');
          process.exit(1);
        }
        console.log(`⚠️  Port ${port} is busy, trying ${nextPort}...`);
        tryPort(nextPort);
      } else {
        console.error('❌ Server error:', err.message);
      }
    });
  };
  
  tryPort(PORT);
};

startServer();

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  mongoose.connection.close(() => {
    console.log('MongoDB connection closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  mongoose.connection.close(() => {
    console.log('MongoDB connection closed');
    process.exit(0);
  });
});

module.exports = app;