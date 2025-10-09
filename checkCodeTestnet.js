const { ethers } = require("ethers");

// BSC Testnet RPC endpoints
const RPC_ENDPOINTS = [
  "https://data-seed-prebsc-1-s1.binance.org:8545/",
  "https://data-seed-prebsc-2-s1.binance.org:8545/",
  "https://data-seed-prebsc-1-s2.binance.org:8545/",
  "https://data-seed-prebsc-2-s2.binance.org:8545/",
  "https://data-seed-prebsc-1-s3.binance.org:8545/",
  "https://data-seed-prebsc-2-s3.binance.org:8545/"
];

const address = "0x408Dd61cf9B364550Ab47a10F3f32d3754d9F38A"; // token address from your env

async function checkContractWithRetry() {
  for (let i = 0; i < RPC_ENDPOINTS.length; i++) {
    const RPC = RPC_ENDPOINTS[i];
    console.log(`\n--- Trying BSC Testnet RPC endpoint ${i + 1}/${RPC_ENDPOINTS.length}: ${RPC} ---`);
    
    try {
      const provider = new ethers.JsonRpcProvider(RPC);
      
      // Add timeout
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout after 15 seconds")), 15000)
      );
      
      const codePromise = provider.getCode(address);
      const code = await Promise.race([codePromise, timeoutPromise]);
      
      console.log("✅ SUCCESS! Connected to BSC Testnet RPC");
      console.log("Testing address:", address);
      console.log("getCode:", code);
      console.log("isContract:", code !== "0x" && code !== "0x0");
      
      if (code === "0x" || code === "0x0") {
        console.log("❌ NO CONTRACT CODE FOUND at this address on BSC Testnet");
        console.log("This means the contract was never deployed to BSC Testnet");
      } else {
        console.log("✅ CONTRACT CODE FOUND - contract exists at this address on BSC Testnet");
        console.log("💡 Your backend should use BSC Testnet RPC URL, not Mainnet!");
      }
      
      return; // Success, exit the loop
    } catch (err) {
      console.log(`❌ Failed with this RPC: ${err.message}`);
      if (i === RPC_ENDPOINTS.length - 1) {
        console.log("\n💡 All BSC Testnet RPC endpoints failed. This could mean:");
        console.log("- The contract was never deployed to BSC Testnet");
        console.log("- Network connectivity issues");
        console.log("- You need to deploy the contract first");
      }
    }
  }
}

checkContractWithRetry();
