import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFHE } from '../contexts/FHEContext'
import { createMeme } from '../services/memeService'
import './CreateMeme.css'

const CreateMeme = () => {
  const { provider, isInitialized } = useFHE()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!provider || !isInitialized) {
      alert('Please connect your wallet first!')
      return
    }

    if (!title || !imageFile) {
      alert('Please fill in all fields')
      return
    }

    try {
      setUploading(true)
      await createMeme(title, imageFile, provider)
      alert('Meme created successfully!')
      navigate('/')
    } catch (error: any) {
      console.error('Failed to create meme:', error)
      const errorMessage = error?.message || 'Failed to create meme. Please try again.'
      alert(errorMessage)
    } finally {
      setUploading(false)
    }
  }

  if (!provider || !isInitialized) {
    return (
      <div className="create-container">
        <div className="create-card">
          <h2>Create a Meme</h2>
          <p>Please connect your wallet to create a meme.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="create-container">
      <div className="create-card">
        <h2>Create Your Meme</h2>
        <p className="subtitle">Upload your meme and let the community rate it privately!</p>
        
        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-group">
            <label htmlFor="title">Meme Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a catchy title..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Meme Image</label>
            <div className="image-upload-area">
              {imagePreview ? (
                <div className="image-preview-container">
                  <img src={imagePreview} alt="Preview" className="image-preview" />
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null)
                      setImagePreview(null)
                    }}
                    className="remove-image-button"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <label htmlFor="image" className="upload-label">
                  <span>Click to upload or drag and drop</span>
                  <input
                    type="file"
                    id="image"
                    accept="image/*"
                    onChange={handleImageChange}
                    required
                    style={{ display: 'none' }}
                  />
                </label>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={uploading || !title || !imageFile}
            className="submit-button"
          >
            {uploading ? 'Creating...' : 'Create Meme'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateMeme

