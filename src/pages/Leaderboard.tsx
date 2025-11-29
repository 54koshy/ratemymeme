import { useState, useEffect } from 'react'
import { getMemes, Meme } from '../services/memeService'
import './Leaderboard.css'

const Leaderboard = () => {
  const [memes, setMemes] = useState<Meme[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLeaderboard()
  }, [])

  const loadLeaderboard = async () => {
    try {
      setLoading(true)
      const memeList = await getMemes()
      // Sort by rating (descending)
      const sorted = memeList.sort((a, b) => b.rating - a.rating)
      setMemes(sorted)
    } catch (error) {
      console.error('Failed to load leaderboard:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="leaderboard-container">
        <div className="loading">Loading leaderboard...</div>
      </div>
    )
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h2>Leaderboard</h2>
        <p>Top rated memes based on encrypted FHE votes</p>
      </div>
      <div className="leaderboard-list">
        {memes.length === 0 ? (
          <div className="empty-state">
            <p>No memes yet. Be the first to create one!</p>
          </div>
        ) : (
          memes.map((meme, index) => (
            <div key={meme.id} className="leaderboard-item">
              <div className="rank-badge">
                {index === 0 && '1st'}
                {index === 1 && '2nd'}
                {index === 2 && '3rd'}
                {index > 2 && `#${index + 1}`}
              </div>
              <div className="leaderboard-image">
                <img src={meme.imageUrl} alt={meme.title} />
              </div>
              <div className="leaderboard-info">
                <h3>{meme.title}</h3>
                <p className="author">by {meme.author}</p>
                <div className="leaderboard-stats">
                  <div className="stat-item">
                    <span className="stat-label">Rating:</span>
                    <span className="stat-value">{meme.rating > 0 ? '+' : ''}{meme.rating}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Votes:</span>
                    <span className="stat-value">{meme.voteCount}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Leaderboard

