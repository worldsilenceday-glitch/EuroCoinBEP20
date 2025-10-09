const { ethers } = require("ethers");
require("dotenv").config({ path: "./backend/.env" });

async function checkContract() {
  try {
    const provider = new ethers.JsonRpcProvider(process.env.BSC_RPC_URL);
    const contractAddress = process.env.TOKEN_ADDRESS;
    
    console.log("🔍 Checking contract at:", contractAddress);
    console.log("Using RPC:", process.env.BSC_RPC_URL);
    
    const code = await provider.getCode(contractAddress);
    console.log("Contract code length:", code.length);
    
    if (code === "0x") {
      console.log("❌ NO CONTRACT DEPLOYED at this address");
    } else {
      console.log("✅ CONTRACT EXISTS at this address");
      
      // Try to get contract details
      try {
        const contract = new ethers.Contract(
          contractAddress,
          [
            "function name() view returns (string)",
            "function symbol() view returns (string)"
          ],
          provider
        );
        
        const name = await contract.name();
        const symbol = await contract.symbol();
        console.log("✅ Contract name:", name);
        console.log("✅ Contract symbol:", symbol);
      } catch (contractErr) {
        console.log("⚠️  Contract exists but cannot call functions:", contractErr.message);
      }
    }
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

checkContract();
