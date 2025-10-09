// SPDX-License-Identifier: MIT
// Script: Send 5,000 EURC on BSC Testnet (using existing contract)
import { ethers } from "hardhat";
import * as dotenv from "dotenv";
dotenv.config();

async function main() {
    const deployerPrivateKey = process.env.PRIVATE_KEY;
    const bscRpc = process.env.BSC_RPC_URL;
    const TOKEN_ADDRESS = process.env.TOKEN_ADDRESS;

    if (!deployerPrivateKey || !bscRpc) {
        throw new Error("Please set PRIVATE_KEY and BSC_RPC_URL in your .env file!");
    }

    if (!TOKEN_ADDRESS) {
        throw new Error("Please set TOKEN_ADDRESS in your .env file with the deployed EuroCoin contract address!");
    }

    // 1️⃣ Setup deployer wallet
    const provider = new ethers.providers.JsonRpcProvider(bscRpc);
    const deployer = new ethers.Wallet(deployerPrivateKey, provider);
    console.log("💼 Sender:", deployer.address);
    console.log("🏦 Token Contract:", TOKEN_ADDRESS);

    // 2️⃣ Connect to existing EuroCoin contract
    console.log("🔗 Connecting to deployed EuroCoin contract...");
    const EuroCoin = await ethers.getContractFactory("EuroCoin", deployer);
    const euroCoin = EuroCoin.attach(TOKEN_ADDRESS);

    // 3️⃣ Check initial balances
    console.log("📊 Checking initial balances...");
    const initialDeployerBalance = await euroCoin.balanceOf(deployer.address);
    const recipient = "0x45402c2Ce9f5D1d73F7674c8809D4Bfde402B935";
    const initialRecipientBalance = await euroCoin.balanceOf(recipient);

    console.log("💰 Initial Deployer balance:", ethers.utils.formatUnits(initialDeployerBalance, 18), "EURC");
    console.log("💰 Initial Recipient balance:", ethers.utils.formatUnits(initialRecipientBalance, 18), "EURC");

    // 4️⃣ Send 5,000 EURC to your wallet
    const amount = ethers.utils.parseUnits("5000", 18);

    console.log(`📤 Sending 5,000 EURC to ${recipient}...`);
    const tx = await euroCoin.transfer(recipient, amount);
    console.log("⏳ Waiting for transaction confirmation...");
    await tx.wait();
    console.log(`✅ Sent 5,000 EURC to ${recipient}`);
    console.log(`🔗 Transaction Hash: ${tx.hash}`);

    // 5️⃣ Check final balances
    console.log("📊 Checking final balances...");
    const finalDeployerBalance = await euroCoin.balanceOf(deployer.address);
    const finalRecipientBalance = await euroCoin.balanceOf(recipient);

    console.log("💰 Final Deployer balance:", ethers.utils.formatUnits(finalDeployerBalance, 18), "EURC");
    console.log("💰 Final Recipient balance:", ethers.utils.formatUnits(finalRecipientBalance, 18), "EURC");

    console.log("🎉 5,000 EURC transfer completed successfully!");
    console.log("🔍 Check your wallet on BscScan Testnet:");
    console.log(`   https://testnet.bscscan.com/address/${recipient}`);
}

main().catch((error) => {
    console.error("❌ Transfer failed:", error);
    process.exit(1);
});
