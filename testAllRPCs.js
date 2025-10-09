const { ethers } = require("ethers");

// Test multiple RPC endpoints to find a working one
const RPC_ENDPOINTS = [
  // BSC Mainnet endpoints
  "https://bsc-dataseed.binance.org/",
  "https://bsc-dataseed1.binance.org/",
  "https://bsc-dataseed1.defibit.io/",
  "https://bsc-dataseed2.defibit.io/",
  "https://bsc-dataseed3.defibit.io/",
  "https://bsc-dataseed4.defibit.io/",
  "https://bsc-dataseed1.ninicoin.io/",
  "https://bsc-dataseed2.ninicoin.io/",
  "https://bsc-dataseed3.ninicoin.io/",
  "https://rpc.ankr.com/bsc",
  "https://bsc-dataseed.binance.org/",
  
  // BSC Testnet endpoints
  "https://data-seed-prebsc-1-s1.binance.org:8545/",
  "https://data-seed-prebsc-2-s1.binance.org:8545/",
  "https://data-seed-prebsc-1-s2.binance.org:8545/",
  "https://data-seed-prebsc-2-s2.binance.org:8545/",
  "https://data-seed-prebsc-1-s3.binance.org:8545/",
  "https://data-seed-prebsc-2-s3.binance.org:8545/"
];

async function testRPC(rpcUrl) {
  try {
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const network = await provider.getNetwork();
    console.log(`✅ ${rpcUrl}`);
    console.log(`   Network: ${network.name} (Chain ID: ${network.chainId})`);
    
    // Test wallet connection
    const wallet = new ethers.Wallet("5d6fb02ced18b8086891fea02d4752048f3826422f36fd92e7e01015403e37e5", provider);
    const balance = await provider.getBalance(wallet.address);
    console.log(`   Wallet: ${wallet.address}`);
    console.log(`   Balance: ${ethers.formatEther(balance)} BNB`);
    
    // Test contract check
    const contractAddress = "0x408Dd61cf9B364550Ab47a10F3f32d3754d9F38A";
    const code = await provider.getCode(contractAddress);
    console.log(`   Contract exists: ${code !== "0x" && code !== "0x0"}`);
    
    return { success: true, network, balance, contractExists: code !== "0x" && code !== "0x0" };
  } catch (error) {
    console.log(`❌ ${rpcUrl}`);
    console.log(`   Error: ${error.message}`);
    return { success: false, error: error.message };
  }
}

async function findWorkingRPC() {
  console.log("🔍 Testing RPC endpoints...\n");
  
  const workingEndpoints = [];
  
  for (const rpcUrl of RPC_ENDPOINTS) {
    const result = await testRPC(rpcUrl);
    if (result.success) {
      workingEndpoints.push({
        rpcUrl,
        network: result.network,
        contractExists: result.contractExists
      });
    }
    console.log(""); // Empty line for readability
  }
  
  console.log("🎯 WORKING RPC ENDPOINTS:");
  console.log("=========================");
  
  if (workingEndpoints.length > 0) {
    workingEndpoints.forEach((endpoint, index) => {
      console.log(`${index + 1}. ${endpoint.rpcUrl}`);
      console.log(`   Network: ${endpoint.network.name} (Chain ID: ${endpoint.network.chainId})`);
      console.log(`   Contract exists: ${endpoint.contractExists}`);
    });
    
    // Recommend best RPC
    const bestRPC = workingEndpoints[0];
    console.log("\n💡 RECOMMENDED RPC FOR RENDER:");
    console.log(`BSC_RPC_URL=${bestRPC.rpcUrl}`);
    
  } else {
    console.log("❌ No working RPC endpoints found. Check your network connection.");
  }
}

findWorkingRPC();
