import { useState } from 'react'
import { ethers } from 'ethers'

export default function TransferForm({ account, isConnected }) {
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const validateInputs = () => {
    setError('')
    setSuccess('')

    if (!to) {
      setError('Please enter recipient address')
      return false
    }

    if (!ethers.isAddress(to)) {
      setError('Please enter a valid Ethereum address')
      return false
    }

    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount')
      return false
    }

    return true
  }

  const handleTransfer = async (e) => {
    e.preventDefault()
    
    if (!validateInputs()) return
    if (!isConnected || !account) {
      setError('Please connect your wallet first')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Try backend API first
      if (process.env.NEXT_PUBLIC_API_URL) {
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/transfer`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              to: to,
              amount: parseFloat(amount)
            })
          })
          
          if (response.ok) {
            const data = await response.json()
            if (data.success) {
              setSuccess(`Transfer successful! Transaction: ${data.txHash}`)
              setTo('')
              setAmount('')
              setLoading(false)
              return
            } else {
              throw new Error(data.error || 'Transfer failed')
            }
          } else {
            const errorData = await response.json()
            throw new Error(errorData.error || 'Backend API error')
          }
        } catch (apiError) {
          console.log('Backend API failed, falling back to direct blockchain call')
        }
      }

      // Fallback to direct blockchain call
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const contractAddress = process.env.NEXT_PUBLIC_TOKEN_ADDRESS
      
      if (!contractAddress) {
        setError('Contract address not configured')
        setLoading(false)
        return
      }

      const abi = [
        "function transfer(address to, uint256 amount) returns (bool)",
        "function decimals() view returns (uint8)"
      ]

      const contract = new ethers.Contract(contractAddress, abi, signer)
      const decimals = await contract.decimals()
      const amountInWei = ethers.parseUnits(amount, decimals)

      // Estimate gas first
      try {
        const gasEstimate = await contract.transfer.estimateGas(to, amountInWei)
        console.log('Gas estimate:', gasEstimate.toString())
      } catch (gasError) {
        console.error('Gas estimation failed:', gasError)
        setError('Transfer failed: Insufficient balance or invalid parameters')
        setLoading(false)
        return
      }

      // Execute transfer
      const tx = await contract.transfer(to, amountInWei)
      setSuccess(`Transaction submitted! Hash: ${tx.hash}`)
      
      // Wait for confirmation
      const receipt = await tx.wait()
      setSuccess(`Transfer confirmed! Transaction: ${receipt.hash}`)
      
      // Clear form
      setTo('')
      setAmount('')

    } catch (err) {
      console.error('Transfer error:', err)
      
      if (err.info && err.info.error) {
        setError(`Transfer failed: ${err.info.error.message}`)
      } else if (err.reason) {
        setError(`Transfer failed: ${err.reason}`)
      } else if (err.message) {
        setError(`Transfer failed: ${err.message}`)
      } else {
        setError('Transfer failed. Please check your balance and try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleMaxAmount = async () => {
    if (!account || !isConnected) return
    
    try {
      const provider = new ethers.JsonRpcProvider(process.env.NEXT_PUBLIC_BSC_RPC_URL)
      const contractAddress = process.env.NEXT_PUBLIC_TOKEN_ADDRESS
      
      if (!contractAddress) {
        setError('Contract address not configured')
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
      setAmount(formattedBalance)
    } catch (err) {
      console.error('Error fetching max amount:', err)
      setError('Failed to fetch balance')
    }
  }

  if (!isConnected) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Send EURC</h2>
        <div className="text-center py-8">
          <p className="text-gray-500">Connect your wallet to send tokens</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Send EURC</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-100 border border-green-300 text-green-700 rounded">
          {success}
        </div>
      )}

      <form onSubmit={handleTransfer}>
        <div className="space-y-4">
          {/* Recipient Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Recipient Address
            </label>
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6"
              className="input-field"
              disabled={loading}
            />
          </div>

          {/* Amount */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">
                Amount
              </label>
              <button
                type="button"
                onClick={handleMaxAmount}
                className="text-sm text-blue-600 hover:text-blue-800"
                disabled={loading}
              >
                Use Max
              </button>
            </div>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                step="0.000001"
                min="0.000001"
                className="input-field pr-16"
                disabled={loading}
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <span className="text-gray-500 text-sm">EURC</span>
              </div>
            </div>
          </div>

          {/* Transaction Details */}
          <div className="bg-gray-50 p-3 rounded border">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Transaction Details</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Network Fee</span>
                <span className="text-gray-800">~0.0002 - 0.001 BNB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total</span>
                <span className="font-medium">{amount || '0'} EURC + gas</span>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
            <p className="text-sm text-yellow-700">
              <strong>Security Notice:</strong> Always verify the recipient address. 
              Transactions cannot be reversed once confirmed.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !to || !amount}
            className="w-full btn-primary disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="loading-spinner mr-2"></span>
                Processing...
              </>
            ) : (
              `Send ${amount || '0'} EURC`
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
