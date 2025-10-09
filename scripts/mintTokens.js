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

    console.log("🪙 EuroCoin Token Minting Script (Owner Only)");
    console.log("📝 Owner address:", deployer.address);

    // Check BNB balance
    const bnbBalance = await ethers.provider.getBalance(deployer.address);
    const bnbBalanceFormatted = ethers.formatEther(bnbBalance);
    console.log("💰 BNB balance:", bnbBalanceFormatted, "BNB");

    // Check if balance is sufficient (minimum 0.001 BNB)
    const minBNB = ethers.parseEther("0.001");
    if (bnbBalance < minBNB) {
      throw new Error(`Insufficient BNB balance. Need at least 0.001 BNB, but have ${bnbBalanceFormatted} BNB`);
    }

    // Get contract address from user or environment
    let contractAddress = process.env.TOKEN_ADDRESS;
    if (!contractAddress) {
      contractAddress = await question("Enter EuroCoin contract address: ");
      if (!contractAddress) {
        throw new Error("Contract address is required");
      }
    }

    // Load contract
    console.log("\n📋 Loading EuroCoin contract...");
    const EuroCoin = await ethers.getContractFactory("EuroCoin");
    const euroCoin = EuroCoin.attach(contractAddress);

    // Check if caller is owner
    const owner = await euroCoin.owner();
    if (deployer.address.toLowerCase() !== owner.toLowerCase()) {
      throw new Error("Only contract owner can mint tokens. Current owner: " + owner);
    }

    console.log("✅ Owner verification passed");

    // Get recipient address
    const recipient = await question("Enter recipient wallet address to mint tokens to: ");
    if (!ethers.isAddress(recipient)) {
      throw new Error("Invalid recipient address");
    }

    // Get amount to mint
    const amountInput = await question("Enter EURC amount to mint: ");
    const amount = ethers.parseUnits(amountInput, 18);

    // Check recipient balance before minting
    const recipientBalanceBefore = await euroCoin.balanceOf(recipient);
    const recipientBalanceBeforeFormatted = ethers.formatUnits(recipientBalanceBefore, 18);

    // Check total supply before minting
    const totalSupplyBefore = await euroCoin.totalSupply();
    const totalSupplyBeforeFormatted = ethers.formatUnits(totalSupplyBefore, 18);

    // Show minting summary
    console.log("\n⚠️  Minting Summary:");
    console.log("   - Owner:", deployer.address);
    console.log("   - Recipient:", recipient);
    console.log("   - Amount to mint:", amountInput, "EURC");
    console.log("   - Recipient current balance:", recipientBalanceBeforeFormatted, "EURC");
    console.log("   - Current total supply:", totalSupplyBeforeFormatted, "EURC");
    console.log("   - Estimated gas fee: 0.001-0.002 BNB");

    const confirm = await question("Do you want to proceed with minting? (yes/no): ");
    if (confirm.toLowerCase() !== 'yes') {
      console.log("❌ Minting cancelled by user");
      rl.close();
      return;
    }

    // Execute minting
    console.log("\n🪙 Minting tokens...");
    const mintTx = await euroCoin.mint(recipient, amount);
    console.log("⏳ Waiting for transaction confirmation...");
    const receipt = await mintTx.wait();

    console.log("✅ Minting completed successfully!");
    console.log("📄 Transaction hash:", mintTx.hash);
    console.log("⛽ Gas used:", receipt?.gasUsed?.toString(), "gas");

    // Check balances after minting
    const recipientBalanceAfter = await euroCoin.balanceOf(recipient);
    const totalSupplyAfter = await euroCoin.totalSupply();

    console.log("\n📊 Minting Results:");
    console.log("   - Recipient new balance:", ethers.formatUnits(recipientBalanceAfter, 18), "EURC");
    console.log("   - New total supply:", ethers.formatUnits(totalSupplyAfter, 18), "EURC");
    console.log("   - Amount minted:", amountInput, "EURC");
    console.log("   - Balance increase:", ethers.formatUnits(recipientBalanceAfter - recipientBalanceBefore, 18), "EURC");

  } catch (error) {
    console.error("❌ Minting failed:", error.message);
    console.log("💡 Please ensure:");
    console.log("   - You are the contract owner");
    console.log("   - You have sufficient BNB balance (≥0.001 BNB)");
    console.log("   - Contract address is correct");
    console.log("   - Recipient address is valid");
    console.log("   - Contract is not paused");
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
