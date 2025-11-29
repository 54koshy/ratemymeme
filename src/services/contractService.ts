import { BrowserProvider, Contract } from 'ethers'
import { RateMyMemeABI } from '../contracts/RateMyMemeABI'

// Contract address (deploy this contract first)
// Trim whitespace and newlines from environment variable
const CONTRACT_ADDRESS = (import.meta.env.VITE_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000')
  .trim()
  .replace(/\r\n/g, '')
  .replace(/\n/g, '')
  .replace(/\r/g, '')

export const getContract = async (provider?: BrowserProvider): Promise<Contract | null> => {
  // Check if contract address is set
  if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000') {
    console.warn('Contract address not set. Please deploy the contract first.')
    console.warn('Current address:', CONTRACT_ADDRESS)
    return null
  }

  if (!provider && typeof window.ethereum !== 'undefined') {
    const { BrowserProvider } = await import('ethers')
    provider = new BrowserProvider(window.ethereum)
  }
  
  if (!provider) {
    console.warn('Provider not available')
    return null
  }
  
  try {
    // Check network
    const network = await provider.getNetwork()
    console.log('Connected to network:', network.name, 'Chain ID:', network.chainId)
    
    const signer = await provider.getSigner()
    const address = await signer.getAddress()
    console.log('Signer address:', address)
    
    const contract = new Contract(CONTRACT_ADDRESS, RateMyMemeABI, signer)
    console.log('Contract instance created at:', CONTRACT_ADDRESS)
    
    return contract
  } catch (error) {
    console.error('Error creating contract instance:', error)
    return null
  }
}
