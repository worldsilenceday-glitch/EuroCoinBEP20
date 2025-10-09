import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Sending 5,000 EURC to your other wallet...");
  
  const [deployer] = await ethers.getSigners();
  
  // Your other wallet address
  const recipient = "0x45402c2Ce9f5D1d73F7674c8809D4Bfde402B935";
  const amount = "5000"; // 5,000 EURC tokens
  
  console.log(`💼 Deployer: ${deployer.address}`);
  console.log(`🏦 Recipient: ${recipient}`);
  console.log(`💰 Amount: ${amount} EURC`);

  // Deploy EuroCoin locally first
  console.log("📦 Deploying EuroCoin locally...");
  const EuroCoin = await ethers.getContractFactory("EuroCoin");
  const euroCoin = await EuroCoin.deploy(deployer.address);
  await euroCoin.waitForDeployment();
  
  const contractAddress = await euroCoin.getAddress();
  console.log(`✅ EuroCoin deployed at: ${contractAddress}`);

  // Check initial balances
  console.log("📊 Checking initial balances...");
  const initialDeployerBalance = await euroCoin.balanceOf(deployer.address);
  const initialRecipientBalance = await euroCoin.balanceOf(recipient);
  
  console.log(`💰 Initial Deployer balance: ${ethers.formatUnits(initialDeployerBalance, 18)} EURC`);
  console.log(`💰 Initial Recipient balance: ${ethers.formatUnits(initialRecipientBalance, 18)} EURC`);

  // Send 5,000 EURC
  console.log(`📤 Sending ${amount} EURC...`);
  const amountInUnits = ethers.parseUnits(amount, 18);
  const tx = await euroCoin.transfer(recipient, amountInUnits);
  console.log("⏳ Waiting for transaction confirmation...");
  await tx.wait();

  console.log(`✅ Transfer successful!`);
  console.log(`🔗 TX Hash: ${tx.hash}`);

  // Check final balances
  console.log("📊 Checking final balances...");
  const finalDeployerBalance = await euroCoin.balanceOf(deployer.address);
  const finalRecipientBalance = await euroCoin.balanceOf(recipient);
  
  console.log(`💰 Final Deployer balance: ${ethers.formatUnits(finalDeployerBalance, 18)} EURC`);
  console.log(`💰 Final Recipient balance: ${ethers.formatUnits(finalRecipientBalance, 18)} EURC`);
  
  console.log("🎉 5,000 EURC transfer completed successfully!");
  console.log(`📝 Summary: Sent ${amount} EURC from ${deployer.address} to ${recipient}`);
}

main().catch((error) => {
  console.error("❌ Transfer failed:", error);
  process.exitCode = 1;
});
