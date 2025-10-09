const express = require('express');
const Joi = require('joi');
const { blockchainService } = require('../services/blockchainService');

const router = express.Router();

// Validation schemas
const balanceSchema = Joi.object({
  address: Joi.string().pattern(/^0x[a-fA-F0-9]{40}$/).required()
});

const transferSchema = Joi.object({
  to: Joi.string().pattern(/^0x[a-fA-F0-9]{40}$/).required(),
  amount: Joi.number().positive().required()
});

const mintSchema = Joi.object({
  to: Joi.string().pattern(/^0x[a-fA-F0-9]{40}$/).required(),
  amount: Joi.number().positive().required()
});

// Middleware to validate request body
const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: {
          message: 'Validation failed',
          details: error.details.map(detail => detail.message)
        }
      });
    }
    next();
  };
};

// Get token balance for a wallet
router.post('/balance', validateRequest(balanceSchema), async (req, res) => {
  try {
    const { address } = req.body;
    
    const balance = await blockchainService.getBalance(address);
    
    res.json({
      success: true,
      data: balance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message,
        code: 'BALANCE_FETCH_ERROR'
      }
    });
  }
});

// Transfer tokens
router.post('/transfer', validateRequest(transferSchema), async (req, res) => {
  try {
    const { to, amount } = req.body;
    
    const result = await blockchainService.transferTokens(to, amount);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message,
        code: 'TRANSFER_ERROR'
      }
    });
  }
});

// Mint tokens (owner only)
router.post('/mint', validateRequest(mintSchema), async (req, res) => {
  try {
    const { to, amount } = req.body;
    
    const result = await blockchainService.mintTokens(to, amount);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    const statusCode = error.message.includes('Only contract owner') ? 403 : 500;
    res.status(statusCode).json({
      success: false,
      error: {
        message: error.message,
        code: 'MINT_ERROR'
      }
    });
  }
});

// Get contract information
router.get('/contract', async (req, res) => {
  try {
    const contractInfo = await blockchainService.getContractInfo();
    
    res.json({
      success: true,
      data: contractInfo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message,
        code: 'CONTRACT_INFO_ERROR'
      }
    });
  }
});

// Get transaction history (placeholder - would need external API like BscScan)
router.get('/transactions/:address', async (req, res) => {
  try {
    const { address } = req.params;
    
    if (!address || !address.match(/^0x[a-fA-F0-9]{40}$/)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid address format',
          code: 'INVALID_ADDRESS'
        }
      });
    }

    // This would typically integrate with BscScan API or similar
    // For now, returning placeholder data
    res.json({
      success: true,
      data: {
        address: address,
        transactions: [],
        message: 'Transaction history feature requires BscScan API integration'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message,
        code: 'TRANSACTION_HISTORY_ERROR'
      }
    });
  }
});

// Get gas estimates
router.get('/gas-estimate', async (req, res) => {
  try {
    // This would typically estimate gas for different operations
    // For now, returning static estimates based on typical BSC gas prices
    const gasEstimates = {
      transfer: {
        low: '0.0002',
        average: '0.0005',
        high: '0.001',
        unit: 'BNB'
      },
      mint: {
        low: '0.001',
        average: '0.0015',
        high: '0.002',
        unit: 'BNB'
      },
      deployment: {
        low: '0.02',
        average: '0.035',
        high: '0.05',
        unit: 'BNB'
      }
    };

    res.json({
      success: true,
      data: gasEstimates
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message,
        code: 'GAS_ESTIMATE_ERROR'
      }
    });
  }
});

module.exports = router;
