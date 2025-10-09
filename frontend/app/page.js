'use client'

import { useState, useEffect } from 'react'
import { useApp } from './providers'
import Header from '../components/Header'
import BalanceCard from '../components/BalanceCard'
import TransferForm from '../components/TransferForm'
import TransactionHistory from '../components/TransactionHistory'
import ContractInfo from '../components/ContractInfo'
import { Wallet, Send, History, Info } from 'lucide-react'

export default function Dashboard() {
  const { isConnected, account, connectWallet } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  // Auto-connect wallet if previously connected
  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      window.ethereum.request({ method: 'eth_accounts' })
        .then(accounts => {
          if (accounts.length > 0) {
            connectWallet()
          }
        })
        .catch(console.error)
    }
  }, [connectWallet])

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Wallet },
    { id: 'transfer', label: 'Transfer', icon: Send },
    { id: 'history', label: 'History', icon: History },
    { id: 'contract', label: 'Contract', icon: Info },
  ]

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Wallet className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to EuroCoin Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
              Connect your wallet to start managing your EuroCoin BEP-20 tokens. 
              View balances, transfer tokens, and track your transaction history.
            </p>
            <button
              onClick={connectWallet}
              className="btn-primary bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Connect Wallet
            </button>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              Make sure you have MetaMask installed and are connected to BSC Network
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Account Info */}
        <div className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm card-hover">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Connected Wallet
              </h2>
              <p className="text-gray-600 dark:text-gray-400 font-mono text-sm mt-1">
                {account}
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Connected
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-2" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Balance & Contract Info */}
          <div className="lg:col-span-1 space-y-6">
            <BalanceCard />
            <ContractInfo />
          </div>

          {/* Right Column - Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 card-hover">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setActiveTab('transfer')}
                      className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    >
                      <Send className="w-6 h-6 text-gray-400 mr-3" />
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        Send Tokens
                      </span>
                    </button>
                    <button
                      onClick={() => setActiveTab('history')}
                      className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
                    >
                      <History className="w-6 h-6 text-gray-400 mr-3" />
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        View History
                      </span>
                    </button>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">EuroCoin Features</h3>
                  <ul className="space-y-2 text-blue-100">
                    <li>• BEP-20 compliant token on Binance Smart Chain</li>
                    <li>• Secure transfers with gas fee optimization</li>
                    <li>• Real-time balance tracking</li>
                    <li>• Transaction history monitoring</li>
                    <li>• Mobile-responsive design</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'transfer' && <TransferForm />}
            {activeTab === 'history' && <TransactionHistory />}
            {activeTab === 'contract' && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 card-hover">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Contract Details
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Detailed contract information and advanced features will be displayed here.
                  This includes contract owner, pause status, and administrative functions.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
