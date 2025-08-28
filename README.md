# Multi-store Perfume Brand POS System

A comprehensive Point of Sale and Inventory Management System designed for multi-store perfume retail operations.

## 🚀 Features

### Core Modules
- **User Management**: Role-based access control (Admin, Store Manager, Cashier)
- **Store Management**: Multi-location support with regional settings
- **Product Management**: Complete product catalog with variants and barcode support
- **Inventory Management**: Real-time stock tracking across all stores
- **POS System**: Intuitive sales interface with multiple payment methods
- **Customer Management**: Customer profiles and loyalty tracking
- **Reports & Analytics**: Comprehensive business intelligence
- **Supplier Management**: Purchase orders and goods receipt tracking

### Technical Features
- Real-time inventory synchronization
- Multi-currency and multi-tax support
- Barcode/QR code scanning
- Receipt printing
- Audit trails and activity logs
- Responsive design for all devices

## 🛠 Tech Stack

### Frontend
- **React.js** - Modern UI framework
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool
- **React Router** - Client-side routing
- **React Query** - Server state management
- **React Hook Form** - Form handling
- **Recharts** - Data visualization

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Multer** - File uploads
- **Nodemailer** - Email service

## 📁 Project Structure

```
perfume-pos-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API services
│   │   ├── utils/         # Utility functions
│   │   ├── contexts/      # React contexts
│   │   └── assets/        # Static assets
│   └── public/            # Public assets
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── models/        # Database models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── services/      # Business logic
│   │   ├── utils/         # Utility functions
│   │   └── config/        # Configuration files
│   └── uploads/           # File uploads
└── docs/                  # Documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v5 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd perfume-pos-system
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Environment Setup**
   ```bash
   # Copy environment files
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

4. **Configure Environment Variables**
   - Update `server/.env` with your MongoDB connection string and JWT secret
   - Update `client/.env` with your API base URL

5. **Start Development Servers**
   ```bash
   npm run dev
   ```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## 📋 Environment Variables

### Server (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/perfume-pos
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=7d
BCRYPT_ROUNDS=12
```

### Client (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Perfume POS System
```

## 🏗 Database Schema

### Core Collections
- **Users**: User accounts and roles
- **Stores**: Store locations and settings
- **Products**: Product catalog with variants
- **Inventory**: Stock levels and movements
- **Sales**: Transaction records
- **Customers**: Customer profiles
- **Suppliers**: Supplier information
- **Orders**: Purchase orders and receipts

## 🔐 Authentication & Authorization

The system implements role-based access control with the following roles:
- **Admin**: Full system access
- **Store Manager**: Store-specific management
- **Cashier**: POS operations only

## 📊 API Documentation

The API follows RESTful conventions with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Inventory
- `GET /api/inventory` - Get inventory levels
- `POST /api/inventory/stock-in` - Stock in
- `POST /api/inventory/stock-out` - Stock out
- `POST /api/inventory/transfer` - Transfer between stores

### Sales
- `GET /api/sales` - Get sales records
- `POST /api/sales` - Create sale
- `GET /api/sales/reports` - Sales reports

## 🧪 Testing

```bash
# Run backend tests
cd server && npm test

# Run frontend tests
cd client && npm test
```

## 📦 Deployment

### Production Build
```bash
npm run build
```

### Docker Deployment
```bash
docker-compose up -d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please contact the development team. 