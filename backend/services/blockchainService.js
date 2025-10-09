const { ethers } = require('ethers');
const EuroCoinABI = require('../../artifacts/contracts/EuroCoin.sol/EuroCoin.json').abi;

class BlockchainService {
  constructor() {
    this.provider = null;
    this.wallet = null;
    this.contract = null;
    this.isConnected = false;
  }

  async connect() {
    try {
      const rpcUrl = process.env.BSC_RPC_URL || 'https://data-seed-prebsc-1-s1.binance.org:8545/';
      const privateKey = process.env.PRIVATE_KEY;
      const contractAddress = process.env.TOKEN_ADDRESS;

      if (!privateKey) {
        throw new Error('PRIVATE_KEY environment variable is required');
      }

      if (!contractAddress) {
        throw new Error('TOKEN_ADDRESS environment variable is required');
      }

      // Initialize provider and wallet
      this.provider = new ethers.JsonRpcProvider(rpcUrl);
      this.wallet = new ethers.Wallet(privateKey, this.provider);
      
      // Initialize contract
      this.contract = new ethers.Contract(contractAddress, EuroCoinABI, this.wallet);

      // Test connection
      await this.testConnection();
      
      this.isConnected = true;
      console.log('✅ Successfully connected to blockchain');
      console.log(`📝 Connected wallet: ${this.wallet.address}`);
      console.log(`📄 Contract address: ${contractAddress}`);
      
      return true;
    } catch (error) {
      console.error('❌ Failed to connect to blockchain:', error.message);
      throw error;
    }
  }

  async testConnection() {
    try {
      // Test provider connection
      const network = await this.provider.getNetwork();
      console.log(`🌐 Connected to network: ${network.name} (Chain ID: ${network.chainId})`);

      // Test wallet connection
      const balance = await this.provider.getBalance(this.wallet.address);
      console.log(`💰 Wallet balance: ${ethers.formatEther(balance)} BNB`);

      // Test contract connection
      const name = await this.contract.name();
      const symbol = await this.contract.symbol();
      const totalSupply = await this.contract.totalSupply();
      
      console.log(`📋 Contract details: ${name} (${symbol})`);
      console.log(`📊 Total supply: ${ethers.formatUnits(totalSupply, 18)} ${symbol}`);

      return true;
    } catch (error) {
      throw new Error(`Connection test failed: ${error.message}`);
    }
  }

  async getBalance(address) {
    this.ensureConnected();
    
    try {
      const balance = await this.contract.balanceOf(address);
      return {
        raw: balance.toString(),
        formatted: ethers.formatUnits(balance, 18),
        address: address
      };
    } catch (error) {
      throw new Error(`Failed to get balance: ${error.message}`);
    }
  }

  async transferTokens(to, amount) {
    this.ensureConnected();
    
    try {
      const amountWei = ethers.parseUnits(amount.toString(), 18);
      
      // Check if contract is paused
      const isPaused = await this.contract.paused();
      if (isPaused) {
        throw new Error('Contract is paused. Transfers are disabled.');
      }

      // Check sender balance
      const senderBalance = await this.contract.balanceOf(this.wallet.address);
      if (senderBalance < amountWei) {
        throw new Error('Insufficient balance for transfer');
      }

      // Estimate gas
      const gasEstimate = await this.contract.transfer.estimateGas(to, amountWei);
      
      // Execute transfer
      const tx = await this.contract.transfer(to, amountWei);
      const receipt = await tx.wait();

      return {
        transactionHash: tx.hash,
        from: this.wallet.address,
        to: to,
        amount: amount,
        gasUsed: receipt.gasUsed.toString(),
        status: receipt.status === 1 ? 'success' : 'failed'
      };
    } catch (error) {
      throw new Error(`Transfer failed: ${error.message}`);
    }
  }

  async mintTokens(to, amount) {
    this.ensureConnected();
    
    try {
      const amountWei = ethers.parseUnits(amount.toString(), 18);
      
      // Check if caller is owner
      const owner = await this.contract.owner();
      if (this.wallet.address.toLowerCase() !== owner.toLowerCase()) {
        throw new Error('Only contract owner can mint tokens');
      }

      // Check if contract is paused
      const isPaused = await this.contract.paused();
      if (isPaused) {
        throw new Error('Contract is paused. Minting is disabled.');
      }

      // Execute mint
      const tx = await this.contract.mint(to, amountWei);
      const receipt = await tx.wait();

      return {
        transactionHash: tx.hash,
        to: to,
        amount: amount,
        gasUsed: receipt.gasUsed.toString(),
        status: receipt.status === 1 ? 'success' : 'failed'
      };
    } catch (error) {
      throw new Error(`Minting failed: ${error.message}`);
    }
  }

  async getContractInfo() {
    this.ensureConnected();
    
    try {
      const [name, symbol, decimals, totalSupply, owner, paused] = await Promise.all([
        this.contract.name(),
        this.contract.symbol(),
        this.contract.decimals(),
        this.contract.totalSupply(),
        this.contract.owner(),
        this.contract.paused()
      ]);

      return {
        name,
        symbol,
        decimals: decimals.toString(),
        totalSupply: {
          raw: totalSupply.toString(),
          formatted: ethers.formatUnits(totalSupply, 18)
        },
        owner,
        paused,
        contractAddress: this.contract.target
      };
    } catch (error) {
      throw new Error(`Failed to get contract info: ${error.message}`);
    }
  }

  ensureConnected() {
    if (!this.isConnected || !this.contract) {
      throw new Error('Blockchain service is not connected. Call connect() first.');
    }
  }
}

// Create singleton instance
const blockchainService = new BlockchainService();

// Export singleton and class
module.exports = {
  blockchainService,
  BlockchainService,
  connectToBlockchain: () => blockchainService.connect()
};
