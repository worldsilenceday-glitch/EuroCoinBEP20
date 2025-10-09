# EuroCoin BSC Testnet Deployment Guide

This guide provides PowerShell-safe commands to deploy EuroCoin to BSC Testnet and print the contract address.

## 🚀 Quick Deployment Commands

### Option 1: Use Command Prompt (Recommended)
Open **Command Prompt (cmd.exe)** and run:

```cmd
cd C:\Users\MBARIESERVICESLTD\Desktop\EuroCoinBEP20
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet
```

### Option 2: PowerShell with Execution Policy Bypass
Run PowerShell **as Administrator** and execute:

```powershell
cd C:\Users\MBARIESERVICESLTD\Desktop\EuroCoinBEP20
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet
```

### Option 3: Use npx.cmd (PowerShell Alternative)
```powershell
cd C:\Users\MBARIESERVICESLTD\Desktop\EuroCoinBEP20
npx.cmd hardhat run scripts/deployAndSendTestnet.js --network bscTestnet
```

## 📋 Complete Deployment Workflow

### Step 1: Verify Environment Setup
Ensure your `.env` file contains:
- `PRIVATE_KEY` (your deployer wallet private key)
- `BSC_RPC_URL` (BSC Testnet RPC endpoint)
- Optional: `BSCSCAN_API_KEY` for contract verification

### Step 2: Run the Deployment
Copy and paste the appropriate command from above based on your terminal preference.

### Step 3: Expected Output
The script will:
1. ✅ Deploy EuroCoin contract to BSC Testnet
2. ✅ Print the new contract address
3. ✅ Send 5,000 EURC to recipient wallet
4. ✅ Display transaction hash and balances
5. ✅ Provide BscScan link for verification

## 🔧 What the Deployment Script Does

- **Deploys EuroCoin**: Creates a new ERC20 token contract on BSC Testnet
- **Sets Owner**: The deployer becomes the contract owner
- **Sends Tokens**: Automatically transfers 5,000 EURC to recipient address
- **Verifies Contract**: Optionally verifies on BscScan if API key is provided
- **Displays Info**: Shows contract address, transaction hashes, and balances

## 🎯 Expected Contract Address Format
The deployed contract address will look like:
```
✅ EuroCoin deployed at: 0x1234567890123456789012345678901234567890
```

## 📝 Notes

- **PowerShell Issues**: Use Command Prompt or the bypass methods above
- **Gas Fees**: Ensure your deployer wallet has BNB for gas fees
- **Network**: Uses BSC Testnet (configured in `hardhat.config.js`)
- **Recipient**: Sends tokens to `0x45402c2Ce9f5D1d73F7674c8809D4Bfde402B935`

## 🆘 Troubleshooting

If you encounter issues:
1. **PowerShell Execution Policy**: Use Command Prompt instead
2. **Insufficient Funds**: Add BNB to your deployer wallet on BSC Testnet
3. **RPC Issues**: Check if BSC RPC URL is working
4. **Contract Verification**: Ensure BSCSCAN_API_KEY is set for verification

## ✅ Success Indicators

- Contract address is printed
- Transaction hashes are displayed
- Balances show correct token amounts
- No error messages in console

---

**Ready to deploy? Copy one of the commands above and run it in your terminal!**
