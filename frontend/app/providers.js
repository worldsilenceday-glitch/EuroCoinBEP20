'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'

// Create context for theme and wallet
const AppContext = createContext()

export function Providers({ children }) {
  const [theme, setTheme] = useState('light')
  const [isConnected, setIsConnected] = useState(false)
  const [account, setAccount] = useState('')
  const [balance, setBalance] = useState('0')

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('eurocoin-theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
  }, [])

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('eurocoin-theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  // Connect wallet function
  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        })
        setAccount(accounts[0])
        setIsConnected(true)
        
        // Get initial balance
        await updateBalance(accounts[0])
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
          if (accounts.length === 0) {
            setIsConnected(false)
            setAccount('')
            setBalance('0')
          } else {
            setAccount(accounts[0])
            updateBalance(accounts[0])
          }
        })
        
        // Listen for chain changes
        window.ethereum.on('chainChanged', () => {
          window.location.reload()
        })
        
      } catch (error) {
        console.error('Failed to connect wallet:', error)
      }
    } else {
      alert('Please install MetaMask!')
    }
  }

  // Update balance function
  const updateBalance = async (walletAddress) => {
    try {
      // This would typically call your backend API
      // For now, we'll use a placeholder
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'}/api/v1/balance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ address: walletAddress })
      })
      
      if (response.ok) {
        const data = await response.json()
        setBalance(data.data.formatted)
      }
    } catch (error) {
      console.error('Failed to update balance:', error)
    }
  }

  const value = {
    theme,
    toggleTheme,
    isConnected,
    account,
    balance,
    connectWallet,
    updateBalance
  }

  return (
    <AppContext.Provider value={value}>
      {children}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: theme === 'dark' ? '#1f2937' : '#fff',
            color: theme === 'dark' ? '#fff' : '#000',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: theme === 'dark' ? '#1f2937' : '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: theme === 'dark' ? '#1f2937' : '#fff',
            },
          },
        }}
      />
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within a Providers')
  }
  return context
}
