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
    // Get deployer's wallet
    const [deployer] = await ethers.getSigners();

    console.log("🚀 Starting EuroCoin deployment + 5,000 EURC transfer...");
    console.log("📝 Deployer address:", deployer.address);

    // Check BNB balance before deployment
    const balance = await ethers.provider.getBalance(deployer.address);
    const balanceInBNB = ethers.formatEther(balance);
    console.log("💰 Deployer BNB balance:", balanceInBNB, "BNB");

    // Check if balance is sufficient (minimum 0.003 BNB for deployment + transfer)
    const minBalance = ethers.parseEther("0.003");
    if (balance < minBalance) {
      throw new Error(`Insufficient BNB balance. Need at least 0.003 BNB, but have ${balanceInBNB} BNB`);
    }

    console.log("✅ Sufficient BNB balance confirmed");

    // Interactive confirmation
    console.log("\n⚠️  This will:");
    console.log("   - Deploy EuroCoin contract");
    console.log("   - Transfer 5,000 EURC to the deployer");
    console.log("   - Cost approximately 0.02-0.05 BNB in gas fees");
    
    const confirm = await question("Do you want to proceed? (yes/no): ");
    if (confirm.toLowerCase() !== 'yes') {
      console.log("❌ Deployment cancelled by user");
      rl.close();
      return;
    }

    // Deploy EuroCoin contract
    console.log("\n📦 Deploying EuroCoin contract...");
    const EuroCoin = await ethers.getContractFactory("EuroCoin");
    const euroCoin = await EuroCoin.deploy(deployer.address);

    console.log("⏳ Waiting for deployment confirmation...");
    await euroCoin.waitForDeployment();

    const address = await euroCoin.getAddress();
    console.log("✅ EuroCoin deployed to:", address);

    // Get deployment transaction details
    const deploymentTx = euroCoin.deploymentTransaction();
    if (deploymentTx) {
      console.log("📄 Deployment transaction hash:", deploymentTx.hash);
      const receipt = await deploymentTx.wait();
      console.log("⛽ Gas used for deployment:", receipt?.gasUsed?.toString(), "gas");
    }

    // Check initial balance
    const initialBalance = await euroCoin.balanceOf(deployer.address);
    const formattedInitialBalance = ethers.formatUnits(initialBalance, 18);
    console.log("💰 Initial balance:", formattedInitialBalance, "EURC");

    // Verify we have enough tokens to send
    const sendAmount = ethers.parseUnits("5000", 18);
    if (initialBalance < sendAmount) {
      throw new Error(`Insufficient EURC balance. Need 5,000 EURC, but have ${formattedInitialBalance} EURC`);
    }

    console.log("✅ Sufficient EURC balance confirmed");

    // Send 5,000 EURC to deployer (self-transfer for demonstration)
    console.log("\n💸 Sending 5,000 EURC to deployer...");
    const transferTx = await euroCoin.transfer(deployer.address, sendAmount);
    console.log("⏳ Waiting for transfer confirmation...");
    const transferReceipt = await transferTx.wait();

    console.log("✅ Transfer completed!");
    console.log("📄 Transfer transaction hash:", transferTx.hash);
    console.log("⛽ Gas used for transfer:", transferReceipt?.gasUsed?.toString(), "gas");

    // Check final balance
    const finalBalance = await euroCoin.balanceOf(deployer.address);
    const formattedFinalBalance = ethers.formatUnits(finalBalance, 18);
    console.log("💰 Final balance:", formattedFinalBalance, "EURC");

    console.log("\n🎉 Deployment and transfer completed successfully!");
    console.log("📋 Summary:");
    console.log("   - Contract deployed to:", address);
    console.log("   - 5,000 EURC transferred to:", deployer.address);
    console.log("   - Final balance:", formattedFinalBalance, "EURC");
    console.log("   - Deployment TX:", deploymentTx?.hash);
    console.log("   - Transfer TX:", transferTx.hash);

  } catch (error) {
    console.error("❌ Operation failed:", error.message);
    console.log("💡 Please ensure:");
    console.log("   - You have sufficient BNB balance (≥0.003 BNB)");
    console.log("   - Your private key is correct in .env file");
    console.log("   - Network connection is stable");
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
