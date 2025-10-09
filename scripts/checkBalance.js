import { ethers } from "hardhat";
import dotenv from "dotenv";
import readline from "readline";

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  try {
    console.log("💰 EuroCoin Balance Checker");
    
    // Get contract address from user or environment
    let contractAddress = process.env.TOKEN_ADDRESS;
    if (!contractAddress) {
      contractAddress = await question("Enter EuroCoin contract address: ");
      if (!contractAddress) {
        throw new Error("Contract address is required");
      }
    }

    // Get wallet address to check
    let walletAddress = await question("Enter wallet address to check balance: ");
    if (!walletAddress) {
      throw new Error("Wallet address is required");
    }

    // Validate wallet address
    if (!ethers.isAddress(walletAddress)) {
      throw new Error("Invalid wallet address format");
    }

    // Load contract
    console.log("\n📋 Loading EuroCoin contract...");
    const EuroCoin = await ethers.getContractFactory("EuroCoin");
    const euroCoin = EuroCoin.attach(contractAddress);

    // Get contract details
    console.log("🔍 Fetching contract information...");
    const [name, symbol, decimals, totalSupply] = await Promise.all([
      euroCoin.name(),
      euroCoin.symbol(),
      euroCoin.decimals(),
      euroCoin.totalSupply()
    ]);

    console.log("\n📋 Contract Information:");
    console.log("   - Name:", name);
    console.log("   - Symbol:", symbol);
    console.log("   - Decimals:", decimals.toString());
    console.log("   - Total Supply:", ethers.formatUnits(totalSupply, decimals), symbol);
    console.log("   - Contract Address:", contractAddress);

    // Check balance
    console.log("\n💳 Checking balance...");
    const balance = await euroCoin.balanceOf(walletAddress);
    const formattedBalance = ethers.formatUnits(balance, decimals);

    // Check BNB balance as well
    const bnbBalance = await ethers.provider.getBalance(walletAddress);
    const formattedBnbBalance = ethers.formatEther(bnbBalance);

    console.log("\n💰 Balance Information:");
    console.log("   - Wallet Address:", walletAddress);
    console.log("   - EURC Balance:", formattedBalance, symbol);
    console.log("   - BNB Balance:", formattedBnbBalance, "BNB");

    // Additional contract state information
    try {
      const owner = await euroCoin.owner();
      const paused = await euroCoin.paused();
      
      console.log("\n🏢 Contract State:");
      console.log("   - Owner:", owner);
      console.log("   - Paused:", paused ? "Yes ⚠️" : "No ✅");
      
      if (paused) {
        console.log("   - Note: Contract is paused. Transfers and minting are disabled.");
      }
    } catch (error) {
      console.log("\n🏢 Contract State: Some information unavailable");
    }

    // Show value in different formats
    console.log("\n📊 Balance Details:");
    console.log("   - Raw balance:", balance.toString(), "wei");
    console.log("   - Formatted:", formattedBalance, symbol);
    
    if (parseFloat(formattedBalance) > 0) {
      const balanceNumber = parseFloat(formattedBalance);
      console.log("   - In thousands:", (balanceNumber / 1000).toFixed(2), "k" + symbol);
      console.log("   - In millions:", (balanceNumber / 1000000).toFixed(6), "M" + symbol);
    }

    console.log("\n✅ Balance check completed successfully!");

  } catch (error) {
    console.error("❌ Balance check failed:", error.message);
    console.log("💡 Please ensure:");
    console.log("   - Contract address is correct and deployed");
    console.log("   - Wallet address is valid");
    console.log("   - Network connection is stable");
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
