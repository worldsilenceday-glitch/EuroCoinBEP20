# Render Configuration for EuroCoin BEP20

## 🎯 Ready-to-Use Render Environment Variables

Copy and paste these exact values into your Render dashboard:

### Environment Variables for Render

| Variable | Value | Description |
|----------|-------|-------------|
| `PORT` | `5000` | Backend port |
| `FRONTEND_URL` | `https://your-frontend-url.netlify.app` | Your frontend URL |
| `BSC_RPC_URL` | `https://rpc.ankr.com/bsc` | **RECOMMENDED: Ankr BSC RPC** |
| `PRIVATE_KEY` | `5d6fb02ced18b8086891fea02d4752048f3826422f36fd92e7e01015403e37e5` | Your wallet private key |
| `TOKEN_ADDRESS` | `0x408Dd61cf9B364550Ab47a10F3f32d3754d9F38A` | EuroCoin contract address |
| `BSCSCAN_API_KEY` | `your_bscscan_api_key_here` | Optional: For transaction history |
| `RATE_LIMIT_WINDOW_MS` | `900000` | Rate limiting (15 minutes) |
| `RATE_LIMIT_MAX_REQUESTS` | `100` | Max requests per window |
| `LOG_LEVEL` | `info` | Logging level |

## 🔧 Alternative RPC URLs (if Ankr fails)

Try these in order if the Ankr RPC doesn't work:

1. **`https://bsc-dataseed1.defibit.io/`** - Defibit BSC RPC
2. **`https://bsc-dataseed1.ninicoin.io/`** - Ninicoin BSC RPC  
3. **`https://bsc-dataseed.binance.org/`** - Binance BSC RPC

## 🚀 Quick Setup Steps

### 1. Update Render Environment Variables
1. Go to **Render Dashboard** → **EuroCoinBEP20** service
2. Click **Environment** tab
3. Add/Update these variables:
   - `BSC_RPC_URL`: `https://rpc.ankr.com/bsc`
   - `PRIVATE_KEY`: `5d6fb02ced18b8086891fea02d4752048f3826422f36fd92e7e01015403e37e5`
   - `TOKEN_ADDRESS`: `0x408Dd61cf9B364550Ab47a10F3f32d3754d9F38A`
   - `PORT`: `5000`

### 2. Manual Deploy
1. Click **Manual Deploy** → **Deploy Latest Commit**
2. Watch the deployment logs
3. Look for these success messages:
   ```
   ✅ Connected to BSC network
   ✅ Wallet initialized successfully
   ✅ Backend server running on port 5000
   ```

### 3. Test Your Backend
After deployment, test these endpoints:
- `GET https://your-backend.onrender.com/api/v1/token/info`
- `GET https://your-backend.onrender.com/api/v1/balance?address=YOUR_WALLET_ADDRESS`

## 🔍 Expected Results

### If Successful:
- ✅ No more `BAD_DATA` errors
- ✅ Backend connects to BSC network
- ✅ Token info endpoint returns contract details
- ✅ Balance endpoint returns wallet balances

### If Still Failing:
- Try alternative RPC URLs above
- Check if contract is deployed to BSC Mainnet
- Verify your wallet has BNB for gas fees

## 📝 Important Notes

- **Ankr RPC** is recommended because it's reliable and has good uptime
- Your contract address `0x408Dd61cf9B364550Ab47a10F3f32d3754d9F38A` must be deployed on BSC Mainnet
- If the contract isn't deployed, you'll still get `BAD_DATA` errors
- Make sure your wallet has BNB for any transactions

## 🎉 Next Steps After Success

1. **Test API endpoints** to confirm backend is working
2. **Deploy frontend** to Netlify if not already done
3. **Update frontend** with your backend URL
4. **Test full integration** between frontend and backend

This configuration should resolve the RPC connectivity issues and eliminate the `BAD_DATA` errors.
