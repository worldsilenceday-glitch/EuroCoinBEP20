# 🚀 EuroCoin BSC Testnet - Complete Deployment Solution

## 🎯 **One-Click Deployment Options**

### **Option 1: Simple Double-Click**
```bash
# Just double-click this file:
one_click_deploy.bat
```

### **Option 2: Enhanced Setup**
```bash
# Double-click for guided setup:
deploy_and_setup.bat
```

### **Option 3: Basic Deployment**
```bash
# Double-click for basic deployment:
deploy_testnet.bat
```

## 📋 **What You Get**

### **✅ Automatic Environment Setup**
- Creates `.env` file if missing
- Sets up all required environment variables
- Uses your existing PRIVATE_KEY and BSC_RPC_URL

### **✅ Smart Deployment**
- Deploys EuroCoin contract to BSC Testnet
- Sends 5,000 EURC to recipient wallet
- Prints new contract address clearly
- Handles transaction confirmation

### **✅ Post-Deployment Guidance**
- Shows new contract address prominently
- Provides BscScan link for verification
- Gives clear next steps for environment update
- Includes troubleshooting tips

## 🔧 **Complete Workflow**

### **Step 1: Environment Check**
The scripts automatically:
- ✅ Check Node.js installation
- ✅ Verify `.env` file exists
- ✅ Ensure required variables are set

### **Step 2: Deployment**
The scripts run:
```bash
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet
```

### **Step 3: Results Display**
You'll see:
```
🚀 Deploying from: 0xYourDeployerAddress
📦 Deploying EuroCoin contract...
✅ EuroCoin deployed at: 0xNEW_CONTRACT_ADDRESS
📤 Sending 5,000 EURC to recipient...
✅ Sent 5,000 EURC
💰 Balances displayed
🎉 All done!
```

### **Step 4: Next Steps**
1. **Copy the new contract address**
2. **Update TOKEN_ADDRESS in `.env` file**
3. **Test with:** `node checkContract.js`
4. **Push changes to GitHub**
5. **Update Render environment variables**

## 🛠️ **Environment Variables Setup**

Your `.env` file should contain:
```env
PRIVATE_KEY=5d6fb02ced18b8086891fea02d4752048f3826422f36fd92e7e01015403e37e5
BSC_RPC_URL=https://data-seed-prebsc-1-s1.binance.org:8545/
TOKEN_ADDRESS=0xNEW_CONTRACT_ADDRESS_HERE
BSCSCAN_API_KEY=your_bscscan_api_key
PORT=5000
NODE_ENV=production
```

## 🎯 **Expected Output**

After successful deployment:
```
🎯 NEW CONTRACT ADDRESS: 0x1234567890123456789012345678901234567890

📝 To update your environment:
  1. Open .env file
  2. Replace TOKEN_ADDRESS with: 0x1234567890123456789012345678901234567890
  3. Save the file

🔗 Check on BscScan:
   https://testnet.bscscan.com/address/0x1234567890123456789012345678901234567890
```

## ⚡ **Quick Start Instructions**

1. **Download** the batch files to your project folder
2. **Double-click** `one_click_deploy.bat`
3. **Follow** the on-screen instructions
4. **Copy** the new contract address when shown
5. **Update** your `.env` file with the new address

## 🔄 **Complete Deployment Cycle**

### **Local Development**
```bash
# 1. Deploy contract
one_click_deploy.bat

# 2. Test connection
node checkContract.js

# 3. Update environment
# Edit .env file with new TOKEN_ADDRESS
```

### **Production Deployment**
```bash
# 1. Push changes to GitHub
git add .
git commit -m "Deploy EuroCoin to BSC Testnet"
git push origin main

# 2. Update Render environment
# Go to Render dashboard → Environment → Update TOKEN_ADDRESS

# 3. Trigger redeploy
# Manual deploy in Render dashboard
```

## 🆘 **Troubleshooting**

### **Common Issues & Solutions**

**❌ PowerShell Execution Policy**
- Use Command Prompt instead
- Or use the batch files provided

**❌ Insufficient BNB for Gas**
- Add BNB to your deployer wallet on BSC Testnet
- Get test BNB from BSC Testnet faucet

**❌ Invalid PRIVATE_KEY**
- Ensure PRIVATE_KEY is correct in `.env`
- Check for extra spaces or characters

**❌ RPC Connection Issues**
- Verify BSC_RPC_URL is working
- Try alternative RPC endpoints if needed

## ✅ **Success Checklist**

- [ ] Contract deployed successfully
- [ ] New contract address displayed
- [ ] 5,000 EURC sent to recipient
- [ ] Transaction hashes shown
- [ ] Balances displayed correctly
- [ ] TOKEN_ADDRESS updated in `.env`
- [ ] Connection tested with `checkContract.js`
- [ ] Changes pushed to GitHub
- [ ] Render environment updated

---

## 🚀 **Ready to Deploy?**

**Just double-click `one_click_deploy.bat` and follow the instructions!**

No PowerShell issues, no manual command typing - everything handled automatically.
