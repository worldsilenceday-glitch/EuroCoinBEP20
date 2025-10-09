import { useEffect, useState } from 'react'
import { ethers } from 'ethers'

export default function BalanceCard({ account, isConnected }) {
  const [balance, setBalance] = useState('0.0')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isConnected && account) {
      fetchBalance()
    } else {
      setBalance('0.0')
      setError('')
    }
  }, [account, isConnected])

  const fetchBalance = async () => {
    if (!account || !isConnected) return
    
    setLoading(true)
    setError('')
    
    try {
      // Try backend API first
      if (process.env.NEXT_PUBLIC_API_URL) {
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/balance?address=${account}`)
          
          if (response.ok) {
            const data = await response.json()
            setBalance(data.balance)
            setLoading(false)
            return
          }
        } catch (apiError) {
          console.log('Backend API failed, falling back to direct blockchain call')
        }
      }
      
      // Fallback to direct blockchain call
      const provider = new ethers.JsonRpcProvider(process.env.NEXT_PUBLIC_BSC_RPC_URL)
      const contractAddress = process.env.NEXT_PUBLIC_TOKEN_ADDRESS
      
      if (!contractAddress) {
        setError('Contract address not configured')
        setLoading(false)
        return
      }
      
      const abi = [
        "function balanceOf(address) view returns (uint256)",
        "function decimals() view returns (uint8)"
      ]
      
      const contract = new ethers.Contract(contractAddress, abi, provider)
      const [balanceRaw, decimals] = await Promise.all([
        contract.balanceOf(account),
        contract.decimals()
      ])
      
      const formattedBalance = ethers.formatUnits(balanceRaw, decimals)
      setBalance(formattedBalance)
      
    } catch (err) {
      console.error('Error fetching balance:', err)
      setError('Failed to fetch balance. Check contract address and network.')
    } finally {
      setLoading(false)
    }
  }

  const refreshBalance = () => {
    fetchBalance()
  }

  if (!isConnected) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Your EURC Balance</h2>
        <div className="text-center py-8">
          <p className="text-gray-500">Connect your wallet to view balance</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Your EURC Balance</h2>
        <button 
          onClick={refreshBalance}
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

      <div className="text-center py-6">
        <div className="text-4xl font-bold text-gray-800 mb-2">
          {loading ? (
            <span className="loading-spinner"></span>
          ) : (
            parseFloat(balance).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 6
            })
          )}
        </div>
        <div className="text-lg text-gray-600">EURC</div>
        
        {/* USD Value Estimate */}
        <div className="mt-2 text-sm text-gray-500">
          ≈ ${(parseFloat(balance) * 1.08).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })} USD
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Available</div>
            <div className="font-medium">{balance} EURC</div>
          </div>
          <div>
            <div className="text-gray-500">Network</div>
            <div className="font-medium">BSC</div>
          </div>
        </div>
      </div>

      {/* Connection Status */}
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-700">Connected to:</span>
          <span className="font-mono text-blue-800">
            {account.slice(0, 8)}...{account.slice(-6)}
          </span>
        </div>
      </div>
    </div>
  )
}
