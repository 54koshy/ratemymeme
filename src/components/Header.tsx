import { Link, useLocation } from 'react-router-dom'
import { useFHE } from '../contexts/FHEContext'
import './Header.css'

const Header = () => {
  const { provider, connectWallet, isInitialized } = useFHE()
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>RateMyMeme</h1>
        </Link>
        <nav className="nav">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/create" 
            className={`nav-link ${isActive('/create') ? 'active' : ''}`}
          >
            Create Meme
          </Link>
          <Link 
            to="/leaderboard" 
            className={`nav-link ${isActive('/leaderboard') ? 'active' : ''}`}
          >
            Leaderboard
          </Link>
        </nav>
        <div className="wallet-section">
          {provider && isInitialized ? (
            <div className="wallet-connected">
              <span className="status-dot"></span>
              <span>Connected</span>
            </div>
          ) : (
            <button onClick={connectWallet} className="connect-button">
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header

