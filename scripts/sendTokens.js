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

    console.log("💸 EuroCoin Token Transfer Script");
    console.log("📝 Sender address:", deployer.address);

    // Check BNB balance
    const bnbBalance = await ethers.provider.getBalance(deployer.address);
    const bnbBalanceFormatted = ethers.formatEther(bnbBalance);
    console.log("💰 BNB balance:", bnbBalanceFormatted, "BNB");

    // Check if balance is sufficient (minimum 0.0005 BNB)
    const minBNB = ethers.parseEther("0.0005");
    if (bnbBalance < minBNB) {
      throw new Error(`Insufficient BNB balance. Need at least 0.0005 BNB, but have ${bnbBalanceFormatted} BNB`);
    }

    // Get contract address from user or environment
    let contractAddress = process.env.TOKEN_ADDRESS;
    if (!contractAddress) {
      contractAddress = await question("Enter EuroCoin contract address: ");
      if (!contractAddress) {
        throw new Error("Contract address is required");
      }
    }

    // Get recipient address
    const recipient = await question("Enter recipient wallet address: ");
    if (!ethers.isAddress(recipient)) {
      throw new Error("Invalid recipient address");
    }

    // Get amount to send
    const amountInput = await question("Enter EURC amount to send: ");
    const amount = ethers.parseUnits(amountInput, 18);

    // Load contract
    console.log("\n📋 Loading EuroCoin contract...");
    const EuroCoin = await ethers.getContractFactory("EuroCoin");
    const euroCoin = EuroCoin.attach(contractAddress);

    // Check token balance
    const tokenBalance = await euroCoin.balanceOf(deployer.address);
    const tokenBalanceFormatted = ethers.formatUnits(tokenBalance, 18);
    console.log("💰 Current EURC balance:", tokenBalanceFormatted, "EURC");

    if (tokenBalance < amount) {
      throw new Error(`Insufficient EURC balance. Need ${amountInput} EURC, but have ${tokenBalanceFormatted} EURC`);
    }

    // Check recipient balance before transfer
    const recipientBalanceBefore = await euroCoin.balanceOf(recipient);
    const recipientBalanceBeforeFormatted = ethers.formatUnits(recipientBalanceBefore, 18);

    // Show transfer summary
    console.log("\n⚠️  Transfer Summary:");
    console.log("   - From:", deployer.address);
    console.log("   - To:", recipient);
    console.log("   - Amount:", amountInput, "EURC");
    console.log("   - Recipient current balance:", recipientBalanceBeforeFormatted, "EURC");
    console.log("   - Estimated gas fee: 0.0002-0.001 BNB");

    const confirm = await question("Do you want to proceed? (yes/no): ");
    if (confirm.toLowerCase() !== 'yes') {
      console.log("❌ Transfer cancelled by user");
      rl.close();
      return;
    }

    // Execute transfer
    console.log("\n💸 Sending tokens...");
    const transferTx = await euroCoin.transfer(recipient, amount);
    console.log("⏳ Waiting for transaction confirmation...");
    const receipt = await transferTx.wait();

    console.log("✅ Transfer completed successfully!");
    console.log("📄 Transaction hash:", transferTx.hash);
    console.log("⛽ Gas used:", receipt?.gasUsed?.toString(), "gas");

    // Check balances after transfer
    const senderBalanceAfter = await euroCoin.balanceOf(deployer.address);
    const recipientBalanceAfter = await euroCoin.balanceOf(recipient);

    console.log("\n📊 Transfer Results:");
    console.log("   - Sender new balance:", ethers.formatUnits(senderBalanceAfter, 18), "EURC");
    console.log("   - Recipient new balance:", ethers.formatUnits(recipientBalanceAfter, 18), "EURC");
    console.log("   - Amount transferred:", amountInput, "EURC");

  } catch (error) {
    console.error("❌ Transfer failed:", error.message);
    console.log("💡 Please ensure:");
    console.log("   - You have sufficient BNB balance (≥0.0005 BNB)");
    console.log("   - You have sufficient EURC balance");
    console.log("   - Contract address is correct");
    console.log("   - Recipient address is valid");
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
