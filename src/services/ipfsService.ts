// IPFS service for storing meme images
// Compress image and convert to data URL

const compressImage = (file: File, maxWidth: number = 400, maxHeight: number = 400, quality: number = 0.5): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        // Calculate new dimensions
        let width = img.width
        let height = img.height
        
        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = (height * maxWidth) / width
            width = maxWidth
          } else {
            width = (width * maxHeight) / height
            height = maxHeight
          }
        }
        
        // Create canvas and compress
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        
        if (!ctx) {
          reject(new Error('Failed to get canvas context'))
          return
        }
        
        // Use lower quality settings for better compression
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'low'
        ctx.drawImage(img, 0, 0, width, height)
        
        // Convert to data URL with aggressive compression
        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        resolve(dataUrl)
      }
      img.onerror = () => reject(new Error('Failed to load image'))
      img.src = e.target?.result as string
    }
    reader.onerror = () => reject(new Error('Failed to read image file'))
    reader.readAsDataURL(file)
  })
}

export const uploadToIPFS = async (file: File): Promise<string> => {
  try {
    console.log('Compressing image...', { name: file.name, size: file.size })
    
    // Start with aggressive compression: 400x400, quality 0.5
    let compressedDataUrl = await compressImage(file, 400, 400, 0.5)
    
    console.log('Image compressed (first pass):', { 
      originalSize: file.size, 
      compressedSize: compressedDataUrl.length,
      reduction: `${Math.round((1 - compressedDataUrl.length / (file.size || 1)) * 100)}%`
    })
    
    // If still too large, compress even more aggressively
    if (compressedDataUrl.length > 30000) {
      console.log('Image still too large, applying more aggressive compression...')
      compressedDataUrl = await compressImage(file, 300, 300, 0.4)
      console.log('Image compressed (second pass):', { 
        compressedSize: compressedDataUrl.length
      })
    }
    
    // Final check - if still too large, compress to minimum
    if (compressedDataUrl.length > 30000) {
      console.log('Image still too large, applying maximum compression...')
      compressedDataUrl = await compressImage(file, 250, 250, 0.3)
      console.log('Image compressed (final pass):', { 
        compressedSize: compressedDataUrl.length
      })
    }
    
    return compressedDataUrl
  } catch (error) {
    console.error('Error processing image:', error)
    throw new Error(`Failed to process image: ${error}`)
  }
}

