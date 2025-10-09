# EuroCoin Backend API - Deployment Guide

## Overview
The EuroCoin backend API is now fully integrated and production-ready. This guide covers deployment options for both development and production environments.

## Backend Structure
```
backend/
├── package.json              # Dependencies and scripts
├── server.js                 # Express server entry point
├── .env                      # Environment variables
├── routes/
│   ├── balance.js           # GET /api/v1/balance?address=0x...
│   ├── transfer.js          # POST /api/v1/transfer
│   ├── mint.js              # POST /api/v1/mint
│   └── transaction.js       # GET /api/v1/transaction?address=0x...
└── services/
    └── blockchainService.js # Ethers.js blockchain interactions
```

## API Endpoints

### 1. Balance Check
**GET** `/api/v1/balance?address=0x...`
```json
{
  "address": "0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6",
  "balance": "5000.00",
  "rawBalance": "5000000000000000000000"
}
```

### 2. Token Transfer
**POST** `/api/v1/transfer`
```json
{
  "to": "0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6",
  "amount": 100.0
}
```
Response:
```json
{
  "success": true,
  "txHash": "0x...",
  "from": "0x...",
  "to": "0x...",
  "amount": 100.0,
  "gasUsed": "21000",
  "status": "success"
}
```

### 3. Token Minting (Owner Only)
**POST** `/api/v1/mint`
```json
{
  "to": "0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6",
  "amount": 1000.0
}
```

### 4. Transaction History
**GET** `/api/v1/transaction?address=0x...`
```json
{
  "address": "0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6",
  "transactions": [...],
  "message": "Transaction history requires BscScan API integration for full functionality"
}
```

## Environment Configuration

### Required Environment Variables
Create a `.env` file in the backend directory:

```env
# Backend Configuration
PORT=5000
FRONTEND_URL=http://localhost:3000

# Blockchain Configuration
BSC_RPC_URL=https://bsc-dataseed.binance.org/
PRIVATE_KEY=your_wallet_private_key_here
TOKEN_ADDRESS=0xYourDeployedTokenAddressHere

# Optional: BscScan API for transaction history
BSCSCAN_API_KEY=your_bscscan_api_key_here

# Security
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
```

## Deployment Options

### Option 1: Local Development

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment**
   - Update `.env` with your actual values
   - Set `PRIVATE_KEY` and `TOKEN_ADDRESS`

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Test API**
   ```bash
   curl http://localhost:5000/health
   ```

### Option 2: Render.com (Recommended for Production)

1. **Create Account** at [render.com](https://render.com)

2. **Create New Web Service**
   - Connect your GitHub repository
   - Select "Node" as environment
   - Set build command: `cd backend && npm install`
   - Set start command: `cd backend && npm start`

3. **Environment Variables**
   Add all variables from `.env` to Render dashboard

4. **Deploy**
   - Render will automatically deploy on git push
   - Get your backend URL (e.g., `https://eurocoin-backend.onrender.com`)

### Option 3: Railway.app

1. **Create Account** at [railway.app](https://railway.app)

2. **Deploy from GitHub**
   - Connect repository
   - Railway auto-detects Node.js app

3. **Environment Variables**
   - Add all `.env` variables in Railway dashboard

4. **Deploy**
   - Automatic deployments on git push

### Option 4: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Create Heroku App**
   ```bash
   heroku create eurocoin-backend
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set PRIVATE_KEY=your_private_key
   heroku config:set TOKEN_ADDRESS=your_token_address
   # ... set all other variables
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

## Frontend Integration

### Update Frontend Environment
Add to `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-backend-url.herokuapp.com
```

### API Integration Features
- **Smart Fallback**: Frontend tries backend API first, falls back to direct blockchain calls
- **Real-time Updates**: Balance and transaction updates via API
- **Error Handling**: Comprehensive error handling with user-friendly messages

## Security Features

1. **Rate Limiting**: 100 requests per 15 minutes per IP
2. **CORS Protection**: Configured for frontend domain only
3. **Helmet Security**: HTTP security headers
4. **Input Validation**: Joi schema validation for all endpoints
5. **Error Handling**: Secure error messages without sensitive data

## Testing

### Health Check
```bash
curl https://your-backend-url.herokuapp.com/health
```

### Balance Check
```bash
curl "https://your-backend-url.herokuapp.com/api/v1/balance?address=0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6"
```

### Manual Testing
1. Start backend server
2. Open frontend at `http://localhost:3000`
3. Connect wallet
4. Test balance fetching, transfers, and transaction history

## Production Checklist

- [ ] Configure all environment variables
- [ ] Test all API endpoints
- [ ] Verify CORS settings for production domain
- [ ] Set up monitoring and logging
- [ ] Configure SSL certificates
- [ ] Test rate limiting
- [ ] Verify error handling
- [ ] Test with real blockchain transactions

## Troubleshooting

### Common Issues

1. **Blockchain Connection Failed**
   - Check RPC URL
   - Verify private key format
   - Ensure token address is correct

2. **CORS Errors**
   - Update `FRONTEND_URL` in environment variables
   - Check frontend API URL configuration

3. **Rate Limiting**
   - Adjust `RATE_LIMIT_MAX_REQUESTS` if needed
   - Monitor API usage

4. **Transaction Failures**
   - Check wallet balance for gas fees
   - Verify contract is not paused
   - Ensure sufficient token balance

## Next Steps

1. **Deploy Backend** to your preferred platform
2. **Update Frontend** with backend URL
3. **Test Integration** thoroughly
4. **Deploy Frontend** to Netlify
5. **Monitor Performance** and user feedback

## Support

For issues or questions:
- Check server logs for detailed error messages
- Verify blockchain network status
- Test API endpoints with curl or Postman
- Review environment variable configuration
