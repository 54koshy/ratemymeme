import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { FHEProvider } from './contexts/FHEContext'
import Header from './components/Header'
import Home from './pages/Home'
import CreateMeme from './pages/CreateMeme'
import Leaderboard from './pages/Leaderboard'
import './App.css'

function App() {
  return (
    <FHEProvider>
      <Router>
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/create" element={<CreateMeme />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
            </Routes>
          </main>
        </div>
      </Router>
    </FHEProvider>
  )
}

export default App


