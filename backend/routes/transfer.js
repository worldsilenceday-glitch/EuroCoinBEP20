const express = require('express');
const { blockchainService } = require('../services/blockchainService');
const router = express.Router();

// POST /api/v1/transfer
router.post('/', async (req, res) => {
  try {
    const { to, amount } = req.body;
    if (!to || !amount) {
      return res.status(400).json({ error: 'Recipient and amount required' });
    }

    const result = await blockchainService.transferTokens(to, amount);
    
    res.json({ 
      success: true, 
      txHash: result.transactionHash,
      from: result.from,
      to: result.to,
      amount: result.amount,
      gasUsed: result.gasUsed,
      status: result.status
    });
  } catch (err) {
    console.error('Transfer error:', err);
    res.status(500).json({ error: 'Transfer failed: ' + err.message });
  }
});

module.exports = router;
