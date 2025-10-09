@echo off
echo ========================================
echo    EuroCoin BSC Testnet Deployment
echo ========================================
echo.

echo Checking environment setup...
if not exist ".env" (
    echo ❌ ERROR: .env file not found!
    echo Please create a .env file with:
    echo   PRIVATE_KEY=your_private_key
    echo   BSC_RPC_URL=https://data-seed-prebsc-1-s1.binance.org:8545/
    echo   BSCSCAN_API_KEY=your_api_key (optional)
    pause
    exit /b 1
)

echo ✅ Environment file found
echo.

echo 🚀 Starting EuroCoin deployment to BSC Testnet...
echo This will:
echo - Deploy EuroCoin contract
echo - Print the contract address
echo - Send 5,000 EURC to recipient
echo - Display transaction details
echo.

echo Press Ctrl+C to cancel or any key to continue...
pause >nul

echo.
echo 📦 Running deployment script...
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet

echo.
echo ========================================
echo    Deployment Complete!
echo ========================================
echo.
echo Check the output above for:
echo ✅ Contract address
echo ✅ Transaction hashes
echo ✅ Token balances
echo.
echo Press any key to close...
pause >nul
