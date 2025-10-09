'use client'

import { useState, useEffect } from 'react'
import { FileText, Shield, Users, Zap } from 'lucide-react'

export default function ContractInfo() {
  const [contractInfo, setContractInfo] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchContractInfo = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'}/api/v1/contract`)
        if (response.ok) {
          const data = await response.json()
          setContractInfo(data.data)
        }
      } catch (error) {
        console.error('Failed to fetch contract info:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchContractInfo()
  }, [])

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 card-hover">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
          <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Contract Info
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            EuroCoin BEP-20 Token
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Contract Details */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">Security</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">BEP-20 Compliant</div>
          </div>
          
          <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <Users className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
            <div className="text-sm text-green-600 dark:text-green-400 font-medium">Supply</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">1B EURC</div>
          </div>
        </div>

        {/* Contract Status */}
        {contractInfo && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Status</span>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                contractInfo.paused 
                  ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
                  : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
              }`}>
                {contractInfo.paused ? 'Paused' : 'Active'}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Total Supply</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {contractInfo.totalSupply?.formatted || '--'} EURC
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Decimals</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {contractInfo.decimals || '18'}
              </span>
            </div>
          </div>
        )}

        {/* Features */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
            Features
          </h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm">
              <Zap className="w-4 h-4 text-green-500" />
              <span className="text-gray-600 dark:text-gray-400">Mintable (Owner Only)</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Zap className="w-4 h-4 text-green-500" />
              <span className="text-gray-600 dark:text-gray-400">Burnable</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Zap className="w-4 h-4 text-green-500" />
              <span className="text-gray-600 dark:text-gray-400">Pausable</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Zap className="w-4 h-4 text-green-500" />
              <span className="text-gray-600 dark:text-gray-400">OpenZeppelin v5</span>
            </div>
          </div>
        </div>

        {/* Contract Address */}
        {contractInfo && (
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
              Contract Address
            </h4>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <code className="text-xs text-gray-600 dark:text-gray-400 break-all font-mono">
                {contractInfo.contractAddress || 'Not deployed'}
              </code>
            </div>
          </div>
        )}

        {/* Network Info */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Network</span>
            <span className="font-medium text-gray-900 dark:text-white">BSC Testnet</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-gray-500 dark:text-gray-400">Chain ID</span>
            <span className="font-medium text-gray-900 dark:text-white">97</span>
          </div>
        </div>
      </div>
    </div>
  )
}
