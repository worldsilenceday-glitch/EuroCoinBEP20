// Test script to verify the deployment debug summary works
// Run with: node test-deployment-summary.js

// Simulate production environment
process.env.NODE_ENV = 'production';
process.env.PRIVATE_KEY = '1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef';
process.env.TOKEN_ADDRESS = '0x1234567890123456789012345678901234567890';
process.env.BSC_RPC_URL = 'https://bsc-dataseed.binance.org/';
process.env.PORT = '5000';

// Load the deployment debug functions from server.js
const { printDeploymentDebugSummary, validateVariable } = require('./backend/server.js');

console.log('🧪 Testing Deployment Debug Summary...\n');

// Test individual variable validation
console.log('🔍 Testing individual variable validation:');
console.log(`PRIVATE_KEY valid: ${validateVariable('PRIVATE_KEY', process.env.PRIVATE_KEY)}`);
console.log(`TOKEN_ADDRESS valid: ${validateVariable('TOKEN_ADDRESS', process.env.TOKEN_ADDRESS)}`);
console.log(`BSC_RPC_URL valid: ${validateVariable('BSC_RPC_URL', process.env.BSC_RPC_URL)}`);
console.log(`PORT valid: ${validateVariable('PORT', process.env.PORT)}`);

console.log('\n' + '='.repeat(60));
console.log('🚀 FULL DEPLOYMENT DEBUG SUMMARY OUTPUT:');
console.log('='.repeat(60) + '\n');

// Run the full deployment debug summary
const deploymentReady = printDeploymentDebugSummary();

console.log(`\n📊 Test Result: ${deploymentReady ? '✅ READY FOR DEPLOYMENT' : '❌ DEPLOYMENT BLOCKED'}`);

// Test with invalid data
console.log('\n' + '='.repeat(60));
console.log('🧪 TESTING WITH INVALID DATA:');
console.log('='.repeat(60) + '\n');

process.env.PRIVATE_KEY = 'invalid-key';
process.env.TOKEN_ADDRESS = 'invalid-address';

const deploymentReadyInvalid = printDeploymentDebugSummary();
console.log(`\n📊 Test Result: ${deploymentReadyInvalid ? '✅ READY FOR DEPLOYMENT' : '❌ DEPLOYMENT BLOCKED'}`);
