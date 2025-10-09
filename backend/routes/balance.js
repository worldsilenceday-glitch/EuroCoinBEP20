const express = require('express');
const { blockchainService } = require('../services/blockchainService');
const router = express.Router();

// GET /api/v1/balance?address=0x...
router.get('/', async (req, res) => {
  try {
    const { address } = req.query;
    if (!address) {
      return res.status(400).json({ error: 'Address required' });
    }

    const balance = await blockchainService.getBalance(address);
    
    res.json({ 
      address, 
      balance: balance.formatted,
      rawBalance: balance.raw
    });
  } catch (err) {
    console.error('Balance fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch balance' });
  }
});

module.exports = router;
