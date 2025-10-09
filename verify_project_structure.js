const fs = require('fs');
const path = require('path');

// Expected project structure
const expectedStructure = {
  'contracts': ['EuroCoin.sol'],
  'scripts': [
    'deploy.js',
    'deployAndSend5000.js', 
    'sendTokens.js',
    'mintTokens.js',
    'checkBalance.js',
    'testLocal.js'
  ],
  'backend': [
    'server.js',
    'package.json', 
    '.env.example',
    'routes/tokenRoutes.js',
    'services/blockchainService.js',
    'test/api.test.js'
  ],
  'frontend': [
    'package.json',
    'next.config.js',
    'tailwind.config.js',
    'postcss.config.js',
    'app/layout.js',
    'app/page.js',
    'app/globals.css',
    'app/providers.js',
    'components/Header.js',
    'components/BalanceCard.js',
    'components/TransferForm.js',
    'components/ContractInfo.js',
    'components/TransactionHistory.js'
  ],
  'test': ['EuroCoin.test.js'],
  'files': [
    'README.md',
    'package.json',
    'hardhat.config.js',
    '.env.example'
  ]
};

function checkDirectory(dirPath, structure, basePath = '') {
  const fullPath = path.join(basePath, dirPath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`❌ Missing directory: ${fullPath}`);
    return false;
  }
  
  console.log(`✅ Directory exists: ${fullPath}`);
  return true;
}

function checkFiles(dirPath, files, basePath = '') {
  let allFilesExist = true;
  
  files.forEach(file => {
    const fullPath = path.join(basePath, dirPath, file);
    if (!fs.existsSync(fullPath)) {
      console.log(`❌ Missing file: ${fullPath}`);
      allFilesExist = false;
    } else {
      console.log(`✅ File exists: ${fullPath}`);
    }
  });
  
  return allFilesExist;
}

function verifyStructure(structure, basePath = '') {
  let isValid = true;
  
  for (const [key, value] of Object.entries(structure)) {
    if (Array.isArray(value)) {
      // It's a file list
      if (!checkFiles('', value, path.join(basePath, key))) {
        isValid = false;
      }
    } else if (typeof value === 'object') {
      // It's a directory with sub-structure
      if (checkDirectory(key, value, basePath)) {
        if (!verifyStructure(value, path.join(basePath, key))) {
          isValid = false;
        }
      } else {
        isValid = false;
      }
    }
  }
  
  return isValid;
}

console.log('🔍 Verifying EuroCoin Project Structure...\n');

const isValid = verifyStructure(expectedStructure);

console.log('\n' + '='.repeat(50));
if (isValid) {
  console.log('🎉 Project structure verification: SUCCESS');
  console.log('✅ All required files and directories are present');
  console.log('🚀 EuroCoin ecosystem is ready for deployment!');
} else {
  console.log('❌ Project structure verification: FAILED');
  console.log('⚠️  Some files or directories are missing');
}
console.log('='.repeat(50));

// Additional checks
console.log('\n📋 Additional Checks:');

// Check if package.json files exist and have required dependencies
const packageFiles = [
  'package.json',
  'backend/package.json', 
  'frontend/package.json'
];

packageFiles.forEach(pkgFile => {
  if (fs.existsSync(pkgFile)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
      console.log(`✅ ${pkgFile}: Valid JSON, name: ${pkg.name}`);
    } catch (e) {
      console.log(`❌ ${pkgFile}: Invalid JSON`);
    }
  } else {
    console.log(`❌ ${pkgFile}: Missing`);
  }
});

// Check if smart contract has required features
if (fs.existsSync('contracts/EuroCoin.sol')) {
  const contractContent = fs.readFileSync('contracts/EuroCoin.sol', 'utf8');
  const requiredFeatures = [
    'OpenZeppelin',
    'ERC20',
    'Ownable', 
    'Pausable',
    'ERC20Burnable',
    'mint',
    'burn',
    'pause',
    'unpause'
  ];
  
  console.log('\n🔧 Smart Contract Features:');
  requiredFeatures.forEach(feature => {
    if (contractContent.includes(feature)) {
      console.log(`✅ ${feature}`);
    } else {
      console.log(`❌ ${feature}`);
    }
  });
}

console.log('\n✨ Verification complete!');
