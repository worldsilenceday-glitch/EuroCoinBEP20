const { ethers } = require("ethers");
require("dotenv").config();

const provider = new ethers.JsonRpcProvider(process.env.BSC_RPC_URL);
const contractAddress = process.env.TOKEN_ADDRESS;

(async () => {
  try {
    console.log("🔍 Testing backend configuration...");
    console.log("RPC URL:", process.env.BSC_RPC_URL);
    console.log("Contract Address:", contractAddress);
    
    const code = await provider.getCode(contractAddress);
    if (code === "0x") throw new Error("No contract deployed at address!");
    console.log("✅ Contract code exists at:", contractAddress);
    
    const name = await new ethers.Contract(
      contractAddress,
      [
        "function name() view returns (string)"
      ],
      provider
    ).name();
    console.log("✅ Contract name:", name);
    
    const symbol = await new ethers.Contract(
      contractAddress,
      [
        "function symbol() view returns (string)"
      ],
      provider
    ).symbol();
    console.log("✅ Contract symbol:", symbol);
    
    console.log("🎉 Backend configuration is working correctly!");
  } catch (err) {
    console.error("❌ Connection or contract error:", err.message);
  }
})();
