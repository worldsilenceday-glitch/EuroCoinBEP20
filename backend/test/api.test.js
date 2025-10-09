const request = require('supertest');
const app = require('../server');
const { blockchainService } = require('../services/blockchainService');

// Mock blockchain service for testing
jest.mock('../services/blockchainService', () => ({
  blockchainService: {
    getBalance: jest.fn(),
    transferTokens: jest.fn(),
    mintTokens: jest.fn(),
    getContractInfo: jest.fn(),
    connect: jest.fn()
  }
}));

describe('EuroCoin API', () => {
  beforeAll(async () => {
    // Mock successful blockchain connection
    blockchainService.connect.mockResolvedValue(true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toEqual({
        status: 'OK',
        message: 'EuroCoin API is running',
        timestamp: expect.any(String),
        version: '1.0.0'
      });
    });
  });

  describe('POST /api/v1/balance', () => {
    it('should return balance for valid address', async () => {
      const mockBalance = {
        raw: '1000000000000000000',
        formatted: '1.0',
        address: '0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6'
      };

      blockchainService.getBalance.mockResolvedValue(mockBalance);

      const response = await request(app)
        .post('/api/v1/balance')
        .send({ address: '0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6' })
        .expect(200);

      expect(response.body).toEqual({
        success: true,
        data: mockBalance
      });
    });

    it('should return error for invalid address', async () => {
      const response = await request(app)
        .post('/api/v1/balance')
        .send({ address: 'invalid-address' })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toBe('Validation failed');
    });

    it('should handle blockchain service errors', async () => {
      blockchainService.getBalance.mockRejectedValue(new Error('Blockchain error'));

      const response = await request(app)
        .post('/api/v1/balance')
        .send({ address: '0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6' })
        .expect(500);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('BALANCE_FETCH_ERROR');
    });
  });

  describe('POST /api/v1/transfer', () => {
    it('should process valid transfer', async () => {
      const mockTransferResult = {
        transactionHash: '0x1234567890abcdef',
        from: '0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6',
        to: '0x9876543210fedcba',
        amount: 100,
        gasUsed: '21000',
        status: 'success'
      };

      blockchainService.transferTokens.mockResolvedValue(mockTransferResult);

      const response = await request(app)
        .post('/api/v1/transfer')
        .send({
          to: '0x9876543210fedcba',
          amount: 100
        })
        .expect(200);

      expect(response.body).toEqual({
        success: true,
        data: mockTransferResult
      });
    });

    it('should validate transfer parameters', async () => {
      const response = await request(app)
        .post('/api/v1/transfer')
        .send({
          to: 'invalid-address',
          amount: -100
        })
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should handle transfer failures', async () => {
      blockchainService.transferTokens.mockRejectedValue(new Error('Insufficient balance'));

      const response = await request(app)
        .post('/api/v1/transfer')
        .send({
          to: '0x9876543210fedcba',
          amount: 100
        })
        .expect(500);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('TRANSFER_ERROR');
    });
  });

  describe('POST /api/v1/mint', () => {
    it('should process valid mint request', async () => {
      const mockMintResult = {
        transactionHash: '0xabcdef1234567890',
        to: '0x9876543210fedcba',
        amount: 5000,
        gasUsed: '45000',
        status: 'success'
      };

      blockchainService.mintTokens.mockResolvedValue(mockMintResult);

      const response = await request(app)
        .post('/api/v1/mint')
        .send({
          to: '0x9876543210fedcba',
          amount: 5000
        })
        .expect(200);

      expect(response.body).toEqual({
        success: true,
        data: mockMintResult
      });
    });

    it('should return 403 for non-owner mint attempts', async () => {
      blockchainService.mintTokens.mockRejectedValue(new Error('Only contract owner can mint tokens'));

      const response = await request(app)
        .post('/api/v1/mint')
        .send({
          to: '0x9876543210fedcba',
          amount: 5000
        })
        .expect(403);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('MINT_ERROR');
    });
  });

  describe('GET /api/v1/contract', () => {
    it('should return contract information', async () => {
      const mockContractInfo = {
        name: 'EuroCoin',
        symbol: 'EURC',
        decimals: '18',
        totalSupply: {
          raw: '1000000000000000000000000000',
          formatted: '1000000000.0'
        },
        owner: '0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6',
        paused: false,
        contractAddress: '0xContractAddress1234567890'
      };

      blockchainService.getContractInfo.mockResolvedValue(mockContractInfo);

      const response = await request(app)
        .get('/api/v1/contract')
        .expect(200);

      expect(response.body).toEqual({
        success: true,
        data: mockContractInfo
      });
    });

    it('should handle contract info errors', async () => {
      blockchainService.getContractInfo.mockRejectedValue(new Error('Contract not found'));

      const response = await request(app)
        .get('/api/v1/contract')
        .expect(500);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('CONTRACT_INFO_ERROR');
    });
  });

  describe('GET /api/v1/transactions/:address', () => {
    it('should return transaction history placeholder', async () => {
      const response = await request(app)
        .get('/api/v1/transactions/0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.address).toBe('0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6');
      expect(response.body.data.message).toBe('Transaction history feature requires BscScan API integration');
    });

    it('should validate address parameter', async () => {
      const response = await request(app)
        .get('/api/v1/transactions/invalid-address')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_ADDRESS');
    });
  });

  describe('GET /api/v1/gas-estimate', () => {
    it('should return gas estimates', async () => {
      const response = await request(app)
        .get('/api/v1/gas-estimate')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual({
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
      });
    });
  });

  describe('Error Handling', () => {
    it('should handle 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/api/v1/unknown')
        .expect(404);

      expect(response.body.error.code).toBe('ROUTE_NOT_FOUND');
    });

    it('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/api/v1/balance')
        .set('Content-Type', 'application/json')
        .send('invalid json')
        .expect(400);

      expect(response.body.error.message).toContain('Unexpected token');
    });
  });
});
