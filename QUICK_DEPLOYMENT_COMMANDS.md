# 🚀 EuroCoin BSC Testnet - Quick Deployment Commands

## 📋 READY-TO-COPY COMMANDS

### 🎯 **Easiest Method - Double Click**
```bash
# Just double-click this file:
deploy_testnet.bat
```

### 💻 **Command Prompt (Recommended)**
```cmd
cd C:\Users\MBARIESERVICESLTD\Desktop\EuroCoinBEP20
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet
```

### 🔧 **PowerShell Options**

**Option A - Bypass Execution Policy:**
```powershell
cd C:\Users\MBARIESERVICESLTD\Desktop\EuroCoinBEP20
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet
```

**Option B - Use npx.cmd:**
```powershell
cd C:\Users\MBARIESERVICESLTD\Desktop\EuroCoinBEP20
npx.cmd hardhat run scripts/deployAndSendTestnet.js --network bscTestnet
```

## ✅ **What You'll See**

After running any command above, expect this output:
```
🚀 Deploying from: 0xYourDeployerAddress
📦 Deploying EuroCoin contract...
✅ EuroCoin deployed at: 0xNEW_CONTRACT_ADDRESS
📤 Sending 5,000 EURC to 0x45402c2Ce9f5D1d73F7674c8809D4Bfde402B935...
✅ Sent 5,000 EURC
💰 Deployer balance: X EURC
💰 Recipient balance: 5000 EURC
🎉 All done!
```

## 🎯 **Your New Contract Address Will Be Here:**
```
✅ EuroCoin deployed at: 0x1234567890123456789012345678901234567890
```

## ⚡ **Quick Start**
1. **Copy** one of the commands above
2. **Paste** into your terminal
3. **Press Enter** and watch the deployment!

---

**Need help?** Use `deploy_testnet.bat` - just double-click it!
