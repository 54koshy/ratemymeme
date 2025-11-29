import { BrowserProvider } from 'ethers'
import { uploadToIPFS } from './ipfsService'
import { getContract } from './contractService'

export interface Meme {
  id: string
  title: string
  imageUrl: string
  author: string
  rating: number
  voteCount: number
  createdAt: number
}

// Mock data for fallback
let mockMemes: Meme[] = []

const parseMeme = (memeId: string, contractData: any): Meme => {
  return {
    id: memeId,
    title: contractData.title,
    imageUrl: contractData.imageUrl,
    author: contractData.author,
    rating: Number(contractData.rating),
    voteCount: Number(contractData.voteCount),
    createdAt: Number(contractData.createdAt) * 1000, // Convert to milliseconds
  }
}

export const getMemes = async (): Promise<Meme[]> => {
  try {
    const contract = await getContract()
    if (!contract) {
      console.warn('Contract not available, using mock data')
      return mockMemes
    }

    // Get all meme IDs
    const memeIds = await contract.getAllMemeIds()
    
    // Fetch each meme
    const memePromises = memeIds.map(async (id: bigint) => {
      const memeData = await contract.getMeme(id)
      return parseMeme(id.toString(), memeData)
    })

    const memes = await Promise.all(memePromises)
    return memes
  } catch (error) {
    console.error('Error fetching memes:', error)
    // Return mock data as fallback
    return mockMemes
  }
}

export const createMeme = async (
  title: string,
  imageFile: File,
  provider: BrowserProvider
): Promise<void> => {
  try {
    console.log('Starting meme creation...')
    
    // Check network
    const network = await provider.getNetwork()
    const expectedChainId = 11155111n // Sepolia
    if (network.chainId !== expectedChainId) {
      throw new Error(`Please switch to Sepolia network. Current network: ${network.name} (Chain ID: ${network.chainId})`)
    }

    // Upload image to IPFS (or use data URL for now)
    console.log('Uploading image...')
    const imageUrl = await uploadToIPFS(imageFile)
    console.log('Image uploaded:', imageUrl)
    
    // Get contract instance
    console.log('Getting contract instance...')
    const contract = await getContract(provider)
    if (!contract) {
      throw new Error('Contract not available. Please check VITE_CONTRACT_ADDRESS environment variable.')
    }

    // Clean and validate parameters
    const cleanTitle = title.trim().replace(/\r\n/g, '').replace(/\n/g, '').replace(/\r/g, '')
    const cleanImageUrl = imageUrl.trim().replace(/\r\n/g, '').replace(/\n/g, '').replace(/\r/g, '')
    
    if (!cleanTitle || cleanTitle.length === 0) {
      throw new Error('Title cannot be empty')
    }
    
    if (!cleanImageUrl || cleanImageUrl.length === 0) {
      throw new Error('Image URL cannot be empty')
    }

    console.log('Calling createMeme on contract...')
    console.log('Parameters:', { 
      title: cleanTitle, 
      imageUrlLength: cleanImageUrl.length,
      imageUrlPreview: cleanImageUrl.substring(0, 100) + '...' 
    })
    
    // Check if imageUrl is too long (Ethereum string limit is very high, but we'll warn if > 50KB)
    if (imageUrl.length > 50000) {
      console.warn('Image URL is very long:', imageUrl.length, 'characters')
      // Still try to send, but warn user
    }
    
    // Estimate gas first - use much higher default for large strings
    let gasLimit: bigint = 3000000n // Increased default gas limit (3M)
    try {
      const estimatedGas = await contract.createMeme.estimateGas(cleanTitle, cleanImageUrl)
      // Add 50% buffer to be safe
      gasLimit = estimatedGas * 150n / 100n
      console.log('Gas estimate:', estimatedGas.toString(), 'Using:', gasLimit.toString())
      
      // Ensure minimum of 2M gas
      if (gasLimit < 2000000n) {
        gasLimit = 2000000n
        console.log('Gas limit too low, using minimum 2M')
      }
    } catch (gasError: any) {
      console.warn('Gas estimation failed, using default 3M:', gasError.message)
      // If estimation fails, use high default (3M)
    }
    
    // Call smart contract - ensure we pass clean strings
    console.log('Sending transaction...')
    const tx = await contract.createMeme(cleanTitle, cleanImageUrl, {
      gasLimit: gasLimit
    })
    
    console.log('Transaction sent, hash:', tx.hash)
    console.log('Waiting for confirmation...')
    const receipt = await tx.wait()
    
    if (!receipt) {
      throw new Error('Transaction failed - no receipt')
    }
    
    if (receipt.status === 0) {
      throw new Error('Transaction failed - status is 0')
    }
    
    console.log('Meme created successfully!', {
      hash: tx.hash,
      blockNumber: receipt.blockNumber
    })
  } catch (error: any) {
    console.error('Error creating meme:', error)
    
    // Provide user-friendly error messages
    if (error.code === 'ACTION_REJECTED') {
      throw new Error('Transaction was rejected. Please try again.')
    } else if (error.code === 'INSUFFICIENT_FUNDS') {
      throw new Error('Insufficient funds. Please add Sepolia ETH to your wallet.')
    } else if (error.message?.includes('network')) {
      throw error
    } else if (error.message?.includes('Contract not available')) {
      throw error
    } else {
      throw new Error(`Failed to create meme: ${error.message || error.toString()}`)
    }
  }
}

export const voteOnMeme = async (
  memeId: string,
  encryptedVote: string,
  provider: BrowserProvider
): Promise<void> => {
  try {
    // Get contract instance
    const contract = await getContract(provider)
    if (!contract) {
      throw new Error('Contract not available')
    }

    // For now, use direct vote value (1 or -1) since contract accepts int256
    // In future, this can be encrypted with FHE
    const voteValue = encryptedVote.includes('like') ? 1 : -1

    // Call smart contract with vote value
    const tx = await contract.vote(memeId, voteValue)
    await tx.wait()
    
    console.log('Vote submitted successfully:', tx.hash)
  } catch (error) {
    console.error('Error voting on meme:', error)
    throw error
  }
}

