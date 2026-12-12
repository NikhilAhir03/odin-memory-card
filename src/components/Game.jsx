import { useState } from 'react'
import Card from './Card.jsx'
import ResultBanner from './ResultBanner.jsx'
import { reshuffle, shuffle } from '../utils/shuffle.js'
import '../styles/game.css'

// One set of dogs. App gives this component a new key for every new set,
// so it mounts again and starts from a fresh shuffle.
function Game({ dogs, onScore, onNewDogs }) {
  // The initial state function runs when the component mounts: the first shuffle.
  const [cards, setCards] = useState(() => shuffle(dogs))
  const [clicked, setClicked] = useState([])
  const [result, setResult] = useState(null) // null | 'won' | 'lost'
  const [lastClicked, setLastClicked] = useState(null)

  function handleCardClick(id) {
    if (result) return
    setLastClicked(id)

    if (clicked.includes(id)) {
      setResult('lost')
      return
    }

    const nextClicked = [...clicked, id]
    setClicked(nextClicked)
    onScore(nextClicked.length)

    if (nextClicked.length === dogs.length) {
      setResult('won')
      return
    }

    setCards((current) => reshuffle(current))
  }

  function playAgain() {
    setClicked([])
    setResult(null)
    setLastClicked(null)
    setCards((current) => reshuffle(current))
    onScore(0)
  }

  const repeated = result === 'lost' ? dogs.find((dog) => dog.id === lastClicked) : null

  return (
    <>
      {result && (
        <ResultBanner
          result={result}
          score={clicked.length}
          total={dogs.length}
          repeatedName={repeated?.name}
          onPlayAgain={playAgain}
          onNewDogs={onNewDogs}
        />
      )}

      <ul className={`cards${result ? ' cards-finished' : ''}`}>
        {cards.map((dog) => (
          <li key={dog.id}>
            <Card
              dog={dog}
              disabled={Boolean(result)}
              highlighted={result === 'lost' && dog.id === lastClicked}
              onClick={() => handleCardClick(dog.id)}
            />
          </li>
        ))}
      </ul>
    </>
  )
}

export default Game
