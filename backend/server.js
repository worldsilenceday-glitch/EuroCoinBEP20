const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const compression = require('compression');

// ============================================================================
// 🚀 DEPLOYMENT DEBUG SUMMARY - INSTANTLY SHOWS DEPLOYMENT STATUS
// ============================================================================

function printDeploymentDebugSummary() {
  console.log('\n' + '='.repeat(80));
  console.log('🚀 EUROCOIN BEP20 - DEPLOYMENT DEBUG SUMMARY');
  console.log('='.repeat(80));
  
  // Environment mode
  console.log(`\n📋 ENVIRONMENT MODE:`);
  console.log(`   Mode: ${process.env.NODE_ENV || 'development'}`);
  console.log(`   Platform: ${process.platform}`);
  console.log(`   Node.js: ${process.version}`);
  
  // Critical environment variables check
  console.log(`\n🔑 CRITICAL ENVIRONMENT VARIABLES:`);
  
  const criticalVars = [
    { name: 'PRIVATE_KEY', required: true, format: '64 hex chars (no 0x)' },
    { name: 'TOKEN_ADDRESS', required: true, format: '0x... (42 chars)' },
    { name: 'BSC_RPC_URL', required: true, format: 'URL' },
    { name: 'PORT', required: false, format: 'number' },
    { name: 'NODE_ENV', required: false, format: 'production/development' }
  ];
  
  let allCriticalVarsValid = true;
  
  criticalVars.forEach(variable => {
    const value = process.env[variable.name];
    const isSet = !!value;
    const isValid = validateVariable(variable.name, value);
    
    const status = isSet ? (isValid ? '✅ SET & VALID' : '⚠️ SET & INVALID') : 
                 (variable.required ? '❌ MISSING' : 'ℹ️  NOT SET');
    
    console.log(`   ${variable.name}: ${status}`);
    
    if (isSet) {
      const displayValue = variable.name === 'PRIVATE_KEY' ? 
        '***' + value.substring(0, 8) + '...' + value.substring(56) + '***' : 
        value;
      console.log(`        Value: ${displayValue}`);
      console.log(`        Expected: ${variable.format}`);
    }
    
    if (variable.required && (!isSet || !isValid)) {
      allCriticalVarsValid = false;
    }
  });
  
  // System information
  console.log(`\n💻 SYSTEM INFORMATION:`);
  console.log(`   Memory: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB used`);
  console.log(`   Uptime: ${Math.round(process.uptime())}s`);
  console.log(`   PID: ${process.pid}`);
  
  // Deployment status summary
  console.log(`\n📊 DEPLOYMENT STATUS:`);
  if (allCriticalVarsValid) {
    console.log('   ✅ READY FOR DEPLOYMENT - All critical variables are valid');
  } else {
    console.log('   ❌ DEPLOYMENT BLOCKED - Fix environment variables above');
    console.log('\n💡 QUICK FIXES:');
    console.log('   - PRIVATE_KEY: Must be 64 hex characters (no 0x prefix)');
    console.log('   - TOKEN_ADDRESS: Must start with 0x and be 42 characters total');
    console.log('   - BSC_RPC_URL: Use https://bsc-dataseed.binance.org/');
    console.log('   - Check Render dashboard → Environment Variables');
  }
  
  console.log('\n' + '='.repeat(80));
  
  return allCriticalVarsValid;
}

function validateVariable(name, value) {
  if (!value) return false;
  
  switch (name) {
    case 'PRIVATE_KEY':
      return /^[a-fA-F0-9]{64}$/.test(value.trim());
    case 'TOKEN_ADDRESS':
      return /^0x[a-fA-F0-9]{40}$/.test(value.trim());
    case 'BSC_RPC_URL':
      return value.includes('https://');
    case 'PORT':
      return !isNaN(parseInt(value));
    case 'NODE_ENV':
      return ['production', 'development'].includes(value);
    default:
      return true;
  }
}

// Enhanced environment variable loading and validation
function loadAndValidateEnvironment() {
  // Load .env file in development
  if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
    console.log('🔧 Running in development mode - loaded .env file');
  } else {
    console.log('🔧 Running in production mode - using Render environment variables');
  }

  // Print deployment debug summary immediately
  const deploymentReady = printDeploymentDebugSummary();
  
  if (!deploymentReady) {
    console.error('\n❌ DEPLOYMENT FAILED: Critical environment variables are missing or invalid');
    console.error('   Please fix the issues above and redeploy');
    process.exit(1);
  }

  console.log('✅ All environment variables validated successfully');
}

// Load and validate environment variables
loadAndValidateEnvironment();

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
