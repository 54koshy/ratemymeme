import { useState } from 'react'
import { useFHE } from '../contexts/FHEContext'
import { voteOnMeme, Meme } from '../services/memeService'
import './MemeCard.css'

interface MemeCardProps {
  meme: Meme
  onVote: () => void
}

const MemeCard = ({ meme, onVote }: MemeCardProps) => {
  const { provider, encryptVote, isInitialized } = useFHE()
  const [voting, setVoting] = useState(false)
  const [hasVoted, setHasVoted] = useState(false)

  const handleVote = async (voteType: 'like' | 'dislike') => {
    if (!provider || !isInitialized || voting) return

    try {
      setVoting(true)
      const voteValue = voteType === 'like' ? 1 : -1
      const encryptedVote = await encryptVote(voteValue)
      
      if (!encryptedVote) {
        throw new Error('Failed to encrypt vote')
      }

      await voteOnMeme(meme.id, encryptedVote, provider)
      setHasVoted(true)
      onVote()
    } catch (error) {
      console.error('Failed to vote:', error)
      alert('Failed to submit vote. Please try again.')
    } finally {
      setVoting(false)
    }
  }

  return (
    <div className="meme-card">
      <div className="meme-image-container">
        <img src={meme.imageUrl} alt={meme.title} className="meme-image" />
      </div>
      <div className="meme-content">
        <h3 className="meme-title">{meme.title}</h3>
        <p className="meme-author">by {meme.author}</p>
        <div className="meme-stats">
          <div className="stat">
            <span className="stat-label">Rating:</span>
            <span className="stat-value">{meme.rating > 0 ? '+' : ''}{meme.rating}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Votes:</span>
            <span className="stat-value">{meme.voteCount}</span>
          </div>
        </div>
        <div className="vote-buttons">
          <button
            onClick={() => handleVote('like')}
            disabled={voting || hasVoted}
            className="vote-button like-button"
          >
            {voting ? '...' : 'Like'}
          </button>
          <button
            onClick={() => handleVote('dislike')}
            disabled={voting || hasVoted}
            className="vote-button dislike-button"
          >
            {voting ? '...' : 'Dislike'}
          </button>
        </div>
        {hasVoted && (
          <div className="vote-confirmation">
            <span>Your encrypted vote has been submitted!</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default MemeCard

