@echo off
cd /d "C:\Users\MBARIESERVICESLTD\Desktop\EuroCoinBEP20"
echo Compiling contract...
npx hardhat compile
echo.
echo Deploying to BSC Testnet...
npx hardhat run scripts/deploy.js --network bscTestnet
echo.
echo Deployment complete!
pause
