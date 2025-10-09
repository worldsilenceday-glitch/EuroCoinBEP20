import { useState, useEffect } from 'react'
import BalanceCard from '../components/BalanceCard'
import TransferForm from '../components/TransferForm'
import TransactionHistory from '../components/TransactionHistory'

export default function Home() {
  const [isConnected, setIsConnected] = useState(false)
  const [account, setAccount] = useState('')
  const [network, setNetwork] = useState('')

  useEffect(() => {
    checkWalletConnection()
  }, [])

  const checkWalletConnection = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' })
        if (accounts.length > 0) {
          setAccount(accounts[0])
          setIsConnected(true)
          getNetwork()
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error)
      }
    }
  }

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
        setAccount(accounts[0])
        setIsConnected(true)
        getNetwork()
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
          if (accounts.length === 0) {
            setIsConnected(false)
            setAccount('')
          } else {
            setAccount(accounts[0])
          }
        })

        // Listen for chain changes
        window.ethereum.on('chainChanged', () => {
          window.location.reload()
        })
      } catch (error) {
        console.error('Error connecting wallet:', error)
      }
    } else {
      alert('Please install MetaMask!')
    }
  }

  const getNetwork = async () => {
    if (typeof window.ethereum !== 'undefined') {
      const chainId = await window.ethereum.request({ method: 'eth_chainId' })
      switch (chainId) {
        case '0x1':
          setNetwork('Ethereum Mainnet')
          break
        case '0x38':
          setNetwork('BSC Mainnet')
          break
        case '0x61':
          setNetwork('BSC Testnet')
          break
        default:
          setNetwork('Unknown Network')
      }
    }
  }

  const formatAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">EuroCoin Dashboard</h1>
          <p className="text-gray-600">Manage your EURC tokens on Binance Smart Chain</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {network && (
            <div className="text-sm text-gray-600">
              Network: <span className="font-medium">{network}</span>
            </div>
          )}
          
          {isConnected ? (
            <div className="flex items-center space-x-3">
              <div className="wallet-connected px-3 py-1 rounded-full text-sm">
                {formatAddress(account)}
              </div>
              <button 
                onClick={() => setIsConnected(false)}
                className="btn-secondary text-sm"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button 
              onClick={connectWallet}
              className="btn-primary"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <BalanceCard account={account} isConnected={isConnected} />
          <TransferForm account={account} isConnected={isConnected} />
        </div>
        
        {/* Right Column */}
        <div className="lg:col-span-1">
          <TransactionHistory account={account} isConnected={isConnected} />
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-8 card">
        <h3 className="text-lg font-semibold mb-4">About EuroCoin</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">Token Info</h4>
            <p>Symbol: EURC</p>
            <p>Decimals: 18</p>
            <p>Network: BSC</p>
          </div>
          <div>
            <h4 className="font-medium mb-2">Features</h4>
            <p>• BEP-20 Compliant</p>
            <p>• Secure Transfers</p>
            <p>• Real-time Balance</p>
          </div>
          <div>
            <h4 className="font-medium mb-2">Support</h4>
            <p>Backend API: {process.env.NEXT_PUBLIC_API_URL || 'Not configured'}</p>
            <p>Contract: {process.env.NEXT_PUBLIC_TOKEN_ADDRESS ? 'Deployed' : 'Not deployed'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
