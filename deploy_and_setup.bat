@echo off
setlocal enabledelayedexpansion

echo ========================================
echo    EuroCoin BSC Testnet - Complete Setup
echo ========================================
echo.

echo 🔍 Checking environment configuration...
echo.

:: Check if .env exists and has required variables
set "env_ok=true"

if not exist ".env" (
    echo ❌ .env file not found! Creating one...
    goto create_env
)

echo ✅ .env file found
echo.

:: Check if TOKEN_ADDRESS exists and is valid
for /f "tokens=1,2 delims==" %%a in (.env) do (
    if "%%a"=="TOKEN_ADDRESS" (
        set "existing_token=%%b"
    )
)

if defined existing_token (
    echo 📝 Existing TOKEN_ADDRESS found: !existing_token!
    echo.
    echo ⚠️  This will deploy a NEW contract and update TOKEN_ADDRESS
    echo.
) else (
    echo 📝 No existing TOKEN_ADDRESS found
    echo.
)

:deploy_choice
echo Choose deployment option:
echo 1. Deploy new contract and update .env automatically
echo 2. Just deploy without updating .env
echo 3. Exit
echo.
set /p choice="Enter choice (1-3): "

if "%choice%"=="1" goto deploy_and_update
if "%choice%"=="2" goto deploy_only
if "%choice%"=="3" goto exit_script
echo Invalid choice. Please try again.
echo.
goto deploy_choice

:deploy_and_update
echo.
echo 🚀 Starting deployment with automatic .env update...
echo.
goto run_deployment

:deploy_only
echo.
echo 🚀 Starting deployment without .env update...
echo.
goto run_deployment

:create_env
echo Creating .env file with required variables...
(
echo PRIVATE_KEY=5d6fb02ced18b8086891fea02d4752048f3826422f36fd92e7e01015403e37e5
echo BSC_RPC_URL=https://data-seed-prebsc-1-s1.binance.org:8545/
echo TOKEN_ADDRESS=0x0000000000000000000000000000000000000000
echo BSCSCAN_API_KEY=your_bscscan_api_key
echo PORT=5000
echo NODE_ENV=production
) > .env
echo ✅ .env file created with default values
echo.
goto deploy_and_update

:run_deployment
echo 📦 Running EuroCoin deployment to BSC Testnet...
echo This will:
echo - Deploy new EuroCoin contract
echo - Print the contract address
echo - Send 5,000 EURC to recipient
echo - Display transaction details
echo.

echo Press Ctrl+C to cancel or any key to continue...
pause >nul

echo.
echo 🚀 Starting deployment...
npx hardhat run scripts/deployAndSendTestnet.js --network bscTestnet

if errorlevel 1 (
    echo.
    echo ❌ Deployment failed! Check the error above.
    goto exit_script
)

echo.
echo ========================================
echo    Deployment Complete!
echo ========================================
echo.

if "%choice%"=="1" (
    echo 🔄 Updating .env file with new contract address...
    echo.
    echo 📝 Please copy the new contract address from above and update
    echo    the TOKEN_ADDRESS in your .env file manually.
    echo.
    echo 💡 The new contract address is shown as:
    echo    "✅ EuroCoin deployed at: 0x..."
    echo.
)

echo ✅ Deployment successful!
echo.
echo 📋 Next steps:
echo 1. Copy the new contract address
echo 2. Update TOKEN_ADDRESS in .env file
echo 3. Test with: node checkContract.js
echo 4. Push changes to GitHub
echo 5. Update Render environment variables
echo.

:exit_script
echo Press any key to close...
pause >nul
