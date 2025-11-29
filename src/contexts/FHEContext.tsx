import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { BrowserProvider } from 'ethers'

interface FHEContextType {
  provider: BrowserProvider | null
  isInitialized: boolean
  connectWallet: () => Promise<void>
  encryptVote: (vote: number) => Promise<string | null>
}

const FHEContext = createContext<FHEContextType | undefined>(undefined)

export const useFHE = () => {
  const context = useContext(FHEContext)
  if (!context) {
    throw new Error('useFHE must be used within FHEProvider')
  }
  return context
}

interface FHEProviderProps {
  children: ReactNode
}

export const FHEProvider: React.FC<FHEProviderProps> = ({ children }) => {
  const [provider, setProvider] = useState<BrowserProvider | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Initialize when provider is available
    const initialize = async () => {
      if (provider && window.ethereum) {
        try {
          // For now, mark as initialized without FHE
          // FHE can be added later when needed
          setIsInitialized(true)
        } catch (error) {
          console.error('Failed to initialize:', error)
        }
      }
    }

    initialize()
  }, [provider])

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        // Request account access
        await window.ethereum.request({ method: 'eth_requestAccounts' })
        const newProvider = new BrowserProvider(window.ethereum)
        
        // Check network
        const network = await newProvider.getNetwork()
        const sepoliaChainId = 11155111n
        
        if (network.chainId !== sepoliaChainId) {
          // Try to switch to Sepolia
          try {
            await window.ethereum.request({
              method: 'wallet_switchEthereumChain',
              params: [{ chainId: '0xaa36a7' }], // Sepolia chain ID in hex
            })
          } catch (switchError: any) {
            // If chain doesn't exist, add it
            if (switchError.code === 4902) {
              await window.ethereum.request({
                method: 'wallet_addEthereumChain',
                params: [{
                  chainId: '0xaa36a7',
                  chainName: 'Sepolia',
                  nativeCurrency: {
                    name: 'ETH',
                    symbol: 'ETH',
                    decimals: 18
                  },
                  rpcUrls: ['https://sepolia.drpc.org'],
                  blockExplorerUrls: ['https://sepolia.etherscan.io']
                }]
              })
            } else {
              throw switchError
            }
          }
        }
        
        setProvider(newProvider)
      } catch (error: any) {
        console.error('Failed to connect wallet:', error)
        if (error.code === 4001) {
          alert('Please connect your wallet to continue.')
        } else {
          alert(`Failed to connect wallet: ${error.message || 'Please make sure MetaMask is installed.'}`)
        }
      }
    } else {
      alert('Please install MetaMask to use this application!')
    }
  }

  const encryptVote = async (vote: number): Promise<string | null> => {
    // For now, return vote as string identifier
    // In future, this can be encrypted with FHE
    return vote === 1 ? 'like' : 'dislike'
  }

  return (
    <FHEContext.Provider
      value={{
        provider,
        isInitialized,
        connectWallet,
        encryptVote,
      }}
    >
      {children}
    </FHEContext.Provider>
  )
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any
  }
}

