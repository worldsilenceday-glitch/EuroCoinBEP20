// SPDX-License-Identifier: MIT
// Script: Deploy EuroCoin and send 5,000 EURC on BSC Testnet
import { ethers, run } from "hardhat";
import * as dotenv from "dotenv";
dotenv.config();

async function main() {
    const deployerPrivateKey = process.env.PRIVATE_KEY;
    const bscRpc = process.env.BSC_RPC_URL;

    if (!deployerPrivateKey || !bscRpc) {
        throw new Error("Please set PRIVATE_KEY and BSC_RPC_URL in your .env file!");
    }

    // 1️⃣ Setup deployer wallet
    const provider = new ethers.providers.JsonRpcProvider(bscRpc);
    const deployer = new ethers.Wallet(deployerPrivateKey, provider);
    console.log("🚀 Deploying from:", deployer.address);

    // 2️⃣ Deploy EuroCoin contract
    console.log("📦 Deploying EuroCoin contract...");
    const EuroCoin = await ethers.getContractFactory("EuroCoin", deployer);
    const euroCoin = await EuroCoin.deploy(deployer.address); // Owner = deployer
    await euroCoin.deployed();
    console.log("✅ EuroCoin deployed at:", euroCoin.address);

    // Optional: verify contract on BscScan (requires BSCSCAN_API_KEY)
    if (process.env.BSCSCAN_API_KEY) {
        console.log("🔎 Verifying contract on BscScan...");
        try {
            await run("verify:verify", {
                address: euroCoin.address,
                constructorArguments: [deployer.address],
            });
            console.log("✅ Contract verified!");
        } catch (err) {
            console.log("⚠ Verification failed:", err.message);
        }
    }

    // 3️⃣ Send 5,000 EURC to your wallet
    const recipient = "0x45402c2Ce9f5D1d73F7674c8809D4Bfde402B935";
    const amount = ethers.utils.parseUnits("5000", 18);

    console.log(`📤 Sending 5,000 EURC to ${recipient}...`);
    const tx = await euroCoin.transfer(recipient, amount);
    console.log("⏳ Waiting for transaction confirmation...");
    await tx.wait();
    console.log(`✅ Sent 5,000 EURC to ${recipient}`);
    console.log(`🔗 Transaction Hash: ${tx.hash}`);

    // 4️⃣ Check balances
    console.log("📊 Checking final balances...");
    const deployerBalance = await euroCoin.balanceOf(deployer.address);
    const recipientBalance = await euroCoin.balanceOf(recipient);

    console.log("💰 Deployer balance:", ethers.utils.formatUnits(deployerBalance, 18), "EURC");
    console.log("💰 Recipient balance:", ethers.utils.formatUnits(recipientBalance, 18), "EURC");

    console.log("🎉 All done! EuroCoin deployed and 5,000 EURC sent.");
    console.log("🔍 Check your wallet on BscScan Testnet:");
    console.log(`   https://testnet.bscscan.com/address/${recipient}`);
}

main().catch((error) => {
    console.error("❌ Script failed:", error);
    process.exit(1);
});
