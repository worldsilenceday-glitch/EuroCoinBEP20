import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Testing EuroCoin locally...");
  
  // Get accounts
  const [deployer, recipient] = await ethers.getSigners();
  console.log("💼 Deployer:", deployer.address);
  console.log("🏦 Recipient:", recipient.address);

  // Deploy EuroCoin
  console.log("📦 Deploying EuroCoin...");
  const EuroCoin = await ethers.getContractFactory("EuroCoin");
  const euroCoin = await EuroCoin.deploy(deployer.address);
  await euroCoin.waitForDeployment();
  
  const contractAddress = await euroCoin.getAddress();
  console.log("✅ EuroCoin deployed to:", contractAddress);

  // Check initial balances
  const deployerBalance = await euroCoin.balanceOf(deployer.address);
  const recipientBalance = await euroCoin.balanceOf(recipient.address);
  
  console.log("💰 Deployer balance:", ethers.formatUnits(deployerBalance, 18), "EURC");
  console.log("💰 Recipient balance:", ethers.formatUnits(recipientBalance, 18), "EURC");

  // Send 1000 EURC to recipient
  console.log("📤 Sending 1000 EURC to recipient...");
  const amount = ethers.parseUnits("1000", 18);
  const tx = await euroCoin.transfer(recipient.address, amount);
  await tx.wait();
  
  console.log("✅ Transfer successful! TX Hash:", tx.hash);

  // Check final balances
  const finalDeployerBalance = await euroCoin.balanceOf(deployer.address);
  const finalRecipientBalance = await euroCoin.balanceOf(recipient.address);
  
  console.log("💰 Final Deployer balance:", ethers.formatUnits(finalDeployerBalance, 18), "EURC");
  console.log("💰 Final Recipient balance:", ethers.formatUnits(finalRecipientBalance, 18), "EURC");
  
  console.log("🎉 Local test completed successfully!");
}

main().catch((error) => {
  console.error("❌ Test failed:", error);
  process.exitCode = 1;
});
