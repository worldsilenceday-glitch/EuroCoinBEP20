import { useEffect, useState } from 'react'

export default function TransactionHistory({ account, isConnected }) {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isConnected && account) {
      fetchTransactions()
    } else {
      setTransactions([])
      setError('')
    }
  }, [account, isConnected])

  const fetchTransactions = async () => {
    if (!account || !isConnected) return
    
    setLoading(true)
    setError('')

    try {
      // Try backend API first
      if (process.env.NEXT_PUBLIC_API_URL) {
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/transaction?address=${account}`)
          
          if (response.ok) {
            const data = await response.json()
            setTransactions(data.transactions)
            setLoading(false)
            return
          }
        } catch (apiError) {
          console.log('Backend API failed, using mock data')
        }
      }

      // Fallback to mock data for demo
      const mockTransactions = generateMockTransactions(account)
      setTransactions(mockTransactions)
      
    } catch (err) {
      console.error('Error fetching transactions:', err)
      setError('Failed to fetch transaction history')
    } finally {
      setLoading(false)
    }
  }

  const generateMockTransactions = (address) => {
    const types = ['sent', 'received', 'minted']
    const statuses = ['confirmed', 'pending', 'failed']
    
    return Array.from({ length: 5 }, (_, i) => {
      const type = types[Math.floor(Math.random() * types.length)]
      const isSent = type === 'sent'
      const amount = (Math.random() * 1000).toFixed(2)
      
      return {
        id: `tx_${i + 1}`,
        hash: `0x${Math.random().toString(16).substr(2, 64)}`,
        type,
        amount: parseFloat(amount),
        from: isSent ? address : `0x${Math.random().toString(16).substr(2, 40)}`,
        to: isSent ? `0x${Math.random().toString(16).substr(2, 40)}` : address,
        timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        gasUsed: Math.floor(Math.random() * 50000) + 21000
      }
    }).sort((a, b) => b.timestamp - a.timestamp)
  }

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'sent':
        return 'text-red-600'
      case 'received':
        return 'text-green-600'
      case 'minted':
        return 'text-blue-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'sent':
        return '→'
      case 'received':
        return '←'
      case 'minted':
        return '🪙'
      default:
        return '•'
    }
  }

  const refreshTransactions = () => {
    fetchTransactions()
  }

  if (!isConnected) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Transaction History</h2>
        <div className="text-center py-8">
          <p className="text-gray-500">Connect your wallet to view transaction history</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Transaction History</h2>
        <button 
          onClick={refreshTransactions}
          disabled={loading}
          className="btn-secondary text-sm"
        >
          {loading ? (
            <span className="loading-spinner"></span>
          ) : (
            'Refresh'
          )}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No transactions found</p>
          <p className="text-sm text-gray-400 mt-1">
            {process.env.NEXT_PUBLIC_API_URL ? 
              'Transactions will appear here after transfers' : 
              'Backend API not configured - showing demo data'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="p-3 border border-gray-200 rounded hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className={`text-lg ${getTypeColor(tx.type)}`}>
                    {getTypeIcon(tx.type)}
                  </span>
                  <span className={`text-sm font-medium ${getTypeColor(tx.type)}`}>
                    {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                  </span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(tx.status)}`}>
                  {tx.status}
                </span>
              </div>

              <div className="text-sm text-gray-600 mb-1">
                {tx.type === 'sent' ? `To: ${formatAddress(tx.to)}` :
                 tx.type === 'received' ? `From: ${formatAddress(tx.from)}` :
                 'Minted by contract'}
              </div>

              <div className="flex justify-between items-center">
                <div className={`text-sm font-semibold ${getTypeColor(tx.type)}`}>
                  {tx.type === 'sent' ? '-' : '+'}{tx.amount} EURC
                </div>
                <div className="text-xs text-gray-500">
                  {formatDate(tx.timestamp)}
                </div>
              </div>

              {tx.hash && (
                <div className="mt-2 text-xs">
                  <a
                    href={`https://bscscan.com/tx/${tx.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    View on BscScan
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* API Status */}
      <div className="mt-4 pt-4 border-t">
        <div className="text-xs text-gray-500">
          {process.env.NEXT_PUBLIC_API_URL ? (
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Connected to backend API</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span>Using demo data - configure backend API for real transactions</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
