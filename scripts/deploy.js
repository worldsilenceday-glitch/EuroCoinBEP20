import { ethers } from "hardhat";
import dotenv from "dotenv";

dotenv.config();

async function main() {
  try {
    // Get deployer's wallet (from .env PRIVATE_KEY)
    const [deployer] = await ethers.getSigners();

    console.log("🚀 Starting EuroCoin deployment...");
    console.log("📝 Deployer address:", deployer.address);

    // Check BNB balance before deployment
    const balance = await ethers.provider.getBalance(deployer.address);
    const balanceInBNB = ethers.formatEther(balance);
    console.log("💰 Deployer BNB balance:", balanceInBNB, "BNB");

    // Check if balance is sufficient (minimum 0.002 BNB)
    const minBalance = ethers.parseEther("0.002");
    if (balance < minBalance) {
      throw new Error(`Insufficient BNB balance. Need at least 0.002 BNB, but have ${balanceInBNB} BNB`);
    }

    console.log("✅ Sufficient BNB balance confirmed");

    // Deploy EuroCoin contract
    console.log("📦 Deploying EuroCoin contract...");
    const EuroCoin = await ethers.getContractFactory("EuroCoin");
    const euroCoin = await EuroCoin.deploy(deployer.address);

    console.log("⏳ Waiting for deployment confirmation...");
    await euroCoin.waitForDeployment();

    const address = await euroCoin.getAddress();
    console.log("✅ EuroCoin deployed to:", address);
    console.log("👑 Initial owner:", deployer.address);

    // Show balance
    const tokenBalance = await euroCoin.balanceOf(deployer.address);
    const formattedBalance = ethers.formatUnits(tokenBalance, 18);
    console.log("💰 Total supply minted to deployer:", formattedBalance, "EURC");

    // Get deployment transaction details
    const deploymentTx = euroCoin.deploymentTransaction();
    if (deploymentTx) {
      console.log("📄 Deployment transaction hash:", deploymentTx.hash);
      const receipt = await deploymentTx.wait();
      console.log("⛽ Gas used:", receipt?.gasUsed?.toString(), "gas");
    }

    console.log("\n🎉 Deployment completed successfully!");
    console.log("📋 Contract details:");
    console.log("   - Name: EuroCoin");
    console.log("   - Symbol: EURC");
    console.log("   - Total Supply: 1,000,000,000 EURC");
    console.log("   - Owner:", deployer.address);
    console.log("   - Contract Address:", address);

  } catch (error) {
    console.error("❌ Deployment failed:", error.message);
    console.log("💡 Please ensure:");
    console.log("   - You have sufficient BNB balance (≥0.002 BNB)");
    console.log("   - Your private key is correct in .env file");
    console.log("   - Network connection is stable");
    process.exitCode = 1;
  }
}

main();
