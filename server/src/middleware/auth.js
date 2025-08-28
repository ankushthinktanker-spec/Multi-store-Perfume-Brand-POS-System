const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token. User not found.'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated.'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token.'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired.'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Authentication error.'
    });
  }
};

// Middleware to check if user has specific role
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    const userRole = req.user.role;
    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.'
      });
    }

    next();
  };
};

// Middleware to check if user has specific permission
const requirePermission = (module, action) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    if (!req.user.hasPermission(module, action)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. You don't have permission to ${action} ${module}.`
      });
    }

    next();
  };
};

// Middleware to check if user can access store-specific data
const requireStoreAccess = (storeIdParam = 'storeId') => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required.'
        });
      }

      // Admin can access all stores
      if (req.user.role === 'admin') {
        return next();
      }

      const storeId = req.params[storeIdParam] || req.body.storeId || req.query.storeId;
      
      if (!storeId) {
        return res.status(400).json({
          success: false,
          message: 'Store ID is required.'
        });
      }

      // Check if user belongs to the specified store
      if (req.user.store?.toString() !== storeId.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. You can only access your assigned store.'
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Store access verification failed.'
      });
    }
  };
};

// Middleware to log user activity
const logActivity = (action) => {
  return async (req, res, next) => {
    try {
      if (req.user) {
        // Update last login if it's a login action
        if (action === 'login') {
          req.user.lastLogin = new Date();
          req.user.loginHistory.push({
            timestamp: new Date(),
            ip: req.ip,
            userAgent: req.get('User-Agent')
          });
          
          // Keep only last 10 login records
          if (req.user.loginHistory.length > 10) {
            req.user.loginHistory = req.user.loginHistory.slice(-10);
          }
          
          await req.user.save();
        }
      }
      next();
    } catch (error) {
      // Don't block the request if logging fails
      console.error('Activity logging failed:', error);
      next();
    }
  };
};

// Middleware to refresh token
const refreshToken = async (req, res, next) => {
  try {
    const refreshToken = req.body.refreshToken || req.header('X-Refresh-Token');
    
    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token is required.'
      });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Invalid refresh token.'
      });
    }

    // Generate new access token
    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    req.user = user;
    req.newAccessToken = accessToken;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid refresh token.'
    });
  }
};

module.exports = {
  authMiddleware,
  requireRole,
  requirePermission,
  requireStoreAccess,
  logActivity,
  refreshToken
}; 