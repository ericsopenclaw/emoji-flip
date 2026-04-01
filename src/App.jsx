import { useState, useEffect, useCallback } from 'react'
import './App.css'

const EMOJIS = [
  '🎉', '🔥', '⚡', '🌈', '🦄', '🍕', '🎸', '🚀', '💎', '🌊',
  '🦋', '🍦', '🎭', '🌺', '🦊', '🍄', '🎯', '🌙', '⭐', '🎪',
  '🦁', '🐬', '🦅', '🌸', '🍉', '🎨', '🦚', '🌴', '🍓', '🎠',
  '🐉', '🦩', '🌻', '🍋', '🎋', '🦜', '🌋', '🍀', '🎡', '🎀',
  '💫', '🌟', '✨', '🎆', '🎇', '🧨', '🎊', '🎃', '🎄', '🎁',
  '🏆', '🎮', '🕹️', '🎲', '🎰', '🎳', '🎯', '🃏', '🀄', '🎴',
]

function getRandomEmoji(exclude) {
  const filtered = EMOJIS.filter(e => e !== exclude)
  return filtered[Math.floor(Math.random() * filtered.length)]
}

export default function App() {
  const [currentEmoji, setCurrentEmoji] = useState(() => getRandomEmoji(null))
  const [history, setHistory] = useState([])
  const [flips, setFlips] = useState(0)
  const [streak, setStreak] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [lastFlipTime, setLastFlipTime] = useState(null)

  const flip = useCallback(() => {
    if (animating) return

    const now = Date.now()
    const isStreaking = lastFlipTime && (now - lastFlipTime) < 2000

    setAnimating(true)

    setTimeout(() => {
      const next = getRandomEmoji(currentEmoji)
      setHistory(prev => [currentEmoji, ...prev].slice(0, 10))
      setCurrentEmoji(next)
      setFlips(f => f + 1)
      setStreak(s => isStreaking ? s + 1 : 1)
      setLastFlipTime(now)
      setAnimating(false)
    }, 300)
  }, [animating, currentEmoji, lastFlipTime])

  useEffect(() => {
    const handler = (e) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault()
        flip()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [flip])

  const isHot = streak >= 3

  return (
    <div className="app">
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <header className="header">
        <h1 className="title">Emoji Flip</h1>
        <p className="subtitle">Click the emoji or press <kbd>Space</kbd> to flip</p>
      </header>

      <main className="main">
        <button className="stage" onClick={flip} aria-label="Flip emoji">
          <div className={`emoji-display ${animating ? 'flipping' : ''}`}>
            {currentEmoji}
          </div>
          <div className={`pulse-ring ${isHot ? 'hot' : ''}`} />
        </button>

        <button className="flip-btn" onClick={flip} disabled={animating}>
          <span>🔀</span>
          Flip!
        </button>

        <div className="stats">
          <div className="stat-card">
            <span className="stat-value">{flips}</span>
            <span className="stat-label">Total Flips</span>
          </div>
          <div className={`stat-card ${isHot ? 'stat-hot' : ''}`}>
            <span className="stat-value">
              {isHot ? '🔥' : '✦'} {streak}
            </span>
            <span className="stat-label">{isHot ? 'On Fire!' : 'Streak'}</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{history.length}</span>
            <span className="stat-label">Saved</span>
          </div>
        </div>

        {history.length > 0 && (
          <section className="history-section">
            <h2 className="history-title">Recent Flips</h2>
            <div className="history-grid">
              {history.map((emoji, i) => (
                <div
                  key={`${emoji}-${flips - i}`}
                  className="history-item"
                  style={{ '--delay': `${i * 40}ms` }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        {flips === 0 && <span>Give it a flip ✨</span>}
        {flips > 0 && flips < 10 && <span>Keep going!</span>}
        {flips >= 10 && flips < 50 && <span>You're on a roll!</span>}
        {flips >= 50 && <span>Flip master! 🏆</span>}
      </footer>
    </div>
  )
}
