# EuroCoin BEP-20 Token Ecosystem

A complete, professional-grade cryptocurrency ecosystem for EuroCoin (EURC) - a BEP-20 token on Binance Smart Chain with advanced features, secure backend API, and modern frontend dashboard.

## 🚀 Features

### Smart Contract (OpenZeppelin v5)
- **BEP-20/ERC-20 Compliant**: Fully compatible with BSC and Ethereum standards
- **Mintable**: Owner-only token minting capability
- **Burnable**: Users can burn their own tokens
- **Pausable**: Emergency stop functionality for security
- **Secure**: Safe math operations and reentrancy protection
- **Events**: Comprehensive event logging for all operations

### Backend API (Node.js/Express)
- **RESTful API**: Clean, well-documented endpoints
- **Security**: Input validation, rate limiting, CORS protection
- **Blockchain Integration**: Direct connection to BSC network
- **Error Handling**: Comprehensive error responses
- **Logging**: Structured logging with Morgan

### Frontend Dashboard (React/Next.js)
- **Wallet Integration**: MetaMask and WalletConnect support
- **Real-time Balance**: Live token balance updates
- **Transaction History**: View and filter transaction history
- **Token Transfers**: Secure token sending with gas estimates
- **Mobile Responsive**: Works on all device sizes
- **Dark/Light Mode**: User-friendly theme switching

### Deployment & Scripts
- **Automated Deployment**: One-click deployment scripts
- **Safety Features**: Balance checks and user confirmations
- **Multi-network**: Testnet and Mainnet support
- **Gas Optimization**: Cost-effective transaction handling

## 📁 Project Structure

```
EuroCoinBEP20/
├── contracts/              # Smart contracts
│   └── EuroCoin.sol       # Main EuroCoin contract
├── scripts/               # Deployment and utility scripts
│   ├── deploy.js          # Main deployment script
│   ├── deployAndSend5000.js # Deployment + 5k EURC transfer
│   ├── sendTokens.js      # Token transfer utility
│   ├── mintTokens.js      # Owner-only minting
│   ├── checkBalance.js    # Balance checking utility
│   └── testLocal.js       # Local testing script
├── backend/               # Node.js backend API
│   ├── server.js          # Express server
│   ├── routes/            # API routes
│   ├── services/          # Blockchain service
│   └── test/              # Backend tests
├── frontend/              # React/Next.js dashboard
│   ├── app/               # Next.js app directory
│   ├── components/        # React components
│   └── public/            # Static assets
├── test/                  # Smart contract tests
└── README.md              # This file
```

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MetaMask wallet
- BSC Testnet BNB (for testing)

### 1. Environment Setup

```bash
# Clone the repository
git clone <repository-url>
cd EuroCoinBEP20

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

Edit `.env` file:
```env
# Blockchain Configuration
PRIVATE_KEY=your_private_key_here
BSC_RPC_URL=https://data-seed-prebsc-1-s1.binance.org:8545/
BSCSCAN_API_KEY=your_bscscan_api_key_here

# Backend Configuration (optional)
PORT=3001
FRONTEND_URL=http://localhost:3000
```

### 2. Smart Contract Deployment

```bash
# Compile contracts
npx hardhat compile

# Run tests
npx hardhat test

# Deploy to BSC Testnet
npx hardhat run scripts/deploy.js --network bscTestnet

# Deploy and send 5,000 EURC
npx hardhat run scripts/deployAndSend5000.js --network bscTestnet
```

### 3. Backend Setup

```bash
cd backend
npm install

# Set up backend environment
cp .env.example .env

# Start backend server
npm run dev
```

Backend will run on `http://localhost:3001`

### 4. Frontend Setup

```bash
cd frontend
npm install

# Start frontend development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📋 Scripts Usage

### Deployment Scripts

#### `deploy.js`
Deploys EuroCoin contract with safety checks:
```bash
npx hardhat run scripts/deploy.js --network bscTestnet
```

#### `deployAndSend5000.js`
One-click deployment + 5,000 EURC transfer:
```bash
npx hardhat run scripts/deployAndSend5000.js --network bscTestnet
```

### Utility Scripts

#### `sendTokens.js`
Send EURC tokens to any address:
```bash
npx hardhat run scripts/sendTokens.js --network bscTestnet
```

#### `mintTokens.js`
Mint new tokens (owner only):
```bash
npx hardhat run scripts/mintTokens.js --network bscTestnet
```

#### `checkBalance.js`
Check EURC balance for any wallet:
```bash
npx hardhat run scripts/checkBalance.js --network bscTestnet
```

## 🔧 API Endpoints

### Backend API (`http://localhost:3001`)

#### Health Check
```http
GET /health
```

#### Get Balance
```http
POST /api/v1/balance
Content-Type: application/json

{
  "address": "0x..."
}
```

#### Transfer Tokens
```http
POST /api/v1/transfer
Content-Type: application/json

{
  "to": "0x...",
  "amount": 100
}
```

#### Mint Tokens (Owner Only)
```http
POST /api/v1/mint
Content-Type: application/json

{
  "to": "0x...",
  "amount": 5000
}
```

#### Get Contract Info
```http
GET /api/v1/contract
```

#### Get Gas Estimates
```http
GET /api/v1/gas-estimate
```

## 🧪 Testing

### Smart Contract Tests
```bash
# Run all tests
npx hardhat test

# Run specific test file
npx hardhat test test/EuroCoin.test.js

# Run tests with gas reporting
npx hardhat test --gas
```

### Backend API Tests
```bash
cd backend
npm test
```

## 💰 Gas Fees Estimation

| Operation | Estimated Cost (BNB) |
|-----------|---------------------|
| Contract Deployment | 0.02 - 0.05 |
| Token Transfer | 0.0002 - 0.001 |
| Token Minting | 0.001 - 0.002 |
| Balance Check | Free (read-only) |

## 🔒 Security Features

### Smart Contract
- OpenZeppelin v5 security patterns
- Reentrancy protection
- Access control (Ownable)
- Emergency pause functionality
- Safe math operations

### Backend API
- Input validation with Joi
- Rate limiting (100 requests/15min)
- CORS protection
- Helmet security headers
- Environment variable protection

### Frontend
- MetaMask integration security
- Address validation
- Transaction confirmation dialogs
- Error boundary handling

## 🌐 Network Configuration

### BSC Testnet
- **RPC URL**: `https://data-seed-prebsc-1-s1.binance.org:8545/`
- **Chain ID**: 97
- **Symbol**: BNB
- **Block Explorer**: https://testnet.bscscan.com

### BSC Mainnet
- **RPC URL**: `https://bsc-dataseed.binance.org/`
- **Chain ID**: 56
- **Symbol**: BNB
- **Block Explorer**: https://bscscan.com

## 🚨 Important Notes

### Security Warnings
1. **Never share your private key** - Keep it secure in `.env` file only
2. **Test on Testnet first** - Always deploy and test on testnet before mainnet
3. **Verify contract addresses** - Double-check addresses before transactions
4. **Keep backups** - Backup your wallet and contract addresses

### Best Practices
1. Use hardware wallets for large amounts
2. Keep software dependencies updated
3. Monitor gas prices for optimal transaction timing
4. Use multi-signature wallets for team projects

## 🆘 Troubleshooting

### Common Issues

#### Insufficient BNB Balance
```bash
Error: Insufficient BNB balance. Need at least 0.002 BNB
```
**Solution**: Get test BNB from BSC Testnet faucet.

#### Contract Not Deployed
```bash
Error: Contract address is required
```
**Solution**: Deploy contract first using `deploy.js`

#### Network Connection Issues
```bash
Error: Network connection failed
```
**Solution**: Check RPC URL and network configuration

### Support
For issues and questions:
1. Check the troubleshooting section above
2. Review the test cases for usage examples
3. Check network status on BSC Scan
4. Verify environment variables are set correctly

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

---

**Built with ❤️ for the EuroCoin ecosystem**

*Last updated: October 2025*
