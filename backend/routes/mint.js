const express = require('express');
const { blockchainService } = require('../services/blockchainService');
const router = express.Router();

// POST /api/v1/mint
router.post('/', async (req, res) => {
  try {
    const { to, amount } = req.body;
    if (!to || !amount) {
      return res.status(400).json({ error: 'Recipient and amount required' });
    }

    const result = await blockchainService.mintTokens(to, amount);
    
    res.json({ 
      success: true, 
      txHash: result.transactionHash,
      to: result.to,
      amount: result.amount,
      gasUsed: result.gasUsed,
      status: result.status
    });
  } catch (err) {
    console.error('Mint error:', err);
    
    // Handle owner-only restriction
    if (err.message.includes('Only contract owner')) {
      return res.status(403).json({ error: 'Minting failed: Only contract owner can mint tokens' });
    }
    
    res.status(500).json({ error: 'Minting failed: ' + err.message });
  }
});

module.exports = router;
