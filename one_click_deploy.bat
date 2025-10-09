@echo off
setlocal enabledelayedexpansion

echo ========================================
echo    EuroCoin BSC Testnet - One Click Deploy
echo ========================================
echo.

title EuroCoin BSC Testnet Deployment

echo 🔍 Checking system configuration...
echo.

:: Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not found! Please install Node.js first.
    echo    Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js detected
echo.

:: Check if .env exists, create if not
if not exist ".env" (
    echo 📝 Creating .env file with required variables...
    (
        echo PRIVATE_KEY=5d6fb02ced18b8086891fea02d4752048f3826422f36fd92e7e01015403e37e5
        echo BSC_RPC_URL=https://data-seed-prebsc-1-s1.binance.org:8545/
        echo TOKEN_ADDRESS=0x0000000000000000000000000000000000000000
        echo BSCSCAN_API_KEY=your_bscscan_api_key
        echo PORT=5000
        echo NODE_ENV=production
    ) > .env
    echo ✅ .env file created
    echo.
)

echo 📋 What this script will do:
echo 1. Deploy EuroCoin contract to BSC Testnet
echo 2. Print the new contract address
echo 3. Send 5,000 EURC to recipient wallet
echo 4. Display transaction details and balances
echo 5. Provide next steps for updating environment
echo.

echo ⚠️  IMPORTANT: Make sure your deployer wallet has BNB for gas fees!
echo.

echo Press Ctrl+C to cancel or any key to continue...
pause >nul

echo.
echo 🚀 Starting EuroCoin deployment to BSC Testnet...
echo.

:: Run the deployment and capture output
echo 📦 Running deployment script...
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet > deploy_output.txt 2>&1

if errorlevel 1 (
    echo.
    echo ❌ Deployment failed! Check deploy_output.txt for details.
    type deploy_output.txt
    echo.
    echo 🔧 Troubleshooting:
    echo - Check if PRIVATE_KEY is correct in .env
    echo - Ensure deployer wallet has BNB for gas
    echo - Verify BSC_RPC_URL is working
    goto cleanup
)

echo.
echo ✅ Deployment completed successfully!
echo.

:: Display deployment results
type deploy_output.txt

echo.
echo ========================================
echo    DEPLOYMENT SUMMARY
echo ========================================
echo.

:: Extract contract address from output
set "contract_address="
for /f "tokens=*" %%i in ('findstr "EuroCoin deployed at:" deploy_output.txt') do (
    set "line=%%i"
    set "contract_address=!line:*EuroCoin deployed at: =!"
    set "contract_address=!contract_address: =!"
)

if defined contract_address (
    echo 🎯 NEW CONTRACT ADDRESS: !contract_address!
    echo.
    echo 📝 To update your environment:
    echo    1. Open .env file
    echo    2. Replace TOKEN_ADDRESS with: !contract_address!
    echo    3. Save the file
    echo.
    echo 🔗 Check on BscScan:
    echo    https://testnet.bscscan.com/address/!contract_address!
    echo.
) else (
    echo ⚠️  Could not extract contract address automatically
    echo    Please copy it from the deployment output above
    echo.
)

echo 📋 NEXT STEPS:
echo 1. Update TOKEN_ADDRESS in .env file with the new address
echo 2. Test connection: node checkContract.js
echo 3. Push changes to GitHub
echo 4. Update Render environment variables
echo 5. Restart backend service
echo.

:cleanup
:: Clean up temporary files
if exist deploy_output.txt del deploy_output.txt

echo.
echo 🎉 One-click deployment complete!
echo.
echo Press any key to close...
pause >nul
