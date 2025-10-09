# EuroCoin BEP20 Deployment & Fix Instructions

## Problem Identified
Your backend was failing with `BAD_DATA` error on `name()` function because:

1. **Network Mismatch**: Backend configured for BSC Mainnet, but contract was intended for BSC Testnet
2. **Contract Not Deployed**: The address `0x408Dd61cf9B364550Ab47a10F3f32d3754d9F38A` doesn't have contract code deployed
3. **RPC Configuration**: Backend now configured for BSC Testnet

## Immediate Actions Required

### 1. Update Your Backend Environment Variables
Your backend `.env` file has been updated to use BSC Testnet. You need to:

1. Replace `your_wallet_private_key_here` with your actual wallet private key
2. Replace `your_bscscan_api_key_here` with your BscScan API key (optional)

### 2. Deploy the Contract to BSC Testnet

Run this command to deploy your EuroCoin contract to BSC Testnet:

```bash
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet
```

**Before running the deployment:**
- Ensure you have test BNB in your wallet (get from BSC Testnet faucet)
- Make sure your `PRIVATE_KEY` is set in your `.env` file

### 3. Update TOKEN_ADDRESS After Deployment

After deployment, the script will output the new contract address. Update your backend `.env` file:

```bash
TOKEN_ADDRESS=0xNEW_DEPLOYED_CONTRACT_ADDRESS
```

### 4. Redeploy Backend to Render

After updating the contract address, redeploy your backend to Render:

```bash
git add .
git commit -m "Fix: Update backend for BSC Testnet deployment"
git push origin main
```

## Alternative: Deploy to BSC Mainnet

If you want to use BSC Mainnet instead:

1. Update `hardhat.config.js` to include BSC Mainnet network
2. Update backend `.env` to use Mainnet RPC
3. Deploy with sufficient BNB for gas fees

## Verification Steps

After deployment, verify everything works:

1. **Check contract on BscScan**: Visit `https://testnet.bscscan.com/address/YOUR_CONTRACT_ADDRESS`
2. **Test backend locally**: Run `npm start` in backend directory
3. **Test API endpoints**: 
   - `GET /api/v1/token/info`
   - `GET /api/v1/balance?address=YOUR_WALLET_ADDRESS`

## Common Issues & Solutions

### If you still get BAD_DATA error:
- Contract not deployed yet
- Wrong contract address in TOKEN_ADDRESS
- Network connectivity issues

### If deployment fails:
- Insufficient BNB balance
- Invalid private key
- Network connection issues

### If backend fails to start:
- Check all environment variables are set
- Verify RPC URL is accessible
- Ensure contract is deployed

## Next Steps

1. ✅ Backend configuration updated for BSC Testnet
2. 🔄 Deploy contract to BSC Testnet
3. 🔄 Update TOKEN_ADDRESS with new contract address
4. 🔄 Redeploy backend to Render
5. ✅ Test and verify functionality

Your backend is now properly configured for BSC Testnet. Once you deploy the contract and update the address, the `BAD_DATA` error should be resolved.
