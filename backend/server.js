const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const compression = require('compression');

// Load environment variables
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
} else {
  // In production (Render), environment variables are already set
  console.log('🔧 Running in production mode - using Render environment variables');
}

// Debug environment variables (remove in production if needed)
console.log('🔑 Environment variables status:');
console.log(`   - NODE_ENV: ${process.env.NODE_ENV || 'not set'}`);
console.log(`   - PRIVATE_KEY: ${process.env.PRIVATE_KEY ? '***SET***' : 'NOT SET'}`);
console.log(`   - TOKEN_ADDRESS: ${process.env.TOKEN_ADDRESS || 'NOT SET'}`);
console.log(`   - BSC_RPC_URL: ${process.env.BSC_RPC_URL ? 'SET' : 'NOT SET'}`);
console.log(`   - PORT: ${process.env.PORT || 'NOT SET'}`);

const balanceRoutes = require('./routes/balance');
const transferRoutes = require('./routes/transfer');
const mintRoutes = require('./routes/mint');
const transactionRoutes = require('./routes/transaction');
const { connectToBlockchain } = require('./services/blockchainService');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Compression
app.use(compression());

// Logging
app.use(morgan('combined'));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'EuroCoin API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API routes
app.use('/api/v1/balance', balanceRoutes);
app.use('/api/v1/transfer', transferRoutes);
app.use('/api/v1/mint', mintRoutes);
app.use('/api/v1/transaction', transactionRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({
    error: {
      message: err.message || 'Internal Server Error',
      code: err.code || 'INTERNAL_ERROR'
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: {
      message: 'Route not found',
      code: 'ROUTE_NOT_FOUND'
    }
  });
});

// Initialize blockchain connection and start server
async function startServer() {
  try {
    console.log('🔗 Connecting to blockchain...');
    await connectToBlockchain();
    
    app.listen(PORT, () => {
      console.log(`🚀 EuroCoin API server running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log(`🔗 Blockchain network: ${process.env.BSC_RPC_URL || 'BSC Testnet'}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();

module.exports = app;
