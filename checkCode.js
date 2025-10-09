const { ethers } = require("ethers");

// Try alternative BSC RPC endpoints
const RPC_ENDPOINTS = [
  "https://bsc-dataseed.binance.org/",
  "https://bsc-dataseed1.binance.org/",
  "https://bsc-dataseed1.defibit.io/",
  "https://bsc-dataseed2.defibit.io/",
  "https://bsc-dataseed3.defibit.io/",
  "https://bsc-dataseed4.defibit.io/",
  "https://bsc-dataseed1.ninicoin.io/",
  "https://bsc-dataseed2.ninicoin.io/",
  "https://bsc-dataseed3.ninicoin.io/"
];

const address = "0x408Dd61cf9B364550Ab47a10F3f32d3754d9F38A"; // token address from your env

async function checkContractWithRetry() {
  for (let i = 0; i < RPC_ENDPOINTS.length; i++) {
    const RPC = RPC_ENDPOINTS[i];
    console.log(`\n--- Trying RPC endpoint ${i + 1}/${RPC_ENDPOINTS.length}: ${RPC} ---`);
    
    try {
      const provider = new ethers.JsonRpcProvider(RPC);
      
      // Add timeout
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout after 15 seconds")), 15000)
      );
      
      const codePromise = provider.getCode(address);
      const code = await Promise.race([codePromise, timeoutPromise]);
      
      console.log("✅ SUCCESS! Connected to RPC");
      console.log("Testing address:", address);
      console.log("getCode:", code);
      console.log("isContract:", code !== "0x" && code !== "0x0");
      
      if (code === "0x" || code === "0x0") {
        console.log("❌ NO CONTRACT CODE FOUND at this address on BSC Mainnet");
        console.log("This explains the BAD_DATA error - the contract doesn't exist at this address");
      } else {
        console.log("✅ CONTRACT CODE FOUND - contract exists at this address");
      }
      
      return; // Success, exit the loop
    } catch (err) {
      console.log(`❌ Failed with this RPC: ${err.message}`);
      if (i === RPC_ENDPOINTS.length - 1) {
        console.log("\n💡 All RPC endpoints failed. This could be due to:");
        console.log("- Network connectivity issues");
        console.log("- Firewall blocking connections");
        console.log("- DNS resolution problems");
        console.log("- Try running this script from a different network");
      }
    }
  }
}

checkContractWithRetry();
