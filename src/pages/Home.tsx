import { useState, useEffect } from 'react'
import { useFHE } from '../contexts/FHEContext'
import MemeCard from '../components/MemeCard'
import { getMemes, Meme } from '../services/memeService'
import './Home.css'

const Home = () => {
  const { provider, isInitialized } = useFHE()
  const [memes, setMemes] = useState<Meme[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMemes()
  }, [])

  const loadMemes = async () => {
    try {
      setLoading(true)
      const memeList = await getMemes()
      setMemes(memeList)
    } catch (error) {
      console.error('Failed to load memes:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!provider || !isInitialized) {
    return (
      <div className="home-container">
        <div className="welcome-card">
          <h2>Welcome to RateMyMeme!</h2>
          <p>Connect your wallet to start rating memes privately with FHE encryption.</p>
          <p className="subtitle">Your votes are encrypted and remain completely private.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="home-container">
        <div className="loading">Loading memes...</div>
      </div>
    )
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h2>All Memes</h2>
        <p>Vote for your favorite memes! All votes are encrypted with FHE.</p>
      </div>
      <div className="memes-grid">
        {memes.length === 0 ? (
          <div className="empty-state">
            <p>No memes yet. Be the first to create one!</p>
          </div>
        ) : (
          memes.map((meme) => (
            <MemeCard key={meme.id} meme={meme} onVote={loadMemes} />
          ))
        )}
      </div>
    </div>
  )
}

export default Home

