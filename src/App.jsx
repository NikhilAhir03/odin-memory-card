import { useState } from 'react'
import DifficultyPicker from './components/DifficultyPicker.jsx'
import Game from './components/Game.jsx'
import Scoreboard from './components/Scoreboard.jsx'
import { useDogs } from './hooks/useDogs.js'
import './styles/app.css'

const LEVELS = [
  { label: 'Easy', count: 8 },
  { label: 'Medium', count: 12 },
  { label: 'Hard', count: 18 },
]
const STORAGE_KEY = 'good-dog-memory:best'

function readBest() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return saved && typeof saved === 'object' ? saved : {}
  } catch {
    return {}
  }
}

function App() {
  const [count, setCount] = useState(LEVELS[1].count)
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(readBest)
  const { status, dogs, error } = useDogs(count, round)

  const bestScore = best[count] ?? 0

  function handleScore(next) {
    setScore(next)
    if (next > bestScore) {
      const updated = { ...best, [count]: next }
      setBest(updated)
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      } catch {
        // Storage can be unavailable (private mode); the score still shows for this visit.
      }
    }
  }

  function changeLevel(next) {
    setCount(next)
    setScore(0)
  }

  function newDogs() {
    setRound((current) => current + 1)
    setScore(0)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-title">
          <h1>Good Dog Memory</h1>
          <p>Click every dog once. Click the same dog twice and the round is over.</p>
        </div>
        <Scoreboard score={score} best={bestScore} total={count} />
      </header>

      <div className="app-controls">
        <DifficultyPicker levels={LEVELS} value={count} onChange={changeLevel} />
        <button type="button" className="button" onClick={newDogs} disabled={status === 'loading'}>
          New dogs
        </button>
      </div>

      <main>
        {status === 'loading' && (
          <p className="notice" role="status">
            Fetching dogs&hellip;
          </p>
        )}

        {status === 'error' && (
          <div className="notice notice-error" role="alert">
            <p>{error}</p>
            <button type="button" className="button" onClick={newDogs}>
              Try again
            </button>
          </div>
        )}

        {status === 'ready' && (
          <Game key={`${count}-${round}`} dogs={dogs} onScore={handleScore} onNewDogs={newDogs} />
        )}
      </main>

      <footer className="app-footer">
        Photos from the <a href="https://dog.ceo/dog-api/">Dog API</a>.
      </footer>
    </div>
  )
}

export default App
